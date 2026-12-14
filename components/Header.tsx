"use client";

import Image from "next/image";
import { useState } from "react";
import { ORDER_URL } from "@/data/menu";

const links = [
  { href: "#signatures", label: "Signatures" },
  { href: "#menu", label: "Menu" },
  { href: "#boards", label: "Menu Boards" },
  { href: "#deal", label: "Combo Deal" },
  { href: "#craft", label: "Our Craft" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="logo-link" aria-label="Bun & Patty — home">
          <Image src="/images/logo.png" alt="Bun & Patty" width={900} height={300} priority className="logo" />
        </a>
        <nav className="main-nav" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn-green btn-small" href={ORDER_URL} target="_blank" rel="noreferrer">
            Order Online
          </a>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
