const TourAnalytics = require('../models/TourAnalytics');
const ChatbotInteraction = require('../models/ChatbotInteraction');
const TourProgress = require('../models/TourProgress');

// Track tour event
exports.trackEvent = async (req, res) => {
    try {
        const { event, data, sessionId } = req.body;
        
        if (!event || !sessionId) {
            return res.status(400).json({
                success: false,
                message: 'Event and sessionId are required'
            });
        }
        
        // Get device info from user agent
        const userAgent = req.headers['user-agent'] || '';
        let device = 'unknown';
        if (/mobile/i.test(userAgent)) device = 'mobile';
        else if (/tablet/i.test(userAgent)) device = 'tablet';
        else if (/desktop/i.test(userAgent)) device = 'desktop';
        
        const analyticsData = {
            userId: req.user ? req.user.id : null,
            sessionId,
            event,
            data: data || {},
            locationId: data?.locationId,
            locationName: data?.locationName,
            duration: data?.duration || 0,
            device,
            browser: userAgent.split(' ').pop(),
            ipAddress: req.ip || req.connection.remoteAddress,
            timestamp: new Date()
        };
        
        const analytics = await TourAnalytics.create(analyticsData);
        
        // Update user progress if logged in and location visited
        if (req.user && event === 'location_visited' && data?.locationId) {
            const progress = await TourProgress.getUserProgress(req.user.id);
            await progress.addVisitedLocation(data.locationId, data.locationName);
        }
        
        res.status(201).json({
            success: true,
            data: analytics
        });
    } catch (error) {
        console.error('Track event error:', error);
        res.status(500).json({
            success: false,
            message: 'Error tracking event',
            error: error.message
        });
    }
};

// Track chatbot interaction
exports.trackChatbot = async (req, res) => {
    try {
        const { query, response, sessionId, category } = req.body;
        
        if (!query || !response || !sessionId) {
            return res.status(400).json({
                success: false,
                message: 'Query, response, and sessionId are required'
            });
        }
        
        const interaction = await ChatbotInteraction.create({
            userId: req.user ? req.user.id : null,
            sessionId,
            query,
            response: response.substring(0, 500), // Limit response length
            category: category || 'unknown',
            timestamp: new Date()
        });
        
        res.status(201).json({
            success: true,
            data: interaction
        });
    } catch (error) {
        console.error('Track chatbot error:', error);
        res.status(500).json({
            success: false,
            message: 'Error tracking chatbot interaction',
            error: error.message
        });
    }
};

// Get dashboard statistics (Admin only)
exports.getDashboardStats = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        
        // Get visitor stats
        const visitorStats = await TourAnalytics.getVisitorStats(startDate, endDate);
        
        // Get popular locations
        const popularLocations = await TourAnalytics.getPopularLocations(5);
        
        // Get average duration
        const durationStats = await TourAnalytics.getAverageDuration();
        
        // Get apply button clicks
        const applyClicks = await TourAnalytics.getApplyButtonClicks(startDate, endDate);
        
        // Get chatbot stats
        const chatbotCategories = await ChatbotInteraction.getCategoryDistribution();
        const chatbotHelpfulness = await ChatbotInteraction.getHelpfulnessRating();
        
        // Get daily trends
        const dailyTrends = await TourAnalytics.getDailyTrends(30);
        
        res.status(200).json({
            success: true,
            data: {
                visitors: visitorStats,
                popularLocations,
                duration: durationStats,
                applyClicks,
                chatbot: {
                    categories: chatbotCategories,
                    helpfulness: chatbotHelpfulness
                },
                dailyTrends
            }
        });
    } catch (error) {
        console.error('Get dashboard stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching dashboard statistics',
            error: error.message
        });
    }
};

// Get user tour progress
exports.getUserProgress = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }
        
        const progress = await TourProgress.getUserProgress(req.user.id);
        
        res.status(200).json({
            success: true,
            data: progress
        });
    } catch (error) {
        console.error('Get user progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching user progress',
            error: error.message
        });
    }
};

// Save tour progress
exports.saveTourProgress = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }
        
        const { currentLocation, visitedLocations } = req.body;
        
        let progress = await TourProgress.findOne({ userId: req.user.id });
        
        if (!progress) {
            progress = new TourProgress({ userId: req.user.id });
        }
        
        if (currentLocation) {
            progress.currentLocation = currentLocation;
        }
        
        if (visitedLocations && Array.isArray(visitedLocations)) {
            for (const loc of visitedLocations) {
                await progress.addVisitedLocation(loc.locationId, loc.locationName);
            }
        }
        
        progress.lastVisit = new Date();
        progress.totalVisits += 1;
        
        await progress.save();
        
        res.status(200).json({
            success: true,
            data: progress
        });
    } catch (error) {
        console.error('Save tour progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Error saving tour progress',
            error: error.message
        });
    }
};

// Bookmark location
exports.bookmarkLocation = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }
        
        const { locationId, locationName } = req.body;
        
        if (!locationId || !locationName) {
            return res.status(400).json({
                success: false,
                message: 'Location ID and name are required'
            });
        }
        
        const progress = await TourProgress.getUserProgress(req.user.id);
        await progress.bookmarkLocation(locationId, locationName);
        
        res.status(200).json({
            success: true,
            data: progress
        });
    } catch (error) {
        console.error('Bookmark location error:', error);
        res.status(500).json({
            success: false,
            message: 'Error bookmarking location',
            error: error.message
        });
    }
};

// Remove bookmark
exports.removeBookmark = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }
        
        const { locationId } = req.params;
        
        const progress = await TourProgress.getUserProgress(req.user.id);
        await progress.removeBookmark(locationId);
        
        res.status(200).json({
            success: true,
            data: progress
        });
    } catch (error) {
        console.error('Remove bookmark error:', error);
        res.status(500).json({
            success: false,
            message: 'Error removing bookmark',
            error: error.message
        });
    }
};

// Get popular chatbot queries (Admin only)
exports.getPopularQueries = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const queries = await ChatbotInteraction.getPopularQueries(limit);
        
        res.status(200).json({
            success: true,
            data: queries
        });
    } catch (error) {
        console.error('Get popular queries error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching popular queries',
            error: error.message
        });
    }
};

module.exports = exports;
