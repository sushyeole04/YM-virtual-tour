<?php
require_once '../../config/config.php';
require_once '../../config/database.php';
require_once '../../middleware/auth.php';

// Authenticate user
$user = AuthMiddleware::authenticate();

$method = $_SERVER['REQUEST_METHOD'];

try {
    $database = new Database();
    $db = $database->getConnection();
    
    if ($method === 'GET') {
        // Get user progress
        $query = "SELECT * FROM tour_progress WHERE user_id = :user_id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $user['id']);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $progress = $stmt->fetch();
            $progress['visitedLocations'] = json_decode($progress['visited_locations'], true) ?? [];
            $progress['bookmarkedLocations'] = json_decode($progress['bookmarked_locations'], true) ?? [];
            unset($progress['visited_locations']);
            unset($progress['bookmarked_locations']);
        } else {
            // Create new progress
            $query = "INSERT INTO tour_progress (user_id) VALUES (:user_id)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':user_id', $user['id']);
            $stmt->execute();
            
            $progress = [
                'id' => $db->lastInsertId(),
                'user_id' => $user['id'],
                'current_location' => null,
                'visitedLocations' => [],
                'bookmarkedLocations' => [],
                'total_visits' => 0,
                'total_duration' => 0,
                'completion_percentage' => 0
            ];
        }
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'data' => $progress
        ]);
        
    } elseif ($method === 'POST') {
        // Save/update progress
        $data = json_decode(file_get_contents("php://input"));
        
        // Check if progress exists
        $query = "SELECT id FROM tour_progress WHERE user_id = :user_id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $user['id']);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            // Update existing progress
            $updates = [];
            $params = [':user_id' => $user['id']];
            
            if (isset($data->currentLocation)) {
                $updates[] = "current_location = :current_location";
                $params[':current_location'] = $data->currentLocation;
            }
            
            if (!empty($updates)) {
                $query = "UPDATE tour_progress SET " . implode(', ', $updates) . ", 
                          total_visits = total_visits + 1, last_visit = NOW() 
                          WHERE user_id = :user_id";
                $stmt = $db->prepare($query);
                $stmt->execute($params);
            }
        } else {
            // Create new progress
            $current_location = isset($data->currentLocation) ? $data->currentLocation : null;
            $query = "INSERT INTO tour_progress (user_id, current_location, total_visits) 
                      VALUES (:user_id, :current_location, 1)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':user_id', $user['id']);
            $stmt->bindParam(':current_location', $current_location);
            $stmt->execute();
        }
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Progress saved successfully'
        ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>
