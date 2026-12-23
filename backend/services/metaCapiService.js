const crypto = require('crypto');
const https = require('https');

const ALLOWED_EVENTS = new Set([
  'ViewContent',
  'AddToCart',
  'InitiateCheckout',
  'Purchase',
]);

/**
 * Normalize and SHA-256 hash a string for Meta Conversions API user_data.
 */
function sha256(value) {
  if (value === undefined || value === null) return undefined;
  const normalized = String(value).trim().toLowerCase();
  if (!normalized) return undefined;
  return crypto.createHash('sha256').update(normalized).digest('hex');
}

/**
 * Normalize phone number (digits only, prefix 91 for 10-digit Indian numbers) and hash.
 */
function hashPhone(phone) {
  if (!phone) return undefined;
  let digits = String(phone).replace(/\D/g, '');
  if (!digits) return undefined;
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  return sha256(digits);
}

/**
 * Extract client IP address from Express request.
 */
function extractClientIp(req) {
  if (!req) return undefined;
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers?.['x-real-ip'] || req.ip || req.socket?.remoteAddress || undefined;
}

/**
 * Build hashed Meta CAPI user_data object from raw user/address/browser fields.
 */
function buildUserData({ userData = {}, user = null, clientIp, userAgent, fbp, fbc } = {}) {
  const email = userData.email || userData.em || user?.email;
  const phone = userData.phone || userData.ph || user?.phoneNumber || user?.phone;
  const fullName = userData.fullName || userData.name || user?.name || '';
  const nameParts = String(fullName).trim().split(/\s+/).filter(Boolean);
  const firstName = userData.firstName || userData.fn || nameParts[0];
  const lastName = userData.lastName || userData.ln || (nameParts.length > 1 ? nameParts.slice(1).join(' ') : undefined);
  const city = userData.city || userData.ct;
  const state = userData.state || userData.st;
  const postalCode = userData.postalCode || userData.pincode || userData.zp;
  const country = userData.country || (city || postalCode ? 'in' : undefined);
  const externalId = userData.externalId || userData.external_id || user?._id;

  const result = {};
  const em = sha256(email);
  const ph = hashPhone(phone);
  const fn = sha256(firstName);
  const ln = sha256(lastName);
  const ct = sha256(city);
  const st = sha256(state);
  const zp = postalCode ? sha256(String(postalCode).replace(/\s+/g, '')) : undefined;
  const co = sha256(country);
  const ext = sha256(externalId);

  if (em) result.em = [em];
  if (ph) result.ph = [ph];
  if (fn) result.fn = [fn];
  if (ln) result.ln = [ln];
  if (ct) result.ct = [ct];
  if (st) result.st = [st];
  if (zp) result.zp = [zp];
  if (co) result.country = [co];
  if (ext) result.external_id = [ext];
  if (clientIp) result.client_ip_address = clientIp;
  if (userAgent) result.client_user_agent = userAgent;
  if (fbp) result.fbp = fbp;
  if (fbc) result.fbc = fbc;

  return result;
}

/**
 * Send a single event payload to Meta Graph API /{pixelId}/events.
 */
function postToMetaGraph(pixelId, accessToken, payload) {
  const apiVersion = process.env.META_GRAPH_API_VERSION || 'v21.0';
  const body = JSON.stringify(payload);

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'graph.facebook.com',
        path: `/${apiVersion}/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
        },
        timeout: 8000,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data || '{}');
            if (res.statusCode >= 200 && res.statusCode < 300) {
              resolve(parsed);
            } else {
              reject(new Error(`Meta CAPI HTTP ${res.statusCode}: ${parsed?.error?.message || data}`));
            }
          } catch (err) {
            reject(err);
          }
        });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('Meta CAPI request timed out'));
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

/**
 * Send a standard Meta CAPI event (ViewContent, AddToCart, InitiateCheckout, Purchase).
 */
async function sendMetaEvent({
  eventName,
  eventId,
  eventSourceUrl,
  customData = {},
  userData = {},
  user = null,
  clientIp,
  userAgent,
  fbp,
  fbc,
}) {
  if (!ALLOWED_EVENTS.has(eventName)) {
    return { skipped: true, reason: `Unsupported event: ${eventName}` };
  }

  const pixelId = process.env.META_PIXEL_ID;
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

  if (!pixelId || !accessToken) {
    return { skipped: true, reason: 'META_PIXEL_ID or META_CAPI_ACCESS_TOKEN not configured' };
  }

  const eventPayload = {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    action_source: 'website',
    user_data: buildUserData({ userData, user, clientIp, userAgent, fbp, fbc }),
    custom_data: {
      currency: customData.currency || 'INR',
      ...customData,
    },
  };

  if (eventSourceUrl) {
    eventPayload.event_source_url = eventSourceUrl;
  }

  const requestBody = {
    data: [eventPayload],
  };

  if (process.env.META_TEST_EVENT_CODE) {
    requestBody.test_event_code = process.env.META_TEST_EVENT_CODE;
  }

  try {
    const response = await postToMetaGraph(pixelId, accessToken, requestBody);
    return { sent: true, eventId, response };
  } catch (err) {
    // Log error message without ever exposing secrets or tokens
    console.error(`[Meta CAPI] Failed to send ${eventName}:`, err.message || err);
    return { sent: false, error: err.message };
  }
}

/**
 * Send server-side Purchase CAPI event for a confirmed order with shared event_id ("order_<orderId>").
 */
async function sendPurchaseEvent({ order, user = null, req = null, metaContext = {} }) {
  if (!order || !order._id) return null;

  const eventId = `order_${order._id}`;
  const items = Array.isArray(order.items) ? order.items : [];
  const contentIds = items
    .map((item) => {
      if (item?.product && typeof item.product === 'object') {
        return item.product._id ? String(item.product._id) : undefined;
      }
      return item?.product ? String(item.product) : undefined;
    })
    .filter(Boolean);

  const numItems = items.reduce(
    (sum, item) => sum + Number(item?.qty || item?.quantity || 1) + Number(item?.freeQty || 0),
    0
  );

  const addr = order.shippingAddress || order.deliveryAddress || order.billingAddress || {};
  const ctx = order.metaContext || metaContext || {};

  await sendMetaEvent({
    eventName: 'Purchase',
    eventId,
    eventSourceUrl: ctx.eventSourceUrl || req?.headers?.referer,
    fbp: ctx.fbp,
    fbc: ctx.fbc,
    clientIp: ctx.clientIp || extractClientIp(req),
    userAgent: ctx.userAgent || req?.headers?.['user-agent'],
    user,
    userData: {
      email: order.userEmail || user?.email,
      phone: addr.phone || addr.phoneNumber || user?.phoneNumber || user?.phone,
      fullName: addr.fullName || order.userName || user?.name,
      city: addr.city,
      state: addr.state,
      postalCode: addr.postalCode || addr.pincode,
      country: addr.country || 'in',
      externalId: order.user || user?._id,
    },
    customData: {
      currency: 'INR',
      value: Number(order.total || order.amount || 0),
      content_type: 'product',
      content_ids: contentIds,
      num_items: numItems || 1,
      order_id: String(order.orderNumber || order._id),
    },
  });

  return eventId;
}

module.exports = {
  sha256,
  hashPhone,
  extractClientIp,
  sendMetaEvent,
  sendPurchaseEvent,
};
