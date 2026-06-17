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
    
    if ($method === 'POST') {
        // Add bookmark
        $data = json_decode(file_get_contents("php://input"));
        
        if (empty($data->locationId) || empty($data->locationName)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Location ID and name are required'
            ]);
            exit();
        }
        
        // Get current progress
        $query = "SELECT id, bookmarked_locations FROM tour_progress WHERE user_id = :user_id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $user['id']);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $progress = $stmt->fetch();
            $bookmarks = json_decode($progress['bookmarked_locations'], true) ?? [];
            
            // Check if already bookmarked
            $exists = false;
            foreach ($bookmarks as $bookmark) {
                if ($bookmark['locationId'] === $data->locationId) {
                    $exists = true;
                    break;
                }
            }
            
            if (!$exists) {
                $bookmarks[] = [
                    'locationId' => $data->locationId,
                    'locationName' => $data->locationName,
                    'bookmarkedAt' => date('Y-m-d H:i:s')
                ];
                
                $bookmarks_json = json_encode($bookmarks);
                $query = "UPDATE tour_progress SET bookmarked_locations = :bookmarks WHERE user_id = :user_id";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':bookmarks', $bookmarks_json);
                $stmt->bindParam(':user_id', $user['id']);
                $stmt->execute();
            }
        } else {
            // Create new progress with bookmark
            $bookmarks = [[
                'locationId' => $data->locationId,
                'locationName' => $data->locationName,
                'bookmarkedAt' => date('Y-m-d H:i:s')
            ]];
            $bookmarks_json = json_encode($bookmarks);
            
            $query = "INSERT INTO tour_progress (user_id, bookmarked_locations) 
                      VALUES (:user_id, :bookmarks)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':user_id', $user['id']);
            $stmt->bindParam(':bookmarks', $bookmarks_json);
            $stmt->execute();
        }
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Location bookmarked successfully'
        ]);
        
    } elseif ($method === 'DELETE') {
        // Remove bookmark
        $location_id = basename($_SERVER['REQUEST_URI']);
        
        // Get current progress
        $query = "SELECT id, bookmarked_locations FROM tour_progress WHERE user_id = :user_id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $user['id']);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $progress = $stmt->fetch();
            $bookmarks = json_decode($progress['bookmarked_locations'], true) ?? [];
            
            // Remove bookmark
            $bookmarks = array_filter($bookmarks, function($bookmark) use ($location_id) {
                return $bookmark['locationId'] !== $location_id;
            });
            
            $bookmarks_json = json_encode(array_values($bookmarks));
            $query = "UPDATE tour_progress SET bookmarked_locations = :bookmarks WHERE user_id = :user_id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':bookmarks', $bookmarks_json);
            $stmt->bindParam(':user_id', $user['id']);
            $stmt->execute();
        }
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Bookmark removed successfully'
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
