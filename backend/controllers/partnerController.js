const asyncHandler = require('../utils/asyncHandler');
const { ApiResponse } = require('../utils/apiResponse');
const Partner = require('../models/Partner');
const { sendPartnerAlertEmail } = require('../utils/email');

const formatPartner = (partner) => ({
  id: partner._id,
  name: partner.name,
  phoneNumber: partner.phoneNumber || partner.phone || '',
  email: partner.email,
  companyName: partner.companyName || '',
  city: partner.city,
  state: partner.state,
  country: partner.country,
  pincode: partner.pincode || partner.zipCode || '',
  zipCode: partner.zipCode || partner.pincode || '',
  status: partner.status || 'Pending',
  createdAt: partner.createdAt,
});

/**
 * Submit a new partner inquiry
 * POST /api/partners (and aliases)
 */
const createPartner = asyncHandler(async (req, res) => {
  const {
    name,
    companyName,
    city,
    state,
    country,
    zipCode,
    pincode,
    email,
    phoneNumber,
    phone,
    mobile,
  } = req.body || {};

  const resolvedZip = zipCode ?? pincode;
  const resolvedPhone = phoneNumber ?? phone ?? mobile;

  const requiredFields = [
    { label: 'Name', value: name },
    { label: 'City', value: city },
    { label: 'State', value: state },
    { label: 'Country', value: country },
    { label: 'Zip Code', value: resolvedZip },
    { label: 'Email', value: email },
    { label: 'Phone number', value: resolvedPhone },
  ];

  const missing = requiredFields.filter((f) => !f.value || !String(f.value).trim());
  if (missing.length > 0) {
    return res.status(400).json({
      success: false,
      message: `${missing[0].label} is required`,
    });
  }

  const cleanEmail = String(email).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address',
    });
  }

  const cleanPhone = String(resolvedPhone).trim();
  const cleanZip = String(resolvedZip).trim();

  const existing = await Partner.findOne({
    status: { $ne: 'Rejected' },
    $or: [{ email: cleanEmail }, { phoneNumber: cleanPhone }, { phone: cleanPhone }],
  }).sort({ createdAt: -1 });

  if (existing) {
    return res.status(200).json({
      success: true,
      message: 'Your partner application has already been submitted and is currently under review. Our team will contact you soon.',
      isDuplicate: true,
      partner: formatPartner(existing),
    });
  }

  const forwardedFor = req.headers['x-forwarded-for'];
  const ipAddress =
    (typeof forwardedFor === 'string' ? forwardedFor.split(',')[0].trim() : '') ||
    req.ip ||
    '';

  const partner = await Partner.create({
    name: String(name).trim(),
    companyName: companyName ? String(companyName).trim() : '',
    city: String(city).trim(),
    state: String(state).trim(),
    country: String(country).trim(),
    zipCode: cleanZip,
    pincode: cleanZip,
    email: cleanEmail,
    phoneNumber: cleanPhone,
    phone: cleanPhone,
    status: 'Pending',
    ipAddress,
  });

  sendPartnerAlertEmail(partner).catch((err) => {
    console.error('[PARTNER] Alert email error:', err?.message || err);
  });

  return res.status(201).json({
    success: true,
    message: 'Thank you! Your partner application has been submitted successfully. Our team will contact you soon.',
    isDuplicate: false,
    partner: formatPartner(partner),
  });
});

/**
 * Get all partner inquiries (protected)
 * GET /api/partner or GET /api/partners
 */
const getPartners = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 50;
  const skip = (page - 1) * limit;

  const [partners, total] = await Promise.all([
    Partner.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
    Partner.countDocuments(),
  ]);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        partners,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
      'Partners fetched successfully'
    )
  );
});

module.exports = {
  createPartner,
  getPartners,
};
