"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ExactArrowRightIcon, ExactReviewStarIcon } from "@/components/ExactIcons";
import { PlatformMark } from "@/components/AceLogo";
import { REVIEWS_DATA, SITE_INFO } from "@/data/site";

const PLATFORMS = [
  {
    name: "Tripadvisor" as const,
    count: `${SITE_INFO.stats.tripadvisorReviews.toLocaleString()} reviews`,
    activeClass: "bg-[#00aa6c] border-[#00aa6c] text-white shadow-[0_8px_20px_-6px_rgba(0,170,108,0.5)]",
    inactiveClass: "bg-white border-white/80 text-[#173560] hover:bg-[#edf4fb]",
    starColor: "text-[#00aa6c]",
  },
  {
    name: "Google" as const,
    count: `${SITE_INFO.stats.googleReviews.toLocaleString()} reviews`,
    activeClass: "bg-[#D98216] border-[#D98216] text-white shadow-[0_8px_20px_-6px_rgba(217,130,22,0.5)]",
    inactiveClass: "bg-white border-white/80 text-[#173560] hover:bg-[#edf4fb]",
    starColor: "text-[#D98216]",
  },
  {
    name: "Trustpilot" as const,
    count: `${SITE_INFO.stats.trustpilotReviews.toLocaleString()} reviews`,
    activeClass: "bg-[#00b67a] border-[#00b67a] text-white shadow-[0_8px_20px_-6px_rgba(0,182,122,0.5)]",
    inactiveClass: "bg-white border-white/80 text-[#173560] hover:bg-[#edf4fb]",
    starColor: "text-[#00b67a]",
  },
  {
    name: "Exped Review" as const,
    count: `${SITE_INFO.stats.expedReviews.toLocaleString()} reviews`,
    activeClass: "bg-[#173560] border-[#D98216] text-white shadow-[0_8px_20px_-6px_rgba(23,53,96,0.5)]",
    inactiveClass: "bg-white border-white/80 text-[#173560] hover:bg-[#edf4fb]",
    starColor: "text-[#0260a5]",
  },
];

const AVATAR_COLORS = [
  "#173560",
  "#D98216",
  "#0260a5",
  "#1d7a64",
  "#5b3fa6",
  "#9e3622",
  "#0e7490",
  "#266353",
];

export function ReviewsCarouselSection() {
  const [selectedPlatform, setSelectedPlatform] =
    useState<(typeof PLATFORMS)[number]["name"]>("Tripadvisor");
  const [progress, setProgress] = useState(26);
  const railRef = useRef<HTMLDivElement>(null);

  const activePlatformCfg =
    PLATFORMS.find((p) => p.name === selectedPlatform) ?? PLATFORMS[0];

  const visibleReviews = useMemo(() => {
    const exact = REVIEWS_DATA.filter((r) => r.platform === selectedPlatform);
    const others = REVIEWS_DATA.filter((r) => r.platform !== selectedPlatform);
    return [...exact, ...others].slice(0, 10);
  }, [selectedPlatform]);

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 370, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    setProgress(Math.min(100, Math.max(20, ((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100)));
  };

  return (
    <section className="w-full bg-[#0B3150] pb-20 pt-10">
      <div className="ace-wrap">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="ace-h2-white">Trusted by travelers worldwide</h2>
            <p className="mt-2 text-[0.9688rem] text-white/85">
              Real reviews from the platforms travelers trust.{" "}
              <Link
                href="/reviews/"
                className="inline-flex items-center gap-1 font-bold text-white"
              >
                <span className="border-b-2 border-[#D98216] pb-0.5">Read all reviews</span>
                <ExactArrowRightIcon className="h-4 w-4 text-[#f5b452]" />
              </Link>
            </p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => scrollRail(-1)}
              className="ace-rb-dark"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => scrollRail(1)}
              className="ace-rb-dark"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Platform Switcher Pills */}
        <div className="no-scrollbar mt-6 flex items-center gap-3 overflow-x-auto pb-2">
          {PLATFORMS.map((p) => {
            const active = p.name === selectedPlatform;
            return (
              <button
                key={p.name}
                type="button"
                aria-selected={active}
                onClick={() => {
                  setSelectedPlatform(p.name);
                  setProgress(26);
                  railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                }}
                className={`inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full border px-4 text-[0.8438rem] transition-all ${
                  active ? p.activeClass : p.inactiveClass
                }`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-2xs">
                  <PlatformMark platform={p.name} className="h-4 w-4" />
                </span>
                <span className="font-bold">{p.name}</span>
                <span
                  className={`h-3.5 w-[1px] ${
                    active ? "bg-current opacity-35" : "bg-[#173560]/20"
                  }`}
                />
                <span className={`text-[0.7813rem] ${active ? "opacity-95" : "text-[#4b6584]"}`}>
                  {p.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Reviews Horizontal Rail (Crisp White Cards) */}
        <div ref={railRef} onScroll={handleScroll} className="ace-rail mt-6">
          {visibleReviews.map((review, idx) => (
            <article
              key={review.id}
              className="flex min-h-[268px] w-[392px] shrink-0 snap-start flex-col rounded-[20px] border border-white/25 bg-[#FAF9F6] p-5 text-[#173560] shadow-lg"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[0.8125rem] font-bold text-white"
                  style={{ backgroundColor: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}
                >
                  {review.initials}
                </span>
                <div>
                  <p className="text-[0.875rem] font-bold leading-tight text-[#173560]">
                    {review.author}
                  </p>
                  <div className={`mt-1 flex items-center gap-0.5 ${activePlatformCfg.starColor}`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <ExactReviewStarIcon key={i} className="h-4 w-4" />
                    ))}
                  </div>
                </div>
              </div>

              <h3 className="mt-4 text-[1rem] font-bold leading-snug text-[#173560]">
                {review.title}
              </h3>
              <p className="mt-2 line-clamp-4 text-[0.875rem] leading-[1.6] text-[#2c4668]">
                {review.excerpt}
              </p>
            </article>
          ))}

          {/* Final Solid Amber (#D98216) "Read more reviews" Card */}
          <Link
            href="/reviews/"
            className="flex min-h-[268px] w-[336px] shrink-0 snap-start flex-col justify-between rounded-[20px] bg-[#D98216] p-6 text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#e89226]"
          >
            <div>
              <h3 className="text-[1.375rem] font-bold leading-snug">Read more reviews</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-white/90">
                See what travellers say about Himalaya Trekking Team on Tripadvisor and more.
              </p>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#173560] text-white">
              <ExactArrowRightIcon className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Amber Scroll Progress Bar */}
        <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-[#D98216] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
