<?php
require_once '../../config/config.php';
require_once '../../config/database.php';
require_once '../../utils/JWT.php';

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Validate input
if (empty($data->email) || empty($data->otp)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Email and OTP are required'
    ]);
    exit();
}

try {
    $database = new Database();
    $db = $database->getConnection();
    
    // Find user and verify OTP
    $query = "SELECT id, username, email, name, role, otp, otp_expires_at 
              FROM users WHERE email = :email";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $data->email);
    $stmt->execute();
    
    if ($stmt->rowCount() === 0) {
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'User not found'
        ]);
        exit();
    }
    
    $user = $stmt->fetch();
    
    // Check if OTP matches
    if ($user['otp'] !== $data->otp) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid OTP'
        ]);
        exit();
    }
    
    // Check if OTP is expired
    if (strtotime($user['otp_expires_at']) < time()) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'OTP has expired. Please request a new one.'
        ]);
        exit();
    }
    
    // Mark user as verified and clear OTP
    $query = "UPDATE users SET is_verified = TRUE, otp = NULL, otp_expires_at = NULL 
              WHERE id = :id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':id', $user['id']);
    $stmt->execute();
    
    // Generate JWT token
    $payload = [
        'id' => $user['id'],
        'email' => $user['email'],
        'role' => $user['role'],
        'iat' => time(),
        'exp' => time() + JWT_EXPIRE
    ];
    
    $token = JWT::encode($payload);
    
    // Return success with token
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Login successful',
        'data' => [
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'username' => $user['username'],
                'email' => $user['email'],
                'name' => $user['name'],
                'role' => $user['role']
            ]
        ]
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>
