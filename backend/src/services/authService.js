const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { User } = require('../models/User');
const { cacheUtils, sessionUtils, rateLimitUtils } = require('../config/redis');
const { sendEmail, sendSMS } = require('../utils/notifications');

class AuthService {
  constructor() {
    this.JWT_SECRET = process.env.JWT_SECRET;
    this.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
    this.JWT_EXPIRE = '15m';
    this.JWT_REFRESH_EXPIRE = '7d';
    this.OTP_EXPIRE = 10; // 10 minutes
    this.MAX_LOGIN_ATTEMPTS = 5;
    this.LOCK_TIME = 15 * 60 * 1000; // 15 minutes
  }

  // Generate JWT tokens with refresh token rotation
  generateTokens(userId, deviceId = null) {
    const payload = {
      id: userId,
      type: 'access',
      iat: Math.floor(Date.now() / 1000)
    };

    const refreshPayload = {
      id: userId,
      type: 'refresh',
      deviceId: deviceId,
      iat: Math.floor(Date.now() / 1000)
    };

    const accessToken = jwt.sign(payload, this.JWT_SECRET, {
      expiresIn: this.JWT_EXPIRE,
      issuer: 'suwidha-api',
      audience: 'suwidha-users'
    });

    const refreshToken = jwt.sign(refreshPayload, this.JWT_REFRESH_SECRET, {
      expiresIn: this.JWT_REFRESH_EXPIRE,
      issuer: 'suwidha-api',
      audience: 'suwidha-users'
    });

    return { accessToken, refreshToken };
  }

