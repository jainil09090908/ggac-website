"use client";

import { useMemo, useState } from "react";
import { courses } from "@/lib/data";
import { PageHero, CtaBand } from "@/components/Shared";

export default function CoursesPage() {
  const [level, setLevel] = useState("All");
  const [field, setField] = useState("All");

  const levels = useMemo(() => ["All", ...Array.from(new Set(courses.map((c) => c.level)))], []);
  const fields = useMemo(() => ["All", ...Array.from(new Set(courses.map((c) => c.field)))], []);
  const filtered = courses.filter(
    (c) => (level === "All" || c.level === level) && (field === "All" || c.field === field)
  );

  return (
    <>
      <PageHero
        title="Courses and Programs"
        subtitle="From foundation pathways to PhDs — filter by level and field to find a course that fits your grades and your future."
      />
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col gap-3 sm:flex-row">
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-royal">
            {levels.map((l) => (<option key={l} value={l}>{l === "All" ? "All levels" : l}</option>))}
          </select>
          <select value={field} onChange={(e) => setField(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-royal">
            {fields.map((f) => (<option key={f} value={f}>{f === "All" ? "All fields" : f}</option>))}
          </select>
        </div>
        <p className="mt-4 text-sm text-gray-500">Showing {filtered.length} of {courses.length} programs (starter list).</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <article key={c.slug} className="rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg">
              <div className="flex gap-2">
                <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-gold-light">{c.level}</span>
                <span className="rounded-full bg-royal/10 px-3 py-1 text-xs font-bold text-royal">{c.field}</span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-navy">{c.title}</h2>
              <p className="mt-2 text-sm text-gray-600"><span className="font-semibold">Duration:</span> {c.duration}</p>
              <p className="mt-2 text-sm text-gray-600"><span className="font-semibold">Entry:</span> {c.entry}</p>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p className="mt-10 text-center text-gray-600">No courses match those filters. Try a different level or field.</p>}
      </section>
      <CtaBand title="Not sure which course fits you?" text="Bring your grades and your interests to a free consultation — we will map the right level, field and university together." />
    </>
  );
}
