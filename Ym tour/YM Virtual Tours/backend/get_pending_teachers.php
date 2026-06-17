<?php
/**
 * Get Pending Teacher Applications
 * YM College Virtual Tour - Unified Auth System
 */

require_once 'db.php';

// Set headers for CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Check if admin is logged in
if (!isset($_SESSION['user_type']) || $_SESSION['user_type'] !== 'admin') {
    send_json_response(false, 'Unauthorized access. Admin login required.');
}

// Get pending teacher applications
$query = "SELECT 
    id,
    name,
    email,
    qualifications,
    department,
    phone,
    experience_years,
    applied_at,
    DATEDIFF(NOW(), applied_at) as days_pending
FROM teachers
WHERE status = 'pending'
ORDER BY applied_at ASC";

$result = $conn->query($query);

if ($result) {
    $teachers = [];
    while ($row = $result->fetch_assoc()) {
        $teachers[] = $row;
    }
    
    send_json_response(true, 'Pending applications retrieved successfully', [
        'count' => count($teachers),
        'teachers' => $teachers
    ]);
} else {
    send_json_response(false, 'Failed to retrieve applications: ' . $conn->error);
}

$conn->close();
?>
