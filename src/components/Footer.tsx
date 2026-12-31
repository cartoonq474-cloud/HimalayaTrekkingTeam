"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import {
  ExactAiIcon,
  ExactSocialIcon,
  FooterClockIcon,
  FooterMailIcon,
  FooterPhoneIcon,
  FooterSosIcon,
} from "@/components/ExactIcons";
import { AceLogo, FlagIcon, WhatsAppIcon } from "./AceLogo";
import { assetPath } from "@/lib/assets";
import { ASSOCIATIONS, REPRESENTATIVES, SITE_INFO } from "@/data/site";
import { FOOTER_COLUMNS } from "@/data/navigation";

export function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanEmail || !cleanEmail.includes("@")) {
      setStatus("error");
      setFeedback("Please provide a valid name and email address.");
      return;
    }

    setStatus("loading");
    await new Promise((r) => setTimeout(r, 250));
    setStatus("success");
    setFeedback(
      `Thank you, ${cleanName}! You're subscribed to Himalaya Trekking Team updates at ${cleanEmail}.`
    );
    setName("");
    setEmail("");
  }

  return (
    <footer id="footer" className="w-full">
      {/* 1. Himalayan Amber (#D98216) Newsletter Strip */}
      <section className="w-full bg-[#D98216] py-10 text-white">
        <div className="ace-wrap flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-[420px]">
            <h2 className="text-[1.5rem] font-bold tracking-tight text-white">
              Sign up for our newsletter
            </h2>
            <p className="mt-1 text-[0.9063rem] text-white/90">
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
                className="h-12 flex-1 rounded-full bg-white px-5 text-[0.875rem] text-[#173560] placeholder:text-[#4b6584] focus:outline-none focus:ring-2 focus:ring-[#173560]"
              />
              <input
                type="email"
                required
                aria-label="Your email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 flex-1 rounded-full bg-white px-5 text-[0.875rem] text-[#173560] placeholder:text-[#4b6584] focus:outline-none focus:ring-2 focus:ring-[#173560]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="h-12 shrink-0 rounded-full bg-[#173560] px-7 text-[0.875rem] font-semibold text-white shadow-md transition-colors hover:bg-[#0f2647] disabled:opacity-60"
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
            {status === "success" ? (
              <p className="mt-2.5 flex items-center gap-1.5 text-[0.8125rem] font-semibold text-white">
                <CheckCircle2 className="h-4 w-4" />
                {feedback}
              </p>
            ) : status === "error" ? (
              <p className="mt-2 text-[0.8125rem] font-semibold text-[#fff3cd]">{feedback}</p>
            ) : (
              <p className="mt-2.5 text-[0.75rem] text-white/85">
                By subscribing you agree to receive emails from Himalaya Trekking Team. Unsubscribe at any time.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Associations Marquee (Crisp White Band) */}
      <section
        aria-label="Affiliations and tourism associations"
        className="w-full overflow-hidden border-b border-[#d4e2f0] bg-white py-10"
      >
        <div className="ace-wrap mb-7 text-center">
          <h2 className="text-[1.25rem] font-bold tracking-tight text-[#173560]">
            We&apos;re associated with
          </h2>
          <p className="mt-1 text-[0.8125rem] text-[#4b6584]">
            Licensed and affiliated with leading Himalayan and global sustainable travel organizations
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
          />

          <div className="ace-marquee-track">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="ace-marquee-group"
              >
                {ASSOCIATIONS.map((assoc) => (
                  <a
                    key={`${dupIdx}-${assoc.name}`}
                    href={assoc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={dupIdx === 1 ? -1 : undefined}
                    title={`${assoc.name} — ${assoc.subtitle}`}
                    aria-label={`${assoc.name}: ${assoc.subtitle}`}
                    className="group flex h-[78px] min-w-[152px] shrink-0 items-center justify-center rounded-xl border border-[#e3edf7] bg-white px-5 py-3 shadow-[0_2px_10px_-6px_rgba(23,53,96,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D98216]/45 hover:shadow-[0_10px_22px_-12px_rgba(23,53,96,0.28)]"
                  >
                    <img
                      src={assetPath(assoc.logo)}
                      alt={`${assoc.name} — ${assoc.subtitle}`}
                      loading="lazy"
                      decoding="async"
                      className={`${assoc.logoClass} w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]`}
                    />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Deep Midnight Navy Footer (#173560) */}
      <div className="w-full bg-[#173560] text-white/80">
        <div className="ace-wrap pb-5 pt-12">
          {/* Top Row: Brand + 4 Link Columns */}
          <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1.15fr_1fr_1fr]">
            <div>
              <Link href="/" aria-label="Himalaya Trekking Team">
                <AceLogo className="h-[72px] w-auto" />
              </Link>
              <p className="mt-3 text-[0.9063rem] italic text-white/90" style={{ fontFamily: "Georgia, serif" }}>
                experience the difference...
              </p>

              <div className="mt-7">
                <p className="mb-2.5 text-[0.75rem] font-semibold text-white">Ask AI about us</p>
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
                <h3 className="mb-4 text-[0.9375rem] font-bold text-white">{col.heading}</h3>
                <ul className="space-y-2.5 text-[0.875rem]">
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
          <div className="flex flex-col justify-between gap-5 border-y border-white/15 py-6 lg:flex-row lg:items-center lg:gap-7">
            <div className="flex min-w-0 flex-1 items-center gap-3.5">
              <span className="shrink-0 whitespace-nowrap text-[0.875rem] font-bold text-white">
                Recommended on:
              </span>
              <div className="htt-platform-rail flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto pb-1.5 pt-0.5">
                {SITE_INFO.recommendedPlatforms.map((plat) => {
                  const isBookmundi = "badgeStyle" in plat && plat.badgeStyle === "bookmundi";
                  return (
                    <a
                      key={plat.name}
                      href={plat.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${plat.name} — ${plat.rating} (${plat.count})`}
                      aria-label={`Recommended on ${plat.name} (${plat.count})`}
                      className={
                        isBookmundi
                          ? "inline-flex h-[48px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-[#6be09a]/35 bg-[#4eb877] px-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-[#43aa6b]"
                          : "inline-flex h-[48px] shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#0f2647] px-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D98216] hover:bg-[#132f57]"
                      }
                    >
                      {isBookmundi && (
                        <span className="text-[0.5313rem] font-bold leading-none tracking-[0.08em] text-white/95 uppercase">
                          RECOMMENDED ON
                        </span>
                      )}
                      <img
                        src={assetPath(plat.logo)}
                        alt={plat.name}
                        loading="lazy"
                        decoding="async"
                        className={`${plat.logoClass} object-contain`}
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="shrink-0 whitespace-nowrap text-[0.875rem] font-bold text-white">
                Follow us:
              </span>
              <div className="flex items-center gap-2">
                {SITE_INFO.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#0f2647] text-white transition-colors hover:border-[#D98216] hover:bg-[#D98216] hover:text-white"
                  >
                    <ExactSocialIcon name={s.name} className="h-5 w-5" />
                    <span className="sr-only">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact, Worldwide Reps & Award Band */}
          <div className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-[1.05fr_1.75fr_240px]">
            {/* Head Office + Emergency SOS */}
            <div className="space-y-5">
              <div>
                <span className="inline-block rounded-full bg-[#D98216] px-3.5 py-1 text-[0.75rem] font-bold text-white">
                  {SITE_INFO.headOffice.label}
                </span>
                <p className="mt-3 text-[0.9063rem] font-semibold leading-relaxed text-white">
                  {SITE_INFO.headOffice.address}
                </p>
                <div className="mt-3 space-y-2 text-[0.8438rem] text-white/85">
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
                <p className="flex items-center gap-2 text-[0.8125rem] font-bold text-white">
                  <FooterSosIcon className="h-5 w-5 shrink-0 text-[#f5b452]" />
                  {SITE_INFO.emergencySos.label}
                </p>
                <div className="mt-2 space-y-1 pl-6 text-[0.8125rem] text-white/80">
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
              <h3 className="mb-4 text-[0.9375rem] font-bold text-white">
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
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[0.875rem] font-bold text-white ring-2 ring-[#D98216]"
                      style={{ backgroundColor: rep.accentBg }}
                    >
                      {rep.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[0.875rem] font-bold text-white">
                        <span>{rep.name}</span>
                        <FlagIcon code={rep.countryCode} className="h-3.5 w-4 shrink-0" />
                        <span className="truncate font-normal text-white/70">{rep.country}</span>
                      </div>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-white">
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

            {/* Tripadvisor Travelers' Choice Best of the Best 2026 Award */}
            <a
              href={SITE_INFO.recommendedPlatforms[0].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tripadvisor Travelers' Choice 2026 Best of the Best"
              className="flex items-center justify-center p-2 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <img
                src={assetPath("/images/travelers-choice-2026.png")}
                alt="Tripadvisor Travelers' Choice 2026 Best of the Best"
                width={190}
                height={230}
                loading="lazy"
                decoding="async"
                className="h-auto w-[176px] object-contain lg:w-[190px]"
              />
            </a>
          </div>

          {/* Bottom Legal Bar */}
          <div className="flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-4 text-[0.8125rem] text-white/65 sm:flex-row sm:items-center">
            <p>{SITE_INFO.legal.copyright}</p>
            <a
              href={SITE_INFO.legal.co2CertUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="CO2 Neutral Website — Websites supporting climate projects"
              aria-label="CO2 Neutral Website certificate"
              className="inline-flex items-center transition-transform duration-200 hover:-translate-y-0.5 sm:mr-1 lg:mr-5"
            >
              <img
                src={assetPath("/images/platforms/co2-neutral-website.svg")}
                alt="CO2 Neutral Website — Websites supporting climate projects"
                width={198}
                height={64}
                loading="lazy"
                decoding="async"
                className="h-14 w-auto object-contain sm:h-16"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
