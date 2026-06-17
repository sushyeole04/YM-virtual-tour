<?php
require_once '../../config/config.php';
require_once '../../config/database.php';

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

// Validate email format
if (!filter_var($data->email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid email format'
    ]);
    exit();
}

// Validate password length
if (strlen($data->password) < 6) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Password must be at least 6 characters'
    ]);
    exit();
}

try {
    $database = new Database();
    $db = $database->getConnection();
    
    // Check if user already exists
    $query = "SELECT id FROM users WHERE email = :email";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $data->email);
    $stmt->execute();
    
    if ($stmt->rowCount() > 0) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'User with this email already exists'
        ]);
        exit();
    }
    
    // Prepare user data
    $username = isset($data->username) ? $data->username : explode('@', $data->email)[0];
    $name = isset($data->name) ? $data->name : $username;
    $role = isset($data->role) ? $data->role : 'user';
    $password_hash = password_hash($data->password, PASSWORD_BCRYPT);
    
    // Generate OTP
    $otp = sprintf("%06d", mt_rand(1, 999999));
    $otp_expires = date('Y-m-d H:i:s', time() + OTP_EXPIRE);
    
    // Insert user
    $query = "INSERT INTO users (username, email, password, name, role, otp, otp_expires_at) 
              VALUES (:username, :email, :password, :name, :role, :otp, :otp_expires)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':username', $username);
    $stmt->bindParam(':email', $data->email);
    $stmt->bindParam(':password', $password_hash);
    $stmt->bindParam(':name', $name);
    $stmt->bindParam(':role', $role);
    $stmt->bindParam(':otp', $otp);
    $stmt->bindParam(':otp_expires', $otp_expires);
    
    if ($stmt->execute()) {
        $user_id = $db->lastInsertId();
        
        // In production, send OTP via email
        // For development, return OTP in response
        
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Registration successful. OTP sent to your email.',
            'data' => [
                'user_id' => $user_id,
                'email' => $data->email,
                'otp' => $otp // Remove in production
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Failed to register user'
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
