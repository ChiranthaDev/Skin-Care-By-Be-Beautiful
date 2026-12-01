import Link from "next/link";

export default function NotFound() {
  return (
    <div className="lost">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/cut/rosegel.webp" alt="" loading="lazy" width={873} height={786} />
      <h1>This page has drifted away</h1>
      <Link className="btn btn-ink" href="/shop">
        Shop all products
      </Link>
    </div>
  );
}
