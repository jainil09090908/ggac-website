import type { Metadata } from "next";
import { services } from "@/lib/data";
import { PageHero, SectionHeading, CtaBand } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Our Services",
  description: "G-GAC services: career counselling, university applications, scholarship guidance, visa support, English test preparation, pre-departure support and consultation booking.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Everything you need to study abroad, in one place — from your first question to your first day on campus."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="End-to-end support" title="What We Do For You" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.slug} id={s.slug} className="scroll-mt-28 rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg">
              <h2 className="text-lg font-bold text-navy">{s.title}</h2>
              <p className="mt-2 text-sm text-gray-600">{s.description}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-gray-700">
                {s.points.map((p) => (
                  <li key={p}>✓ {p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading eyebrow="Our promise" title="One Team, Start to Finish" />
          <p className="mt-6 text-lg text-gray-600">
            You will not be passed from stranger to stranger. One counsellor follows your case
            from consultation to visa to pre-departure — and you can always reach us on WhatsApp,
            by email, or in person in Juba or Kampala.
          </p>
        </div>
      </section>
      <CtaBand title="Which service do you need first?" text="Most students start with a free consultation. Book one today and we will plan your next step together." />
    </>
  );
}
