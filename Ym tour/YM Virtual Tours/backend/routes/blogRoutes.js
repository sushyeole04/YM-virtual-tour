const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validator');
const { protect, adminOnly } = require('../middleware/auth');
const {
  getAllBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog
} = require('../controllers/blogController');

// Validation rules
const blogValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Blog title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Blog content is required'),
  body('category')
    .optional()
    .isIn(['campus-life', 'academics', 'events', 'student-stories', 'announcements', 'news'])
    .withMessage('Invalid category'),
  validate
];

// Admin routes
router.get('/', protect, adminOnly, getAllBlogs);
router.post('/', protect, adminOnly, blogValidation, createBlog);
router.put('/:id', protect, adminOnly, updateBlog);
router.delete('/:id', protect, adminOnly, deleteBlog);

// Public route
router.get('/:identifier', getBlog);

module.exports = router;
