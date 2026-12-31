"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Play, Search } from "lucide-react";
import {
  ExactArrowRightIcon,
  HeroDepositIcon,
  HeroExperienceIcon,
  HeroReviewsIcon,
  HeroSustainabilityIcon,
} from "@/components/ExactIcons";
import { ALL_TRIPS } from "@/data/trips";
import { assetPath } from "@/lib/assets";

const POPULAR_HERO_SLUGS = [
  "everest-base-camp-trek",
  "annapurna-base-camp-trek",
  "manaslu-circuit-trek",
  "annapurna-circuit-trek",
  "gokyo-to-everest-base-camp-trek",
  "ebc-trek-with-helicopter-return",
  "gokyo-and-renjo-la-pass-trek",
];

export function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return POPULAR_HERO_SLUGS.map((slug) => ALL_TRIPS.find((t) => t.slug === slug)).filter(Boolean);
    }
    return ALL_TRIPS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.destination.toLowerCase().includes(q) ||
        (t.region && t.region.toLowerCase().includes(q))
    ).slice(0, 7);
  }, [query]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/find-trips/${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  }

  return (
    <section className="relative flex min-h-[520px] w-full flex-col justify-between overflow-hidden bg-[#173560] text-white sm:min-h-[570px] lg:min-h-[620px]">
      {/* Full-bleed Ama Dablam Backdrop with Deep Navy to #0260a5 Gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={assetPath("/images/hero-ama-dablam.jpg")}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = assetPath("/images/hero-ama-dablam.svg");
          }}
          alt="Mount Ama Dablam golden hour sunrise in the Nepal Himalayas"
          className={`h-full w-full object-cover object-center transition-transform duration-[18000ms] ease-out ${
            paused ? "scale-100" : "scale-[1.05]"
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(23,53,96,0.34) 0%, rgba(23,53,96,0.38) 46%, rgba(23,53,96,0.84) 84%, rgba(11,49,80,0.98) 100%)",
          }}
        />
      </div>

      {/* Top-Right Pause / Play Button */}
      <div className="relative z-10 flex justify-end px-5 pt-4 lg:px-8">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play background motion" : "Pause background motion"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#173560]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#173560]/85"
        >
          {paused ? (
            <Play className="h-4 w-4 fill-current" />
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-4 w-4">
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
            </svg>
          )}
        </button>
      </div>

      {/* Center Hero Title + Search Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1040px] flex-col items-center px-5 py-6 text-center lg:py-8">
        <h1 className="text-[1.875rem] font-bold leading-[1.16] tracking-[-0.02em] text-white drop-shadow-xs sm:text-[2.375rem] lg:text-[2.625rem] lg:leading-[3rem]">
          Premier Trekking Company in Nepal
        </h1>

        <p className="mt-2.5 text-[0.9688rem] font-medium leading-[1.4] text-white/95 drop-shadow-xs sm:text-[1.0625rem] lg:text-[1.1875rem]">
          <span className="font-semibold text-[#f5b452]">Experience the Difference</span> with local
          Himalayan experts since 2006.
        </p>

        {/* White Pill Search Form + Live Autocomplete Dropdown */}
        <div className="relative mt-5 w-full max-w-[760px]">
          <form
            onSubmit={handleSubmit}
            className="flex items-center rounded-[14px] bg-white p-1.5 pl-4 shadow-2xl"
          >
            <Search className="h-5 w-5 shrink-0 text-[#4b6584]" />
            <input
              type="text"
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 180)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search trips"
              aria-label="Search trips"
              className="h-12 w-full bg-transparent px-3 text-[0.9375rem] text-[#173560] placeholder:text-[#4b6584] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] bg-[#D98216] text-white transition-all hover:bg-[#e89226]"
            >
              <ExactArrowRightIcon className="h-6 w-6" />
            </button>
          </form>

          {focused && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-2xl border border-[#d4e2f0] bg-white text-left text-[#173560] shadow-2xl">
              <p className="border-b border-[#d4e2f0] px-4 py-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#4b6584]">
                {query.trim() ? "Matching trips" : "Popular trips"}
              </p>
              <ul className="max-h-[300px] divide-y divide-[#edf4fb] overflow-y-auto">
                {suggestions.map((trip) => {
                  if (!trip) return null;
                  return (
                    <li key={trip.slug}>
                      <Link
                        href={`/trip/${trip.slug}/`}
                        className="flex items-center justify-between px-4 py-2.5 transition-colors hover:bg-[#edf4fb]"
                      >
                        <span className="text-[0.875rem] font-semibold text-[#173560]">
                          {trip.title} - {trip.days} {trip.days === 1 ? "Day" : "Days"}
                        </span>
                        <span className="ml-3 shrink-0 rounded-full bg-[#edf4fb] px-2.5 py-0.5 text-[0.7188rem] font-semibold text-[#0260a5]">
                          {trip.destination}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Bottom 4-Item Trust Strip (exact 40x40 live SVGs) */}
      <div className="relative z-10 w-full">
        <div className="ace-wrap mx-auto grid max-w-[1220px] grid-cols-2 gap-x-6 gap-y-4 pb-6 pt-3 lg:grid-cols-4">
          <div className="flex items-center gap-3.5 lg:justify-center">
            <HeroExperienceIcon className="h-10 w-10 shrink-0 text-[#f5b452]" />
            <div className="leading-tight">
              <div className="text-[1rem] font-bold text-white">20 Years+</div>
              <div className="text-[0.7813rem] text-white/85">Experience</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:justify-center">
            <HeroReviewsIcon className="h-10 w-10 shrink-0 text-[#f5b452]" />
            <div className="leading-tight">
              <div className="text-[1rem] font-bold text-white">4,800+</div>
              <div className="text-[0.7813rem] text-white/85">Reviews</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:justify-center">
            <HeroDepositIcon className="h-10 w-10 shrink-0 text-[#f5b452]" />
            <div className="leading-tight">
              <div className="text-[1rem] font-bold text-white">Lifetime</div>
              <div className="text-[0.7813rem] text-white/85">Deposit Protection</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:justify-center">
            <HeroSustainabilityIcon className="h-10 w-10 shrink-0 text-[#f5b452]" />
            <div className="leading-tight">
              <div className="text-[1rem] font-bold text-white">Sustainability</div>
              <div className="text-[0.7813rem] text-white/85">Committed to it</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
