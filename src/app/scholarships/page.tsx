import type { Metadata } from "next";
import { scholarships } from "@/lib/data";
import { PageHero, SectionHeading, CtaBand } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Scholarships",
  description: "Scholarships for students from South Sudan and Uganda — Chevening, Commonwealth, DAAD, Australia Awards, Türkiye Burslari and more. Eligibility and deadlines with G-GAC.",
};

export default function ScholarshipsPage() {
  return (
    <>
      <PageHero
        title="Scholarships"
        subtitle="Funding can make study abroad possible. These are the major scholarships our students apply for — always check the official page for current deadlines and rules."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="Funding" title="Scholarships to Apply For" subtitle="Deadlines below are indicative. G-GAC confirms the current deadline with you before you apply." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {scholarships.map((s) => (
            <article key={s.slug} className="rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-royal">{s.provider}</p>
                  <h2 className="mt-1 text-xl font-bold text-navy">{s.title}</h2>
                </div>
                <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-navy">{s.level}</span>
              </div>
              <p className="mt-3 font-semibold text-gray-800">{s.amount}</p>
              <p className="mt-2 text-sm text-gray-600"><span className="font-semibold">Who can apply:</span> {s.eligibility}</p>
              <p className="mt-2 text-sm text-gray-600"><span className="font-semibold">Deadline:</span> {s.deadline}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-navy p-8 text-white">
          <h2 className="text-2xl font-bold text-gold-light">How G-GAC helps with scholarships</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-white/85">
            <li>We find every scholarship you are eligible for — not just the famous ones.</li>
            <li>We review your essays, documents and references before you submit.</li>
            <li>We track deadlines and prepare you for interviews.</li>
            <li>We also check university merit discounts, which many students miss.</li>
          </ol>
        </div>
      </section>
      <CtaBand title="Could a scholarship fund your degree?" text="Book a free consultation and we will check which scholarships fit your grades, level and destination." />
    </>
  );
}
