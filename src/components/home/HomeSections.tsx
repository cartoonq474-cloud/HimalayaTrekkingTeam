"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, Play, X } from "lucide-react";
import {
  CardAwardRibbonIcon,
  CardCalendarIcon,
  CmnImpactIcon,
  EoExcludedIcon,
  EoIncludedIcon,
  ExactArrowRightIcon,
  ExactWhyIcon,
} from "@/components/ExactIcons";
import { FlagIcon } from "@/components/AceLogo";
import { TripCard } from "@/components/TripCard";
import {
  EBC_POPULAR_OPTIONS,
  HOMEPAGE_FAQS,
  REPRESENTATIVES,
  SITE_INFO,
  VIDEO_REVIEWS,
  WHY_ACE_PILLARS,
} from "@/data/site";
import { ACTIVITIES, DESTINATIONS } from "@/data/destinations";
import { ALL_TRIPS } from "@/data/trips";
import { BLOG_ARTICLES } from "@/data/blog";
import { assetPath } from "@/lib/assets";

/* Section 4: Why Choose Us (#173560 Deep Navy band + crisp white icon badges preserving exact live SVGs) */
export function WhyAceSection() {
  return (
    <section className="w-full bg-[#173560] py-16 text-white lg:py-22">
      <div className="ace-wrap grid grid-cols-1 gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
        <div>
          <p className="ace-eyebrow">WHY CHOOSE US?</p>
          <h2 className="ace-h2-white">Why choose Himalaya Trekking Team</h2>
          <p className="mt-4 text-[0.9375rem] leading-[1.7] text-white/82">
            With more than 20 years of organizing Himalayan adventures at Himalaya Trekking Team and our
            founder Prem K. Khatry&apos;s 10 years of guiding experience before establishing the
            company, we bring together 30 years of on-ground Himalayan expertise. Through authentic
            experiences, expert local guides and carefully planned adventures across Nepal, Bhutan
            and Tibet, we bring you closer to the Himalayas. We remain committed to responsible
            tourism, environmental sustainability and supporting local communities.
          </p>
          <Link
            href="/why-ace/"
            className="mt-6 inline-flex items-center gap-1.5 text-[0.9063rem] font-bold text-white transition-opacity hover:opacity-85"
          >
            <span className="border-b-2 border-[#D98216] pb-0.5">Find out more</span>
            <ExactArrowRightIcon className="h-4 w-4 text-[#f5b452]" />
          </Link>
        </div>

        {/* Borderless 2-Column × 3-Row Grid with Subtle Dividers */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2">
          {WHY_ACE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`flex items-start gap-4 py-6 ${
                idx < 4 ? "border-b border-white/15" : ""
              } ${idx < 2 ? "sm:pt-1" : ""}`}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md">
                <ExactWhyIcon type={pillar.icon} className="h-11 w-11" />
              </span>
              <div>
                <h3 className="text-[1rem] font-bold text-white">{pillar.title}</h3>
                <p className="mt-1.5 text-[0.875rem] leading-[1.6] text-white/75">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Section 5: Traveler Stories (#0260a5 primary blue background) */
export function VideoReviewsSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(20);
  const [activeVideo, setActiveVideo] = useState<(typeof VIDEO_REVIEWS)[number] | null>(null);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    setProgress(Math.min(100, Math.max(16, ((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100)));
  };

  return (
    <section className="w-full bg-[#0B3150] py-16 text-white lg:py-22">
      <div className="ace-wrap">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="ace-h2-white">Traveler Stories</h2>
            <p className="mt-2 text-[0.9688rem] text-white/85">
              Hear what our travelers have to say about their experience with Himalaya Trekking Team.
            </p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous video reviews"
              onClick={() => railRef.current?.scrollBy({ left: -340, behavior: "smooth" })}
              className="ace-rb-dark"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next video reviews"
              onClick={() => railRef.current?.scrollBy({ left: 340, behavior: "smooth" })}
              className="ace-rb-dark"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={railRef} onScroll={handleScroll} className="ace-rail mt-7">
          {VIDEO_REVIEWS.map((item) => (
            <div key={item.id} className="w-[332px] shrink-0 snap-start">
              <button
                type="button"
                onClick={() => setActiveVideo(item)}
                aria-label={`Play video review: ${item.traveler}, ${item.trip}`}
                className="group relative block aspect-[16/9] w-full overflow-hidden rounded-[14px] border border-white/20 bg-[#173560] text-left shadow-lg"
              >
                <img
                  src={assetPath(item.image)}
                  alt={item.traveler}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#173560]/25 transition-colors group-hover:bg-[#173560]/40" />
                <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#D98216]/90 text-white shadow-lg transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
              </button>
              <p className="mt-3 line-clamp-1 text-[0.9375rem] font-bold text-white">{item.traveler}</p>
              <Link
                href={`/trip/${item.tripSlug}/`}
                className="mt-0.5 block text-[0.8438rem] font-semibold text-[#f5b452] hover:underline"
              >
                {item.trip}
              </Link>
            </div>
          ))}

          <Link
            href="/video-reviews/"
            className="flex aspect-[16/9] w-[332px] shrink-0 snap-start flex-col justify-between rounded-[14px] border border-white/25 bg-[#173560]/80 p-5 transition-colors hover:border-[#D98216]"
          >
            <div>
              <h3 className="text-[1.125rem] font-bold text-white">View all video reviews</h3>
              <p className="mt-1.5 text-[0.8438rem] text-white/80">
                Watch more travellers tell their story in their own words.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[0.8438rem] font-semibold text-[#f5b452]">
              Watch all stories <ExactArrowRightIcon className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Amber Progress Bar */}
        <div className="mt-6 h-[3px] w-full overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-[#D98216] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-[780px] rounded-2xl bg-[#173560] p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-[1rem] font-bold">{activeVideo.traveler}</h3>
                <p className="text-[0.8125rem] text-[#f5b452]">{activeVideo.trip}</p>
              </div>
              <button
                type="button"
                aria-label="Close video modal"
                onClick={() => setActiveVideo(null)}
                className="rounded-lg p-1.5 text-white/75 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {activeVideo.youtubeId ? (
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.traveler}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center rounded-xl border border-white/15 bg-[#0f2647] p-8 text-center">
                <Play className="h-12 w-12 text-[#D98216]" />
                <p className="mt-3 text-[1rem] font-semibold">
                  {activeVideo.traveler} — {activeVideo.trip}
                </p>
                <a
                  href="https://www.youtube.com/@acethehimalayas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ace-btn-gold mt-5"
                >
                  Open YouTube Channel <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

/* Section 6: Destinations (#173560 Deep Navy band) */
export function DestinationsSection() {
  const mainDestinations = DESTINATIONS.filter((d) => ["nepal", "bhutan", "tibet"].includes(d.slug));

  return (
    <section className="w-full bg-[#173560] py-16 text-white lg:py-22">
      <div className="ace-wrap">
        <h2 className="ace-h2-white">Journey to the Himalayan Lands</h2>
        <p className="mt-2 text-[0.9688rem] text-white/80">
          Explore treks, tours, and adventures across Nepal, Bhutan, and Tibet.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {mainDestinations.map((dest) => (
            <Link
              key={dest.slug}
              href={`/${dest.slug}/`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-[24px] border border-white/15 bg-[#0f2647] shadow-xl"
            >
              <img
                src={assetPath(dest.image)}
                alt={dest.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(15,38,71,0.12) 0%, rgba(15,38,71,0.18) 48%, rgba(15,38,71,0.9) 100%)",
                }}
              />

              {/* Top-Left Amber Count Pill */}
              <span className="absolute left-5 top-5 inline-block rounded-full bg-[#D98216] px-3.5 py-1 text-[0.75rem] font-bold text-white shadow-sm">
                {dest.tripCountLabel}
              </span>

              {/* Bottom Info + Right 48px White Circular Arrow Button */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div className="min-w-0">
                  <h3 className="text-[2.125rem] font-bold leading-none tracking-tight text-white lg:text-[2.25rem]">
                    {dest.name}
                  </h3>
                  <p className="mt-2 text-[0.8125rem] leading-snug text-white/85">
                    {dest.activitiesSummary}
                  </p>
                </div>
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#173560] shadow-md transition-colors group-hover:bg-[#D98216] group-hover:text-white">
                  <ExactArrowRightIcon className="h-5 w-5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Section 7: Explore by Activity (#0260a5 Primary Blue) */
export function ActivitiesSection() {
  const [countryFilter, setCountryFilter] = useState<"All" | "Nepal" | "Bhutan" | "Tibet">("All");
  const [progress, setProgress] = useState(25);
  const railRef = useRef<HTMLDivElement>(null);

  const activityCards = ACTIVITIES.filter(
    (a) =>
      a.country !== "Multi Country" &&
      a.slug !== "extend-your-trip-in-nepal" &&
      a.slug !== "other-activities-in-nepal" &&
      (countryFilter === "All" || a.country === countryFilter)
  );

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    setProgress(Math.min(100, Math.max(20, ((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100)));
  };

  return (
    <section className="w-full bg-[#0B3150] py-16 text-white lg:py-20">
      <div className="ace-wrap">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="ace-h2-white">Explore by Activity</h2>
            <p className="mt-2 text-[0.9688rem] text-white/85">
              Treks, climbs, tours and festivals. Choose how you want to experience the Himalayas.
            </p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous activities"
              onClick={() => railRef.current?.scrollBy({ left: -320, behavior: "smooth" })}
              className="ace-rb-dark"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next activities"
              onClick={() => railRef.current?.scrollBy({ left: 320, behavior: "smooth" })}
              className="ace-rb-dark"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {(["All", "Nepal", "Bhutan", "Tibet"] as const).map((filter) => {
            const active = countryFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-selected={active}
                onClick={() => {
                  setCountryFilter(filter);
                  setProgress(25);
                  railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                }}
                className={`rounded-full px-5 py-2 text-[0.8438rem] font-semibold transition-colors ${
                  active
                    ? "bg-[#D98216] text-white shadow-md"
                    : "border border-white/25 bg-white/12 text-white hover:bg-white/20"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Borderless Activity Cards */}
        <div ref={railRef} onScroll={handleScroll} className="ace-rail mt-6">
          {activityCards.map((act) => (
            <Link
              key={act.slug}
              href={`/${act.slug}/`}
              className="group w-[306px] shrink-0 snap-start"
            >
              <div className="aspect-[3/2] w-full overflow-hidden rounded-[16px] border border-white/20 bg-[#173560] shadow-lg">
                <img
                  src={assetPath(act.image)}
                  alt={act.shortTitle}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 text-[1rem] font-semibold text-white group-hover:text-[#f5b452]">
                {act.shortTitle}
              </h3>
              <p className="mt-0.5 text-[0.8125rem] text-white/75">
                {act.country} · {act.tripCount} {act.tripCount === 1 ? "trip" : "trips"}
              </p>
            </Link>
          ))}
        </div>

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

/* Section 8: EBC Popular Options (#173560 Deep Navy band + 3 #FAF9F6 Cards) */
export function EbcComparisonSection() {
  const tierStyles: Record<string, string> = {
    Standard: "bg-[#ddebfa] text-[#0260a5]",
    "Fly back": "bg-[#d9f0e4] text-[#0a7253]",
    Luxury: "bg-[#faebd6] text-[#b45309]",
  };

  return (
    <section className="w-full bg-[#173560] py-16 text-white lg:py-22">
      <div className="ace-wrap">
        <p className="ace-eyebrow">EVEREST BASE CAMP</p>
        <h2 className="ace-h2-white">Everest Base Camp Popular Options</h2>
        <p className="mt-2 max-w-[680px] text-[0.9688rem] text-white/80">
          Explore the most popular Everest Base Camp trek options and choose the one that matches
          your pace, comfort and adventure goals.
        </p>
        <p className="mt-2 text-[0.7813rem] font-semibold text-[#f5b452] lg:hidden">
          Swipe to compare the options →
        </p>

        <div className="no-scrollbar mt-8 flex gap-6 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {EBC_POPULAR_OPTIONS.map((opt) => (
            <div
              key={opt.slug}
              className="flex w-[344px] shrink-0 flex-col justify-between overflow-hidden rounded-[16px] border border-white/20 bg-[#FAF9F6] text-[#173560] shadow-xl lg:w-auto"
            >
              <div>
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#0f2647]">
                  <img
                    src={assetPath(opt.image)}
                    alt={opt.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {opt.badge && (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#D98216] px-3 py-1 text-[0.75rem] font-bold text-white shadow-xs">
                      <CardAwardRibbonIcon className="h-4 w-4" />
                      {opt.badge}
                    </span>
                  )}
                </div>

                <div className="p-6 pb-5">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[0.75rem] font-semibold ${
                      tierStyles[opt.tier] ?? "bg-white text-[#173560]"
                    }`}
                  >
                    {opt.tier}
                  </span>

                  <h3 className="mt-3 text-[1.25rem] font-bold leading-snug text-[#173560]">
                    <Link href={`/trip/${opt.slug}/`} className="hover:text-[#0260a5] hover:underline">
                      {opt.title}
                    </Link>
                  </h3>

                  <div className="mt-3.5 flex items-center justify-between gap-2 pb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dedad6] bg-white px-3 py-1 text-[0.7813rem] font-semibold text-[#173560]">
                      <CardCalendarIcon className="h-4 w-4 text-[#0260a5]" />
                      {opt.days} days
                    </span>
                    <div className="text-right">
                      <span className="text-[0.75rem] text-[#4b6584]">From </span>
                      <span className="text-[1.125rem] font-bold text-[#173560]">
                        USD {opt.priceUsd.toLocaleString()}
                      </span>
                      <span className="text-[0.75rem] text-[#4b6584]"> per person</span>
                    </div>
                  </div>

                  <p className="border-t border-[#e0dcd8] pt-4 text-[0.8438rem] leading-[1.6] text-[#2c4668]">
                    <strong className="font-bold text-[#173560]">Best for:</strong> {opt.bestFor}
                  </p>

                  {/* Amber Check Circles & Soft Gray Minus Circles */}
                  <ul className="mt-5 space-y-3 text-[0.8438rem]">
                    {opt.features.map((feat) => (
                      <li key={feat.label} className="flex items-center gap-2.5">
                        {feat.included ? <EoIncludedIcon className="h-6 w-6 shrink-0" /> : <EoExcludedIcon className="h-6 w-6 shrink-0" />}
                        <span className={feat.included ? "text-[#173560]" : "text-[#7a8fa6]"}>
                          {feat.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#e0dcd8] p-5">
                <Link href={`/trip/${opt.slug}/`} className="ace-btn-gold w-full py-3">
                  View trip
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Section 9: Best of Bhutan & Best of Tibet (#0260a5 Primary Blue + Crisp White Cards) */
export function BestOfBhutanTibetSection() {
  const bhutanRef = useRef<HTMLDivElement>(null);
  const tibetRef = useRef<HTMLDivElement>(null);
  const [bhutanProg, setBhutanProg] = useState(55);
  const [tibetProg, setTibetProg] = useState(60);

  const bhutanSlugs = [
    "bhutan-vistas-tour",
    "druk-path-trek",
    "paro-tshechu-festival",
    "cultural-heartland-tour",
    "bhutan-multi-sports-tour",
    "bhutan-biking",
  ];
  const tibetSlugs = [
    "kailash-mansarovar-yatra",
    "lhasa-tour-from-kathmandu",
    "kathmandu-to-lhasa-overland-tour-with-ebc",
    "tibet-everest-base-camp-tour",
    "lhasa-overland-tour-from-kathmandu",
  ];

  const bhutanTrips = bhutanSlugs.map((s) => ALL_TRIPS.find((t) => t.slug === s)).filter(Boolean);
  const tibetTrips = tibetSlugs.map((s) => ALL_TRIPS.find((t) => t.slug === s)).filter(Boolean);

  return (
    <section className="w-full bg-[#0B3150] py-16 text-white lg:py-20">
      <div className="ace-wrap space-y-16">
        {/* Best of Bhutan */}
        <div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="ace-h2-white">Best of Bhutan</h2>
              <p className="mt-1.5 text-[0.9688rem] text-white/85">
                Uncover extraordinary voyages with Bhutan&apos;s incredible adventures.
              </p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Previous Bhutan trips"
                onClick={() => bhutanRef.current?.scrollBy({ left: -360, behavior: "smooth" })}
                className="ace-rb-dark"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next Bhutan trips"
                onClick={() => bhutanRef.current?.scrollBy({ left: 360, behavior: "smooth" })}
                className="ace-rb-dark"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div
            ref={bhutanRef}
            onScroll={() => {
              const el = bhutanRef.current;
              if (el && el.scrollWidth > el.clientWidth) {
                setBhutanProg(Math.min(100, Math.max(30, ((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100)));
              }
            }}
            className="ace-rail mt-6"
          >
            {bhutanTrips.map(
              (trip) => trip && <TripCard key={trip.slug} trip={trip} variant="carousel" hideTripType />
            )}
          </div>
          <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-[#D98216] transition-all duration-300" style={{ width: `${bhutanProg}%` }} />
          </div>
        </div>

        {/* Best of Tibet */}
        <div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="ace-h2-white">Best of Tibet</h2>
              <p className="mt-1.5 text-[0.9688rem] text-white/85">
                Step into a world of high-altitude wonders and sacred landscapes in Tibet.
              </p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Previous Tibet trips"
                onClick={() => tibetRef.current?.scrollBy({ left: -360, behavior: "smooth" })}
                className="ace-rb-dark"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next Tibet trips"
                onClick={() => tibetRef.current?.scrollBy({ left: 360, behavior: "smooth" })}
                className="ace-rb-dark"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div
            ref={tibetRef}
            onScroll={() => {
              const el = tibetRef.current;
              if (el && el.scrollWidth > el.clientWidth) {
                setTibetProg(Math.min(100, Math.max(30, ((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100)));
              }
            }}
            className="ace-rail mt-6"
          >
            {tibetTrips.map(
              (trip) => trip && <TripCard key={trip.slug} trip={trip} variant="carousel" hideTripType />
            )}
          </div>
          <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-[#D98216] transition-all duration-300" style={{ width: `${tibetProg}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 10: FAQ (#173560 Deep Navy + #0B3150 Accordion Card) */
export function FaqSection() {
  return (
    <section className="w-full bg-[#173560] py-16 text-white lg:py-22">
      <div className="ace-wrap-880">
        <p className="ace-eyebrow">FAQ</p>
        <h2 className="ace-h2-white">Frequently Asked Questions by Travelers</h2>
        <p className="mt-2.5 text-[0.9688rem] text-white/80">
          Booking, safety, fitness, water, insurance and more. Can&apos;t find your answer?{" "}
          <a
            href="#sx"
            className="border-b-2 border-[#D98216] pb-0.5 font-bold text-white hover:text-[#f5b452]"
          >
            Speak to an expert
          </a>
          .
        </p>

        <div className="mt-9 divide-y divide-white/15 rounded-[20px] border border-white/15 bg-[#0B3150] px-6 py-2 text-white shadow-xl sm:px-9">
          {HOMEPAGE_FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-[1.0625rem] font-semibold text-white sm:text-[1.125rem]">
                <h3>{faq.question}</h3>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" className="h-6 w-6 shrink-0 text-white/80 transition-transform duration-200 group-open:rotate-45 group-open:text-[#D98216]">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <div className="mt-3 pr-8 text-[0.9375rem] leading-relaxed text-white/80">
                <p>{faq.answer}</p>
                {faq.linkHref && faq.linkText && (
                  <Link
                    href={faq.linkHref}
                    className="mt-2 inline-flex items-center gap-1 border-b-2 border-[#D98216] pb-0.5 text-[0.875rem] font-bold text-white hover:text-[#f5b452]"
                  >
                    {faq.linkText} <ExactArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Section 11: Speak to an Expert (#0260a5 Primary Blue + Elevated Crisp White Dotted-Map Card) */
export function SpeakExpertSection() {
  const expertList = [
    REPRESENTATIVES.find((r) => r.id === "abex")!,
    REPRESENTATIVES.find((r) => r.id === "sihyoung")!,
    REPRESENTATIVES.find((r) => r.id === "sujan")!,
    REPRESENTATIVES.find((r) => r.id === "prem")!,
    REPRESENTATIVES.find((r) => r.id === "kathy")!,
  ];
  const [selectedIdx, setSelectedIdx] = useState(2); // Sujan default
  const activeExpert = expertList[selectedIdx];

  return (
    <section id="sx" className="w-full bg-[#0B3150] py-14">
      <div className="ace-wrap">
        <div
          className="relative overflow-hidden rounded-[20px] border border-white/20 bg-white px-8 py-10 text-[#173560] shadow-2xl lg:px-14 lg:py-12"
          style={{
            backgroundImage:
              "radial-gradient(rgba(23,53,96,0.08) 1.2px, transparent 1.2px)",
            backgroundSize: "14px 14px",
          }}
        >
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            {/* Left Centered Copy + Amber Calendar Pill Button */}
            <div className="flex flex-col items-center text-center">
              <h2 className="text-[1.5rem] font-bold tracking-tight text-[#173560]">
                Speak to an Expert
              </h2>
              <p className="mt-2.5 max-w-[380px] text-[0.9063rem] leading-[1.6] text-[#4b6584]">
                Need assistance with your booking? Our experts from various countries are here to
                help. Feel free to reach out with any questions or concerns.
              </p>
              <a
                href={SITE_INFO.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ace-btn-gold mt-6 px-7 py-3"
              >
                <CardCalendarIcon className="h-5 w-5" />
                Schedule a Call
              </a>
            </div>

            {/* Right Overlapping 5-Avatar Stack */}
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center -space-x-2.5 sm:-space-x-3">
                {expertList.map((rep, idx) => {
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={rep.id}
                      type="button"
                      aria-label={`${rep.name}, ${rep.country}${isSelected ? " (selected)" : ""}`}
                      onClick={() => setSelectedIdx(idx)}
                      className={`relative flex items-center justify-center rounded-full font-bold text-white transition-all ${
                        isSelected
                          ? "z-20 h-[108px] w-[108px] text-[1.5rem] ring-[4px] ring-[#D98216] shadow-xl sm:h-[120px] sm:w-[120px]"
                          : "z-10 h-[66px] w-[66px] text-[0.9375rem] ring-2 ring-white opacity-90 hover:z-20 hover:scale-105 sm:h-[78px] sm:w-[78px]"
                      }`}
                      style={{ backgroundColor: rep.accentBg }}
                    >
                      {rep.initials}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 text-center">
                <div className="inline-flex items-center gap-2 text-[0.9375rem] text-[#173560]">
                  <strong className="font-bold">{activeExpert.name}</strong>
                  <span className="text-[#4b6584]">·</span>
                  <span>{activeExpert.country}</span>
                  <FlagIcon code={activeExpert.countryCode} className="h-3.5 w-5" />
                </div>
                <p className="mt-1 text-[0.9063rem] text-[#4b6584]">
                  {activeExpert.channel}:{" "}
                  <a
                    href={activeExpert.href}
                    target={activeExpert.channel === "WhatsApp" ? "_blank" : undefined}
                    rel={activeExpert.channel === "WhatsApp" ? "noopener noreferrer" : undefined}
                    className="font-bold text-[#0260a5] hover:underline"
                  >
                    {activeExpert.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 12: Giving back through Sambhav Nepal (#173560 Deep Navy) */
export function CommunitySection() {
  const photos = [
    { src: "/images/community-sambhav.jpg", title: "Nepal Earthquake Relief & Aid Distribution" },
    { src: "/images/nepal-stupa.jpg", title: "Community Schools in Gorkha District" },
    { src: "/images/manaslu-trek.jpg", title: "Voluntourism & School Rebuilding" },
    { src: "/images/abc-trek.jpg", title: "Ambulance Distribution & Health Support" },
  ];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const impactItems = [
    <>
      Supported <strong className="font-bold text-white">25,000+ students</strong> in Gorkha
      District community schools with winter clothing, school bags, and other supplies.
    </>,
    <>
      Established and supported{" "}
      <strong className="font-bold text-white">10 health laboratories</strong>, benefiting{" "}
      <strong className="font-bold text-white">200,000+ people</strong>.
    </>,
    <>
      Empowered <strong className="font-bold text-white">10,800+ women</strong> through
      cultural promotion and livelihood development projects.
    </>,
    <>
      Provided <strong className="font-bold text-white">13 ambulances</strong> during
      COVID-19 and served as a frontline responder during the 2015 earthquake.
    </>,
    <>
      Served as a frontline responder in the{" "}
      <strong className="font-bold text-white">relief and recovery</strong> efforts
      following the Bhote Koshi Flash Flood (August 2026) and Budhi Gandaki Flash Flood (October
      2026).
    </>,
    <>
      Supported <strong className="font-bold text-white">37 students</strong> in pursuing
      PCL-level higher education, creating better opportunities for their future careers.
    </>,
  ];

  return (
    <section className="w-full bg-[#173560] py-14 text-white lg:py-16">
      <div className="ace-wrap-1160">
        {/* Top 2-Column Row: Intro + CTAs Left, 2×2 Photo Grid Right */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="ace-eyebrow">COMMUNITY SUPPORT</p>
            <h2 className="ace-h2-sm-white">Giving back through Sambhav Nepal</h2>
            <p className="mt-3 text-[0.9375rem] leading-[1.7] text-white/82">
              Himalaya Trekking Team supports the communities that make tourism in Nepal possible. Since
              2007, we have partnered with{" "}
              <a
                href="https://www.sambhavnepal.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b-2 border-[#D98216] pb-0.5 font-bold text-white hover:text-[#f5b452]"
              >
                Sambhav Nepal
              </a>
              , a local NGO founded by our MD &amp; CEO Prem Khatry, supporting education, health,
              women&apos;s empowerment, disaster relief, and community volunteer programs.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://www.sambhavnepal.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="ace-btn-gold"
              >
                Visit Sambhav Nepal <ExactArrowRightIcon className="h-4 w-4" />
              </a>
              <Link
                href="/voluntourism-in-nepal/"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-[0.875rem] font-semibold text-white transition-colors hover:bg-white/20"
              >
                Community volunteer programs <ExactArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {photos.map((photo, idx) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open photo ${idx + 1} of 4: ${photo.title}`}
                className="group overflow-hidden rounded-[14px] border border-white/15 bg-[#0f2647]"
              >
                <img
                  src={assetPath(photo.src)}
                  alt={photo.title}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Bottom 2×3 Impact Grid with Amber Circular Icon Badges */}
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-5 border-t border-white/15 pt-8 md:grid-cols-2">
          {impactItems.map((content, idx) => (
            <div key={idx} className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D98216] text-white shadow-sm">
                <CmnImpactIcon index={idx} className="h-[22px] w-[22px]" />
              </span>
              <p className="text-[0.9063rem] leading-[1.6] text-white/80">{content}</p>
            </div>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="max-w-[760px] overflow-hidden rounded-2xl bg-[#173560] p-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[0.875rem] font-semibold">{photos[lightboxIdx].title}</p>
              <button
                type="button"
                aria-label="Close photo"
                onClick={() => setLightboxIdx(null)}
                className="rounded-lg p-1 text-white/75 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={assetPath(photos[lightboxIdx].src)}
              alt={photos[lightboxIdx].title}
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}

/* Section 13: Blog from the Himalayas (#0260a5 Primary Blue + Crisp White Cards) */
export function BlogSection() {
  const featured = BLOG_ARTICLES[0];
  const secondary = BLOG_ARTICLES.slice(1, 4);

  return (
    <section className="w-full bg-[#0B3150] py-16 text-white lg:py-22">
      <div className="ace-wrap">
        <div className="flex items-center justify-between gap-4">
          <h2 className="ace-h2-white">Blog from the Himalayas</h2>
          <Link
            href="/blog/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[0.875rem] font-semibold text-[#173560] shadow-md transition-colors hover:bg-[#edf4fb]"
          >
            View all blogs
            <ExactArrowRightIcon className="h-4 w-4 text-[#D98216]" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-[1.35fr_1fr]">
          {/* Left Featured Overlay Card with Amber Category Pill */}
          <Link
            href={`/${featured.slug}/`}
            className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[20px] border border-white/20 bg-[#173560] p-7 shadow-xl lg:min-h-[540px]"
          >
            <img
              src={assetPath(featured.image)}
              alt={featured.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,38,71,0.08) 0%, rgba(15,38,71,0.22) 52%, rgba(15,38,71,0.92) 100%)",
              }}
            />
            <div className="relative z-10">
              <span className="inline-block rounded-full bg-[#D98216] px-3.5 py-1 text-[0.75rem] font-bold text-white">
                {featured.categoryName}
              </span>
              <h3 className="mt-3 text-[1.5rem] font-bold leading-snug text-white lg:text-[1.75rem]">
                {featured.title}
              </h3>
            </div>
          </Link>

          {/* Right Stack of 3 #FAF9F6 Horizontal Row Cards */}
          <div className="flex flex-col justify-between gap-5">
            {secondary.map((post) => (
              <Link
                key={post.slug}
                href={`/${post.slug}/`}
                className="group grid grid-cols-[150px_1fr] items-center gap-4 rounded-[16px] border border-white/25 bg-[#FAF9F6] p-3.5 text-[#173560] shadow-lg transition-all hover:border-[#D98216] hover:shadow-xl sm:grid-cols-[220px_1fr]"
              >
                <div className="aspect-[3/2] overflow-hidden rounded-[12px] bg-[#173560]">
                  <img
                    src={assetPath(post.image)}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="pr-2">
                  <span className="inline-block rounded-full border border-[#dedad6] bg-white px-3 py-1 text-[0.7188rem] font-semibold text-[#0260a5]">
                    {post.categoryName}
                  </span>
                  <h3 className="mt-2.5 text-[1rem] font-bold leading-snug text-[#173560] group-hover:text-[#0260a5] group-hover:underline">
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
