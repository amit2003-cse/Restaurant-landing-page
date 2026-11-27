import { WHATSAPP_NUMBER } from './config';

/**
 * In-memory map to store recently fired event keys and timestamps.
 * Prevents accidental duplicate tracking from rapid double-clicks or multiple bubbling handlers.
 */
const recentEvents = new Map();
const DEDUPE_WINDOW_MS = 600;

/**
 * Core utility to safely push events to window.dataLayer.
 * Resilient against ad-blockers, missing GTM scripts, or SSR invocation.
 *
 * @param {Record<string, any>} payload
 * @returns {boolean} Whether the event was successfully pushed.
 */
export function pushToDataLayer(payload) {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    // Ensure window.dataLayer array exists
    window.dataLayer = window.dataLayer || [];

    // If an ad-blocker or script replaced dataLayer with a non-pushable object, fail gracefully
    if (typeof window.dataLayer.push !== 'function') {
      return false;
    }

    const eventName = payload.event || 'custom_event';
    const location = payload.button_location || payload.location || '';
    const identifier = payload.offer_name || payload.phone_number || payload.page_path || '';
    const dedupeKey = `${eventName}::${location}::${identifier}`;

    const now = Date.now();
    const lastTriggered = recentEvents.get(dedupeKey);

    // Deduplication check: ignore if exact same event was triggered within DEDUPE_WINDOW_MS
    if (lastTriggered && now - lastTriggered < DEDUPE_WINDOW_MS) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn(`[GTM] Ignored duplicate event within ${DEDUPE_WINDOW_MS}ms:`, dedupeKey);
      }
      return false;
    }

    recentEvents.set(dedupeKey, now);

    // Prune stale dedupe entries periodically
    if (recentEvents.size > 50) {
      for (const [key, time] of recentEvents.entries()) {
        if (now - time > 5000) {
          recentEvents.delete(key);
        }
      }
    }

    const enrichedPayload = {
      ...payload,
      page_url: payload.page_url || (typeof window !== 'undefined' ? window.location.href : ''),
      page_path: payload.page_path || (typeof window !== 'undefined' ? window.location.pathname : ''),
      timestamp: payload.timestamp || new Date().toISOString(),
    };

    window.dataLayer.push(enrichedPayload);

    if (process.env.NODE_ENV !== 'production') {
      console.log('[GTM] dataLayer.push:', enrichedPayload);
    }

    return true;
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('[GTM] Failed to push to dataLayer:', err);
    }
    return false;
  }
}

/**
 * Tracks WhatsApp CTA button clicks across the site.
 *
 * @param {Object} options
 * @param {string} options.location - e.g. 'hero', 'cta_section', 'contact', 'footer', 'floating_button', 'privacy_policy'
 * @param {string} [options.buttonText] - Text on the button
 * @param {string} [options.phoneNumber] - Destination WhatsApp phone number
 * @param {string} [options.url] - Current page URL
 */
export function trackWhatsAppClick({ location, buttonText = 'WhatsApp', phoneNumber, url } = {}) {
  return pushToDataLayer({
    event: 'whatsapp_click',
    button_location: location || 'unknown',
    button_text: buttonText,
    phone_number: phoneNumber || WHATSAPP_NUMBER,
    page_url: url,
    conversion_type: 'whatsapp_lead',
  });
}

/**
 * Tracks Offer / Discount CTA button clicks (e.g. 10% Extra Discount).
 *
 * @param {Object} options
 * @param {string} options.offerName - e.g. '10% Extra Discount'
 * @param {number} [options.discountPercent] - e.g. 10
 * @param {string} options.location - e.g. 'hero', 'cta_section'
 * @param {string} [options.buttonText] - Text on the offer button
 * @param {string} [options.url] - Current page URL
 */
export function trackOfferClick({
  offerName = '10% Extra Discount',
  discountPercent = 10,
  location = 'hero',
  buttonText = '10% Extra Discount',
  url,
} = {}) {
  return pushToDataLayer({
    event: 'offer_click',
    offer_name: offerName,
    discount_percent: discountPercent,
    button_location: location,
    button_text: buttonText,
    page_url: url,
    promotion_type: 'discount_offer',
  });
}

/**
 * Tracks phone call clicks (tel: links).
 *
 * @param {Object} options
 * @param {string} options.phoneNumber - Destination telephone number
 * @param {string} [options.location] - Location where the phone link was clicked
 * @param {string} [options.buttonText] - Text of the phone link
 * @param {string} [options.url] - Current page URL
 */
export function trackPhoneClick({ phoneNumber, location = 'direct_call', buttonText = 'Call Us', url } = {}) {
  return pushToDataLayer({
    event: 'phone_click',
    phone_number: phoneNumber,
    button_location: location,
    button_text: buttonText,
    page_url: url,
    conversion_type: 'phone_lead',
  });
}

/**
 * Tracks virtual page views for client-side navigation in Next.js App Router.
 *
 * @param {Object} options
 * @param {string} options.pagePath - e.g. '/' or '/privacy-policy'
 * @param {string} [options.pageTitle] - Document title
 * @param {string} [options.pageUrl] - Full page URL
 */
export function trackPageView({ pagePath, pageTitle, pageUrl } = {}) {
  return pushToDataLayer({
    event: 'page_view',
    page_path: pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/'),
    page_title: pageTitle || (typeof document !== 'undefined' ? document.title : ''),
    page_url: pageUrl || (typeof window !== 'undefined' ? window.location.href : ''),
  });
}
