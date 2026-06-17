<?php
/**
 * Approve/Reject Blog Handler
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

// Check if teacher is logged in
if (!isset($_SESSION['user_type']) || $_SESSION['user_type'] !== 'teacher') {
    send_json_response(false, 'Unauthorized access. Teacher login required.');
}

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

// Validate required fields
if (empty($data['blog_id']) || empty($data['action'])) {
    send_json_response(false, 'Blog ID and action are required');
}

$blog_id = intval($data['blog_id']);
$action = sanitize_input($data['action']); // 'approve' or 'reject'
$teacher_id = $_SESSION['user_id'];
$rejection_reason = isset($data['reason']) ? sanitize_input($data['reason']) : '';

// Validate action
if (!in_array($action, ['approve', 'reject'])) {
    send_json_response(false, 'Invalid action. Must be "approve" or "reject"');
}

// Check if blog exists and is pending
$stmt = $conn->prepare("SELECT id, title, author_id, status FROM blogs WHERE id = ?");
$stmt->bind_param("i", $blog_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    send_json_response(false, 'Blog not found');
}

$blog = $result->fetch_assoc();
$stmt->close();

if ($blog['status'] !== 'pending') {
    send_json_response(false, 'This blog has already been processed');
}

// Update blog status
if ($action === 'approve') {
    $stmt = $conn->prepare("UPDATE blogs SET status = 'approved', reviewed_by = ?, reviewed_at = NOW() WHERE id = ?");
    $stmt->bind_param("ii", $teacher_id, $blog_id);
    
    if ($stmt->execute()) {
        $stmt->close();
        
        // TODO: Send approval notification to student
        
        send_json_response(true, 'Blog approved successfully', [
            'blog_id' => $blog_id,
            'blog_title' => $blog['title'],
            'status' => 'approved'
        ]);
    } else {
        send_json_response(false, 'Failed to approve blog: ' . $conn->error);
    }
} else {
    // Reject blog
    if (empty($rejection_reason)) {
        send_json_response(false, 'Rejection reason is required');
    }
    
    $stmt = $conn->prepare("UPDATE blogs SET status = 'rejected', reviewed_by = ?, reviewed_at = NOW(), rejection_reason = ? WHERE id = ?");
    $stmt->bind_param("isi", $teacher_id, $rejection_reason, $blog_id);
    
    if ($stmt->execute()) {
        $stmt->close();
        
        // TODO: Send rejection notification to student
        
        send_json_response(true, 'Blog rejected', [
            'blog_id' => $blog_id,
            'blog_title' => $blog['title'],
            'status' => 'rejected',
            'reason' => $rejection_reason
        ]);
    } else {
        send_json_response(false, 'Failed to reject blog: ' . $conn->error);
    }
}

$conn->close();
?>
