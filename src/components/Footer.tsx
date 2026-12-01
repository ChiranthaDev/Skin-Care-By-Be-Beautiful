import Link from "next/link";
import { categories } from "@/data/products";
import { site, whatsappLink } from "@/data/site";
import { IconFacebook, IconInstagram, IconWhatsApp } from "./Icons";
import Newsletter from "./Newsletter";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-news">
          <h2>Find your beauty</h2>
          <p>Stay up to date with our latest news and receive exclusive deals.</p>
          <Newsletter />
        </div>
        <div className="foot-cols">
          <nav aria-label="Products">
            <h3>Shop</h3>
            {categories.map((c) => (
              <Link key={c.id} href={`/shop?category=${c.id}`}>
                {c.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Help">
            <h3>Help</h3>
            <Link href="/ritual">Find my ritual</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/terms">Terms and conditions</Link>
            <Link href="/privacy">Privacy policy</Link>
          </nav>
          <div>
            <h3>Talk to us</h3>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <a className="foot-mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <span>
              {site.hours.days}
              <br />
              {site.hours.time}
            </span>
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
        </div>
      </div>
      <Wordmark className="foot-word" title="" />
      <p className="foot-end">
        <span>© 2026 {site.name}</span>
        <span>{site.address}</span>
      </p>
    </footer>
  );
}
