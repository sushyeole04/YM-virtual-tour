<?php
require_once '../../config/config.php';
require_once '../../config/database.php';
require_once '../../utils/JWT.php';

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Validate input
if (empty($data->email) || empty($data->password)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Email and password are required'
    ]);
    exit();
}

try {
    $database = new Database();
    $db = $database->getConnection();
    
    // Find user by email
    $query = "SELECT id, username, email, password, name, role, is_verified 
              FROM users WHERE email = :email";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $data->email);
    $stmt->execute();
    
    if ($stmt->rowCount() === 0) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid email or password'
        ]);
        exit();
    }
    
    $user = $stmt->fetch();
    
    // Verify password
    if (!password_verify($data->password, $user['password'])) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid email or password'
        ]);
        exit();
    }
    
    // Generate OTP for 2-step verification
    $otp = sprintf("%06d", mt_rand(1, 999999));
    $otp_expires = date('Y-m-d H:i:s', time() + OTP_EXPIRE);
    
    // Update OTP in database
    $query = "UPDATE users SET otp = :otp, otp_expires_at = :otp_expires WHERE id = :id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':otp', $otp);
    $stmt->bindParam(':otp_expires', $otp_expires);
    $stmt->bindParam(':id', $user['id']);
    $stmt->execute();
    
    // In production, send OTP via email
    // For development, return OTP in response
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'OTP sent to your email. Please verify to complete login.',
        'data' => [
            'user_id' => $user['id'],
            'email' => $user['email'],
            'requires_otp' => true,
            'otp' => $otp // Remove in production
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
