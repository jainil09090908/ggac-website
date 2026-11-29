import type { Metadata } from "next";
import { destinations } from "@/lib/data";
import { PageHero, SectionHeading, CtaBand } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Study Destinations",
  description: "Compare study destinations with G-GAC — UK, Canada, USA, Australia, Germany, Ireland, Netherlands and Türkiye: tuition, living costs, visas and intakes.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        title="Study Destinations"
        subtitle="Where will you study? Compare tuition, living costs, visa requirements and intakes — then talk to us about the best fit for your grades and budget."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="8 destinations" title="Choose Your Country" subtitle="Tuition and living costs below are indicative ranges. We confirm exact figures with each university before you apply." />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {destinations.map((d) => (
            <article key={d.slug} id={d.slug} className="scroll-mt-28 rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-royal">{d.region}</p>
                  <h2 className="mt-1 text-2xl font-bold text-navy">{d.country}</h2>
                </div>
                <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-navy">Intakes: {d.intakes}</span>
              </div>
              <p className="mt-3 text-gray-600">{d.summary}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex gap-2"><dt className="w-28 shrink-0 font-semibold text-navy">Tuition</dt><dd className="text-gray-600">{d.tuitionRange}</dd></div>
                <div className="flex gap-2"><dt className="w-28 shrink-0 font-semibold text-navy">Living cost</dt><dd className="text-gray-600">{d.livingCost}</dd></div>
                <div className="flex gap-2"><dt className="w-28 shrink-0 font-semibold text-navy">Visa</dt><dd className="text-gray-600">{d.visa}</dd></div>
              </dl>
              <ul className="mt-4 flex flex-wrap gap-2">
                {d.highlights.map((h) => (
                  <li key={h} className="rounded-full bg-royal/10 px-3 py-1 text-xs font-semibold text-royal">{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Can't decide between two countries?" text="Book a free consultation and we will compare them for your grades, budget and career goals — honestly." />
    </>
  );
}
