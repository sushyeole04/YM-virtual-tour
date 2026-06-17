<?php
/**
 * Create Blog Handler
 * YM College Virtual Tour - Blog Management System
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

// Check if user is logged in (teacher or student)
if (!isset($_SESSION['user_type']) || !in_array($_SESSION['user_type'], ['teacher', 'student'])) {
    send_json_response(false, 'Unauthorized access. Please login.');
}

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

// Validate required fields
$required_fields = ['title', 'category', 'excerpt', 'content'];
foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        send_json_response(false, ucfirst($field) . ' is required');
    }
}

// Sanitize inputs
$title = sanitize_input($data['title']);
$category = sanitize_input($data['category']);
$excerpt = sanitize_input($data['excerpt']);
$content = sanitize_input($data['content']);
$tags = isset($data['tags']) ? sanitize_input($data['tags']) : '';
$author_id = $_SESSION['user_id'];
$author_type = $_SESSION['user_type'];

// Teachers' blogs are auto-approved, students' need approval
$status = ($author_type === 'teacher') ? 'approved' : 'pending';

// Insert blog into database
$stmt = $conn->prepare("INSERT INTO blogs (title, category, excerpt, content, tags, author_id, author_type, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())");
$stmt->bind_param("sssssiss", $title, $category, $excerpt, $content, $tags, $author_id, $author_type, $status);

if ($stmt->execute()) {
    $blog_id = $stmt->insert_id();
    
    send_json_response(true, 'Blog published successfully!', [
        'blog_id' => $blog_id,
        'title' => $title,
        'status' => $status,
        'message' => ($status === 'pending') ? 'Your blog is pending review by teachers.' : 'Your blog has been published.'
    ]);
} else {
    send_json_response(false, 'Failed to publish blog: ' . $conn->error);
}

$stmt->close();
$conn->close();
?>
