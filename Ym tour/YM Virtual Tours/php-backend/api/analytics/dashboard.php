<?php
require_once '../../config/config.php';
require_once '../../config/database.php';
require_once '../../middleware/auth.php';

// Authenticate and check admin role
$user = AuthMiddleware::authenticate();
AuthMiddleware::isAdmin($user);

try {
    $database = new Database();
    $db = $database->getConnection();
    
    // Get date range from query params
    $start_date = isset($_GET['startDate']) ? $_GET['startDate'] : date('Y-m-d', strtotime('-30 days'));
    $end_date = isset($_GET['endDate']) ? $_GET['endDate'] : date('Y-m-d');
    
    // Get visitor stats
    $query = "SELECT 
                COUNT(*) as totalVisitors,
                COUNT(DISTINCT session_id) as uniqueVisitors
              FROM tour_analytics 
              WHERE event = 'tour_started' 
              AND DATE(created_at) BETWEEN :start_date AND :end_date";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':start_date', $start_date);
    $stmt->bindParam(':end_date', $end_date);
    $stmt->execute();
    $visitor_stats = $stmt->fetch();
    
    // Get popular locations
    $query = "SELECT 
                location_id as locationId,
                location_name as locationName,
                COUNT(*) as visitCount,
                COUNT(DISTINCT session_id) as uniqueVisitors
              FROM tour_analytics 
              WHERE event = 'location_visited' 
              AND location_id IS NOT NULL
              GROUP BY location_id, location_name
              ORDER BY visitCount DESC
              LIMIT 10";
    $stmt = $db->query($query);
    $popular_locations = $stmt->fetchAll();
    
    // Get average duration
    $query = "SELECT 
                AVG(duration) as avgDuration,
                MAX(duration) as maxDuration,
                MIN(duration) as minDuration
              FROM tour_analytics 
              WHERE event = 'tour_exited' 
              AND duration > 0";
    $stmt = $db->query($query);
    $duration_stats = $stmt->fetch();
    
    // Get apply button clicks
    $query = "SELECT COUNT(*) as count 
              FROM tour_analytics 
              WHERE event = 'apply_button_clicked'
              AND DATE(created_at) BETWEEN :start_date AND :end_date";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':start_date', $start_date);
    $stmt->bindParam(':end_date', $end_date);
    $stmt->execute();
    $apply_clicks = $stmt->fetch()['count'];
    
    // Get chatbot categories
    $query = "SELECT 
                category as _id,
                COUNT(*) as count
              FROM chatbot_interactions 
              GROUP BY category
              ORDER BY count DESC";
    $stmt = $db->query($query);
    $chatbot_categories = $stmt->fetchAll();
    
    // Get chatbot helpfulness
    $query = "SELECT 
                COUNT(*) as total,
                SUM(CASE WHEN was_helpful = 1 THEN 1 ELSE 0 END) as helpful
              FROM chatbot_interactions 
              WHERE was_helpful IS NOT NULL";
    $stmt = $db->query($query);
    $helpfulness = $stmt->fetch();
    $helpfulness['percentage'] = $helpfulness['total'] > 0 
        ? ($helpfulness['helpful'] / $helpfulness['total']) * 100 
        : 0;
    
    // Get daily trends
    $query = "SELECT 
                DATE(created_at) as date,
                COUNT(*) as visitors,
                COUNT(DISTINCT session_id) as uniqueVisitors
              FROM tour_analytics 
              WHERE event = 'tour_started'
              AND DATE(created_at) BETWEEN :start_date AND :end_date
              GROUP BY DATE(created_at)
              ORDER BY date ASC";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':start_date', $start_date);
    $stmt->bindParam(':end_date', $end_date);
    $stmt->execute();
    $daily_trends = $stmt->fetchAll();
    
    // Return response
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'data' => [
            'visitors' => $visitor_stats,
            'popularLocations' => $popular_locations,
            'duration' => $duration_stats,
            'applyClicks' => $apply_clicks,
            'chatbot' => [
                'categories' => $chatbot_categories,
                'helpfulness' => $helpfulness
            ],
            'dailyTrends' => $daily_trends
        ]
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>
