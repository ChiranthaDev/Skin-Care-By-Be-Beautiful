import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { IconFacebook, IconInstagram, IconWhatsApp } from "@/components/Icons";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Call, WhatsApp or write to Be Beautiful by Ishanio in Colombo, Sri Lanka." };

export default function Contact() {
  return (
    <div className="contact">
      <div className="contact-side">
        <h1>Have a question?</h1>
        <a className="contact-phone" href={`tel:${site.phone.replace(/\s/g, "")}`}>
          {site.phone}
        </a>
        <dl>
          <div>
            <dt>WhatsApp</dt>
            <dd>
              <a href={whatsappLink()} target="_blank" rel="noreferrer">
                Start a chat
              </a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Our store</dt>
            <dd>{site.address}</dd>
          </div>
          <div>
            <dt>Working hours</dt>
            <dd>
              {site.hours.days}, {site.hours.time}
            </dd>
          </div>
        </dl>
        <p className="foot-social">
          <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <IconWhatsApp />
          </a>
          <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <IconInstagram />
          </a>
          <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
            <IconFacebook />
          </a>
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
