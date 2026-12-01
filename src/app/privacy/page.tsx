import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <article className="legal">
      <h1>Privacy policy</h1>
      <p>This privacy policy describes how we collect, use, and protect your personal information when you use our website and services.</p>
      <h2>Information we collect</h2>
      <p>
        We collect information that you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This may include your name, email address, mailing
        address, phone number, and payment information.
      </p>
      <h2>How we use your information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Process and fulfill your orders</li>
        <li>Send you order confirmations and updates</li>
        <li>Respond to your comments and questions</li>
        <li>Improve our website and services</li>
        <li>Send you marketing communications (with your consent)</li>
      </ul>
      <h2>Information sharing</h2>
      <p>
        We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who assist us in operating our website and conducting our
        business, as long as those parties agree to keep this information confidential.
      </p>
      <h2>Data security</h2>
      <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
      <h2>Your rights</h2>
      <p>You have the right to access, update, or delete your personal information at any time. You may also opt out of receiving marketing communications from us.</p>
      <h2>Cookies</h2>
      <p>We use cookies to enhance your experience on our website. You can choose to disable cookies through your browser settings, though this may affect the functionality of the site.</p>
      <h2>Changes to this policy</h2>
      <p>We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.</p>
      <h2>Contact us</h2>
      <p>
        If you have any questions about this privacy policy, please <Link href="/contact">contact us</Link>.
      </p>
    </article>
  );
}
