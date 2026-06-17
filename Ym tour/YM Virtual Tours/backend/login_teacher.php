<?php
/**
 * Teacher Login Handler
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
if (empty($data['email']) || empty($data['password'])) {
    send_json_response(false, 'Email and password are required');
}

// Sanitize inputs
$email = sanitize_input($data['email']);
$password = $data['password'];

// Validate email
if (!validate_email($email)) {
    send_json_response(false, 'Invalid email format');
}

// Check if teacher exists
$stmt = $conn->prepare("SELECT id, name, email, password, status, department FROM teachers WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    send_json_response(false, 'Invalid email or password');
}

$teacher = $result->fetch_assoc();
$stmt->close();

// Check application status
if ($teacher['status'] === 'pending') {
    send_json_response(false, 'Your application is pending admin approval. Please wait for approval before logging in.');
}

if ($teacher['status'] === 'rejected') {
    send_json_response(false, 'Your application has been rejected. Please contact admin for more information.');
}

if ($teacher['status'] !== 'approved') {
    send_json_response(false, 'Your account is not active. Please contact admin.');
}

// Verify password
if (!verify_password($password, $teacher['password'])) {
    send_json_response(false, 'Invalid email or password');
}

// Update last login
$stmt = $conn->prepare("UPDATE teachers SET last_login = NOW() WHERE id = ?");
$stmt->bind_param("i", $teacher['id']);
$stmt->execute();
$stmt->close();

// Log the login
log_login($teacher['id'], 'teacher', 'email');

// Create session
$_SESSION['user_id'] = $teacher['id'];
$_SESSION['user_type'] = 'teacher';
$_SESSION['user_name'] = $teacher['name'];
$_SESSION['user_email'] = $teacher['email'];
$_SESSION['user_department'] = $teacher['department'];

send_json_response(true, 'Login successful', [
    'user_id' => $teacher['id'],
    'name' => $teacher['name'],
    'email' => $teacher['email'],
    'department' => $teacher['department'],
    'redirect' => '../frontend/teacher-dashboard.html'
]);

$conn->close();
?>
