'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackPageView, trackPhoneClick, trackWhatsAppClick } from '@/lib/gtm';

/**
 * Client-side tracker component that handles:
 * 1. App Router virtual page views on client-side route transitions.
 * 2. Global delegation for telephone (`tel:`) links.
 * 3. Fallback tracking for untracked WhatsApp links (e.g. static markdown/policy links).
 */
export default function GTMClientTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialMount = useRef(true);

  // Track client-side navigation (virtual page views)
  useEffect(() => {
    // Standard GTM snippet tracks initial page load via gtm.js.
    // We send page_view on client-side route changes, and log initial route context.
    const url = typeof window !== 'undefined'
      ? `${pathname}${searchParams?.toString() ? `?${searchParams.toString()}` : ''}`
      : pathname;

    if (!isInitialMount.current) {
      trackPageView({
        pagePath: url,
        pageTitle: typeof document !== 'undefined' ? document.title : '',
      });
    } else {
      isInitialMount.current = false;
    }
  }, [pathname, searchParams]);

  // Global event delegation for tel: and untracked WhatsApp links
  useEffect(() => {
    const handleGlobalClick = (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      // Check for tel: link clicks
      const telLink = target.closest('a[href^="tel:"]');
      if (telLink) {
        const rawHref = telLink.getAttribute('href') || '';
        const phoneNumber = rawHref.replace(/^tel:/i, '').trim();
        const buttonText = telLink.textContent?.trim() || 'Call';
        const section = telLink.closest('section, footer, header')?.id || 'general';

        trackPhoneClick({
          phoneNumber,
          buttonText,
          location: section,
        });
        return;
      }

      // Check for WhatsApp links that were NOT already tracked by WhatsAppLink component
      const waLink = target.closest('a[href*="wa.me"]');
      if (waLink && !waLink.hasAttribute('data-gtm-tracked')) {
        const buttonText = waLink.textContent?.trim() || 'WhatsApp';
        const section = waLink.getAttribute('data-location') ||
                        waLink.closest('section, footer, header, div.privacy')?.id ||
                        (waLink.closest('.privacy') ? 'privacy_policy' : 'general');

        trackWhatsAppClick({
          location: section,
          buttonText,
        });
      }
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  return null;
}
