const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validator');
const { protect, adminOnly } = require('../middleware/auth');
const {
  getAllTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  approveTestimonial
} = require('../controllers/testimonialController');

// Validation rules
const testimonialValidation = [
  body('studentName')
    .trim()
    .notEmpty()
    .withMessage('Student name is required')
    .isLength({ max: 100 })
    .withMessage('Name cannot exceed 100 characters'),
  body('program')
    .trim()
    .notEmpty()
    .withMessage('Program is required'),
  body('graduationYear')
    .isInt({ min: 1900, max: 2100 })
    .withMessage('Please provide a valid graduation year'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Testimonial content is required')
    .isLength({ max: 1000 })
    .withMessage('Content cannot exceed 1000 characters'),
  body('rating')
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  validate
];

// Admin routes
router.get('/', protect, adminOnly, getAllTestimonials);
router.post('/', protect, adminOnly, testimonialValidation, createTestimonial);
router.get('/:id', protect, adminOnly, getTestimonial);
router.put('/:id', protect, adminOnly, updateTestimonial);
router.delete('/:id', protect, adminOnly, deleteTestimonial);
router.patch('/:id/approve', protect, adminOnly, approveTestimonial);

module.exports = router;
