const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();

const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'production' ? 200 : 5000,
  message: 'Too many requests from this IP, please try again later.',
});

// Middleware
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost',
  'https://www.kosmicowellness.com',
  'https://kosmicowellness.com',
  'https://api.kosmicowellness.com',
];
if (process.env.CLIENT_URL && !allowedOrigins.includes(process.env.CLIENT_URL)) {
  allowedOrigins.push(process.env.CLIENT_URL);
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow mobile apps, postman, server-to-server or listed origins
      if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
        callback(null, true);
      } else {
        callback(null, true); // Permissive for mobile clients
      }
    },
    credentials: true,
  })
);

const path = require('path');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
const profilesDir = path.join(uploadsDir, 'profiles');
if (!require('fs').existsSync(uploadsDir)) {
  require('fs').mkdirSync(uploadsDir, { recursive: true });
}
if (!require('fs').existsSync(profilesDir)) {
  require('fs').mkdirSync(profilesDir, { recursive: true });
}

// Serve uploaded static files publicly for Mobile App & Web
app.use('/uploads', express.static(uploadsDir));

// Google Search Console Site Verification
app.get('/google3186bca57d82adf5.html', (req, res) => {
  res.type('text/html').send('google-site-verification: google3186bca57d82adf5.html');
});

app.use('/api', limiter);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  express.json({
    limit: '25mb',
    verify: (req, res, buf) => {
      req.rawBody = buf;
    },
  })
);
app.use(express.urlencoded({ extended: true, limit: '25mb' }));
app.use(cookieParser());

// Import Routers (Strictly mapped to Documented Mobile App APIs)
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const authRoutes = require('./routes/authRoutes');
const orderActionRoutes = require('./routes/orderActionRoutes');
const refundRoutes = require('./routes/refundRoutes');
const returnRoutes = require('./routes/returnRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const addressRoutes = require('./routes/addressRoutes');
const couponRoutes = require('./routes/couponRoutes');
const postRoutes = require('./routes/postRoutes');
const emergencyRoutes = require('./routes/emergencyRoutes');
const glucoRoutes = require('./routes/glucoRoutes');
const systemRoutes = require('./routes/systemRoutes');
const shiprocketRoutes = require('./routes/shiprocketRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const cartRoutes = require('./routes/cartRoutes');
const subscriptionRoutes = require('./routes/subscriptionRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const leadRoutes = require('./routes/leadRoutes');
const partnerRoutes = require('./routes/partnerRoutes');
const checkoutFeedbackRoutes = require('./routes/checkoutFeedbackRoutes');
const metaRoutes = require('./routes/metaRoutes');

// Helper to register routers on both /api and /api/v1 prefixes
const registerRoutes = (prefix) => {
  app.get(`${prefix}/health`, (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Kosmico Wellness API is healthy',
      environment: process.env.NODE_ENV || 'development',
    });
  });

  // 1. Core Catalog, Categories & Reviews (Module 2 in Doc)
  app.use(`${prefix}/products`, productRoutes);
  app.use(`${prefix}/products/:productId/reviews`, reviewRoutes);
  app.use(`${prefix}/categories`, categoryRoutes);

  // 2. Authentication & User Profile (Module 1 in Doc)
  app.use(`${prefix}/auth`, authRoutes);
  app.use(`${prefix}/users`, authRoutes);

  // 3. User Address, Wishlist, Cart, Coupons (Modules 4, 5, 8 in Doc)
  app.use(`${prefix}/cart`, cartRoutes);
  app.use(`${prefix}/addresses`, addressRoutes);
  app.use(`${prefix}/address`, addressRoutes);
  app.use(`${prefix}/wishlist`, wishlistRoutes);
  app.use(`${prefix}/coupons`, couponRoutes);

  // 4. Orders, Payments, Tracking & Refunds/Returns (Modules 3, 6 in Doc)
  app.use(`${prefix}/payment`, paymentRoutes);
  app.use(`${prefix}/payments`, paymentRoutes);
  app.use(`${prefix}/orders`, paymentRoutes);
  app.use(`${prefix}/order`, orderActionRoutes);
  app.use(`${prefix}/refund`, refundRoutes);
  app.use(`${prefix}/return`, returnRoutes);

  // 5. Subscription & Premium (Module for Mobile App & Web)
  app.use(`${prefix}/subscription`, subscriptionRoutes);
  app.use(`${prefix}/subscriptions`, subscriptionRoutes);

  // 6. System Settings (/api/settings/*)
  app.use(`${prefix}/settings`, settingsRoutes);

  // 7. Community & Emergency (Modules 7, 9 in Doc)
  app.use(`${prefix}/posts`, postRoutes);
  app.use(`${prefix}/emergency`, emergencyRoutes);

  // 8. Integrated Additional Modules:
  // GlucoRhythm Health Tracking (/api/gluco/*)
  app.use(`${prefix}/gluco`, glucoRoutes);

  // System Status & Updates (/api/system/*)
  app.use(`${prefix}/system`, systemRoutes);

  // Shiprocket Shipping Estimation (/api/shiprocket/*)
  app.use(`${prefix}/shiprocket`, shiprocketRoutes);

  // Notifications Management (/api/notifications/*)
  app.use(`${prefix}/notifications`, notificationRoutes);

  // 9. Lead Capture & Visitor Tracking (/api/leads/*)
  app.use(`${prefix}/leads`, leadRoutes);

  // 10. Partner Inquiry (/api/partner/*, /api/partners/*)
  app.use(`${prefix}/partner`, partnerRoutes);
  app.use(`${prefix}/partners`, partnerRoutes);

  // 11. Checkout Exit Feedback (/api/checkout-feedback/*)
  app.use(`${prefix}/checkout-feedback`, checkoutFeedbackRoutes);

  // 12. Meta Conversions API Relay (/api/meta/*)
  app.use(`${prefix}/meta`, metaRoutes);
};

// Mount both for App and Web clients
registerRoutes('/api/v1');
registerRoutes('/api');

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `API Route Not Found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized Error Handler
app.use((err, req, res, next) => {
  // eslint-disable-line no-unused-vars
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let errors = err.errors || [];

  if (statusCode >= 500) {
    console.error('[SERVER-ERROR]', err);
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 400;
    const duplicateField = Object.keys(err.keyValue || {})[0];
    if (duplicateField === 'email') {
      message = 'An account with this email already exists. Please log in instead.';
    } else {
      message = 'Duplicate field value entered';
    }
    errors = [{ field: duplicateField, message: 'This value already exists' }];
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    errors = Object.values(err.errors).map((val) => ({ field: val.path, message: val.message }));
  }

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Resource not found with id of ${err.value}`;
  }

  const response = {
    success: false,
    message,
  };

  if (errors.length > 0) {
    response.errors = errors;
  }

  if (process.env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
});

module.exports = app;
