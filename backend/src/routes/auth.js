const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticateToken } = require('../middleware/auth');
const authMiddleware = authenticateToken;
const rateLimitMiddleware = require('../middleware/rateLimiter');
const AuthService = require('../services/authService');
const User = require('../models/User');
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

// Registration endpoint with comprehensive validation
router.post('/register',
  rateLimitMiddleware.register,
  (req, res, next) => {
    if (req.body.phone && !req.body.email) {
      const cleanPhone = req.body.phone.replace(/[^0-9]/g, '');
      req.body.username = req.body.username || `user_${cleanPhone}`;
      req.body.email = req.body.email || `user_${cleanPhone}@gharsedeal.com`;
      if (req.body.name) {
        const parts = req.body.name.trim().split(/\s+/);
        req.body.firstName = req.body.firstName || parts[0] || 'User';
        req.body.lastName = req.body.lastName || parts.slice(1).join(' ') || '.';
      } else {
        req.body.firstName = req.body.firstName || 'User';
        req.body.lastName = req.body.lastName || 'Account';
      }
    }
    next();
  },
  [
    body('username')
      .trim()
      .isLength({ min: 3, max: 30 })
      .withMessage('Username must be between 3 and 30 characters'),
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email'),
    body('password')
      .isLength({ min: 8, max: 128 })
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&][^\s]*$/)
      .withMessage('Password must contain at least 8 characters, including uppercase, lowercase, and number'),
    body('firstName')
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage('First name must be between 1 and 50 characters'),
    body('lastName')
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage('Last name must be between 1 and 50 characters'),
    body('phone')
      .optional()
      .matches(/^[\+]?[1-9][\d]{7,15}$/)
      .withMessage('Please provide a valid phone number')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { username, email, password, phone, firstName, lastName } = req.body;

    try {
      const result = await AuthService.register({
        username,
        email,
        password,
        phone,
        firstName,
        lastName
      });

      res.status(201).json({
        success: true,
        message: 'Registration successful. Please check your email for verification.',
        data: {
          userId: result.userId
        }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Login endpoint with device tracking
router.post('/login',
  rateLimitMiddleware.auth,
  (req, res, next) => {
    if (req.body.phone && !req.body.email) {
      req.body.email = req.body.phone;
    } else if (req.body.identifier && !req.body.email) {
      req.body.email = req.body.identifier;
    }
    next();
  },
  [
    body('email')
      .notEmpty()
      .withMessage('Please provide an email or phone number')
      .custom((value) => {
        const isEmail = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value);
        const isPhone = /^[\+]?[1-9][\d]{7,15}$/.test(value.replace(/[^0-9+]/g, ''));
        if (!isEmail && !isPhone) {
          throw new Error('Please enter a valid email or phone number');
        }
        return true;
      }),
    body('password')
      .notEmpty()
      .withMessage('Password is required'),
    body('deviceId')
      .optional()
      .isString()
      .withMessage('Device ID must be a string'),
    body('rememberMe')
      .optional()
      .isBoolean()
      .withMessage('Remember me must be a boolean')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email, password, deviceId, rememberMe } = req.body;
    const ipAddress = req.ip;
    const userAgent = req.get('User-Agent');

    try {
      const result = await AuthService.login({
        email,
        password,
        deviceId,
        ipAddress,
        userAgent,
        rememberMe
      });

      // Set HTTP-only secure cookies
      res.cookie('accessToken', result.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 15 * 60 * 1000, // 15 minutes
        path: '/'
      });

      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        path: '/'
      });

      res.cookie('sessionId', result.sessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000, // 30 days if remember me, otherwise 1 day
        path: '/'
      });

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user: result.user,
          accessToken: result.accessToken,
          refreshToken: result.refreshToken,
          sessionId: result.sessionId,
          expiresIn: result.expiresIn
        }
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Send email OTP
router.post('/send-email-otp',
  rateLimitMiddleware.otp,
  [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email } = req.body;

    try {
      const result = await AuthService.sendEmailOTP(email);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Send mobile OTP
router.post('/send-mobile-otp',
  rateLimitMiddleware.otp,
  [
    body('phone')
      .matches(/^[\+]?[1-9][\d]{7,15}$/)
      .withMessage('Please provide a valid phone number')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { phone } = req.body;

    try {
      const result = await AuthService.sendMobileOTP(phone);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Verify email OTP
router.post('/verify-email-otp',
  [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email'),
    body('otp')
      .isLength({ min: 6, max: 6 })
      .isNumeric()
      .withMessage('OTP must be 6 digits')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email, otp } = req.body;

    try {
      const result = await AuthService.verifyEmailOTP(email, otp);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Verify mobile OTP
router.post('/verify-mobile-otp',
  [
    body('phone')
      .matches(/^[\+]?[1-9][\d]{7,15}$/)
      .withMessage('Please provide a valid phone number'),
    body('otp')
      .isLength({ min: 6, max: 6 })
      .isNumeric()
      .withMessage('OTP must be 6 digits')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { phone, otp } = req.body;

    try {
      const result = await AuthService.verifyMobileOTP(phone, otp);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Refresh token endpoint
router.post('/refresh-token',
  rateLimitMiddleware.auth,
  [
    body('refreshToken')
      .notEmpty()
      .withMessage('Refresh token is required'),
    body('deviceId')
      .optional()
      .isString()
      .withMessage('Device ID must be a string')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { refreshToken, deviceId } = req.body;

    try {
      const result = await AuthService.refreshToken(refreshToken, deviceId);
      
      // Set new access token cookie
      res.cookie('accessToken', result.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 15 * 60 * 1000,
        path: '/'
      });

      // Set new refresh token cookie
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: '/'
      });

      res.status(200).json({
        success: true,
        message: 'Token refreshed successfully',
        data: {
          accessToken: result.accessToken,
          refreshToken: result.refreshToken
        }
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Forgot password endpoint
router.post('/forgot-password',
  rateLimitMiddleware.passwordReset,
  [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email } = req.body;

    try {
      const result = await AuthService.forgotPassword(email);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Reset password with OTP
router.post('/reset-password',
  rateLimitMiddleware.passwordReset,
  [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email'),
    body('otp')
      .isLength({ min: 6, max: 6 })
      .isNumeric()
      .withMessage('OTP must be 6 digits'),
    body('newPassword')
      .isLength({ min: 8, max: 128 })
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&][^\s]*$/)
      .withMessage('Password must contain at least 8 characters, including uppercase, lowercase, and number')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email, otp, newPassword } = req.body;

    try {
      const result = await AuthService.resetPasswordWithOTP(email, otp, newPassword);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Logout from specific device
router.post('/logout-device',
  authMiddleware,
  [
    body('deviceId')
      .notEmpty()
      .withMessage('Device ID is required')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { deviceId } = req.body;
    const userId = req.user.id;

    try {
      const result = await AuthService.logoutFromDevice(userId, deviceId);
      
      // Clear session cookie
      res.clearCookie('sessionId');
      
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Logout from all devices
router.post('/logout-all',
  authMiddleware,
  asyncHandler(async (req, res) => {
    const userId = req.user.id;

    try {
      const result = await AuthService.logoutFromAllDevices(userId);
      
      // Clear all auth cookies
      res.clearCookie('accessToken');
      res.clearCookie('refreshToken');
      res.clearCookie('sessionId');
      
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  })
);

// Get current user profile
router.get('/profile',
  authMiddleware,
  asyncHandler(async (req, res) => {
    try {
      const user = await User.findById(req.user.id)
        .select('-password -passwordResetToken -passwordResetExpires -emailVerificationToken -emailVerificationExpires')
        .populate('devices');

      res.status(200).json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch profile'
      });
    }
  })
);

// Update user profile
router.put('/profile',
  authMiddleware,
  [
    body('firstName')
      .optional()
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage('First name must be between 1 and 50 characters'),
    body('lastName')
      .optional()
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage('Last name must be between 1 and 50 characters'),
    body('bio')
      .optional()
      .trim()
      .isLength({ max: 500 })
      .withMessage('Bio cannot exceed 500 characters'),
    body('preferences.notifications.email')
      .optional()
      .isBoolean()
      .withMessage('Email notification preference must be boolean'),
    body('preferences.notifications.push')
      .optional()
      .isBoolean()
      .withMessage('Push notification preference must be boolean'),
    body('preferences.notifications.sms')
      .optional()
      .isBoolean()
      .withMessage('SMS notification preference must be boolean'),
    body('preferences.language')
      .optional()
      .isIn(['en', 'es', 'fr', 'de', 'it', 'pt'])
      .withMessage('Language must be one of: en, es, fr, de, it, pt'),
    body('preferences.currency')
      .optional()
      .isIn(['USD', 'EUR', 'GBP', 'INR', 'NPR'])
      .withMessage('Currency must be one of: USD, EUR, GBP, INR, NPR')
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const userId = req.user.id;
    const updateData = { ...req.body };

    try {
      const user = await User.findByIdAndUpdate(
        userId,
        updateData,
        { new: true, runValidators: true }
      );

      res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to update profile'
      });
    }
  })
);

module.exports = router;
