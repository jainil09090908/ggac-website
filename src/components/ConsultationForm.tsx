"use client";

import { useState } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import { destinations } from "@/lib/data";

export default function ConsultationForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number so we can reach you.");
      return;
    }
    setError("");
    setSent(true);
  }

  if (sent) {
    const text = `Hello G-GAC, my name is ${name}. Phone: ${phone}. I am interested in studying in ${destination || "abroad"}. ${message}`;
    return (
      <div className="rounded-2xl bg-white p-6 shadow-lg">
        <h3 className="text-xl font-bold text-navy">Thank you, {name}!</h3>
        <p className="mt-2 text-gray-600">
          Your consultation request is ready. Send it to us on WhatsApp now and our team will reply — or email us at{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold text-royal">{SITE.email}</a>.
        </p>
        <a
          href={whatsappLink(text)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full bg-gold px-6 py-3 font-bold text-navy hover:bg-gold-light"
        >
          Send via WhatsApp
        </a>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="ml-3 text-sm font-medium text-royal underline"
        >
          Edit details
        </button>
        <p className="mt-4 text-xs text-gray-500">
          Online booking with saved records arrives in Phase 2 (Student Portal + Admin).
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-lg">
      <h3 className="text-xl font-bold text-navy">Request a Free Consultation</h3>
      <p className="mt-1 text-sm text-gray-600">Tell us where you want to study — we will guide you from there.</p>
      <div className="mt-4 space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name *"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone / WhatsApp number *"
          type="tel"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
        />
        <select
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-royal"
        >
          <option value="">Preferred destination</option>
          {destinations.map((d) => (
            <option key={d.slug} value={d.country}>{d.country}</option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What would you like to study? (optional)"
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
        />
        {error && <p className="text-sm font-medium text-red-600">{error}</p>}
        <button type="submit" className="w-full rounded-full bg-royal px-6 py-3 font-bold text-white transition-colors hover:bg-navy">
          Request Consultation
        </button>
        <p className="text-xs text-gray-500">
          By submitting, you agree to be contacted about studying abroad. We never share your details.
        </p>
      </div>
    </form>
  );
}
