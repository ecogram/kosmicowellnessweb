const express = require('express');
const router = express.Router();
const { optionalProtect } = require('../middleware/authMiddleware');
const metaCapiService = require('../services/metaCapiService');
const { ApiResponse, ApiError } = require('../utils/apiResponse');

// POST /api/meta/events
router.post('/events', optionalProtect, async (req, res, next) => {
  try {
    const {
      event_name,
      event_id,
      event_source_url,
      fbp,
      fbc,
      custom_data,
      user_data,
    } = req.body || {};

    if (!event_name || !event_id) {
      return next(new ApiError(400, 'event_name and event_id are required'));
    }

    const result = await metaCapiService.sendMetaEvent({
      eventName: event_name,
      eventId: event_id,
      eventSourceUrl: event_source_url || req.headers.referer,
      fbp: fbp || req.cookies?._fbp,
      fbc: fbc || req.cookies?._fbc,
      customData: custom_data || {},
      userData: user_data || {},
      user: req.user || null,
      clientIp: metaCapiService.extractClientIp(req),
      userAgent: req.headers['user-agent'],
    });

    res.status(200).json(new ApiResponse(200, result, 'Meta event processed'));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
