"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories, money } from "@/data/products";
import { site, whatsappLink } from "@/data/site";
import { useBag } from "@/lib/bag";
import { IconBag, IconClose, IconHeart, IconSearch, IconWhatsApp } from "./Icons";
import SearchPanel from "./SearchPanel";
import Wordmark from "./Wordmark";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/ritual", label: "Find my ritual" },
  { href: "/#ingredients", label: "Ingredients" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const { count, setOpen, saved, ready } = useBag();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [hide, setHide] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [path]);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setAtTop(y < 60);
      if (Math.abs(y - last) < 6) return;
      setHide(y > last && y > 260);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("no-scroll", menu);
    if (menu) window.__lenis?.stop();
    else window.__lenis?.start();
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        menuBtn.current?.focus();
      }
    };
    if (menu) window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  return (
    <>
      <header className="top" data-hide={hide && !menu ? "1" : ""} data-top={atTop ? "1" : ""}>
        <p className="strip">
          Free islandwide delivery on orders over <b>{money(site.freeDeliveryFrom)}</b>
        </p>
        <div className="bar">
          <Link href="/" className="brand" aria-label={`${site.name}, home`}>
            <Wordmark className="brand-word" title="" />
            <span>by Ishanio</span>
          </Link>
          <nav className="bar-nav" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="bar-tools">
            <button type="button" className="tool" onClick={() => setSearch(true)} aria-label="Search">
              <IconSearch />
            </button>
            <a className="tool tool-wa" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Message us on WhatsApp">
              <IconWhatsApp />
            </a>
            <Link className="tool tool-heart" href="/saved" aria-label={`Saved products${ready && saved.length ? `, ${saved.length}` : ""}`}>
              <IconHeart on={ready && saved.length > 0} />
            </Link>
            <button type="button" className="tool tool-bag" onClick={() => setOpen(true)} aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}>
              <IconBag />
              {ready && count > 0 && <span className="badge" key={count}>{count}</span>}
            </button>
            <button
              ref={menuBtn}
              type="button"
              className="tool tool-menu"
              aria-expanded={menu}
              aria-controls="menu"
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenu((m) => !m)}
            >
              {menu ? <IconClose /> : <i className="burger" />}
            </button>
          </div>
        </div>
      </header>

      <div id="menu" className="menu" data-open={menu ? "1" : ""} inert={!menu}>
        <nav aria-label="Menu">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} style={{ transitionDelay: `${0.06 * i + 0.1}s` }} onClick={() => setMenu(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="menu-cats">
          {categories.map((c) => (
            <Link key={c.id} href={`/shop?category=${c.id}`} onClick={() => setMenu(false)}>
              {c.label}
            </Link>
          ))}
        </div>
        <p>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </p>
      </div>

      <SearchPanel open={search} onClose={() => setSearch(false)} />
    </>
  );
}
