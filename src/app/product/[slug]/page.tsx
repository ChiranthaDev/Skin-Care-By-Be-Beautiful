import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductView from "@/components/ProductView";
import { fromPrice, getProduct, products } from "@/data/products";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.blurb,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: p.name, description: p.blurb, images: [`/photos/${p.photos[0]}.webp`] },
  };
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();

  const near = products
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({
      x,
      score: (x.category === p.category ? 2 : 0) + x.goals.filter((g) => p.goals.includes(g)).length + (x.area.some((a) => p.area.includes(a)) ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((y) => y.x);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.blurb,
    image: p.photos.map((ph) => `${site.url}/photos/${ph}.webp`),
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "LKR",
      lowPrice: fromPrice(p),
      highPrice: Math.max(...p.options.map((o) => o.price)),
      offerCount: p.options.length,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <ProductView key={p.slug} p={p} />
      <section className="near">
        <h2>Goes well with</h2>
        <div className="grid">
          {near.map((x) => (
            <ProductCard key={x.slug} p={x} />
          ))}
        </div>
      </section>
    </>
  );
}
