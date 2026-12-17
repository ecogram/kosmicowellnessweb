const mongoose = require('mongoose');

const partnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    companyName: {
      type: String,
      trim: true,
      default: '',
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
    },
    zipCode: {
      type: String,
      required: [true, 'Zip Code is required'],
      trim: true,
    },
    pincode: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      index: true,
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      index: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Contacted', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
    ipAddress: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
    collection: 'partners',
  }
);

partnerSchema.pre('validate', function syncAliases(next) {
  if (!this.zipCode && this.pincode) {
    this.zipCode = this.pincode;
  }
  if (this.zipCode && !this.pincode) {
    this.pincode = this.zipCode;
  }
  if (!this.phoneNumber && this.phone) {
    this.phoneNumber = this.phone;
  }
  if (this.phoneNumber && !this.phone) {
    this.phone = this.phoneNumber;
  }
  next();
});

module.exports = mongoose.model('Partner', partnerSchema);
