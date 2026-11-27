/**
 * ===== SITE CONFIGURATION =====
 * Change the restaurant name or WhatsApp number here,
 * and it will update across the entire landing page automatically.
 */

export const SITE_NAME = 'Marwari';

export const WHATSAPP_NUMBER = '917562850040';

export const WHATSAPP_MESSAGE = 'I want to know about your service?';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const SITE_DOMAIN = 'https://restaurant-landing-page-rosy-three.vercel.app';

export const DISCOUNT_PERCENT = 10;

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-W98DQGJ9';
