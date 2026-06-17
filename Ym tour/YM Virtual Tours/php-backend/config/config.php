<?php
// Application Configuration
define('JWT_SECRET', 'your_super_secret_jwt_key_change_in_production');
define('JWT_EXPIRE', 604800); // 7 days in seconds
define('OTP_EXPIRE', 300); // 5 minutes in seconds
define('BASE_URL', 'http://localhost:8080');
define('FRONTEND_URL', 'http://localhost:8080');
define('UPLOAD_DIR', '../uploads/');
define('MAX_FILE_SIZE', 5242880); // 5MB

// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Timezone
date_default_timezone_set('Asia/Kolkata');
?>
