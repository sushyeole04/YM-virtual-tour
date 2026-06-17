const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { protect, adminOnly } = require('../middleware/auth');

// Public routes (no authentication required)
router.post('/track', analyticsController.trackEvent);
router.post('/chatbot', analyticsController.trackChatbot);

// Protected routes (authentication required)
router.use(protect);

router.get('/progress', analyticsController.getUserProgress);
router.post('/progress', analyticsController.saveTourProgress);
router.post('/bookmark', analyticsController.bookmarkLocation);
router.delete('/bookmark/:locationId', analyticsController.removeBookmark);

// Admin only routes
router.get('/dashboard', adminOnly, analyticsController.getDashboardStats);
router.get('/queries', adminOnly, analyticsController.getPopularQueries);

module.exports = router;
