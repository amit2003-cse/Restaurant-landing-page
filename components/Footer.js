'use client';

import Link from 'next/link';
import { SITE_NAME, WHATSAPP_URL } from '@/lib/config';
import { trackWhatsAppClick } from '@/lib/gtm';

export default function Footer() {
  const year = new Date().getFullYear();

  const handleWhatsAppClick = () => {
    trackWhatsAppClick({
      location: 'footer',
      buttonText: 'WhatsApp Us',
    });
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer__content">
        <p className="footer__text">
          &copy; {year} {SITE_NAME}. All rights reserved.
        </p>
        <div className="footer__links">
          <Link href="/privacy-policy" className="footer__link">
            Privacy Policy
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
            data-gtm-tracked="true"
            onClick={handleWhatsAppClick}
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </footer>
  );
}
