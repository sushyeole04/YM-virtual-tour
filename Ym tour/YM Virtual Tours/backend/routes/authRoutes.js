const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validator');
const { protect } = require('../middleware/auth');
const {
  register,
  login,
  verifyToken,
  logout,
  getMe,
  updateProfile,
  changePassword,
  requestOtp,
  verifyOtp,
  oauthStart,
  oauthCallback
} = require('../controllers/authController');

// Validation rules
const registerValidation = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Username must be between 3 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  validate
];

const loginValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  validate
];

// Routes
router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.get('/verify', protect, verifyToken);
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

// OTP routes
router.post('/otp/request', requestOtp);
router.post('/otp/verify', verifyOtp);

// OAuth routes (Google/GitHub/Apple)
router.get('/oauth/:provider', oauthStart); // e.g., /oauth/google
router.get('/oauth/:provider/callback', oauthCallback);

module.exports = router;
