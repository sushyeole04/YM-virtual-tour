<?php
/**
 * Approve/Reject Teacher Application Handler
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

// Check if admin is logged in
if (!isset($_SESSION['user_type']) || $_SESSION['user_type'] !== 'admin') {
    send_json_response(false, 'Unauthorized access. Admin login required.');
}

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

// Validate required fields
if (empty($data['teacher_id']) || empty($data['action'])) {
    send_json_response(false, 'Teacher ID and action are required');
}

$teacher_id = intval($data['teacher_id']);
$action = sanitize_input($data['action']); // 'approve' or 'reject'
$admin_id = $_SESSION['user_id'];
$rejection_reason = isset($data['reason']) ? sanitize_input($data['reason']) : '';

// Validate action
if (!in_array($action, ['approve', 'reject'])) {
    send_json_response(false, 'Invalid action. Must be "approve" or "reject"');
}

// Check if teacher exists and is pending
$stmt = $conn->prepare("SELECT id, name, email, status FROM teachers WHERE id = ?");
$stmt->bind_param("i", $teacher_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    send_json_response(false, 'Teacher not found');
}

$teacher = $result->fetch_assoc();
$stmt->close();

if ($teacher['status'] !== 'pending') {
    send_json_response(false, 'This application has already been processed');
}

// Update teacher status
if ($action === 'approve') {
    $stmt = $conn->prepare("UPDATE teachers SET status = 'approved', approved_at = NOW(), approved_by = ? WHERE id = ?");
    $stmt->bind_param("ii", $admin_id, $teacher_id);
    
    if ($stmt->execute()) {
        $stmt->close();
        
        // TODO: Send approval email to teacher
        // send_approval_email($teacher['email'], $teacher['name']);
        
        send_json_response(true, 'Teacher application approved successfully', [
            'teacher_id' => $teacher_id,
            'teacher_name' => $teacher['name'],
            'teacher_email' => $teacher['email'],
            'status' => 'approved'
        ]);
    } else {
        send_json_response(false, 'Failed to approve application: ' . $conn->error);
    }
} else {
    // Reject application
    if (empty($rejection_reason)) {
        send_json_response(false, 'Rejection reason is required');
    }
    
    $stmt = $conn->prepare("UPDATE teachers SET status = 'rejected', approved_at = NOW(), approved_by = ?, rejection_reason = ? WHERE id = ?");
    $stmt->bind_param("isi", $admin_id, $rejection_reason, $teacher_id);
    
    if ($stmt->execute()) {
        $stmt->close();
        
        // TODO: Send rejection email to teacher
        // send_rejection_email($teacher['email'], $teacher['name'], $rejection_reason);
        
        send_json_response(true, 'Teacher application rejected', [
            'teacher_id' => $teacher_id,
            'teacher_name' => $teacher['name'],
            'teacher_email' => $teacher['email'],
            'status' => 'rejected',
            'reason' => $rejection_reason
        ]);
    } else {
        send_json_response(false, 'Failed to reject application: ' . $conn->error);
    }
}

$conn->close();
?>
