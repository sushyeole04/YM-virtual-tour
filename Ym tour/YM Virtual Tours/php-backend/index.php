<?php
// Main entry point for PHP backend
require_once 'config/config.php';

// Simple routing
$request_uri = $_SERVER['REQUEST_URI'];
$request_method = $_SERVER['REQUEST_METHOD'];

// Remove base path
$base_path = '/ym-college-tour/php-backend';
$path = str_replace($base_path, '', $request_uri);

// Remove query string
$path = strtok($path, '?');

// API Health Check
if ($path === '/' || $path === '') {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'YM College Virtual Tour API',
        'version' => '2.0',
        'backend' => 'PHP + MySQL',
        'timestamp' => date('Y-m-d H:i:s'),
        'endpoints' => [
            'auth' => [
                'POST /api/auth/register',
                'POST /api/auth/login',
                'POST /api/auth/verify-otp'
            ],
            'analytics' => [
                'POST /api/analytics/track',
                'POST /api/analytics/chatbot',
                'GET /api/analytics/progress',
                'POST /api/analytics/progress',
                'POST /api/analytics/bookmark',
                'GET /api/analytics/dashboard (admin)'
            ]
        ]
    ]);
    exit();
}

// Route to appropriate handler
switch (true) {
    // Auth routes
    case preg_match('#^/api/auth/register$#', $path) && $request_method === 'POST':
        require_once 'api/auth/register.php';
        break;
        
    case preg_match('#^/api/auth/login$#', $path) && $request_method === 'POST':
        require_once 'api/auth/login.php';
        break;
        
    case preg_match('#^/api/auth/verify-otp$#', $path) && $request_method === 'POST':
        require_once 'api/auth/verify-otp.php';
        break;
    
    // Analytics routes
    case preg_match('#^/api/analytics/track$#', $path) && $request_method === 'POST':
        require_once 'api/analytics/track.php';
        break;
        
    case preg_match('#^/api/analytics/chatbot$#', $path) && $request_method === 'POST':
        require_once 'api/analytics/chatbot.php';
        break;
        
    case preg_match('#^/api/analytics/progress$#', $path):
        require_once 'api/analytics/progress.php';
        break;
        
    case preg_match('#^/api/analytics/bookmark#', $path):
        require_once 'api/analytics/bookmark.php';
        break;
        
    case preg_match('#^/api/analytics/dashboard$#', $path) && $request_method === 'GET':
        require_once 'api/analytics/dashboard.php';
        break;
    
    // 404 Not Found
    default:
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'Endpoint not found',
            'path' => $path,
            'method' => $request_method
        ]);
        break;
}
?>
