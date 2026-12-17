const express = require('express');
const router = express.Router();
const partnerController = require('../controllers/partnerController');
const { protect } = require('../middleware/authMiddleware');

// Public partner form submission route
router.post('/', partnerController.createPartner);

// Protected route to view partner submissions
router.get('/', protect, partnerController.getPartners);

module.exports = router;
