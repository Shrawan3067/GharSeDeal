const nodemailer = require('nodemailer');
const twilio = require('twilio');

// Production-grade notification service
class NotificationService {
  constructor() {
    this.emailTransporter = null;
    this.smsClient = null;
    this.sendEmail = this.sendEmail.bind(this);
    this.sendSMS = this.sendSMS.bind(this);
    this.initEmailService();
    this.initSMSService();
  }

  // Initialize email service
  initEmailService() {
    try {
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.warn('⚠️ SMTP_USER and SMTP_PASS credentials not set. Email service running in console mock mode.');
        return;
      }

      this.emailTransporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: process.env.SMTP_PORT || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        },
        pool: true,
        maxConnections: 5,
        maxMessages: 100,
        rateDelta: 1000, // 1000ms between messages
        rateLimit: 10 // 10 messages per second
      });

      console.log('✅ Email service initialized');
    } catch (error) {
      console.error('❌ Failed to initialize email service:', error);
    }
  }

  // Initialize SMS service
  initSMSService() {
    try {
      if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
        console.warn('⚠️ TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN not set. SMS service running in console mock mode.');
        return;
      }

      this.smsClient = twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );

      console.log('✅ SMS service initialized');
    } catch (error) {
      console.error('❌ Failed to initialize SMS service:', error);
    }
  }

  // Send email notification
  async sendEmail(options) {
    try {
      const { to, subject, template, data = {} } = options;

      if (!this.emailTransporter) {
        console.log('\n=================== 📨 MOCK EMAIL ===================');
        console.log(`To:      ${to}`);
        console.log(`Subject: ${subject || 'Verification / Alert'}`);
        console.log(`Template: ${template}`);
        console.log('-----------------------------------------------------');
        if (data.verificationLink) console.log(`LINK: ${data.verificationLink}`);
        if (data.otp) console.log(`OTP CODE: ${data.otp}`);
        console.log('=====================================================\n');
        return { success: true, messageId: 'mock-email-' + Date.now() };
      }

      const emailTemplates = {
        'email-verification': {
          subject: 'Verify your Suwidha account',
          html: this.generateEmailVerificationTemplate(data),
          text: `Hello ${data.name},\n\nPlease verify your email by clicking the link below:\n\n${data.verificationLink}\n\nThis link will expire in 10 minutes.\n\nThank you,\nSuwidha Team`
        },
        'password-reset': {
          subject: 'Reset your Suwidha password',
          html: this.generatePasswordResetTemplate(data),
          text: `Hello ${data.name},\n\nYou requested to reset your password. Click the link below to reset it:\n\n${data.resetLink}\n\nThis link will expire in 1 hour.\n\nIf you didn't request this, please ignore this email.\n\nThank you,\nSuwidha Team`
        },
        'welcome': {
          subject: 'Welcome to Suwidha!',
          html: this.generateWelcomeTemplate(data),
          text: `Welcome to Suwidha, ${data.name}!\n\nYour account has been successfully created.\n\nThank you for joining our community.\n\nBest regards,\nSuwidha Team`
        },
        'listing-approved': {
          subject: 'Your listing has been approved!',
          html: this.generateListingApprovedTemplate(data),
          text: `Congratulations ${data.sellerName}!\n\nYour listing "${data.listingTitle}" has been approved and is now live.\n\nYou can view it here: ${data.listingUrl}\n\nBest regards,\nSuwidha Team`
        },
        'offer-received': {
          subject: 'New offer on your listing',
          html: this.generateOfferReceivedTemplate(data),
          text: `Hi ${data.sellerName}!\n\nYou have received a new offer of $${data.offerAmount} for your listing "${data.listingTitle}".\n\nOffer from: ${data.buyerName}\n\nView details in your dashboard.\n\nBest regards,\nSuwidha Team`
        },
        'message-notification': {
          subject: `New message from ${data.senderName}`,
          html: this.generateMessageNotificationTemplate(data),
          text: `Hi ${data.recipientName}!\n\nYou have a new message from ${data.senderName}.\n\n"${data.messagePreview}"\n\nCheck your Suwidha inbox.\n\nBest regards,\nSuwidha Team`
        }
      };

      const selectedTemplate = emailTemplates[template] || emailTemplates['welcome'];
      
      const mailOptions = {
        from: process.env.SMTP_FROM || 'noreply@suwidha.com',
        to,
        subject: selectedTemplate.subject,
        html: selectedTemplate.html,
        text: selectedTemplate.text,
        headers: {
          'X-Priority': '1',
          'X-Mailgun-Campaign': 'suwidha-notifications'
        }
      };

      const result = await this.emailTransporter.sendMail(mailOptions);
      
      console.log('📧 Email sent successfully:', {
        to,
        subject,
        messageId: result.messageId
      });

      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('❌ Failed to send email:', error);
      throw error;
    }
  }

  // Send SMS notification
  async sendSMS(options) {
    try {
      const { to, message } = options;

      if (!this.smsClient) {
        console.log('\n=================== 📱 MOCK SMS ===================');
        console.log(`To:      ${to}`);
        console.log(`Message: ${message}`);
        console.log('===================================================\n');
        return { success: true, sid: 'mock-sms-' + Date.now() };
      }

      const result = await this.smsClient.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: to
      });

      console.log('📱 SMS sent successfully:', {
        to,
        sid: result.sid
      });

      return { success: true, sid: result.sid };
    } catch (error) {
      console.error('❌ Failed to send SMS:', error);
      throw error;
    }
  }

  // Send bulk emails
  async sendBulkEmails(options) {
    try {
      const { emails, template, data = {} } = options;

      const emailTemplates = {
        'bulk-notification': {
          subject: options.subject || 'Suwidha Updates',
          html: this.generateBulkNotificationTemplate(data),
          text: `Hello!\\n\\n${data.message}\\n\\nBest regards,\\nSuwidha Team`
        }
      };

      const selectedTemplate = emailTemplates[template] || emailTemplates['bulk-notification'];

      const mailOptions = emails.map(email => ({
        from: process.env.SMTP_FROM || 'noreply@suwidha.com',
        to: email,
        subject: template.subject,
        html: template.html,
        text: template.text,
        headers: {
          'X-Priority': '1',
          'X-Mailgun-Campaign': 'suwidha-bulk'
        }
      }));

      const results = await Promise.all(
        mailOptions.map(options => this.emailTransporter.sendMail(options))
      );

      console.log('📧 Bulk emails sent successfully:', results.length);

      return { success: true, sent: results.length };
    } catch (error) {
      console.error('❌ Failed to send bulk emails:', error);
      throw error;
    }
  }

  // Email template generators
  generateEmailVerificationTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Verify your Suwidha account</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
          .header { background: #0481ff; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9fafb; }
          .button { display: inline-block; padding: 12px 24px; background: #0481ff; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Suwidha</h1>
        </div>
        <div class="content">
          <h2>Hello ${data.name}!</h2>
          <p>Please verify your email address to complete your registration.</p>
          <a href="${data.verificationLink}" class="button">Verify Email</a>
          <p>This verification link will expire in 10 minutes.</p>
          <p>If you didn't create an account, please ignore this email.</p>
        </div>
        <div class="footer">
          <p>&copy; 2024 Suwidha. All rights reserved.</p>
        </div>
      </body>
      </html>
    `;
  }

  generatePasswordResetTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Reset your Suwidha password</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
          .header { background: #dc3545; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9fafb; }
          .button { display: inline-block; padding: 12px 24px; background: #dc3545; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Password Reset</h1>
        </div>
        <div class="content">
          <h2>Hello ${data.name}!</h2>
          <p>You requested to reset your password.</p>
          <a href="${data.resetLink}" class="button">Reset Password</a>
          <p>This link will expire in 1 hour.</p>
          <p>If you didn't request this, please ignore this email.</p>
        </div>
        <div class="footer">
          <p>&copy; 2024 Suwidha. All rights reserved.</p>
        </div>
      </body>
      </html>
    `;
  }

  generateWelcomeTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Suwidha!</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
          .header { background: #0481ff; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9fafb; }
          .button { display: inline-block; padding: 12px 24px; background: #0481ff; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Welcome to Suwidha! 🎉</h1>
        </div>
        <div class="content">
          <h2>Hello ${data.name}!</h2>
          <p>Your account has been successfully created.</p>
          <p>Thank you for joining our community. We're excited to have you on board!</p>
          <a href="${data.dashboardUrl}" class="button">Go to Dashboard</a>
        </div>
        <div class="footer">
          <p>&copy; 2024 Suwidha. All rights reserved.</p>
        </div>
      </body>
      </html>
    `;
  }

  generateListingApprovedTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Listing Approved! 🎉</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
          .header { background: #10b981; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9fafb; }
          .button { display: inline-block; padding: 12px 24px; background: #10b981; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Great News! 🎉</h1>
        </div>
        <div class="content">
          <h2>Congratulations ${data.sellerName}!</h2>
          <p>Your listing "<strong>${data.listingTitle}</strong>" has been approved and is now live on Suwidha.</p>
          <p>Start receiving messages and offers from potential buyers.</p>
          <a href="${data.listingUrl}" class="button">View Listing</a>
        </div>
        <div class="footer">
          <p>&copy; 2024 Suwidha. All rights reserved.</p>
        </div>
      </body>
      </html>
    `;
  }

  generateOfferReceivedTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Offer Received! 💰</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
          .header { background: #f59e0b; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9fafb; }
          .offer-box { background: #fff3cd; padding: 15px; border-radius: 5px; margin: 10px 0; }
          .amount { font-size: 24px; font-weight: bold; color: #f59e0b; }
          .button { display: inline-block; padding: 12px 24px; background: #f59e0b; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>New Offer! 💰</h1>
        </div>
        <div class="content">
          <h2>Hi ${data.sellerName}!</h2>
          <p>You have received a new offer on your listing.</p>
          <div class="offer-box">
            <div class="amount">$${data.offerAmount}</div>
            <div class="from">From: ${data.buyerName}</div>
          </div>
          <p><strong>Message:</strong> ${data.message}</p>
          <a href="${data.dashboardUrl}" class="button">View in Dashboard</a>
        </div>
        <div class="footer">
          <p>&copy; 2024 Suwidha. All rights reserved.</p>
        </div>
      </body>
      </html>
    `;
  }

  generateMessageNotificationTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Message! 💬</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
          .header { background: #0481ff; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9fafb; }
          .message-box { background: #e3f2fd; padding: 15px; border-radius: 5px; margin: 10px 0; }
          .button { display: inline-block; padding: 12px 24px; background: #0481ff; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>New Message! 💬</h1>
        </div>
        <div class="content">
          <h2>Hi ${data.recipientName}!</h2>
          <div class="message-box">
            <p><strong>From:</strong> ${data.senderName}</p>
            <p><strong>Message:</strong> ${data.messagePreview}</p>
          </div>
          <a href="${data.dashboardUrl}" class="button">View in Suwidha</a>
        </div>
        <div class="footer">
          <p>&copy; 2024 Suwidha. All rights reserved.</p>
        </div>
      </body>
      </html>
    `;
  }

  generateBulkNotificationTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Suwidha Updates</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
          .header { background: #0481ff; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9fafb; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Suwidha</h1>
        </div>
        <div class="content">
          <h2>${data.title || 'Important Update'}</h2>
          <p>${data.message}</p>
          <a href="${data.dashboardUrl}" class="button">View Dashboard</a>
        </div>
        <div class="footer">
          <p>&copy; 2024 Suwidha. All rights reserved.</p>
        </div>
      </body>
      </html>
    `;
  }
}

module.exports = new NotificationService();