  // Verify JWT token with comprehensive validation
  async verifyToken(token, tokenType = 'access') {
    try {
      const secret = tokenType === 'access' ? this.JWT_SECRET : this.JWT_REFRESH_SECRET;
      const decoded = jwt.verify(token, secret, {
        issuer: 'suwidha-api',
        audience: 'suwidha-users'
      });

      // Check if token is blacklisted
      const isBlacklisted = await cacheUtils.get(`blacklist:${token}`);
      if (isBlacklisted) {
        throw new Error('Token has been revoked');
      }

      return decoded;
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('Token has expired');
      } else if (error.name === 'JsonWebTokenError') {
        throw new Error('Invalid token');
      }
      throw error;
    }
  }

  // User registration with comprehensive validation
  async register(userData) {
    const { username, email, password, phone, firstName, lastName } = userData;

    // Check rate limiting for registration
    const rateLimit = await rateLimitUtils.checkRateLimit(`register:${email}`, 3, 3600); // 3 attempts per hour
    if (rateLimit.limited) {
      throw new Error('Too many registration attempts. Please try again later.');
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [
        { email: email.toLowerCase() },
        { username: username },
        { phone: phone }
      ]
    });

    if (existingUser) {
      if (existingUser.email === email.toLowerCase()) {
        throw new Error('Email already registered');
      }
      if (existingUser.username === username) {
        throw new Error('Username already taken');
      }
      if (existingUser.phone === phone) {
        throw new Error('Phone number already registered');
      }
    }

    // Create new user
    const user = new User({
      username,
      email: email.toLowerCase(),
      phone,
      firstName,
      lastName,
      password, // Will be hashed by pre-save middleware
      isEmailVerified: false,
      isPhoneVerified: false
    });

    await user.save();

    // Generate email verification token
    const emailToken = this.generateVerificationToken();
    user.emailVerificationToken = emailToken;
    user.emailVerificationExpires = new Date(Date.now() + this.OTP_EXPIRE * 60 * 1000);
    await user.save();

    // Send verification email
    await sendEmail({
      to: email,
      subject: 'Verify your Suwidha account',
      template: 'email-verification',
      data: {
        name: `${firstName} ${lastName}`,
        verificationLink: `${process.env.FRONTEND_URL}/verify-email?token=${emailToken}`
      }
    });

    // Cache user data for quick access
    await cacheUtils.set(`user:${user._id}`, user.toJSON(), 3600);

    return {
      success: true,
      message: 'Registration successful. Please check your email for verification.',
      userId: user._id
    };
  }

  // Login with comprehensive security checks
  async login(credentials, deviceId = null, ipAddress = null) {
    const { email, password, rememberMe = false } = credentials;

    // Check rate limiting for login attempts
    const rateLimit = await rateLimitUtils.checkRateLimit(`login:${ipAddress}`, 5, 900); // 5 attempts per 15 minutes
    if (rateLimit.limited) {
      throw new Error('Too many login attempts. Please try again later.');
    }

    // Find user
    const user = await User.findByEmailOrUsername(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Check account status
    if (user.status === 'suspended') {
      throw new Error('Account suspended. Please contact support.');
    }
    if (user.status === 'deleted') {
      throw new Error('Account deleted. Please register again.');
    }

    // Check if account is locked
    if (user.isLocked) {
      throw new Error(`Account locked. Try again after ${new Date(user.lockUntil).toLocaleString()}`);
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      // Increment login attempts
      user.loginAttempts += 1;
      
      // Lock account after max attempts
      if (user.loginAttempts >= this.MAX_LOGIN_ATTEMPTS) {
        user.lockUntil = new Date(Date.now() + this.LOCK_TIME);
      }
      
      await user.save();
      throw new Error('Invalid credentials');
    }

    // Reset login attempts on successful login
    user.loginAttempts = 0;
    user.lockUntil = null;
    user.lastLogin = new Date();

    // Add device to user's devices
    if (deviceId) {
      const existingDevice = user.devices.find(device => device.deviceId === deviceId);
      if (existingDevice) {
        existingDevice.lastUsed = new Date();
        existingDevice.isActive = true;
        existingDevice.ipAddress = ipAddress;
      } else {
        user.devices.push({
          deviceId,
          deviceType: this.detectDeviceType(ipAddress),
          ipAddress,
          lastUsed: new Date(),
          isActive: true
        });
      }
    }

    await user.save();

    // Generate tokens
    const { accessToken, refreshToken } = this.generateTokens(user._id, deviceId);

    // Create session
    const sessionId = this.generateSessionId();
    await sessionUtils.setSession(sessionId, {
      userId: user._id,
      deviceId,
      ipAddress,
      loginTime: new Date(),
      lastActivity: new Date()
    }, rememberMe ? 86400 * 30 : 86400); // 30 days if remember me, otherwise 1 day

    // Cache user session
    await cacheUtils.set(`session:${sessionId}`, {
      userId: user._id,
      deviceId,
      isActive: true
    }, 86400);

    return {
      success: true,
      user: user.toJSON(),
      accessToken,
      refreshToken,
      sessionId,
      expiresIn: this.JWT_EXPIRE
    };
  }

  // Send email OTP
  async sendEmailOTP(email) {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new Error('Email not found');
    }

    // Check rate limiting for OTP
    const rateLimit = await rateLimitUtils.checkRateLimit(`otp:${email}`, 3, 300); // 3 attempts per 5 minutes
    if (rateLimit.limited) {
      throw new Error('Too many OTP requests. Please try again later.');
    }

    const otp = this.generateOTP();
    const emailToken = this.generateVerificationToken();

    user.emailVerificationToken = emailToken;
    user.emailVerificationExpires = new Date(Date.now() + this.OTP_EXPIRE * 60 * 1000);
    await user.save();

    // Cache OTP for verification
    await cacheUtils.set(`otp:${email}`, otp, this.OTP_EXPIRE * 60);

    await sendEmail({
      to: email,
      subject: 'Your Suwidha OTP Code',
      template: 'otp-email',
      data: {
        name: user.fullName,
        otp,
        expiresIn: this.OTP_EXPIRE
      }
    });

    return { success: true, message: 'OTP sent to your email' };
  }

  // Send mobile OTP
  async sendMobileOTP(phone) {
    const user = await User.findOne({ phone });
    if (!user) {
      throw new Error('Phone number not found');
    }

    // Check rate limiting for OTP
    const rateLimit = await rateLimitUtils.checkRateLimit(`otp:${phone}`, 3, 300);
    if (rateLimit.limited) {
      throw new Error('Too many OTP requests. Please try again later.');
    }

    const otp = this.generateOTP();
    const mobileToken = this.generateVerificationToken();

    user.phoneVerificationToken = mobileToken;
    user.phoneVerificationExpires = new Date(Date.now() + this.OTP_EXPIRE * 60 * 1000);
    await user.save();

    // Cache OTP for verification
    await cacheUtils.set(`otp:${phone}`, otp, this.OTP_EXPIRE * 60);

    await sendSMS({
      to: phone,
      message: `Your Suwidha OTP code is: ${otp}. Valid for ${this.OTP_EXPIRE} minutes.`
    });

    return { success: true, message: 'OTP sent to your phone' };
  }

  // Verify email OTP
  async verifyEmailOTP(email, otp) {
    const cachedOTP = await cacheUtils.get(`otp:${email}`);
    if (!cachedOTP) {
      throw new Error('OTP expired or invalid');
    }

    if (cachedOTP !== otp) {
      throw new Error('Invalid OTP');
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new Error('User not found');
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = null;
    user.emailVerificationExpires = null;
    await user.save();

    // Clear OTP from cache
    await cacheUtils.del(`otp:${email}`);

    // Update cached user data
    await cacheUtils.set(`user:${user._id}`, user.toJSON(), 3600);

    return { success: true, message: 'Email verified successfully' };
  }

  // Verify mobile OTP
  async verifyMobileOTP(phone, otp) {
    const cachedOTP = await cacheUtils.get(`otp:${phone}`);
    if (!cachedOTP) {
      throw new Error('OTP expired or invalid');
    }

    if (cachedOTP !== otp) {
      throw new Error('Invalid OTP');
    }

    const user = await User.findOne({ phone });
    if (!user) {
      throw new Error('User not found');
    }

    user.isPhoneVerified = true;
    user.phoneVerificationToken = null;
    user.phoneVerificationExpires = null;
    await user.save();

    // Clear OTP from cache
    await cacheUtils.del(`otp:${phone}`);

    // Update cached user data
    await cacheUtils.set(`user:${user._id}`, user.toJSON(), 3600);

    return { success: true, message: 'Phone verified successfully' };
  }

  // Refresh token rotation
  async refreshToken(refreshToken, deviceId = null) {
    try {
      const decoded = await this.verifyToken(refreshToken, 'refresh');
      
      // Check if refresh token is blacklisted
      const isBlacklisted = await cacheUtils.get(`blacklist:${refreshToken}`);
      if (isBlacklisted) {
        throw new Error('Refresh token has been revoked');
      }

      const user = await User.findById(decoded.id);
      if (!user || user.status !== 'active') {
        throw new Error('User not found or inactive');
      }

      // Generate new tokens
      const { accessToken, refreshToken: newRefreshToken } = this.generateTokens(user._id, deviceId);

      // Blacklist old refresh token
      await cacheUtils.set(`blacklist:${refreshToken}`, true, 604800); // 7 days

      return {
        success: true,
        accessToken,
        refreshToken: newRefreshToken
      };
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }

  // Logout from all devices
  async logoutFromAllDevices(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Blacklist all user sessions
    const sessions = await cacheUtils.mget(
      user.devices.map(device => `session:${device.deviceId}`)
    );

    for (const session of sessions) {
      if (session) {
        await cacheUtils.set(`blacklist:${session.accessToken}`, true, 604800);
        await cacheUtils.set(`blacklist:${session.refreshToken}`, true, 604800);
      }
    }

    // Deactivate all devices
    user.devices.forEach(device => {
      device.isActive = false;
    });

    await user.save();

    return { success: true, message: 'Logged out from all devices' };
  }

  // Logout from specific device
  async logoutFromDevice(userId, deviceId) {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const device = user.devices.find(device => device.deviceId === deviceId);
    if (!device) {
      throw new Error('Device not found');
    }

    // Deactivate device
    device.isActive = false;

    // Remove session
    await sessionUtils.deleteSession(deviceId);

    await user.save();

    return { success: true, message: 'Logged out from device' };
  }

  // Forgot password
  async forgotPassword(email) {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new Error('Email not found');
    }

    // Check rate limiting
    const rateLimit = await rateLimitUtils.checkRateLimit(`reset:${email}`, 3, 3600); // 3 attempts per hour
    if (rateLimit.limited) {
      throw new Error('Too many password reset requests. Please try again later.');
    }

    const resetToken = this.generateVerificationToken();
    user.passwordResetToken = resetToken;
    user.passwordResetExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    await sendEmail({
      to: email,
      subject: 'Reset your Suwidha password',
      template: 'password-reset',
      data: {
        name: user.fullName,
        resetLink: `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`
      }
    });

    return { success: true, message: 'Password reset link sent to your email' };
  }

  // Reset password with OTP
  async resetPasswordWithOTP(email, otp, newPassword) {
    const cachedOTP = await cacheUtils.get(`otp:${email}`);
    if (!cachedOTP) {
      throw new Error('OTP expired or invalid');
    }

    if (cachedOTP !== otp) {
      throw new Error('Invalid OTP');
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new Error('User not found');
    }

    user.password = newPassword; // Will be hashed by pre-save middleware
    user.passwordResetToken = null;
    user.passwordResetExpires = null;
    await user.save();

    // Clear OTP from cache
    await cacheUtils.del(`otp:${email}`);

    // Update cached user data
    await cacheUtils.set(`user:${user._id}`, user.toJSON(), 3600);

    return { success: true, message: 'Password reset successfully' };
  }

  // Utility methods
  generateVerificationToken() {
    return crypto.randomBytes(32).toString('hex');
  }

  generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  generateSessionId() {
    return crypto.randomBytes(32).toString('hex');
  }

  detectDeviceType(ipAddress) {
    // Simple device detection based on IP patterns
    // In production, use user-agent parsing library
    return 'web'; // Default to web
  }
}

module.exports = new AuthService();
