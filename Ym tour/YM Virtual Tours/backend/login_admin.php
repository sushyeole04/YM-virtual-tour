<?php
/**
 * Admin Login Handler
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

// Check if admin exists
$stmt = $conn->prepare("SELECT id, name, email, password, role, status FROM admins WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    send_json_response(false, 'Invalid email or password');
}

$admin = $result->fetch_assoc();
$stmt->close();

// Check if account is active
if ($admin['status'] !== 'active') {
    send_json_response(false, 'Your account has been deactivated. Please contact super admin.');
}

// Verify password
if (!verify_password($password, $admin['password'])) {
    send_json_response(false, 'Invalid email or password');
}

// Update last login
$stmt = $conn->prepare("UPDATE admins SET last_login = NOW() WHERE id = ?");
$stmt->bind_param("i", $admin['id']);
$stmt->execute();
$stmt->close();

// Log the login
log_login($admin['id'], 'admin', 'email');

// Create session
$_SESSION['user_id'] = $admin['id'];
$_SESSION['user_type'] = 'admin';
$_SESSION['user_name'] = $admin['name'];
$_SESSION['user_email'] = $admin['email'];
$_SESSION['user_role'] = $admin['role'];

send_json_response(true, 'Login successful', [
    'user_id' => $admin['id'],
    'name' => $admin['name'],
    'email' => $admin['email'],
    'role' => $admin['role'],
    'redirect' => '../frontend/admin-dashboard.html'
]);

$conn->close();
?>
