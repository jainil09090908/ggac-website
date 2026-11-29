"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy text-white shadow-lg">
      <div className="bg-navy-deep text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5">
          <p className="text-white/80">
            {SITE.offices[0].city} · {SITE.offices[1].city}
          </p>
          <div className="flex gap-4">
            <a href={`mailto:${SITE.email}`} className="text-white/80 hover:text-gold-light">
              {SITE.email}
            </a>
            <a href={`tel:${SITE.phones[0]}`} className="text-white/80 hover:text-gold-light">
              {SITE.phoneDisplay[0]}
            </a>
          </div>
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-xl font-bold text-navy">
            G
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold tracking-tight">G-GAC</span>
            <span className="block text-[11px] text-gold-light">{SITE.tagline}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                pathname === link.href ? "bg-white/10 text-gold-light" : "text-white/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href={whatsappLink("Hello G-GAC, I would like a free consultation about studying abroad.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-gold-light"
          >
            Free Consultation
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="rounded-md border border-white/30 px-3 py-2 text-sm font-medium lg:hidden"
        >
          {open ? "Close ✕" : "Menu ☰"}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-4 pb-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                pathname === link.href ? "bg-white/10 text-gold-light" : "text-white/90"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={whatsappLink("Hello G-GAC, I would like a free consultation about studying abroad.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-full bg-gold px-5 py-2.5 text-center text-sm font-bold text-navy"
          >
            Free Consultation on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
