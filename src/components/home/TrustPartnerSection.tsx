"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Play, X } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { assetPath } from "@/lib/assets";

export function TrustPartnerSection() {
  const [expanded, setExpanded] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="w-full bg-[#0B3150] py-10 lg:py-12">
      <div className="ace-wrap">
        <h2 className="ace-h2-white text-center">
          Your Trusted Partner for Himalayan Treks &amp; Tours
        </h2>

        {/* Deep Midnight Navy (#173560) Rounded Outer Container */}
        <div className="mt-8 rounded-[24px] border border-white/15 bg-[#173560] p-6 shadow-2xl sm:p-8 lg:p-10">
          {/* Top 2-Column Row: 500px Video Card Left + Editorial Copy Right */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[500px_1fr] lg:gap-11">
            {/* Video Teaser Card with Floating White Bottom-Left Pill */}
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="group relative block aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#0f2647] text-left shadow-lg"
            >
              <img
                src={assetPath("/images/abc-trek.jpg")}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = assetPath("/images/abc-trek.svg");
                }}
                alt="What our travelers say about Himalaya Trekking Team"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[0.8438rem] font-semibold text-[#173560] shadow-md transition-transform group-hover:scale-[1.02]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D98216] text-white">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                </span>
                What our travelers say
              </span>
            </button>

            {/* Right Editorial Intro with Soft Navy Fade + Amber-Underlined Actions */}
            <div className="text-[0.9688rem] leading-[1.7] text-white/85">
              <p>
                <strong className="font-bold text-white">Himalaya Trekking Team</strong> is a premier,
                award-winning and trusted local trekking company in Nepal, founded in 2006 by{" "}
                <strong className="font-bold text-white">Prem K. Khatry</strong>, a former
                mountain guide passionate about creating safe, authentic and unforgettable Himalayan
                journeys. With more than 20 years of experience, we are known for exceptional
                service with highly experienced local guides, outstanding safety standards and 24/7
                customer support. We achieved an impressive{" "}
                <strong className="font-bold text-white">97.4% trek success rate in 2025</strong>.
              </p>

              {/* Soft faded second paragraph preview when collapsed */}
              {!expanded ? (
                <div className="relative mt-3 max-h-[54px] overflow-hidden">
                  <p className="text-white/65">
                    With the highest number of positive Tripadvisor reviews among Nepal&apos;s
                    trekking companies, we stand as one of Nepal&apos;s leading trekking and tour
                    operators.
                  </p>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(23,53,96,0) 0%, rgba(23,53,96,0.98) 92%)",
                    }}
                  />
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  <p>
                    With the highest number of positive Tripadvisor reviews among Nepal&apos;s
                    trekking companies, we stand as one of Nepal&apos;s leading trekking and tour
                    operators. We specialize in guided Himalayan treks, peak climbing, cultural
                    tours, luxury holidays and tailor-made adventure travel across Nepal, Bhutan and
                    Tibet.
                  </p>
                  <p>
                    As a <strong className="font-bold text-white">Travelife Certified</strong>{" "}
                    company, we meet internationally recognized sustainability standards through
                    independent assessment — reflecting our commitment to responsible tourism,
                    environmental protection and supporting local communities in line with GSTC
                    Criteria.
                  </p>
                  <div>
                    <h3 className="text-[1rem] font-bold text-white">
                      Our Signature Treks in Nepal
                    </h3>
                    <p className="mt-1.5 text-[0.9063rem]">
                      Explore{" "}
                      <Link href="/trip/everest-base-camp-trek/" className="text-white underline decoration-[#D98216] decoration-2 underline-offset-2 hover:text-[#f5b452]">
                        Everest Base Camp Trek
                      </Link>
                      ,{" "}
                      <Link href="/trip/annapurna-base-camp-trek/" className="text-white underline decoration-[#D98216] decoration-2 underline-offset-2 hover:text-[#f5b452]">
                        Annapurna Base Camp Trek
                      </Link>
                      ,{" "}
                      <Link href="/trip/manaslu-circuit-trek/" className="text-white underline decoration-[#D98216] decoration-2 underline-offset-2 hover:text-[#f5b452]">
                        Manaslu Circuit Trek
                      </Link>
                      ,{" "}
                      <Link href="/trip/annapurna-circuit-trek/" className="text-white underline decoration-[#D98216] decoration-2 underline-offset-2 hover:text-[#f5b452]">
                        Annapurna Circuit Trek
                      </Link>
                      , and{" "}
                      <Link href="/trip/langtang-valley-trek/" className="text-white underline decoration-[#D98216] decoration-2 underline-offset-2 hover:text-[#f5b452]">
                        Langtang Valley Trek
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              )}

              {/* Amber-Underlined Actions */}
              <div className="mt-4 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1 border-b-2 border-[#D98216] pb-0.5 text-[0.875rem] font-bold text-white transition-opacity hover:opacity-85"
                >
                  {expanded ? "Read less" : "Read more"}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
                </button>
                <Link
                  href="/about-us/"
                  className="border-b-2 border-[#D98216] pb-0.5 text-[0.875rem] font-bold text-white transition-opacity hover:opacity-85"
                >
                  Read more about us
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Unified 3-Column Crisp White Credential Bar (Option A) */}
          <div className="mt-8 grid grid-cols-1 divide-y divide-[#d4e2f0] rounded-[16px] bg-white text-[#173560] shadow-lg md:grid-cols-3 md:divide-x md:divide-y-0">
            <a
              href={SITE_INFO.recommendedPlatforms[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-5 transition-colors hover:bg-[#edf4fb] md:rounded-l-[16px]"
            >
              {/* Tripadvisor 2026 Amber Badge Icon */}
              <svg viewBox="0 0 44 48" className="h-11 w-10 shrink-0" aria-hidden="true">
                <path d="M22 2c10.5 0 18 7.6 18 17.6 0 7.7-4.5 14-11 16.5L22 46l-7-9.9C8.5 33.6 4 27.3 4 19.6 4 9.6 11.5 2 22 2z" fill="#D98216" />
                <circle cx="16.5" cy="18" r="3.4" fill="#173560" />
                <circle cx="27.5" cy="18" r="3.4" fill="#173560" />
                <circle cx="16.5" cy="18" r="1.4" fill="#fff" />
                <circle cx="27.5" cy="18" r="1.4" fill="#fff" />
                <text x="22" y="31.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">2026</text>
              </svg>
              <div>
                <h3 className="text-[0.9375rem] font-bold text-[#173560]">
                  Tripadvisor Best of the Best
                </h3>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-[#4b6584]">
                  Winner in 2026, 2025, 2024 and 2022. Awarded to less than 1% of experiences
                  worldwide, only company from Nepal.
                </p>
              </div>
            </a>

            <Link
              href="/sustainability-policy/"
              className="flex items-start gap-4 p-5 transition-colors hover:bg-[#edf4fb]"
            >
              {/* Travelife Leaf Mark */}
              <svg viewBox="0 0 44 36" className="mt-1 h-9 w-11 shrink-0" aria-hidden="true">
                <path d="M6 28C10 12 24 6 38 6c-3 14-13 24-28 24-2 0-3-.6-4-2z" fill="#7cb342" />
                <path d="M8 29c6-8 16-14 28-16-6 9-15 15-26 17z" fill="#D98216" opacity="0.85" />
              </svg>
              <div>
                <h3 className="text-[0.9375rem] font-bold text-[#173560]">Travelife Certified</h3>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-[#4b6584]">
                  Meets 200+ sustainability standards, aligned with the Global Sustainable Tourism
                  Council (GSTC).
                </p>
              </div>
            </Link>

            <Link
              href="/book-with-confidence/"
              className="flex items-start gap-4 p-5 transition-colors hover:bg-[#edf4fb] md:rounded-r-[16px]"
            >
              {/* Book with Confidence Shield */}
              <svg viewBox="0 0 40 44" className="mt-0.5 h-10 w-10 shrink-0" aria-hidden="true">
                <path d="M20 3 L35 9 v12 c0 10-6.5 17-15 20 C11.5 38 5 31 5 21 V9 L20 3z" fill="#173560" stroke="#D98216" strokeWidth="2.4" />
                <path d="M20 5 L33 10.5 v10.5 c0 8.5-5.5 14.5-13 17.5 V5z" fill="#D98216" opacity="0.22" />
                <circle cx="29" cy="31" r="6.5" fill="#0260a5" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M26.2 31.1l2 2 3.8-4.2" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <h3 className="text-[0.9375rem] font-bold text-[#173560]">Book with Confidence</h3>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-[#4b6584]">
                  Flexible travel options, secure payments and support before, during and after your
                  trip.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-[820px] overflow-hidden rounded-2xl bg-[#173560] p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[1rem] font-bold">What our travelers say — Himalaya Trekking Team</h3>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setVideoOpen(false)}
                className="rounded-lg p-1.5 text-white/75 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                src="https://www.youtube.com/embed/nxgR21SWsak?autoplay=1"
                title="Himalaya Trekking Team Traveler Stories"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
