<?php
/**
 * Teacher Application Handler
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
$required_fields = ['name', 'email', 'password', 'qualifications', 'department'];
foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        send_json_response(false, ucfirst($field) . ' is required');
    }
}

// Sanitize inputs
$name = sanitize_input($data['name']);
$email = sanitize_input($data['email']);
$password = $data['password'];
$qualifications = sanitize_input($data['qualifications']);
$department = sanitize_input($data['department']);
$phone = isset($data['phone']) ? sanitize_input($data['phone']) : '';
$experience_years = isset($data['experience_years']) ? intval($data['experience_years']) : 0;

// Validate email
if (!validate_email($email)) {
    send_json_response(false, 'Invalid email format');
}

// Validate password strength
if (!validate_password($password)) {
    send_json_response(false, 'Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character');
}

// Check if email already exists
$stmt = $conn->prepare("SELECT id, status FROM teachers WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $existing = $result->fetch_assoc();
    if ($existing['status'] === 'pending') {
        send_json_response(false, 'Your application is already pending approval');
    } elseif ($existing['status'] === 'approved') {
        send_json_response(false, 'Email already registered. Please login.');
    } else {
        send_json_response(false, 'Your previous application was rejected. Please contact admin.');
    }
}
$stmt->close();

// Hash password
$hashed_password = hash_password($password);

// Insert teacher application into database
$stmt = $conn->prepare("INSERT INTO teachers (name, email, password, qualifications, department, phone, experience_years, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')");
$stmt->bind_param("ssssssi", $name, $email, $hashed_password, $qualifications, $department, $phone, $experience_years);

if ($stmt->execute()) {
    $teacher_id = $stmt->insert_id;
    
    send_json_response(true, 'Application submitted successfully! Please wait for admin approval.', [
        'teacher_id' => $teacher_id,
        'name' => $name,
        'email' => $email,
        'status' => 'pending',
        'message' => 'Your application has been submitted and is pending admin approval. You will receive an email once approved.'
    ]);
} else {
    send_json_response(false, 'Application submission failed: ' . $conn->error);
}

$stmt->close();
$conn->close();
?>
