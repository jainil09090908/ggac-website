import Link from "next/link";
import type { Metadata } from "next";
import { SITE, whatsappLink } from "@/lib/site";
import { destinations, universities, courses, scholarships, services, stories } from "@/lib/data";
import { SectionHeading, CtaBand } from "@/components/Shared";
import ConsultationForm from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: `${SITE.name} (G-GAC) — ${SITE.tagline}`,
  description: SITE.description,
};

const stats = [
  { value: "8+", label: "Study destinations" },
  { value: "12+", label: "Partner universities listed" },
  { value: "8", label: "Scholarship programs tracked" },
  { value: "2", label: "Offices — Juba & Kampala" },
];

const steps = [
  { n: "1", title: "Free consultation", text: "Tell us your grades, budget and dreams. We match you to the right country and course." },
  { n: "2", title: "Apply & scholarships", text: "We prepare your application and help you apply for scholarships you qualify for." },
  { n: "3", title: "Visa & pre-departure", text: "Visa support, accommodation, flights and a full pre-departure checklist." },
  { n: "4", title: "Fly & study", text: "Arrive prepared, settle in, and start your degree with our team behind you." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy px-4 py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-light">
              {SITE.tagline}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Study abroad with us.
            </h1>
            <p className="mt-5 text-lg text-white/80">
              G-GAC helps students in South Sudan and Uganda gain admission, scholarships and study
              opportunities abroad — in the UK, Canada, USA, Australia, Germany and more.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hello G-GAC, I would like a free consultation about studying abroad.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-6 py-3 font-bold text-navy hover:bg-gold-light"
              >
                Chat on WhatsApp
              </a>
              <Link
                href="/destinations"
                className="rounded-full border border-white/40 px-6 py-3 font-bold text-white hover:bg-white/10"
              >
                Explore Destinations
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl bg-white/10 p-3">
                  <p className="text-2xl font-bold text-gold-light">{s.value}</p>
                  <p className="text-xs text-white/80">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="consultation">
            <ConsultationForm />
          </div>
        </div>
      </section>

      {/* Destinations preview */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading
          eyebrow="Where you can study"
          title="Popular Study Destinations"
          subtitle="From the UK to Canada, Germany to Australia — compare tuition, living costs and intakes."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.slice(0, 4).map((d) => (
            <article key={d.slug} className="rounded-2xl border border-gray-200 p-6 shadow-sm transition-shadow hover:shadow-lg">
              <p className="text-xs font-bold uppercase tracking-widest text-royal">{d.region}</p>
              <h3 className="mt-2 text-xl font-bold text-navy">{d.country}</h3>
              <p className="mt-2 text-sm text-gray-600">{d.summary}</p>
              <p className="mt-3 text-sm"><span className="font-semibold">Tuition:</span> {d.tuitionRange}</p>
              <p className="mt-1 text-sm"><span className="font-semibold">Intakes:</span> {d.intakes}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/destinations" className="font-bold text-royal underline">See all destinations →</Link>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="How it works" title="Your Journey in 4 Steps" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-lg font-bold text-gold-light">{s.n}</span>
                <h3 className="mt-4 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="What we do" title="Our Services" subtitle="End-to-end support, from your first question to your first day on campus." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s) => (
            <article key={s.slug} className="rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg">
              <h3 className="text-lg font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/services" className="font-bold text-royal underline">See all services →</Link>
        </div>
      </section>

      {/* Universities + courses preview */}
      <section className="bg-navy px-4 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Where our students go" title="Universities & Courses" subtitle="" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold text-gold-light">Featured universities</h3>
              <ul className="mt-4 space-y-3">
                {universities.slice(0, 4).map((u) => (
                  <li key={u.slug} className="rounded-xl bg-white/10 p-4">
                    <p className="font-bold">{u.name}</p>
                    <p className="text-sm text-white/75">{u.city}, {u.country} · {u.tuition}</p>
                  </li>
                ))}
              </ul>
              <Link href="/universities" className="mt-4 inline-block font-bold text-gold-light underline">Browse all universities →</Link>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gold-light">Popular courses</h3>
              <ul className="mt-4 space-y-3">
                {courses.slice(0, 4).map((c) => (
                  <li key={c.slug} className="rounded-xl bg-white/10 p-4">
                    <p className="font-bold">{c.title}</p>
                    <p className="text-sm text-white/75">{c.level} · {c.field} · {c.duration}</p>
                  </li>
                ))}
              </ul>
              <Link href="/courses" className="mt-4 inline-block font-bold text-gold-light underline">Browse all courses →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarships preview */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="Funding your dream" title="Scholarships Worth Knowing" subtitle="Full and partial scholarships our students apply for — check the official pages for current deadlines." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {scholarships.slice(0, 4).map((s) => (
            <article key={s.slug} className="rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg">
              <p className="text-xs font-bold uppercase tracking-widest text-royal">{s.provider}</p>
              <h3 className="mt-2 text-lg font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.amount}</p>
              <p className="mt-2 text-sm text-gray-500">{s.deadline}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/scholarships" className="font-bold text-royal underline">See all scholarships →</Link>
        </div>
      </section>

      {/* Success stories preview */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Student success" title="They Studied Abroad With Us" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {stories.slice(0, 3).map((s) => (
              <figure key={s.slug} className="rounded-2xl bg-white p-6 shadow-sm">
                <blockquote className="text-gray-700">“{s.quote}”</blockquote>
                <figcaption className="mt-4">
                  <p className="font-bold text-navy">{s.name}</p>
                  <p className="text-sm text-gray-500">{s.course} · {s.university}, {s.destination}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/success-stories" className="font-bold text-royal underline">Read more success stories →</Link>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="Visit us" title="Two Offices, One Team" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SITE.offices.map((o) => (
            <div key={o.city} className="rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-navy">{o.city}</h3>
              <p className="mt-2 text-gray-600">{o.address}</p>
              <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="mt-3 inline-block font-bold text-royal">{o.phone}</a>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Ready to start your study-abroad journey?"
        text="Book a free consultation today — online or in person in Juba or Kampala. We will map your next step together."
      />
    </>
  );
}
