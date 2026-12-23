import { api } from '../services/api';

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export interface MetaCustomData {
  currency?: string;
  value?: number;
  content_ids?: string[];
  content_type?: string;
  num_items?: number;
  content_name?: string;
  [key: string]: any;
}

export interface MetaUserData {
  email?: string;
  phone?: string;
  fullName?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  [key: string]: any;
}

const getCookie = (name: string): string | undefined => {
  if (typeof document === 'undefined') return undefined;
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : undefined;
};

export const getMetaBrowserContext = () => ({
  fbp: getCookie('_fbp'),
  fbc: getCookie('_fbc'),
  eventSourceUrl: typeof window !== 'undefined' ? window.location.href : undefined,
});

const generateEventId = (prefix = 'evt'): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
};

/**
 * Funnel events (ViewContent, AddToCart, InitiateCheckout):
 * Fires Browser Pixel + Backend CAPI with the exact same event_id for deduplication.
 */
export const trackMetaFunnelEvent = async (
  eventName: 'ViewContent' | 'AddToCart' | 'InitiateCheckout',
  customData: MetaCustomData = {},
  userData: MetaUserData = {}
): Promise<void> => {
  const eventId = generateEventId(eventName.toLowerCase());
  const { fbp, fbc, eventSourceUrl } = getMetaBrowserContext();

  // 1. Browser Pixel
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', eventName, customData, { eventID: eventId });
  }

  // 2. Backend CAPI Relay (non-blocking)
  try {
    await api.post('/meta/events', {
      event_name: eventName,
      event_id: eventId,
      event_source_url: eventSourceUrl,
      fbp,
      fbc,
      custom_data: customData,
      user_data: userData,
    });
  } catch (err) {
    console.warn('Meta CAPI relay failed:', err);
  }
};

/**
 * Purchase event (Order Confirm):
 * Backend fires CAPI Purchase with event_id "order_<orderId>".
 * Frontend fires Browser Pixel with the same eventID so Meta deduplicates them,
 * guarded in localStorage so it fires at most once per order.
 */
export const trackMetaPurchasePixel = (orderResponse: any): void => {
  const order = orderResponse?.order || orderResponse || {};
  const metaEventId =
    orderResponse?.metaEventId ||
    (order?._id ? `order_${order._id}` : null) ||
    (orderResponse?.orderId ? `order_${orderResponse.orderId}` : null);

  if (!metaEventId) return;

  const dedupKey = `kosmico_meta_purchase_${metaEventId}`;
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem(dedupKey)) {
      return;
    }
  } catch (_) {}

  const items = Array.isArray(order.items) ? order.items : [];
  const contentIds = items
    .map((item: any) =>
      typeof item?.product === 'object' ? item.product?._id : item?.product || item?.productId
    )
    .filter(Boolean)
    .map(String);

  const numItems =
    items.reduce(
      (sum: number, item: any) =>
        sum + Number(item?.qty || item?.quantity || 1) + Number(item?.freeQty || 0),
      0
    ) || 1;

  const value = Number(order.total || order.amount || orderResponse?.total || 0);

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq(
      'track',
      'Purchase',
      {
        currency: 'INR',
        value,
        content_type: 'product',
        content_ids: contentIds,
        num_items: numItems,
      },
      { eventID: metaEventId }
    );

    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(dedupKey, '1');
      }
    } catch (_) {}
  }
};
