<?php
require_once '../../config/config.php';
require_once '../../config/database.php';
require_once '../../middleware/auth.php';

// Optional authentication
$user = AuthMiddleware::optionalAuth();
$user_id = $user ? $user['id'] : null;

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Validate input
if (empty($data->query) || empty($data->response) || empty($data->sessionId)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Query, response, and sessionId are required'
    ]);
    exit();
}

try {
    $database = new Database();
    $db = $database->getConnection();
    
    $session_id = $data->sessionId;
    $query_text = $data->query;
    $response_text = substr($data->response, 0, 500); // Limit response length
    $category = isset($data->category) ? $data->category : 'unknown';
    
    // Insert chatbot interaction
    $query = "INSERT INTO chatbot_interactions 
              (user_id, session_id, query, response, category) 
              VALUES (:user_id, :session_id, :query, :response, :category)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':user_id', $user_id);
    $stmt->bindParam(':session_id', $session_id);
    $stmt->bindParam(':query', $query_text);
    $stmt->bindParam(':response', $response_text);
    $stmt->bindParam(':category', $category);
    
    if ($stmt->execute()) {
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Chatbot interaction tracked successfully',
            'data' => [
                'id' => $db->lastInsertId()
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Failed to track interaction'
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
