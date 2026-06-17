const User = require('../models/User');
const { AppError } = require('../middleware/errorHandler');
const crypto = require('crypto');
const axios = require('axios');
const querystring = require('querystring');

// In-memory OTP store (replace with Redis/DB in production)
const otpStore = new Map(); // key: email, value: { code, expiresAt }

// @desc    Register new admin user
// @route   POST /api/auth/register
// @access  Public (should be restricted in production)
exports.register = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return next(new AppError('User with this email or username already exists', 400));
    }

    // Create user
    const user = await User.create({
      username,
      email,
      password,
      role: role || 'user'
    });

    // Generate token
    const token = user.generateAuthToken();

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role
        },
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return next(new AppError('Please provide email and password', 400));
    }

    // Find user and include password
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      return next(new AppError('Invalid credentials', 401));
    }

    // Check if user is active
    if (!user.isActive) {
      return next(new AppError('Account is deactivated', 401));
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      return next(new AppError('Invalid credentials', 401));
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = user.generateAuthToken();

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
          lastLogin: user.lastLogin
        },
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Request OTP (email)
// @route   POST /api/auth/otp/request
// @access  Public
exports.requestOtp = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) return next(new AppError('Email is required', 400));

    const code = ('' + Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    otpStore.set(email, { code, expiresAt });

    console.log(`[OTP] ${email}: ${code} (expires in 5m)`);

    res.status(200).json({ success: true, message: 'OTP sent if email exists' });
  } catch (err) {
    next(err);
  }
};

// @desc    Verify OTP and sign in
// @route   POST /api/auth/otp/verify
// @access  Public
exports.verifyOtp = async (req, res, next) => {
  try {
    const { email, code, username } = req.body;
    if (!email || !code) return next(new AppError('Email and code are required', 400));

    const entry = otpStore.get(email);
    if (!entry || entry.code !== code || Date.now() > entry.expiresAt) {
      return next(new AppError('Invalid or expired OTP', 400));
    }

    otpStore.delete(email);

    let user = await User.findOne({ email });
    if (!user) {
      const name = username || email.split('@')[0];
      user = await User.create({
        username: name,
        email,
        password: crypto.randomBytes(12).toString('hex'),
        provider: 'local'
      });
    }

    user.lastLogin = new Date();
    await user.save();

    const token = user.generateAuthToken();
    res.status(200).json({
      success: true,
      message: 'OTP verified',
      data: {
        user: { id: user._id, username: user.username, email: user.email, role: user.role },
        token
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Verify token
// @route   GET /api/auth/verify
// @access  Private
exports.verifyToken = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        user: {
          id: req.user._id,
          username: req.user.username,
          email: req.user.email,
          role: req.user.role
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res, next) => {
  try {
    // In a stateless JWT system, logout is handled client-side
    // Here we can add token to blacklist if needed
    
    res.status(200).json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    
    res.status(200).json({
      success: true,
      data: { user }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const { username, email } = req.body;
    
    const user = await User.findById(req.user._id);
    
    if (username) user.username = username;
    if (email) user.email = email;
    
    await user.save();
    
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: { user }
    });
  } catch (error) {
    next(error);
  }
};

// Minimal generic OAuth 2.0 flow for Google/GitHub
// @route GET /api/auth/oauth/:provider
exports.oauthStart = async (req, res, next) => {
  try {
    const { provider } = req.params;
    const { role } = req.query;
    const baseUrl = process.env.BASE_URL;
    const redirectUri = `${baseUrl}/api/auth/oauth/${provider}/callback`;
    let authUrl = '';

    if (provider === 'google') {
      const params = {
        client_id: process.env.GOOGLE_CLIENT_ID,
        redirect_uri: redirectUri,
        response_type: 'code',
        scope: 'openid email profile',
        access_type: 'offline',
        prompt: 'consent',
        state: role || 'user'
      };
      authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${querystring.stringify(params)}`;
    } else if (provider === 'github') {
      const params = {
        client_id: process.env.GITHUB_CLIENT_ID,
        redirect_uri: redirectUri,
        scope: 'read:user user:email',
        allow_signup: 'true',
        state: role || 'user'
      };
      authUrl = `https://github.com/login/oauth/authorize?${querystring.stringify(params)}`;
    } else if (provider === 'apple') {
      return res.status(400).json({ success: false, message: 'Apple Sign In requires additional setup. See README for APPLE config.' });
    } else {
      return next(new AppError('Unsupported provider', 400));
    }

    return res.redirect(authUrl);
  } catch (err) {
    next(err);
  }
};

// @route GET /api/auth/oauth/:provider/callback
exports.oauthCallback = async (req, res, next) => {
  try {
    const { provider } = req.params;
    const { code, state } = req.query;
    const baseUrl = process.env.BASE_URL;
    const frontendUrl = process.env.FRONTEND_URL;
    const redirectUri = `${baseUrl}/api/auth/oauth/${provider}/callback`;
    const role = state || 'user';

    if (!code) return next(new AppError('Authorization code missing', 400));

    let profile = null;

    if (provider === 'google') {
      const tokenRes = await axios.post('https://oauth2.googleapis.com/token', querystring.stringify({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code'
      }), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

      const idToken = tokenRes.data.id_token;
      const base64 = idToken.split('.')[1];
      const payload = JSON.parse(Buffer.from(base64, 'base64').toString());
      profile = { id: payload.sub, email: payload.email, name: payload.name };
    } else if (provider === 'github') {
      const tokenRes = await axios.post('https://github.com/login/oauth/access_token', {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: redirectUri
      }, { headers: { Accept: 'application/json' } });
      const accessToken = tokenRes.data.access_token;
      const userRes = await axios.get('https://api.github.com/user', { headers: { Authorization: `token ${accessToken}` } });
      const emailsRes = await axios.get('https://api.github.com/user/emails', { headers: { Authorization: `token ${accessToken}` } });
      const primaryEmail = (emailsRes.data.find(e => e.primary && e.verified) || emailsRes.data[0] || {}).email;
      profile = { id: String(userRes.data.id), email: primaryEmail, name: userRes.data.name || userRes.data.login };
    } else {
      return next(new AppError('Unsupported provider', 400));
    }

    if (!profile || !profile.email) {
      return next(new AppError('Unable to retrieve user email from provider', 400));
    }

    let user = await User.findOne({ $or: [ { email: profile.email }, { providerId: profile.id } ] });
    if (!user) {
      user = await User.create({
        username: profile.name || profile.email.split('@')[0],
        email: profile.email,
        password: crypto.randomBytes(12).toString('hex'),
        provider: provider,
        providerId: profile.id,
        role: role === 'admin' ? 'admin' : 'user'
      });
    } else {
      user.provider = provider;
      user.providerId = profile.id;
      if (role === 'admin' && user.role !== 'admin') {
        user.role = 'admin';
      }
    }

    user.lastLogin = new Date();
    await user.save();

    const token = user.generateAuthToken();

    const url = `${frontendUrl}/login.html#token=${token}`;
    return res.redirect(url);
  } catch (err) {
    next(err);
  }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return next(new AppError('Please provide current and new password', 400));
    }
    
    const user = await User.findById(req.user._id).select('+password');
    
    // Verify current password
    const isValid = await user.comparePassword(currentPassword);
    if (!isValid) {
      return next(new AppError('Current password is incorrect', 401));
    }
    
    user.password = newPassword;
    await user.save();
    
    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    next(error);
  }
};
