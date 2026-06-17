const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validator');
const { protect, adminOnly } = require('../middleware/auth');
const {
  getAllHighlights,
  getHighlight,
  createHighlight,
  updateHighlight,
  deleteHighlight
} = require('../controllers/highlightController');

// Validation rules
const highlightValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 150 })
    .withMessage('Title cannot exceed 150 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn([
      'academic-facilities',
      'residential-halls',
      'sports-facilities',
      'libraries',
      'laboratories',
      'auditoriums',
      'cafeterias',
      'recreational-areas',
      'other'
    ])
    .withMessage('Invalid category'),
  validate
];

// Admin routes
router.get('/', protect, adminOnly, getAllHighlights);
router.post('/', protect, adminOnly, highlightValidation, createHighlight);
router.get('/:id', getHighlight);
router.put('/:id', protect, adminOnly, updateHighlight);
router.delete('/:id', protect, adminOnly, deleteHighlight);

module.exports = router;
