import Link from "next/link";
import DayNight from "@/components/DayNight";
import { IconArrow } from "@/components/Icons";
import IngredientFinder from "@/components/IngredientFinder";
import JarStage from "@/components/JarStage";
import LineUp from "@/components/LineUp";
import PhotoWall from "@/components/PhotoWall";
import PopArt from "@/components/PopArt";
import Statement from "@/components/Statement";
import { money } from "@/data/products";
import { site } from "@/data/site";

const ticker = ["Soft as a rose petal", "L’amour toujours rose", "Discover nature’s beauty", "Your skin’s new obsession"];

export default function Home() {
  return (
    <>
      <JarStage />

      <section className="state">
        <Statement text="Every product we create is thoughtfully crafted using safe, high-quality ingredients that bring visible results, while keeping your skin healthy, nourished and glowing." />
      </section>

      <div className="ticker" aria-hidden="true">
        {[0, 1].map((k) => (
          <div key={k}>
            {ticker.map((t) => (
              <span key={t}>
                {t}
                <svg viewBox="0 0 40 40">
                  <path d="M20 3c8 5 13 12 12 20-1 8-6 13-12 14-6-1-11-6-12-14C7 15 12 8 20 3Z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>

      <LineUp />
      <DayNight />
      <IngredientFinder />

      <section className="pop">
        <div className="pop-text">
          <h2>Beauty begins with confidence</h2>
          <p>
            We&rsquo;re a modern cosmetic brand built on the belief that true beauty begins with confidence and care. We don&rsquo;t just sell skincare, we inspire a lifestyle of confidence,
            elegance and authenticity.
          </p>
          <Link className="btn btn-white" href="/about">
            Read our story
          </Link>
        </div>
        <PopArt src="/photos/pop.webp" alt="The Be Beautiful portrait: red hair and cat-eye sunglasses" />
      </section>

      <PhotoWall />

      <section className="ship">
        <p className="ship-big">
          Free islandwide delivery over <span>{money(site.freeDeliveryFrom)}</span>
        </p>
        <div className="row">
          <Link className="btn btn-ink" href="/shop">
            Start shopping
          </Link>
          <Link className="link-arrow" href="/ritual">
            Find my ritual
            <IconArrow />
          </Link>
        </div>
      </section>
    </>
  );
}
