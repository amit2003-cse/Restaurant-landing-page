import { SITE_NAME, WHATSAPP_URL } from '@/lib/config';

export const metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description: `Privacy Policy for ${SITE_NAME}. Learn how we collect, use, and protect your personal information.`,
};

export default function PrivacyPolicy() {
  return (
    <div className="privacy">
      <h1>Privacy Policy</h1>
      <p className="privacy__updated">Last updated: June 2026</p>

      <h2>1. Introduction</h2>
      <p>
        {SITE_NAME} (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy
        Policy explains how we collect, use, disclose, and safeguard your information when you visit
        our website or contact us through WhatsApp.
      </p>

      <h2>2. Information We Collect</h2>
      <p>We may collect the following types of information:</p>
      <ul>
        <li>
          <strong>Contact Information:</strong> When you reach out to us via WhatsApp, we may
          receive your phone number and any information you voluntarily share in your messages.
        </li>
        <li>
          <strong>Usage Data:</strong> We may collect information about how you access and use our
          website, including your IP address, browser type, pages visited, and time spent on pages.
        </li>
        <li>
          <strong>Cookies:</strong> Our website may use cookies and similar tracking technologies to
          enhance your browsing experience.
        </li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Respond to your inquiries and process food orders</li>
        <li>Improve our website and services</li>
        <li>Send promotional offers and updates (only with your consent)</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h2>4. Information Sharing</h2>
      <p>
        We do not sell, trade, or rent your personal information to third parties. We may share your
        information only in the following circumstances:
      </p>
      <ul>
        <li>With your explicit consent</li>
        <li>To comply with legal requirements or court orders</li>
        <li>To protect the rights and safety of {SITE_NAME} and its customers</li>
      </ul>

      <h2>5. Data Security</h2>
      <p>
        We implement reasonable security measures to protect your personal information. However, no
        method of transmission over the Internet is 100% secure, and we cannot guarantee absolute
        security.
      </p>

      <h2>6. Third-Party Services</h2>
      <p>
        Our website may contain links to third-party services such as WhatsApp (operated by Meta
        Platforms, Inc.). These services have their own privacy policies, and we encourage you to
        review them. We are not responsible for the privacy practices of third-party services.
      </p>

      <h2>7. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Request access to the personal information we hold about you</li>
        <li>Request correction or deletion of your personal information</li>
        <li>Opt out of promotional communications</li>
        <li>Withdraw consent at any time</li>
      </ul>

      <h2>8. Children&apos;s Privacy</h2>
      <p>
        Our services are not directed to individuals under the age of 13. We do not knowingly
        collect personal information from children.
      </p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be posted on this page
        with an updated &quot;Last updated&quot; date.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us via{' '}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-location="privacy_policy"
        >
          WhatsApp
        </a>
        .
      </p>
    </div>
  );
}
