"use client";

import { useMemo, useState } from "react";
import { universities } from "@/lib/data";
import { PageHero, CtaBand } from "@/components/Shared";

export default function UniversitiesPage() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("All");

  const countries = useMemo(() => ["All", ...Array.from(new Set(universities.map((u) => u.country)))], []);
  const filtered = universities.filter((u) => {
    const matchesQuery = (u.name + u.city + u.country).toLowerCase().includes(query.toLowerCase());
    const matchesCountry = country === "All" || u.country === country;
    return matchesQuery && matchesCountry;
  });

  return (
    <>
      <PageHero
        title="Universities"
        subtitle="Universities our students apply to — search by name or filter by country. Tuition figures are indicative; we confirm exact fees with each university before you apply."
      />
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search universities, cities…"
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
          />
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-royal"
          >
            {countries.map((c) => (
              <option key={c} value={c}>{c === "All" ? "All countries" : c}</option>
            ))}
          </select>
        </div>
        <p className="mt-4 text-sm text-gray-500">Showing {filtered.length} of {universities.length} universities (starter list — the full partner list is managed in the admin dashboard in Phase 2).</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((u) => (
            <article key={u.slug} className="rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg">
              <p className="text-xs font-bold uppercase tracking-widest text-royal">{u.country}</p>
              <h2 className="mt-2 text-xl font-bold text-navy">{u.name}</h2>
              <p className="mt-1 text-sm text-gray-500">{u.city} · {u.ranking}</p>
              <p className="mt-3 text-sm"><span className="font-semibold">Tuition:</span> {u.tuition}</p>
              <p className="mt-3 text-sm font-semibold text-navy">Popular courses</p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {u.popularCourses.map((c) => (
                  <li key={c} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">{c}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-10 text-center text-gray-600">No universities match that search. Try another name or country — or ask us on WhatsApp and we will find options for you.</p>
        )}
      </section>
      <CtaBand title="Want to apply to one of these universities?" text="We will check entry requirements, deadlines and scholarships for you — free consultation, no obligation." />
    </>
  );
}
