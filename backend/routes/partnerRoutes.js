const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const partnerController = require('../controllers/partnerController');
const { protect } = require('../middleware/authMiddleware');

const partnerSubmitLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions from this IP. Please try again after 10 minutes.',
  },
});

// Public partner form submission routes (primary + aliases)
router.post('/', partnerSubmitLimiter, partnerController.createPartner);
router.post('/submit', partnerSubmitLimiter, partnerController.createPartner);
router.post('/apply', partnerSubmitLimiter, partnerController.createPartner);
router.post('/create', partnerSubmitLimiter, partnerController.createPartner);

// Protected route to view partner submissions
router.get('/', protect, partnerController.getPartners);

module.exports = router;
