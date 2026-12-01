"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { money } from "@/data/products";
import { site } from "@/data/site";
import { useBag } from "@/lib/bag";
import { IconMinus, IconPlus, IconWhatsApp } from "./Icons";

type Done = { ref: string; link: string };

export default function CheckoutForm() {
  const { lines, subtotal, setQty, clear, ready } = useBag();
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fail, setFail] = useState("");
  const [done, setDone] = useState<Done | null>(null);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const bad: Record<string, string> = {};
    if (!data.name?.trim()) bad.name = "Enter your name";
    if (!/^[+\d][\d\s-]{8,15}$/.test(data.phone?.trim() ?? "")) bad.phone = "Enter a phone number we can call";
    if (!data.address?.trim()) bad.address = "Enter your delivery address";
    if (!data.city?.trim()) bad.city = "Enter your city";
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) {
      document.getElementById(`co-${first}`)?.focus();
      return;
    }
    setBusy(true);
    setFail("");
    try {
      const r = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lines: lines.map(({ slug, option, qty }) => ({ slug, option, qty })) }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setDone(j as Done);
      clear();
      window.scrollTo({ top: 0 });
    } catch (err) {
      setFail(err instanceof Error && err.message ? err.message : "The order did not go through. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (done)
    return (
      <div className="co-done">
        <h1>One last tap</h1>
        <p>
          Your order <b>{done.ref}</b> is saved. Send it to us on WhatsApp and we will confirm delivery and payment with you there.
        </p>
        <a className="btn btn-wa" href={done.link} target="_blank" rel="noreferrer">
          <IconWhatsApp />
          Send order on WhatsApp
        </a>
        <p className="co-small">Or call us on {site.phone} and give the order number.</p>
      </div>
    );

  if (ready && !lines.length)
    return (
      <div className="co-done">
        <h1>Your bag is empty</h1>
        <Link className="btn btn-rose" href="/shop">
          Shop all products
        </Link>
      </div>
    );

  const free = subtotal >= site.freeDeliveryFrom;
  const field = (id: string, label: string, props: Record<string, string> = {}) => (
    <p className="field">
      <label htmlFor={`co-${id}`}>{label}</label>
      <input id={`co-${id}`} name={id} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `co-${id}-e` : undefined} {...props} />
      {errors[id] && (
        <span className="field-e" id={`co-${id}-e`}>
          {errors[id]}
        </span>
      )}
    </p>
  );

  return (
    <div className="co">
      <form
        className="co-form"
        onSubmit={send}
        onInput={(e) => {
          const id = (e.target as HTMLInputElement).name;
          if (errors[id]) setErrors(({ [id]: _gone, ...rest }) => rest);
        }}
        noValidate
      >
        <h1>Checkout</h1>
        <div className="co-two">
          {field("name", "Full name", { autoComplete: "name" })}
          {field("phone", "Phone number", { autoComplete: "tel", inputMode: "tel", placeholder: "07X XXX XXXX" })}
        </div>
        {field("address", "Delivery address", { autoComplete: "street-address" })}
        <div className="co-two">
          {field("city", "City", { autoComplete: "address-level2" })}
          <p className="field">
            <label htmlFor="co-payment">How would you like to pay?</label>
            <select id="co-payment" name="payment" defaultValue="Agree on WhatsApp">
              <option>Agree on WhatsApp</option>
              {site.mintpay && <option>Mintpay, 3 payments</option>}
            </select>
          </p>
        </div>
        <p className="field">
          <label htmlFor="co-note">Note (optional)</label>
          <textarea id="co-note" name="note" rows={3} />
        </p>
        <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {fail && (
          <p className="field-e" role="alert">
            {fail}
          </p>
        )}
        <button className="btn btn-rose btn-wide" type="submit" disabled={busy || !ready}>
          {busy ? "Placing order" : "Place order"}
        </button>
        <p className="co-small">No payment is taken here. We confirm the total, delivery and payment with you on WhatsApp.</p>
      </form>

      <aside className="co-sum" aria-label="Order summary">
        <ul className="drawer-lines">
          {lines.map((l) => (
            <li key={l.slug + l.option}>
              <Link className="line-pic" href={`/product/${l.slug}`} style={{ background: l.product.ground }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/cut/${l.opt.cut ?? l.product.cut}.webp`} alt="" />
              </Link>
              <div className="line-text">
                <b>{l.product.name}</b>
                <span>{l.opt.label}</span>
                <div className="qty">
                  <button type="button" aria-label={`Remove one ${l.product.name}`} onClick={() => setQty(l.slug, l.option, l.qty - 1)}>
                    <IconMinus />
                  </button>
                  <span>{l.qty}</span>
                  <button type="button" aria-label={`Add one more ${l.product.name}`} onClick={() => setQty(l.slug, l.option, l.qty + 1)}>
                    <IconPlus />
                  </button>
                </div>
              </div>
              <span className="line-total">{money(l.total)}</span>
            </li>
          ))}
        </ul>
        <dl>
          <div>
            <dt>Subtotal</dt>
            <dd>{money(subtotal)}</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>{free ? "Free" : "Confirmed on WhatsApp"}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
