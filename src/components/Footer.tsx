import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="text-xl font-bold">G-GAC</p>
          <p className="mt-1 text-sm text-gold-light">{SITE.tagline}</p>
          <p className="mt-3 text-sm text-white/70">{SITE.slogan}</p>
          <p className="mt-3 text-sm text-white/70">{SITE.description}</p>
        </div>

        <div>
          <p className="font-bold text-gold-light">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/80 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-white/50">
            Coming in Phase 2: News, Apply Now, Contact Us &amp; Student Portal.
          </p>
        </div>

        <div>
          <p className="font-bold text-gold-light">Our Offices</p>
          {SITE.offices.map((office) => (
            <div key={office.city} className="mt-3 text-sm text-white/80">
              <p className="font-semibold text-white">{office.city}</p>
              <p>{office.address}</p>
              <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="text-gold-light">
                {office.phone}
              </a>
            </div>
          ))}
        </div>

        <div>
          <p className="font-bold text-gold-light">Contact</p>
          <p className="mt-3 text-sm text-white/80">
            Email:{" "}
            <a href={`mailto:${SITE.email}`} className="text-gold-light">
              {SITE.email}
            </a>
          </p>
          <p className="mt-2 text-sm text-white/80">
            Phones: {SITE.phoneDisplay.join(" / ")}
          </p>
          <p className="mt-4 text-sm font-semibold">Follow us</p>
          <div className="mt-2 flex gap-3 text-sm">
            <a href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">Facebook</a>
            <a href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">Instagram</a>
            <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © 2026 {SITE.name} ({SITE.shortName}). All rights reserved.
      </div>
    </footer>
  );
}
