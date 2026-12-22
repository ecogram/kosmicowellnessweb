const express = require('express');
const router = express.Router();
const checkoutFeedbackController = require('../controllers/checkoutFeedbackController');
const { protect, optionalProtect } = require('../middleware/authMiddleware');

router.get('/reasons', checkoutFeedbackController.getExitReasons);
router.post('/', optionalProtect, checkoutFeedbackController.submitExitFeedback);
router.get('/', protect, checkoutFeedbackController.getExitFeedbacks);

module.exports = router;
