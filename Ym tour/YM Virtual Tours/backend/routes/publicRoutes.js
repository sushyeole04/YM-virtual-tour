const express = require('express');
const router = express.Router();
const { getPublishedBlogs } = require('../controllers/blogController');
const { getApprovedTestimonials } = require('../controllers/testimonialController');
const { getActiveHighlights, getHighlightsByCategory } = require('../controllers/highlightController');

// Public routes - no authentication required
router.get('/blogs', getPublishedBlogs);
router.get('/testimonials', getApprovedTestimonials);
router.get('/highlights', getActiveHighlights);
router.get('/highlights/category/:category', getHighlightsByCategory);

module.exports = router;
