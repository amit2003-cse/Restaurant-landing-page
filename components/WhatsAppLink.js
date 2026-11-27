'use client';

import { WHATSAPP_URL } from '@/lib/config';
import { trackWhatsAppClick, trackOfferClick } from '@/lib/gtm';

/**
 * Reusable WhatsApp CTA button component with integrated GTM conversion tracking.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'green'|'dark'|'gold'} [props.variant='green']
 * @param {string} [props.className='']
 * @param {string} [props.location='general'] - Button location for GTM tracking (hero, cta_section, contact, footer, etc.)
 * @param {string} [props.buttonText] - Human-readable label for GTM tracking
 * @param {boolean} [props.isOffer=false] - Whether this button triggers a discount / offer event
 * @param {string} [props.offerName] - Name of the offer (e.g. '10% Extra Discount')
 * @param {number} [props.discountPercent] - Offer discount percentage (e.g. 10)
 * @param {Function} [props.onClick] - Optional custom click handler
 */
export default function WhatsAppLink({
  children,
  variant = 'green',
  className = '',
  location = 'general',
  buttonText,
  isOffer = false,
  offerName,
  discountPercent,
  onClick,
  ...rest
}) {
  const classes = `btn btn--${variant} ${className}`.trim();

  const handleClick = (e) => {
    // If button is an offer CTA, track the offer click event first
    if (isOffer) {
      trackOfferClick({
        offerName: offerName || '10% Extra Discount',
        discountPercent: discountPercent !== undefined ? discountPercent : 10,
        location: location || 'hero',
        buttonText: buttonText || '10% Extra Discount',
      });
    }

    // Track the WhatsApp redirection event
    trackWhatsAppClick({
      location: location || 'general',
      buttonText: buttonText || (typeof children === 'string' ? children : 'WhatsApp Us'),
    });

    if (typeof onClick === 'function') {
      onClick(e);
    }
  };

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      aria-label="Chat on WhatsApp"
      data-gtm-tracked="true"
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
}

export { WHATSAPP_URL };
