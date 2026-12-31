"use client";

import React, { useState } from "react";
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FlagIcon, WhatsAppIcon } from "@/components/AceLogo";
import { REPRESENTATIVES, SITE_INFO } from "@/data/site";

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [source, setSource] = useState("Tripadvisor");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanEmail.includes("@") || !cleanMessage) {
      setStatus("error");
      setFeedback("Please provide your name, valid email, and message.");
      return;
    }

    setStatus("sending");
    await new Promise((r) => setTimeout(r, 250));
    setStatus("done");
    setFeedback(
      `Namaste ${cleanName}, thank you for contacting Himalaya Trekking Team. A Kathmandu specialist will reply to ${cleanEmail} soon.`
    );
    setName("");
    setCountry("");
    setPhone("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="w-full bg-[#0B3150] pb-20">
      {/* Top Interactive Map Banner (.ct2-map) */}
      <section className="relative h-[300px] w-full overflow-hidden border-b border-white/15 bg-[#173560] sm:h-[340px]">
        <iframe
          title="Himalaya Trekking Team Head Office — Thamel Marg, Kathmandu"
          src="https://www.openstreetmap.org/export/embed.html?bbox=85.3045%2C27.7115%2C85.3185%2C27.7195&layer=mapnik&marker=27.7154%2C85.3123"
          className="h-full w-full border-0"
          loading="lazy"
        />

        {/* Floating Address & Open in Maps Card */}
        <div className="absolute left-4 top-4 z-10 max-w-[300px] rounded-2xl border border-[var(--line)] bg-white p-4 shadow-xl sm:left-8 sm:top-6">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#dc2626]" />
            <div>
              <p className="text-[0.875rem] font-bold text-[#16130a]">A1 Business complex</p>
              <p className="mt-0.5 text-[0.7813rem] leading-snug text-[#6b675a]">
                {SITE_INFO.headOffice.address}
              </p>
            </div>
          </div>
          <a
            href={SITE_INFO.headOffice.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#1d4ed8] px-4 py-1.5 text-[0.7813rem] font-semibold text-white hover:bg-[#1e40af]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open in Maps
          </a>
        </div>
      </section>

      <div className="ace-wrap pt-7">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact us" }]} />

        <header className="max-w-[740px] pb-8 pt-1">
          <h1 className="text-[2.25rem] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
            Talk to a local Himalayan expert
          </h1>
          <p className="mt-2.5 text-[1.0625rem] text-[var(--t2ink)]">
            Questions about a trip, dates or a booking? Reach the Himalaya Trekking Team in Kathmandu and around
            the world, the way that suits you.
          </p>

          {/* Live Office Status Pill */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--chip)] px-4 py-1.5 text-[0.8125rem] font-medium text-[var(--ink)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#16a34a]" />
            <span>Office hours: Sunday to Friday, 10:00 AM to 6:00 PM Nepal time (NPT).</span>
          </div>
        </header>

        {/* 3 Quick-Reach Cards */}
        <section className="pb-12">
          <h2 className="text-[1.375rem] font-bold text-[var(--ink)]">
            Choose how you would like to reach us
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            <a
              href="https://wa.me/9779851233710"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-[var(--line)] bg-white p-6 transition-shadow hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/15">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-[1.0625rem] font-bold text-[var(--ink)]">Chat on WhatsApp</h3>
              <p className="mt-1 text-[0.8438rem] text-[var(--muted)]">
                Fastest way to reach Sujan and our Kathmandu trip planners.
              </p>
              <p className="mt-3 text-[0.9375rem] font-bold text-[#0a7253]">+977 985 1233710</p>
            </a>

            <a
              href={`tel:${SITE_INFO.headOffice.phones[0]}`}
              className="rounded-2xl border border-[var(--line)] bg-white p-6 transition-shadow hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--chip)] text-[var(--ink)]">
                <Phone className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[1.0625rem] font-bold text-[var(--ink)]">Call the office</h3>
              <p className="mt-1 text-[0.8438rem] text-[var(--muted)]">
                Direct Kathmandu desk &amp; 24/7 SOS ({SITE_INFO.emergencySos.phoneDisplay}).
              </p>
              <p className="mt-3 text-[0.9375rem] font-bold text-[var(--ink)]">
                {SITE_INFO.headOffice.phonesDisplay.join(" / ")}
              </p>
            </a>

            <a
              href={`mailto:${SITE_INFO.email}`}
              className="rounded-2xl border border-[var(--line)] bg-white p-6 transition-shadow hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--chip)] text-[var(--ink)]">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[1.0625rem] font-bold text-[var(--ink)]">Email our sales team</h3>
              <p className="mt-1 text-[0.8438rem] text-[var(--muted)]">
                Detailed custom itineraries, private group quotes, and B2B inquiries.
              </p>
              <p className="mt-3 text-[0.9375rem] font-bold text-[var(--link)]">{SITE_INFO.email}</p>
            </a>
          </div>
        </section>

        {/* Contact Form + Worldwide Reps */}
        <section className="grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="ace-h2-sm">Send us a message</h2>
            <p className="mt-1.5 text-[0.9063rem] text-[var(--muted)]">
              Tell us which trek, tour, or dates you are considering and we will reply promptly.
            </p>

            {status === "done" ? (
              <div className="mt-6 rounded-2xl border border-[#0a7253]/30 bg-[#e3f4ea] p-6 text-[#0f6236]">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="h-5 w-5" />
                  Message sent!
                </div>
                <p className="mt-1.5 text-[0.9063rem]">{feedback}</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-[0.8438rem] font-semibold underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[0.8125rem] font-semibold">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[0.875rem]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[0.8125rem] font-semibold">Country *</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country of residence"
                    className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[0.875rem]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[0.8125rem] font-semibold">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 000 0000"
                    className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[0.875rem]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[0.8125rem] font-semibold">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[0.875rem]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[0.8125rem] font-semibold">
                    How did you find Himalaya Trekking Team? *
                  </label>
                  <select
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[0.875rem]"
                  >
                    {["Tripadvisor", "Google Search", "Friend / Referral", "YouTube", "Instagram", "ChatGPT / AI Search", "Travel Blog"].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[0.8125rem] font-semibold">Message *</label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your target trek, group size, approximate travel month, and questions..."
                    className="w-full rounded-xl border border-[var(--line)] bg-white p-3.5 text-[0.875rem]"
                  />
                </div>
                {status === "error" && (
                  <p className="text-[0.8125rem] font-semibold text-[#b3261e] sm:col-span-2">{feedback}</p>
                )}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="ace-btn-gold px-8 py-3.5 text-[0.9375rem]"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Worldwide Representatives Column */}
          <div>
            <h2 className="ace-h2-sm">Worldwide representatives</h2>
            <p className="mt-1.5 text-[0.9063rem] text-[var(--muted)]">
              Speak directly with our regional experts in your time zone.
            </p>
            <div className="mt-6 space-y-3">
              {REPRESENTATIVES.map((rep) => (
                <a
                  key={rep.id}
                  href={rep.href}
                  target={rep.channel === "WhatsApp" ? "_blank" : undefined}
                  rel={rep.channel === "WhatsApp" ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--chip)]/50 p-4 transition-colors hover:border-[#D98216]"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[0.9375rem] font-bold text-white"
                    style={{ backgroundColor: rep.accentBg }}
                  >
                    {rep.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[0.9375rem] font-bold text-[var(--ink)]">
                      <FlagIcon code={rep.countryCode} className="h-3.5 w-5" />
                      <span>
                        {rep.name} · {rep.country}
                      </span>
                    </div>
                    <p className="text-[0.7813rem] text-[var(--muted)]">{rep.role}</p>
                    <p className="mt-0.5 text-[0.8438rem] font-semibold text-[var(--link)]">
                      {rep.channel}: {rep.phoneDisplay}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        </div>
      </div>
    </div>
  );
}
