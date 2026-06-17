<?php
require_once '../../config/config.php';
require_once '../../config/database.php';
require_once '../../middleware/auth.php';

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Optional authentication
$user = AuthMiddleware::optionalAuth();
$user_id = $user ? $user['id'] : null;

// Validate input
if (empty($data->event) || empty($data->sessionId)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Event and sessionId are required'
    ]);
    exit();
}

try {
    $database = new Database();
    $db = $database->getConnection();
    
    // Get device info
    $user_agent = $_SERVER['HTTP_USER_AGENT'] ?? '';
    $device = 'unknown';
    if (preg_match('/mobile/i', $user_agent)) {
        $device = 'mobile';
    } elseif (preg_match('/tablet/i', $user_agent)) {
        $device = 'tablet';
    } elseif (preg_match('/desktop/i', $user_agent)) {
        $device = 'desktop';
    }
    
    // Get IP address
    $ip_address = $_SERVER['REMOTE_ADDR'] ?? '';
    
    // Prepare data
    $event = $data->event;
    $session_id = $data->sessionId;
    $event_data = isset($data->data) ? json_encode($data->data) : '{}';
    $location_id = isset($data->data->locationId) ? $data->data->locationId : null;
    $location_name = isset($data->data->locationName) ? $data->data->locationName : null;
    $duration = isset($data->data->duration) ? $data->data->duration : 0;
    $browser = explode(' ', $user_agent);
    $browser = end($browser);
    
    // Insert analytics record
    $query = "INSERT INTO tour_analytics 
              (user_id, session_id, event, data, location_id, location_name, duration, device, browser, ip_address) 
              VALUES (:user_id, :session_id, :event, :data, :location_id, :location_name, :duration, :device, :browser, :ip_address)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':user_id', $user_id);
    $stmt->bindParam(':session_id', $session_id);
    $stmt->bindParam(':event', $event);
    $stmt->bindParam(':data', $event_data);
    $stmt->bindParam(':location_id', $location_id);
    $stmt->bindParam(':location_name', $location_name);
    $stmt->bindParam(':duration', $duration);
    $stmt->bindParam(':device', $device);
    $stmt->bindParam(':browser', $browser);
    $stmt->bindParam(':ip_address', $ip_address);
    
    if ($stmt->execute()) {
        // Update user progress if logged in and location visited
        if ($user_id && $event === 'location_visited' && $location_id) {
            updateTourProgress($db, $user_id, $location_id, $location_name);
        }
        
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Event tracked successfully',
            'data' => [
                'id' => $db->lastInsertId()
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Failed to track event'
        ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}

// Helper function to update tour progress
function updateTourProgress($db, $user_id, $location_id, $location_name) {
    // Check if progress exists
    $query = "SELECT id, visited_locations FROM tour_progress WHERE user_id = :user_id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':user_id', $user_id);
    $stmt->execute();
    
    if ($stmt->rowCount() > 0) {
        $progress = $stmt->fetch();
        $visited = json_decode($progress['visited_locations'], true) ?? [];
        
        // Update or add location
        $found = false;
        foreach ($visited as &$loc) {
            if ($loc['locationId'] === $location_id) {
                $loc['visitCount']++;
                $loc['lastVisited'] = date('Y-m-d H:i:s');
                $found = true;
                break;
            }
        }
        
        if (!$found) {
            $visited[] = [
                'locationId' => $location_id,
                'locationName' => $location_name,
                'visitCount' => 1,
                'lastVisited' => date('Y-m-d H:i:s')
            ];
        }
        
        $visited_json = json_encode($visited);
        $completion = round((count($visited) / 8) * 100);
        
        $query = "UPDATE tour_progress 
                  SET visited_locations = :visited, completion_percentage = :completion, 
                      total_visits = total_visits + 1, last_visit = NOW() 
                  WHERE user_id = :user_id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':visited', $visited_json);
        $stmt->bindParam(':completion', $completion);
        $stmt->bindParam(':user_id', $user_id);
        $stmt->execute();
    } else {
        // Create new progress
        $visited = [[
            'locationId' => $location_id,
            'locationName' => $location_name,
            'visitCount' => 1,
            'lastVisited' => date('Y-m-d H:i:s')
        ]];
        $visited_json = json_encode($visited);
        $completion = round((1 / 8) * 100);
        
        $query = "INSERT INTO tour_progress 
                  (user_id, current_location, visited_locations, completion_percentage, total_visits) 
                  VALUES (:user_id, :location_id, :visited, :completion, 1)";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $user_id);
        $stmt->bindParam(':location_id', $location_id);
        $stmt->bindParam(':visited', $visited_json);
        $stmt->bindParam(':completion', $completion);
        $stmt->execute();
    }
}
?>
