"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { money } from "@/data/products";
import { site } from "@/data/site";
import { useBag } from "@/lib/bag";
import { IconClose, IconMinus, IconPlus } from "./Icons";

export default function BagDrawer() {
  const { open, setOpen, lines, subtotal, setQty, count } = useBag();
  const dlg = useRef<HTMLDialogElement>(null);
  const path = usePathname();

  useEffect(() => setOpen(false), [path, setOpen]);

  useEffect(() => {
    const d = dlg.current!;
    if (open && !d.open) {
      d.showModal();
      window.__lenis?.stop();
    }
    if (!open) {
      if (d.open) d.close();
      window.__lenis?.start();
    }
  }, [open]);

  const left = Math.max(0, site.freeDeliveryFrom - subtotal);
  const share = Math.min(1, subtotal / site.freeDeliveryFrom);

  return (
    <dialog
      ref={dlg}
      className="drawer"
      aria-label="Your bag"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === dlg.current && setOpen(false)}
    >
      <div className="drawer-in" data-lenis-prevent>
        <div className="drawer-head">
          <h2>Your bag</h2>
          <button type="button" className="tool" onClick={() => setOpen(false)} aria-label="Close bag">
            <IconClose />
          </button>
        </div>

        {count === 0 ? (
          <div className="drawer-empty">
            <p>Your bag is empty.</p>
            <Link className="btn btn-rose" href="/shop" onClick={() => setOpen(false)}>
              Shop all products
            </Link>
          </div>
        ) : (
          <>
            <div className="free">
              <p>{left > 0 ? <>Add {money(left)} more for free islandwide delivery</> : <>You have free islandwide delivery</>}</p>
              <div className="free-bar">
                <i style={{ transform: `scaleX(${share})` }} />
              </div>
            </div>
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
                      <span aria-live="polite">{l.qty}</span>
                      <button type="button" aria-label={`Add one more ${l.product.name}`} onClick={() => setQty(l.slug, l.option, l.qty + 1)}>
                        <IconPlus />
                      </button>
                    </div>
                  </div>
                  <span className="line-total">{money(l.total)}</span>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <p>
                <span>Subtotal</span>
                <b>{money(subtotal)}</b>
              </p>
              <Link className="btn btn-rose btn-wide" href="/checkout" onClick={() => setOpen(false)}>
                Go to checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
