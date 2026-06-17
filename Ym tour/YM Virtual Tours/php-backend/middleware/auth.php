<?php
require_once '../utils/JWT.php';

class AuthMiddleware {
    
    // Verify JWT token and authenticate user
    public static function authenticate() {
        $token = JWT::getBearerToken();
        
        if (!$token) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'No token provided'
            ]);
            exit();
        }
        
        $decoded = JWT::decode($token);
        
        if (!$decoded) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'Invalid or expired token'
            ]);
            exit();
        }
        
        return $decoded;
    }
    
    // Check if user is admin
    public static function isAdmin($user) {
        if (!isset($user['role']) || $user['role'] !== 'admin') {
            http_response_code(403);
            echo json_encode([
                'success' => false,
                'message' => 'Access denied. Admin privileges required.'
            ]);
            exit();
        }
        
        return true;
    }
    
    // Optional authentication (doesn't exit if no token)
    public static function optionalAuth() {
        $token = JWT::getBearerToken();
        
        if (!$token) {
            return null;
        }
        
        $decoded = JWT::decode($token);
        
        return $decoded ? $decoded : null;
    }
}
?>
