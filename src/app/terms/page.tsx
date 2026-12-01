import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function Terms() {
  return (
    <article className="legal">
      <h1>Terms and conditions</h1>
      <p>Please read these terms and conditions carefully before using our website and services.</p>
      <h2>Acceptance of terms</h2>
      <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
      <h2>Use license</h2>
      <p>Permission is granted to temporarily download one copy of the materials on this website for personal, non-commercial transitory viewing only.</p>
      <h2>Disclaimer</h2>
      <p>
        The materials on this website are provided on an &ldquo;as is&rdquo; basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including,
        without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
      </p>
      <h2>Limitations</h2>
      <p>
        In no event shall we or our suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use
        or inability to use the materials on this website.
      </p>
      <h2>Revisions</h2>
      <p>We may revise these terms of service at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.</p>
      <h2>Contact information</h2>
      <p>
        If you have any questions about these terms and conditions, please <Link href="/contact">contact us</Link>.
      </p>
    </article>
  );
}
