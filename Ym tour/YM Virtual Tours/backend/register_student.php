<?php
/**
 * Student Registration Handler
 * YM College Virtual Tour - Unified Auth System
 */

require_once 'db.php';

// Set headers for CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Check if request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_json_response(false, 'Invalid request method');
}

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

// Validate required fields
$required_fields = ['name', 'email', 'password'];
foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        send_json_response(false, ucfirst($field) . ' is required');
    }
}

// Sanitize inputs
$name = sanitize_input($data['name']);
$email = sanitize_input($data['email']);
$password = $data['password'];
$program = isset($data['program']) ? sanitize_input($data['program']) : '';
$batch = isset($data['batch']) ? sanitize_input($data['batch']) : '';
$phone = isset($data['phone']) ? sanitize_input($data['phone']) : '';

// Validate email
if (!validate_email($email)) {
    send_json_response(false, 'Invalid email format');
}

// Validate password strength
if (!validate_password($password)) {
    send_json_response(false, 'Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character');
}

// Check if email already exists
$stmt = $conn->prepare("SELECT id FROM students WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    send_json_response(false, 'Email already registered');
}
$stmt->close();

// Hash password
$hashed_password = hash_password($password);

// Insert student into database
$stmt = $conn->prepare("INSERT INTO students (name, email, password, program, batch, phone) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssss", $name, $email, $hashed_password, $program, $batch, $phone);

if ($stmt->execute()) {
    $student_id = $stmt->insert_id;
    
    // Log the registration
    log_login($student_id, 'student', 'email');
    
    // Create session
    $_SESSION['user_id'] = $student_id;
    $_SESSION['user_type'] = 'student';
    $_SESSION['user_name'] = $name;
    $_SESSION['user_email'] = $email;
    
    send_json_response(true, 'Registration successful', [
        'user_id' => $student_id,
        'name' => $name,
        'email' => $email,
        'redirect' => '../frontend/student-dashboard.html'
    ]);
} else {
    send_json_response(false, 'Registration failed: ' . $conn->error);
}

$stmt->close();
$conn->close();
?>
