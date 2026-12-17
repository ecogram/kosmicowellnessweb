const asyncHandler = require('../utils/asyncHandler');
const { ApiResponse, ApiError } = require('../utils/apiResponse');
const Partner = require('../models/Partner');

/**
 * Submit a new partner inquiry
 * POST /api/partner or POST /api/partners
 */
const createPartner = asyncHandler(async (req, res) => {
  const { name, companyName, email, city, state, country, zipCode, phone } = req.body;

  const requiredFields = [
    { key: 'name', label: 'Name', value: name },
    { key: 'companyName', label: 'Company Name', value: companyName },
    { key: 'email', label: 'Email', value: email },
    { key: 'city', label: 'City', value: city },
    { key: 'state', label: 'State', value: state },
    { key: 'country', label: 'Country', value: country },
    { key: 'zipCode', label: 'Zip Code', value: zipCode },
    { key: 'phone', label: 'Phone', value: phone },
  ];

  const missing = requiredFields.filter((f) => !f.value || !String(f.value).trim());
  if (missing.length > 0) {
    throw new ApiError(400, `${missing[0].label} is required`);
  }

  const cleanEmail = String(email).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new ApiError(400, 'Please enter a valid email address');
  }

  const partner = await Partner.create({
    name: String(name).trim(),
    companyName: String(companyName).trim(),
    email: cleanEmail,
    city: String(city).trim(),
    state: String(state).trim(),
    country: String(country).trim(),
    zipCode: String(zipCode).trim(),
    phone: String(phone).trim(),
  });

  res.status(201).json(
    new ApiResponse(201, partner, 'Partner request submitted successfully')
  );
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
