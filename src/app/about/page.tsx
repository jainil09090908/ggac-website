import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { PageHero, SectionHeading, CtaBand } from "@/components/Shared";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${SITE.name} (G-GAC) — an education consultancy in Juba and Kampala helping students study abroad with admission, scholarship and visa support.`,
};

const values = [
  { title: "Honesty", text: "We tell you the real costs, real chances and real timelines — no false promises." },
  { title: "Student first", text: "Your goals, grades and budget decide the plan — not our commissions." },
  { title: "End-to-end care", text: "From counselling to visa to pre-departure, one team walks with you the whole way." },
  { title: "Access for all", text: "We work to make global education reachable for students in South Sudan and Uganda." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Great Global Academic Consultant"
        subtitle="We are an education consultancy based in Juba, South Sudan and Kampala, Uganda. Our work is simple: help talented students reach world-class universities — with admission, scholarships and honest guidance."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title="Your Gateway to Global Education" />
            <p className="mt-6 text-lg text-gray-600">
              Great Global Academic Consultant (G-GAC) assists students in obtaining admission,
              scholarships and study opportunities abroad. We serve students and families across
              South Sudan and Uganda, with offices in Juba and Kampala.
            </p>
            <p className="mt-4 text-lg text-gray-600">
              Whether you want a bachelor&apos;s degree, a master&apos;s, a PhD, or a foundation
              pathway — and whether your budget is big or small — we help you find a real,
              achievable route to study abroad.
            </p>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl bg-navy p-6 text-white">
              <h3 className="text-xl font-bold text-gold-light">Our Mission</h3>
              <p className="mt-2 text-white/85">To open global education to students in South Sudan and Uganda through honest counselling, strong applications and full support until enrolment.</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-navy">Our Vision</h3>
              <p className="mt-2 text-gray-600">A generation of graduates from our region studying, working and leading anywhere in the world — and bringing that knowledge home.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="What we stand for" title="Our Values" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-navy">{v.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="Why choose G-GAC" title="Why Students Choose Us" />
        <ul className="mx-auto mt-10 max-w-3xl space-y-4 text-lg text-gray-700">
          <li>✓ Two offices you can walk into — Juba and Kampala — plus online consultations.</li>
          <li>✓ Scholarship guidance, not just applications — we actively look for funding for you.</li>
          <li>✓ Visa and pre-departure support, so you arrive prepared, not surprised.</li>
          <li>✓ Clear, honest advice about costs, timelines and your real chances.</li>
        </ul>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SITE.offices.map((o) => (
            <div key={o.city} className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-navy">{o.city}</h3>
              <p className="mt-2 text-gray-600">{o.address}</p>
              <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="mt-3 inline-block font-bold text-royal">{o.phone}</a>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-gray-600">
          Want to meet the team? <Link href="/#consultation" className="font-bold text-royal underline">Book a free consultation</Link> — online or in person.
        </p>
      </section>
      <CtaBand title="Not sure where to start?" text="Tell us your grades and your dream. We will help you find a country, course and budget that fit." />
    </>
  );
}
