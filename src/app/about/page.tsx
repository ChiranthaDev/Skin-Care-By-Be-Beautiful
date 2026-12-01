import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PopArt from "@/components/PopArt";
import Statement from "@/components/Statement";

export const metadata: Metadata = { title: "About us", description: "A modern cosmetic brand built on the belief that true beauty begins with confidence and care." };

const why = ["Premium quality ingredients", "Safe and cruelty-free formulas", "Scientifically crafted for all skin types", "Trusted by customers"];

export default function About() {
  return (
    <div className="about">
      <section className="about-hero">
        <h1>Beauty meets self-care</h1>
        <PopArt src="/photos/pop.webp" alt="The Be Beautiful portrait: red hair and cat-eye sunglasses" />
      </section>

      <section className="state">
        <Statement text="We’re a modern cosmetic brand built on the belief that true beauty begins with confidence and care. Every formula is inspired by self-love and the art of feeling beautiful in your own skin." />
      </section>

      <section className="about-mission">
        <div className="about-portrait">
          <Image src="/photos/portrait.webp" alt="Portrait in a white suit" fill sizes="(max-width: 800px) 92vw, 42vw" />
        </div>
        <div>
          <h2>Our mission</h2>
          <p>
            Our mission is to empower every individual to embrace their natural beauty through safe, effective and luxurious skincare solutions. We are committed to creating products that blend
            nature and science, offering real results without compromise.
          </p>
          <p>At Be Beautiful by Ishanio, our goal is to help you look good, feel good and be confident, every day.</p>
          <h3>Why choose us</h3>
          <ul className="about-why">
            {why.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-mag">
        <div>
          <h2>Life of Victory</h2>
          <p>Our story, as featured in Pink magazine.</p>
        </div>
        <a href="/photos/mag1.webp" target="_blank" rel="noreferrer" className="mag m1">
          <Image src="/photos/mag1.webp" alt="Pink magazine feature, page one, in Sinhala" width={1173} height={1600} sizes="(max-width: 800px) 80vw, 34vw" />
        </a>
        <a href="/photos/mag2.webp" target="_blank" rel="noreferrer" className="mag m2">
          <Image src="/photos/mag2.webp" alt="Pink magazine feature, page two, in Sinhala" width={1173} height={1600} sizes="(max-width: 800px) 80vw, 34vw" />
        </a>
      </section>

      <section className="ship">
        <p className="ship-big">Find your beauty</p>
        <div className="row">
          <Link className="btn btn-ink" href="/shop">
            Shop all products
          </Link>
          <Link className="btn btn-ghost-ink" href="/ritual">
            Find my ritual
          </Link>
        </div>
      </section>
    </div>
  );
}
