const mongoose = require('mongoose');

const checkoutFeedbackSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    eventType: {
      type: String,
      enum: ['CHECKOUT_EXIT', 'PAYMENT_CANCELLED', 'ORDER_CANCELLED'],
      default: 'CHECKOUT_EXIT',
      index: true,
    },
    reasons: {
      type: [String],
      default: [],
    },
    otherReason: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    orderId: {
      type: mongoose.Schema.ObjectId,
      ref: 'Order',
      default: null,
    },
    razorpayOrderId: {
      type: String,
      trim: true,
      default: '',
    },
    cartAmount: {
      type: Number,
      default: 0,
    },
    items: [
      {
        product: {
          type: mongoose.Schema.ObjectId,
          ref: 'Product',
        },
        name: String,
        qty: Number,
        price: Number,
      },
    ],
    skipped: {
      type: Boolean,
      default: false,
    },
    source: {
      type: String,
      enum: ['website', 'app'],
      default: 'website',
    },
    ip: {
      type: String,
      default: '',
    },
    userAgent: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

checkoutFeedbackSchema.index({ createdAt: -1 });

module.exports = mongoose.model('CheckoutFeedback', checkoutFeedbackSchema);
