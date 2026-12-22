const CheckoutFeedback = require('../models/CheckoutFeedback');
const asyncHandler = require('../utils/asyncHandler');

const DEFAULT_EXIT_REASONS = [
  'I prefer not to provide my mobile number',
  'I need to add or modify items in my cart',
  'Found a better deal elsewhere',
  'I changed my mind',
  'Technical issues with the website',
  'Others',
];

/**
 * GET /api/checkout-feedback/reasons
 * Public endpoint returning configurable exit-feedback reasons.
 */
exports.getExitReasons = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    reasons: DEFAULT_EXIT_REASONS,
  });
});

/**
 * POST /api/checkout-feedback
 * Public/Optional-Auth endpoint to store checkout exit or payment cancel feedback.
 */
exports.submitExitFeedback = asyncHandler(async (req, res) => {
  const {
    eventType = 'CHECKOUT_EXIT',
    reasons = [],
    otherReason = '',
    orderId = null,
    razorpayOrderId = '',
    cartAmount = 0,
    items = [],
    skipped = false,
    source = 'website',
  } = req.body || {};

  const sanitizedReasons = Array.isArray(reasons)
    ? reasons.filter((r) => typeof r === 'string' && r.trim()).slice(0, 20)
    : [];

  const sanitizedItems = Array.isArray(items)
    ? items.slice(0, 50).map((it) => ({
        product: it?.product || undefined,
        name: typeof it?.name === 'string' ? it.name : '',
        qty: Number(it?.qty) || 1,
        price: Number(it?.price) || 0,
      }))
    : [];

  const allowedTypes = ['CHECKOUT_EXIT', 'PAYMENT_CANCELLED', 'ORDER_CANCELLED'];
  const normalizedEventType = allowedTypes.includes(eventType) ? eventType : 'CHECKOUT_EXIT';
  const allowedSources = ['website', 'app'];
  const normalizedSource = allowedSources.includes(source) ? source : 'website';

  const feedback = await CheckoutFeedback.create({
    user: req.user?._id || null,
    eventType: normalizedEventType,
    reasons: sanitizedReasons,
    otherReason: typeof otherReason === 'string' ? otherReason.trim().slice(0, 1000) : '',
    orderId: orderId || null,
    razorpayOrderId: typeof razorpayOrderId === 'string' ? razorpayOrderId.trim() : '',
    cartAmount: Number(cartAmount) || 0,
    items: sanitizedItems,
    skipped: Boolean(skipped),
    source: normalizedSource,
    ip: req.ip || req.headers['x-forwarded-for'] || '',
    userAgent: req.headers['user-agent'] || '',
  });

  res.status(201).json({
    success: true,
    data: feedback,
  });
});

/**
 * GET /api/checkout-feedback
 * Protected endpoint to list recent checkout feedback entries.
 */
exports.getExitFeedbacks = asyncHandler(async (req, res) => {
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));
  const feedbacks = await CheckoutFeedback.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('user', 'name email phoneNumber');

  res.status(200).json({
    success: true,
    count: feedbacks.length,
    data: feedbacks,
  });
});
