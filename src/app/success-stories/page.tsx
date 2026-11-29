import type { Metadata } from "next";
import { stories } from "@/lib/data";
import { PageHero, SectionHeading, CtaBand } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Student Success Stories",
  description: "Student success stories from G-GAC — students from South Sudan and Uganda now studying in the UK, Canada, Germany, Australia, Türkiye and Ireland.",
};

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero
        title="Student Success Stories"
        subtitle="Real students, real journeys. These are the stories of students we helped reach universities abroad — and the next one could be yours."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="They did it" title="From Juba & Kampala to the World" subtitle="Starter stories are shown with first name + initial only. Real photos and full stories (with student consent) will replace these in Phase 2." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <figure key={s.slug} className="flex flex-col rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-xl font-bold text-gold-light">
                {s.name.charAt(0)}
              </div>
              <blockquote className="mt-4 flex-1 text-gray-700">“{s.quote}”</blockquote>
              <figcaption className="mt-5 border-t border-gray-100 pt-4">
                <p className="font-bold text-navy">{s.name}</p>
                <p className="text-sm text-gray-500">{s.course}</p>
                <p className="text-sm text-gray-500">{s.university} · {s.destination}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CtaBand title="Your story could be next" text="Book a free consultation today. Tell us where you want to go — we will help you get there." />
    </>
  );
}
