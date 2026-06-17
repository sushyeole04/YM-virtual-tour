<?php
require_once '../../config/config.php';
require_once '../../config/database.php';
require_once '../../middleware/auth.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    $database = new Database();
    $db = $database->getConnection();
    
    if ($method === 'GET') {
        // Get visitor statistics
        $days = isset($_GET['days']) ? intval($_GET['days']) : 30;
        $endDate = date('Y-m-d');
        $startDate = date('Y-m-d', strtotime("-$days days"));
        
        // Total visitors
        $query = "SELECT 
                    COUNT(DISTINCT session_id) as totalVisitors,
                    COUNT(DISTINCT DATE(created_at)) as activeDays
                  FROM tour_analytics 
                  WHERE event = 'page_visit' 
                  AND DATE(created_at) BETWEEN :start_date AND :end_date";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':start_date', $startDate);
        $stmt->bindParam(':end_date', $endDate);
        $stmt->execute();
        $totalStats = $stmt->fetch();
        
        // Today's visitors
        $today = date('Y-m-d');
        $query = "SELECT COUNT(DISTINCT session_id) as todayVisitors
                  FROM tour_analytics 
                  WHERE event = 'page_visit' 
                  AND DATE(created_at) = :today";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':today', $today);
        $stmt->execute();
        $todayStats = $stmt->fetch();
        
        // Active users (last 5 minutes)
        $fiveMinutesAgo = date('Y-m-d H:i:s', strtotime('-5 minutes'));
        $query = "SELECT COUNT(DISTINCT session_id) as activeUsers
                  FROM tour_analytics 
                  WHERE created_at >= :five_minutes_ago";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':five_minutes_ago', $fiveMinutesAgo);
        $stmt->execute();
        $activeStats = $stmt->fetch();
        
        // Daily visitor trends
        $query = "SELECT 
                    DATE(created_at) as date,
                    COUNT(DISTINCT session_id) as visitors
                  FROM tour_analytics 
                  WHERE event = 'page_visit'
                  AND DATE(created_at) BETWEEN :start_date AND :end_date
                  GROUP BY DATE(created_at)
                  ORDER BY date ASC";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':start_date', $startDate);
        $stmt->bindParam(':end_date', $endDate);
        $stmt->execute();
        $dailyTrends = $stmt->fetchAll();
        
        // Page visits by page
        $query = "SELECT 
                    JSON_EXTRACT(data, '$.page') as page,
                    COUNT(*) as visits
                  FROM tour_analytics 
                  WHERE event = 'page_visit'
                  AND DATE(created_at) BETWEEN :start_date AND :end_date
                  GROUP BY page
                  ORDER BY visits DESC
                  LIMIT 10";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':start_date', $startDate);
        $stmt->bindParam(':end_date', $endDate);
        $stmt->execute();
        $pageVisits = $stmt->fetchAll();
        
        // Device breakdown
        $query = "SELECT 
                    device,
                    COUNT(DISTINCT session_id) as count
                  FROM tour_analytics 
                  WHERE event = 'page_visit'
                  AND DATE(created_at) BETWEEN :start_date AND :end_date
                  GROUP BY device";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':start_date', $startDate);
        $stmt->bindParam(':end_date', $endDate);
        $stmt->execute();
        $deviceBreakdown = $stmt->fetchAll();
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'data' => [
                'totalVisitors' => intval($totalStats['totalVisitors']),
                'todayVisitors' => intval($todayStats['todayVisitors']),
                'activeUsers' => intval($activeStats['activeUsers']),
                'activeDays' => intval($totalStats['activeDays']),
                'dailyTrends' => $dailyTrends,
                'pageVisits' => $pageVisits,
                'deviceBreakdown' => $deviceBreakdown,
                'period' => [
                    'start' => $startDate,
                    'end' => $endDate,
                    'days' => $days
                ]
            ]
        ]);
        
    } else {
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Method not allowed'
        ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>
