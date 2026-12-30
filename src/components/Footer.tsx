"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Leaf } from "lucide-react";
import {
  ExactAiIcon,
  ExactSocialIcon,
  FooterClockIcon,
  FooterMailIcon,
  FooterPhoneIcon,
  FooterSosIcon,
} from "@/components/ExactIcons";
import { AceLogo, FlagIcon, PlatformMark, WhatsAppIcon } from "./AceLogo";
import { ASSOCIATIONS, REPRESENTATIVES, SITE_INFO } from "@/data/site";
import { FOOTER_COLUMNS } from "@/data/navigation";

export function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setFeedback(data.message || "Subscribed! Welcome to Himalaya Trekking Team.");
        setName("");
        setEmail("");
      } else {
        setStatus("error");
        setFeedback(data.error || "Please enter a valid name and email.");
      }
    } catch {
      setStatus("error");
      setFeedback("Unable to connect right now. Please email info@himalayatrekkingteam.com.");
    }
  }

  return (
    <footer id="footer" className="w-full">
      {/* 1. Himalayan Amber (#D98216) Newsletter Strip */}
      <section className="w-full bg-[#D98216] py-10 text-white">
        <div className="ace-wrap flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-[420px]">
            <h2 className="text-[24px] font-bold tracking-tight text-white">
              Sign up for our newsletter
            </h2>
            <p className="mt-1 text-[14.5px] text-white/90">
              Trek ideas, departure dates and offers from Himalaya Trekking Team.
            </p>
          </div>

          <div className="w-full max-w-[660px]">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <input
                type="text"
                required
                aria-label="Your name"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 flex-1 rounded-full bg-white px-5 text-[14px] text-[#173560] placeholder:text-[#4b6584] focus:outline-none focus:ring-2 focus:ring-[#173560]"
              />
              <input
                type="email"
                required
                aria-label="Your email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 flex-1 rounded-full bg-white px-5 text-[14px] text-[#173560] placeholder:text-[#4b6584] focus:outline-none focus:ring-2 focus:ring-[#173560]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="h-12 shrink-0 rounded-full bg-[#173560] px-7 text-[14px] font-semibold text-white shadow-md transition-colors hover:bg-[#0f2647] disabled:opacity-60"
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
            {status === "success" ? (
              <p className="mt-2.5 flex items-center gap-1.5 text-[13px] font-semibold text-white">
                <CheckCircle2 className="h-4 w-4" />
                {feedback}
              </p>
            ) : status === "error" ? (
              <p className="mt-2 text-[13px] font-semibold text-[#fff3cd]">{feedback}</p>
            ) : (
              <p className="mt-2.5 text-[12px] text-white/85">
                By subscribing you agree to receive emails from Himalaya Trekking Team. Unsubscribe at any time.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Associations Marquee (Crisp White Band) */}
      <section className="w-full overflow-hidden border-b border-[#d4e2f0] bg-white py-10">
        <div className="ace-wrap mb-6 text-center">
          <h2 className="text-[20px] font-bold tracking-tight text-[#173560]">
            We&apos;re associated with
          </h2>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="ace-marquee-track">
            {[...ASSOCIATIONS, ...ASSOCIATIONS].map((assoc, idx) => (
              <div
                key={`${assoc.name}-${idx}`}
                className="flex h-[58px] min-w-[164px] flex-col items-center justify-center rounded-xl border border-[#d4e2f0] bg-[#f4f8fc] px-4 text-center"
              >
                <span className="text-[13px] font-bold tracking-tight text-[#173560]">
                  {assoc.name}
                </span>
                <span className="max-w-[140px] truncate text-[10px] text-[#4b6584]">
                  {assoc.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Deep Midnight Navy Footer (#173560) */}
      <div className="w-full bg-[#173560] text-white/80">
        <div className="ace-wrap py-14">
          {/* Top Row: Brand + 4 Link Columns */}
          <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1.15fr_1fr_1fr]">
            <div>
              <Link href="/" aria-label="Himalaya Trekking Team">
                <AceLogo className="h-[58px] w-auto" />
              </Link>
              <p className="mt-3 text-[14.5px] italic text-white/90" style={{ fontFamily: "Georgia, serif" }}>
                experience the difference...
              </p>

              <div className="mt-7">
                <p className="mb-2.5 text-[12px] font-semibold text-white">Ask AI about us</p>
                <div className="flex items-center gap-2">
                  {SITE_INFO.askAiLinks.map((ai) => (
                    <a
                      key={ai.name}
                      href={ai.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Ask ${ai.name} about Himalaya Trekking Team`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white/90 transition-colors hover:border-[#D98216] hover:bg-[#D98216] hover:text-white"
                    >
                      <ExactAiIcon name={ai.name} className="h-5 w-5" />
                      <span className="sr-only">{ai.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="mb-4 text-[15px] font-bold text-white">{col.heading}</h3>
                <ul className="space-y-2.5 text-[14px]">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-white/75 transition-colors hover:text-[#f5b452]"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Middle Trust & Social Band */}
          <div className="flex flex-col justify-between gap-6 border-y border-white/15 py-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[13px] font-semibold text-white">Recommended on:</span>
              {SITE_INFO.recommendedPlatforms.map((plat) => (
                <a
                  key={plat.name}
                  href={plat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0f2647] px-3 py-1.5 text-[12.5px] font-semibold text-white/90 transition-colors hover:border-[#D98216]"
                >
                  {(plat.name === "Tripadvisor" ||
                    plat.name === "Google" ||
                    plat.name === "Trustpilot" ||
                    plat.name === "Exped Review") && (
                    <PlatformMark
                      platform={plat.name as "Tripadvisor" | "Google" | "Trustpilot" | "Exped Review"}
                      className="h-4 w-4"
                    />
                  )}
                  {plat.name}
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[13px] font-semibold text-white">Follow us:</span>
              {SITE_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0f2647] text-white/85 transition-colors hover:border-[#D98216] hover:bg-[#D98216] hover:text-white"
                >
                  <ExactSocialIcon name={s.name} className="h-5 w-5" />
                  <span className="sr-only">{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact, Worldwide Reps & Award Band */}
          <div className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-[1.05fr_1.75fr_240px]">
            {/* Head Office + Emergency SOS */}
            <div className="space-y-5">
              <div>
                <span className="inline-block rounded-full bg-[#D98216] px-3.5 py-1 text-[12px] font-bold text-white">
                  {SITE_INFO.headOffice.label}
                </span>
                <p className="mt-3 text-[14.5px] font-semibold leading-relaxed text-white">
                  {SITE_INFO.headOffice.address}
                </p>
                <div className="mt-3 space-y-2 text-[13.5px] text-white/85">
                  <p className="flex items-start gap-2.5">
                    <FooterPhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#f5b452]" />
                    <span>
                      {SITE_INFO.headOffice.phones.map((p, idx) => (
                        <React.Fragment key={p}>
                          {idx > 0 && ", "}
                          <a href={`tel:${p}`} className="hover:text-[#f5b452]">
                            {p}
                          </a>
                        </React.Fragment>
                      ))}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <FooterClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#f5b452]" />
                    <span>Time: {SITE_INFO.headOffice.hours}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <FooterMailIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#f5b452]" />
                    <a
                      href={`mailto:${SITE_INFO.headOffice.email}`}
                      className="hover:text-[#f5b452]"
                    >
                      {SITE_INFO.headOffice.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#0f2647] p-4">
                <p className="flex items-center gap-2 text-[13px] font-bold text-white">
                  <FooterSosIcon className="h-5 w-5 shrink-0 text-[#f5b452]" />
                  {SITE_INFO.emergencySos.label}
                </p>
                <div className="mt-2 space-y-1 pl-6 text-[13px] text-white/80">
                  <p>
                    WhatsApp:{" "}
                    <a
                      href={SITE_INFO.emergencySos.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#f5b452]"
                    >
                      {SITE_INFO.emergencySos.phoneRaw}
                    </a>
                  </p>
                  <p>
                    Mobile:{" "}
                    <a href={`tel:${SITE_INFO.emergencySos.phoneRaw}`} className="text-white hover:text-[#f5b452]">
                      {SITE_INFO.emergencySos.phoneRaw}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Worldwide Representatives Grid */}
            <div>
              <h3 className="mb-4 text-[15px] font-bold text-white">
                Speak with our worldwide representative
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {REPRESENTATIVES.map((rep) => (
                  <a
                    key={rep.id}
                    href={rep.href}
                    target={rep.channel === "WhatsApp" ? "_blank" : undefined}
                    rel={rep.channel === "WhatsApp" ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-[#0f2647] p-3.5 transition-colors hover:border-[#D98216]"
                  >
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-white ring-2 ring-[#D98216]"
                      style={{ backgroundColor: rep.accentBg }}
                    >
                      {rep.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[14px] font-bold text-white">
                        <span>{rep.name}</span>
                        <FlagIcon code={rep.countryCode} className="h-3.5 w-4 shrink-0" />
                        <span className="truncate font-normal text-white/70">{rep.country}</span>
                      </div>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white">
                        {rep.channel === "WhatsApp" ? (
                          <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        ) : (
                          <FooterPhoneIcon className="h-4 w-4 shrink-0 text-[#f5b452]" />
                        )}
                        {rep.phoneRaw}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Tripadvisor Best of the Best 2026 Laurel Award Card */}
            <a
              href={SITE_INFO.recommendedPlatforms[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#0f2647] p-6 text-center transition-transform hover:-translate-y-0.5 hover:border-[#D98216]"
            >
              <span className="text-[19px] font-bold leading-tight text-white">
                Travelers&apos; Choice
              </span>
              <svg viewBox="0 0 120 74" className="my-3 h-16 w-28" aria-hidden="true">
                <path d="M22 56 C10 42 12 20 26 10" fill="none" stroke="#f5b452" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="4 5" />
                <path d="M98 56 C110 42 108 20 94 10" fill="none" stroke="#f5b452" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="4 5" />
                <circle cx="48" cy="36" r="14" fill="#ffffff" />
                <circle cx="72" cy="36" r="14" fill="#ffffff" />
                <circle cx="48" cy="36" r="6" fill="#173560" />
                <circle cx="72" cy="36" r="6" fill="#173560" />
                <circle cx="48" cy="36" r="2.2" fill="#ffffff" />
                <circle cx="72" cy="36" r="2.2" fill="#ffffff" />
                <polygon points="60,42 54,52 66,52" fill="#ffffff" />
              </svg>
              <span className="text-[16px] font-extrabold text-[#f5b452]">2026</span>
              <span className="mt-1 text-[16px] font-bold text-white">Best of the Best</span>
            </a>
          </div>

          {/* Bottom Legal Bar */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-[13px] text-white/65 sm:flex-row sm:items-center">
            <p>{SITE_INFO.legal.copyright}</p>
            <a
              href={SITE_INFO.legal.co2CertUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0f2647] px-3.5 py-1.5 text-[12px] font-semibold text-white/90 hover:border-[#34E0A1]"
            >
              <Leaf className="h-4 w-4 text-[#34E0A1]" />
              CO2 Neutral Website
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
