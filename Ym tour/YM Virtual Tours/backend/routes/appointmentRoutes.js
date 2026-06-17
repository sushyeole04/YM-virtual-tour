const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validator');
const { protect, adminOnly } = require('../middleware/auth');
const {
  createAppointment,
  getAppointments,
  getAppointment,
  updateAppointment,
  deleteAppointment,
  getAppointmentStats
} = require('../controllers/appointmentController');

// Validation rules
const appointmentValidation = [
  body('visitorName')
    .trim()
    .notEmpty()
    .withMessage('Visitor name is required')
    .isLength({ max: 100 })
    .withMessage('Name cannot exceed 100 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[\d\s\-\+\(\)]+$/)
    .withMessage('Please provide a valid phone number'),
  body('preferredDate')
    .isISO8601()
    .withMessage('Please provide a valid date')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('Preferred date must be in the future');
      }
      return true;
    }),
  body('preferredTime')
    .notEmpty()
    .withMessage('Preferred time is required'),
  body('tourType')
    .notEmpty()
    .withMessage('Tour type is required'),
  validate
];

// Public routes
router.post('/', appointmentValidation, createAppointment);

// Protected routes
router.get('/stats', protect, adminOnly, getAppointmentStats);
router.get('/', protect, getAppointments);
router.get('/:id', protect, getAppointment);
router.put('/:id', protect, adminOnly, updateAppointment);
router.delete('/:id', protect, deleteAppointment);

module.exports = router;
