import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className="text-sm font-bold uppercase tracking-widest text-royal">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-lg text-gray-600">{subtitle}</p>}
      <div className="mx-auto mt-4 h-1 w-16 rounded bg-gold" />
    </div>
  );
}

export function PageHero({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode }) {
  return (
    <section className="bg-navy px-4 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-widest text-gold-light">G-GAC · Your Gateway to Global Education</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-white/80">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-royal px-4 py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-white/85">{text}</p>
        </div>
        <Link
          href="/#consultation"
          className="shrink-0 rounded-full bg-gold px-6 py-3 font-bold text-navy transition-colors hover:bg-gold-light"
        >
          Book a Free Consultation
        </Link>
      </div>
    </section>
  );
}
