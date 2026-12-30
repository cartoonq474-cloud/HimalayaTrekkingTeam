"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  Download,
  Flag,
  HelpCircle,
  Images,
  Info,
  MapPin,
  Minus,
  Mountain,
  Play,
  Plus,
  Star,
  Sun,
  Users,
  Utensils,
  X,
  Zap,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlatformMark, WhatsAppIcon } from "@/components/AceLogo";
import { TripCard } from "@/components/TripCard";
import type { TripRecord } from "@/data/trips";
import { ALL_TRIPS } from "@/data/trips";
import { HOMEPAGE_FAQS, REVIEWS_DATA, SITE_INFO, VIDEO_REVIEWS } from "@/data/site";

const SUBNAV_ITEMS = [
  { id: "tp-overview", label: "Overview" },
  { id: "tp-itinerary", label: "Itinerary" },
  { id: "tp-departures", label: "Availability" },
  { id: "tp-inclusions", label: "Inclusions" },
  { id: "tp-packing", label: "Packing List" },
  { id: "tp-map", label: "Trip Map" },
  { id: "tp-videosec", label: "Video" },
  { id: "tp-faqs", label: "FAQs" },
  { id: "tp-good", label: "Good to Know" },
  { id: "tp-reviews", label: "Reviews" },
];

const GOOD_TO_KNOW_TOPICS = [
  {
    title: "Acclimatization & Altitude Sickness Prevention",
    body: "Himalaya Trekking Team builds structured acclimatization days, gentle daily elevation gains, and daily pulse-oximeter checks into every high-altitude itinerary. Stay hydrated with 3–4 liters of Katadyn-filtered water per day and inform your guide immediately of any headache or nausea.",
  },
  {
    title: "Lukla / Mountain Flight Delays & Weather Buffer",
    body: "Mountain flights in the Himalayas operate under visual flight rules and can be delayed by morning cloud or wind. We strongly recommend building 1–2 buffer days in Kathmandu after your trek before your international flight home.",
  },
  {
    title: "Electricity, Wi-Fi & Mobile Network on the Trail",
    body: "Most mountain teahouses offer paid device charging and Wi-Fi (or Everest Link cards in Khumbu). NTC and Ncell SIM cards work across many lower and mid-altitude villages; carry a 10,000–20,000 mAh power bank for higher camps.",
  },
  {
    title: "Porter Weight Allowance & Gear Storage in Kathmandu",
    body: "Our ethical porter policy sets a strict limit of 9 kg per trekker (1 porter for 2 trekkers). Extra city luggage can be stored safely free of charge at your Kathmandu hotel while you are on the trail.",
  },
  {
    title: "Tipping Guidelines for Guides & Porters",
    body: "Tipping is customary in Nepal as appreciation for your mountain crew's hard work. Clear suggested ranges are shared during your Kathmandu orientation briefing.",
  },
];

export function TripDetailClient({ trip }: { trip: TripRecord }) {
  const [activeNav, setActiveNav] = useState("tp-overview");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [discountOpen, setDiscountOpen] = useState(true);
  const [shortExpanded, setShortExpanded] = useState(false);
  const [openDays, setOpenDays] = useState<number[]>([1]);
  const [openPacking, setOpenPacking] = useState<string[]>(["General"]);
  const [departureMode, setDepartureMode] = useState<"group" | "private">(
    trip.departures && trip.departures.length > 0 ? "group" : "private"
  );
  const [selectedMonth, setSelectedMonth] = useState<string>(
    trip.departures?.[0]?.monthKey ?? "2027-01"
  );
  const [unit, setUnit] = useState<"m" | "ft">("m");
  const [bookingModalDep, setBookingModalDep] = useState<string | null>(null);

  // Private inquiry form state
  const [inqDate, setInqDate] = useState("");
  const [inqName, setInqName] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqPax, setInqPax] = useState("2");
  const [inqCountry, setInqCountry] = useState("");
  const [inqSource, setInqSource] = useState("Tripadvisor");
  const [inqComments, setInqComments] = useState("");
  const [inqStatus, setInqStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [inqMsg, setInqMsg] = useState("");

  const monthsAvailable = useMemo(() => {
    if (!trip.departures) return [];
    const seen = new Map<string, { key: string; short: string; full: string }>();
    trip.departures.forEach((d) => {
      if (!seen.has(d.monthKey)) {
        seen.set(d.monthKey, { key: d.monthKey, short: d.shortMonth, full: d.monthLabel });
      }
    });
    return Array.from(seen.values());
  }, [trip.departures]);

  const monthDepartures = useMemo(() => {
    if (!trip.departures) return [];
    return trip.departures.filter((d) => d.monthKey === selectedMonth);
  }, [trip.departures, selectedMonth]);

  const itinerary = trip.itinerary ?? [];
  const allDaysExpanded = openDays.length === itinerary.length && itinerary.length > 0;

  const similarTrips = useMemo(() => {
    const sameRegion = ALL_TRIPS.filter(
      (t) => t.slug !== trip.slug && (t.regionSlug === trip.regionSlug || t.destinationSlug === trip.destinationSlug)
    );
    return sameRegion.slice(0, 4);
  }, [trip]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 130;
      for (let i = SUBNAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SUBNAV_ITEMS[i].id);
        if (el && el.offsetTop <= y) {
          setActiveNav(SUBNAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInqStatus("submitting");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tripSlug: trip.slug,
          tripTitle: trip.title,
          departureDate: inqDate || bookingModalDep || "Flexible",
          fullName: inqName,
          email: inqEmail,
          phone: inqPhone,
          travellers: inqPax,
          country: inqCountry,
          source: inqSource,
          comments: inqComments,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setInqStatus("done");
        setInqMsg(data.message);
        setInqName("");
        setInqEmail("");
        setInqPhone("");
        setInqComments("");
      } else {
        setInqStatus("error");
        setInqMsg(data.error || "Please complete all required fields.");
      }
    } catch {
      setInqStatus("error");
      setInqMsg("Submission failed. Please contact info@himalayatrekkingteam.com directly.");
    }
  }

  // Elevation SVG math
  const points = trip.elevationPoints ?? [];
  const maxElev = Math.max(...points.map((p) => p.meters), 2000);
  const svgW = 700;
  const svgH = 220;
  const padX = 36;
  const padY = 26;
  const polyCoords = points.map((pt, idx) => {
    const x =
      points.length > 1
        ? padX + (idx / (points.length - 1)) * (svgW - padX * 2)
        : svgW / 2;
    const y = svgH - padY - (pt.meters / (maxElev * 1.08)) * (svgH - padY * 2);
    return { x, y, pt };
  });
  const linePath = polyCoords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x},${c.y}`).join(" ");
  const areaPath =
    polyCoords.length > 0
      ? `${linePath} L${polyCoords[polyCoords.length - 1].x},${svgH - padY} L${polyCoords[0].x},${svgH - padY} Z`
      : "";

  return (
    <div className="w-full bg-[#0B3150] pt-6">
      {/* Top Hero Area inside Crisp White Sheet (Option A) */}
      <div className="ace-wrap pb-6">
        <div className="htt-sheet px-5 pb-6 pt-1 sm:px-8">
          <Breadcrumbs
            items={[
              { label: trip.destination, href: `/${trip.destinationSlug}/` },
              ...(trip.activities[0]
                ? [
                    {
                      label: trip.activities[0]
                        .replace(/-/g, " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase()),
                      href: `/${trip.activities[0]}/`,
                    },
                  ]
                : []),
              { label: trip.title },
            ]}
          />

          {/* H1 & Trust Strip */}
          <div className="pb-5">
            <h1 className="text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-[#173560] sm:text-[40px] lg:text-[44px] lg:leading-[52px]">
              {trip.title} - {trip.days} {trip.days === 1 ? "Day" : "Days"}
            </h1>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5 text-[13.5px]">
                <a
                  href={SITE_INFO.recommendedPlatforms[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#173560] hover:underline"
                >
                  <PlatformMark platform="Tripadvisor" className="h-5 w-5" />
                  <span className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#00AA6C]" />
                    ))}
                  </span>
                  <span className="underline decoration-[#4b6584] underline-offset-2">
                    3,765 reviews on Tripadvisor
                  </span>
                </a>

                <a
                  href={SITE_INFO.recommendedPlatforms[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#173560] hover:underline"
                >
                  <PlatformMark platform="Google" className="h-5 w-5" />
                  <span className="flex gap-0.5 text-[#D98216]">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                  <span className="underline decoration-[#4b6584] underline-offset-2">
                    888 reviews on Google
                  </span>
                </a>
              </div>

              {trip.badge && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D98216] px-4 py-1.5 text-[12.5px] font-bold text-white">
                  <Award className="h-4 w-4" />
                  {trip.badge} · Best of the Best 2026
                </span>
              )}
            </div>
          </div>

          {/* 5-Photo Mosaic Gallery (.tp-gal) */}
          <section aria-label="Trip photo gallery" className="relative">
            <div className="grid grid-cols-1 gap-2 overflow-hidden rounded-2xl md:h-[400px] md:grid-cols-4 md:grid-rows-2">
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className="group relative aspect-[3/2] overflow-hidden bg-[#173560] md:col-span-2 md:row-span-2 md:aspect-auto"
              >
                <img
                  src={trip.gallery[0]}
                  alt={`${trip.title} photo 1`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              {trip.gallery.slice(1, 5).map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightboxIdx(i + 1)}
                  className="group relative hidden overflow-hidden bg-[#173560] md:block"
                >
                  <img
                    src={src}
                    alt={`${trip.title} photo ${i + 2}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-[#d4e2f0] bg-white/95 px-4 py-2 text-[13px] font-semibold text-[#173560] shadow-md transition-colors hover:bg-white"
            >
              <Images className="h-4 w-4" />
              See all photos
            </button>
          </section>
        </div>
      </div>

      {/* Sticky 10-Section Anchor Subnav (#tp-subnav) */}
      <nav
        id="tp-subnav"
        aria-label="Trip sections"
        className="sticky top-0 z-30 border-y border-white/15 bg-[#173560]/95 backdrop-blur-xs shadow-md"
      >
        <div className="ace-wrap no-scrollbar flex items-center gap-1.5 overflow-x-auto py-3">
          {SUBNAV_ITEMS.map((item) => {
            const active = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                  active
                    ? "bg-[#D98216] text-white"
                    : "text-white/80 hover:bg-white/12 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>

      {/* Main 2-Column Layout (.tp-cols: 764px / 380px) */}
      <div className="ace-wrap py-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_380px] xl:gap-10">
          {/* LEFT CONTENT COLUMN (Crisp White Option A Sheet) */}
          <div className="htt-sheet min-w-0 space-y-14 p-6 sm:p-9">
            {/* 1. Overview & Trip Facts */}
            <section id="tp-overview" className="scroll-mt-24">
              <p className="text-[18px] font-medium leading-[1.55] text-[var(--ink)]">{trip.lead}</p>

              {/* 3x3 Soft Blue-Tinted Trip Facts Card */}
              <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl bg-[#f3f6fc] p-6 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <Flag className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Country</p>
                    <p className="text-[14.5px] font-bold text-[var(--ink)]">{trip.destination}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Duration</p>
                    <p className="text-[14.5px] font-bold text-[var(--ink)]">
                      {trip.days} {trip.days === 1 ? "Day" : "Days"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <Zap className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Difficulty</p>
                    <div className="mt-1 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((l) => (
                        <span
                          key={l}
                          className={`h-1.5 w-4 rounded-full ${
                            l <= trip.difficultyLevel
                              ? l <= 2
                                ? "bg-[#22c55e]"
                                : l <= 4
                                  ? "bg-[#f59e0b]"
                                  : "bg-[#ef4444]"
                              : "bg-[#d1d5db]"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 text-[14px] font-bold text-[var(--ink)]">
                      {trip.difficultyLabel}
                      <span
                        title={`Level ${trip.difficultyLevel} of 5 · Daily walking: ${trip.walkingHours}`}
                        className="cursor-help text-[var(--muted)]"
                      >
                        <Info className="h-3.5 w-3.5" />
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <Compass className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Activity</p>
                    <p className="text-[14.5px] font-bold text-[var(--ink)]">Trekking / Touring</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <Mountain className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Max. altitude</p>
                    <p className="text-[14.5px] font-bold text-[var(--ink)]">
                      {trip.maxAltitudeM.toLocaleString()} m / {trip.maxAltitudeFt.toLocaleString()} ft
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <Sun className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Best season</p>
                    <p className="text-[14.5px] font-bold text-[var(--ink)]">{trip.bestSeason}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <BedDouble className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Accommodation</p>
                    <p className="text-[14.5px] font-bold text-[var(--ink)]">{trip.accommodation}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <Utensils className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Meals</p>
                    <p className="text-[14.5px] font-bold text-[var(--ink)]">{trip.mealsSummary}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bfdbfe] bg-white text-[#1d4ed8]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--muted)]">Start / End point</p>
                    <p className="text-[14.5px] font-bold text-[var(--ink)]">
                      {trip.startEndPoint} ({trip.walkingHours})
                    </p>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-8">
                <h2 className="text-[24px] font-bold text-[var(--t2head)]">Trip Highlights</h2>
                <ul className="mt-4 space-y-2.5 text-[15px] text-[var(--t2ink)]">
                  {trip.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0a7253]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Overview Prose */}
              <div className="mt-8">
                <h2 className="text-[24px] font-bold text-[var(--t2head)]">{trip.title} overview</h2>
                <div className="mt-3 space-y-4 text-[15.5px] leading-[1.75] text-[var(--t2ink)]">
                  {trip.overview.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Short Itinerary */}
              <div id="tp-short" className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--chip)]/50 p-6">
                <h3 className="text-[18px] font-bold text-[var(--ink)]">Short itinerary</h3>
                <ul className="mt-3 space-y-2 text-[14.5px] text-[var(--t2ink)]">
                  {(shortExpanded ? itinerary : itinerary.slice(0, 5)).map((d) => (
                    <li key={d.day}>
                      <strong className="text-[var(--ink)]">Day {String(d.day).padStart(2, "0")}:</strong>{" "}
                      {d.title}
                    </li>
                  ))}
                </ul>
                {itinerary.length > 5 && (
                  <button
                    type="button"
                    onClick={() => setShortExpanded((v) => !v)}
                    className="mt-3 text-[13.5px] font-semibold text-[var(--link)] hover:underline"
                  >
                    {shortExpanded ? "Show less" : `Read all ${itinerary.length} days`}
                  </button>
                )}
              </div>
            </section>

            {/* 2. Detailed Itinerary Timeline Accordion */}
            <section id="tp-itinerary" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="ace-h2-sm">{trip.title} itinerary</h2>
                <button
                  type="button"
                  onClick={() =>
                    setOpenDays(allDaysExpanded ? [] : itinerary.map((d) => d.day))
                  }
                  className="text-[13.5px] font-semibold text-[var(--link)] hover:underline"
                >
                  {allDaysExpanded ? "Collapse all" : "Expand all"}
                </button>
              </div>

              <div className="relative mt-6 space-y-0 border-l-2 border-dashed border-[var(--line)] pl-6 ml-3">
                {itinerary.map((day, idx) => {
                  const isOpen = openDays.includes(day.day);
                  const isFirst = idx === 0;
                  const isLast = idx === itinerary.length - 1;
                  return (
                    <div key={day.day} className="relative border-b border-[var(--line)]/70 py-4">
                      <span
                        className={`absolute -left-[35px] top-5 flex h-5 w-5 items-center justify-center rounded-full ${
                          isFirst || isLast
                            ? "bg-[#1d4ed8] text-white"
                            : "border-2 border-[var(--line)] bg-white"
                        }`}
                      >
                        {isFirst && <MapPin className="h-3 w-3" />}
                        {isLast && !isFirst && <Flag className="h-3 w-3" />}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenDays((prev) =>
                            prev.includes(day.day)
                              ? prev.filter((d) => d !== day.day)
                              : [...prev, day.day]
                          )
                        }
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">
                          <span className="font-bold">Day {String(day.day).padStart(2, "0")}:</span>{" "}
                          {day.title}
                        </h3>
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)]">
                          {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-3 space-y-3 pr-4 text-[14.5px] leading-relaxed text-[var(--t2ink)]">
                          <p>{day.description}</p>
                          <div className="flex flex-wrap gap-x-6 gap-y-1.5 rounded-xl bg-[var(--chip)] px-4 py-2.5 text-[12.5px]">
                            <span>
                              <strong className="text-[var(--ink)]">Max. altitude:</strong> {day.maxAltitude}
                            </span>
                            <span>
                              <strong className="text-[var(--ink)]">Overnight:</strong> {day.overnight}
                            </span>
                            <span>
                              <strong className="text-[var(--ink)]">Meals:</strong> {day.meals}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. Departures & Private Inquiry (#tp-departures) */}
            <section id="tp-departures" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <h2 className="ace-h2-sm">{trip.title} departures 2027 &amp; 2028</h2>

              {/* Segmented Toggle */}
              <div className="mt-5 inline-flex rounded-full border border-[var(--line)] bg-[var(--chip)] p-1">
                <button
                  type="button"
                  onClick={() => setDepartureMode("group")}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors ${
                    departureMode === "group"
                      ? "bg-[#173560] text-white"
                      : "text-[var(--ink)] hover:text-[#0260a5]"
                  }`}
                >
                  <Users className="h-4 w-4" />
                  Group departures
                </button>
                <button
                  type="button"
                  onClick={() => setDepartureMode("private")}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors ${
                    departureMode === "private"
                      ? "bg-[#173560] text-white"
                      : "text-[var(--ink)] hover:text-[#0260a5]"
                  }`}
                >
                  Private trip
                </button>
              </div>

              {departureMode === "group" ? (
                <div className="mt-5">
                  <p className="text-[14.5px] leading-relaxed text-[var(--t2ink)]">
                    Secure your spot on one of Tripadvisor&apos;s Top 1% experiences worldwide.
                    Confirmed group departures are guaranteed to run with Lifetime Deposit
                    Protection.
                  </p>

                  {monthsAvailable.length > 0 ? (
                    <>
                      {/* Month Pills */}
                      <div className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto pb-2">
                        {monthsAvailable.map((m) => (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => setSelectedMonth(m.key)}
                            className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                              selectedMonth === m.key
                                ? "bg-[#173560] text-white"
                                : "border border-[var(--line)] bg-[var(--chip)] text-[var(--ink)] hover:bg-[var(--chip-h)]"
                            }`}
                          >
                            {m.short}
                          </button>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between rounded-xl bg-[var(--chip)] px-4 py-2.5 text-[13.5px]">
                        <strong className="text-[var(--ink)]">
                          {monthsAvailable.find((m) => m.key === selectedMonth)?.full}
                        </strong>
                        <span className="text-[var(--muted)]">
                          {monthDepartures.length}{" "}
                          {monthDepartures.length === 1 ? "departure" : "departures"}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-3">
                        {monthDepartures.map((dep) => (
                          <li
                            key={dep.id}
                            className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--line)] bg-white p-4 sm:flex-row sm:items-center"
                          >
                            <div>
                              <p className="text-[14.5px] font-bold text-[var(--ink)]">
                                {dep.startDate}
                              </p>
                              <p className="text-[13px] text-[var(--muted)]">to {dep.endDate}</p>
                            </div>

                            <span
                              className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold ${
                                dep.status === "AVAILABLE" || dep.status === "GUARANTEED"
                                  ? "bg-[var(--sx-av-bg)] text-[var(--sx-av-fg)]"
                                  : "bg-[var(--sx-sf-bg)] text-[var(--sx-sf-fg)]"
                              }`}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {dep.status === "PLACEHOLDER" ? "CONFIRM VIA INQUIRY" : dep.status}
                            </span>

                            <div>
                              {dep.priceUsd ? (
                                <>
                                  <p className="text-[16px] font-bold text-[var(--ink)]">
                                    USD {dep.priceUsd.toLocaleString()}
                                  </p>
                                  <p className="text-[12px] text-[var(--muted)]">per person</p>
                                </>
                              ) : (
                                <p className="text-[13px] font-bold text-[var(--muted)]">
                                  Price on request
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setBookingModalDep(`${dep.startDate} – ${dep.endDate}`);
                                setDepartureMode("private");
                              }}
                              className="ace-btn-gold shrink-0 py-2.5"
                            >
                              Book now
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--chip)]/60 p-6">
                      <p className="text-[15px] font-semibold text-[var(--ink)]">
                        Scheduled 2027 &amp; 2028 dates for {trip.title}
                      </p>
                      <p className="mt-1.5 text-[14px] text-[var(--muted)]">
                        Live departure slots are confirmed directly by our Kathmandu operations
                        desk (WeTravel checkout integration required for automated live inventory).
                        Switch to the Private / Inquiry tab to request your exact date.
                      </p>
                      <button
                        type="button"
                        onClick={() => setDepartureMode("private")}
                        className="ace-btn-gold mt-4"
                      >
                        Request dates &amp; availability
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* Private Trip & Booking Inquiry Form */
                <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--chip)]/40 p-6">
                  <h3 className="text-[18px] font-bold text-[var(--ink)]">
                    Book Private Trip or Request Custom Dates
                  </h3>
                  {bookingModalDep && (
                    <p className="mt-2 rounded-xl bg-[#D98216]/15 px-3.5 py-2 text-[13.5px] font-semibold text-[#173560]">
                      Selected departure: {bookingModalDep}
                    </p>
                  )}
                  <p className="mt-1.5 text-[14px] text-[var(--muted)]">
                    Tell our Kathmandu specialists your preferred dates and group size. No payment
                    is taken on this inquiry form — we reply with exact availability and a WeTravel
                    booking link.
                  </p>

                  {inqStatus === "done" ? (
                    <div className="mt-5 rounded-2xl border border-[#0a7253]/30 bg-[#e3f4ea] p-5 text-[#0f6236]">
                      <p className="font-bold">Inquiry received!</p>
                      <p className="mt-1 text-[14px]">{inqMsg}</p>
                      <button
                        type="button"
                        onClick={() => setInqStatus("idle")}
                        className="mt-3 text-[13px] font-semibold underline"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[13px] font-semibold">Departure date *</label>
                        <input
                          type="date"
                          required
                          value={inqDate}
                          onChange={(e) => setInqDate(e.target.value)}
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[13px] font-semibold">No. of travellers *</label>
                        <select
                          value={inqPax}
                          onChange={(e) => setInqPax(e.target.value)}
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[14px]"
                        >
                          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11+"].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === "1" ? "Traveller" : "Travellers"}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-[13px] font-semibold">Lead traveller&apos;s full name *</label>
                        <input
                          type="text"
                          required
                          value={inqName}
                          onChange={(e) => setInqName(e.target.value)}
                          placeholder="Full name"
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[13px] font-semibold">Email *</label>
                        <input
                          type="email"
                          required
                          value={inqEmail}
                          onChange={(e) => setInqEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[13px] font-semibold">Phone / WhatsApp *</label>
                        <input
                          type="tel"
                          required
                          value={inqPhone}
                          onChange={(e) => setInqPhone(e.target.value)}
                          placeholder="+1 555 000 0000"
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[13px] font-semibold">Country *</label>
                        <input
                          type="text"
                          required
                          value={inqCountry}
                          onChange={(e) => setInqCountry(e.target.value)}
                          placeholder="e.g. United States, Australia, UK"
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[14px]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-[13px] font-semibold">
                          How did you find Himalaya Trekking Team? *
                        </label>
                        <select
                          value={inqSource}
                          onChange={(e) => setInqSource(e.target.value)}
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-[14px]"
                        >
                          {["Tripadvisor", "Google Search", "Friend / Family Referral", "YouTube", "Instagram", "ChatGPT / Gemini / Claude", "Travel Blog"].map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-[13px] font-semibold">Comments / Customization notes</label>
                        <textarea
                          rows={3}
                          value={inqComments}
                          onChange={(e) => setInqComments(e.target.value)}
                          placeholder="Tell us about helicopter options, dietary needs, or extension ideas..."
                          className="w-full rounded-xl border border-[var(--line)] bg-white p-3.5 text-[14px]"
                        />
                      </div>
                      {inqStatus === "error" && (
                        <p className="text-[13px] font-semibold text-[#b3261e] sm:col-span-2">{inqMsg}</p>
                      )}
                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          disabled={inqStatus === "submitting"}
                          className="ace-btn-gold w-full sm:w-auto"
                        >
                          {inqStatus === "submitting" ? "Submitting..." : "Submit inquiry"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </section>

            {/* 4. Inclusions & Exclusions (#tp-inclusions) */}
            <section id="tp-inclusions" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <h2 className="ace-h2-sm">Inclusions in the {trip.title} Cost</h2>
              <div className="mt-6 space-y-6">
                {(trip.inclusions ?? []).map((grp) => (
                  <div key={grp.heading}>
                    <h3 className="text-[16px] font-bold text-[var(--ink)]">{grp.heading}</h3>
                    <ul className="mt-2.5 space-y-2 text-[14.5px] text-[var(--t2ink)]">
                      {grp.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0a7253] stroke-[2.5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--chip)]/50 p-6">
                <h3 className="text-[17px] font-bold text-[var(--ink)]">Exclusions</h3>
                <ul className="mt-3 space-y-2 text-[14.5px] text-[var(--t2ink)]">
                  {(trip.exclusions ?? []).map((ex) => (
                    <li key={ex} className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-[#b3261e]" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 5. Packing List (#tp-packing) */}
            <section id="tp-packing" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="ace-h2-sm">Packing list for {trip.title}</h2>
                <button
                  type="button"
                  onClick={() =>
                    setOpenPacking(
                      openPacking.length === (trip.packingCategories?.length ?? 0)
                        ? []
                        : (trip.packingCategories ?? []).map((c) => c.category)
                    )
                  }
                  className="text-[13.5px] font-semibold text-[var(--link)] hover:underline"
                >
                  {openPacking.length === (trip.packingCategories?.length ?? 0)
                    ? "Collapse all"
                    : "Expand all"}
                </button>
              </div>

              <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {(trip.packingCategories ?? []).map((cat) => {
                  const isOpen = openPacking.includes(cat.category);
                  return (
                    <div key={cat.category} className="py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenPacking((prev) =>
                            prev.includes(cat.category)
                              ? prev.filter((x) => x !== cat.category)
                              : [...prev, cat.category]
                          )
                        }
                        className="flex w-full items-center justify-between text-left text-[16px] font-bold text-[var(--ink)]"
                      >
                        <span>
                          {cat.category}{" "}
                          <span className="text-[13px] font-normal text-[var(--muted)]">
                            ({cat.items.length} items)
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[var(--muted)] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <ul className="mt-3 space-y-2 text-[14px]">
                          {cat.items.map((item) => (
                            <li
                              key={item.name}
                              className="flex flex-col justify-between gap-1 rounded-lg bg-[var(--chip)]/60 px-3.5 py-2 sm:flex-row sm:items-center"
                            >
                              <div>
                                <span className="font-semibold text-[var(--ink)]">{item.name}</span>
                                {item.note && (
                                  <span className="block text-[12px] text-[var(--muted)]">
                                    {item.note}
                                  </span>
                                )}
                              </div>
                              <span className="shrink-0 text-[12.5px] font-semibold text-[var(--t2ink)]">
                                {item.qty}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 6. Route Map, Interactive Elevation Chart & Distance Table (#tp-map) */}
            <section id="tp-map" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="ace-h2-sm">{trip.title} map &amp; elevation</h2>
                <a
                  href="/images/ebc-route-map.svg"
                  download={`${trip.slug}-route-map.svg`}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--link)] hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Download map
                </a>
              </div>

              <button
                type="button"
                onClick={() => setMapModalOpen(true)}
                className="group relative mt-5 block w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#f4f1e8]"
              >
                <img
                  src="/images/ebc-route-map.svg"
                  alt={`${trip.title} route map`}
                  className="w-full object-cover"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0d0d0d] shadow-sm">
                  Tap to enlarge
                </span>
              </button>

              {/* Interactive SVG Elevation Chart */}
              <div className="mt-8 rounded-2xl border border-[var(--line)] bg-white p-5">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-[16px] font-bold text-[var(--ink)]">Elevation Profile</h3>
                  <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--chip)] p-0.5 text-[12.5px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setUnit("m")}
                      className={`rounded-full px-3 py-1 ${
                        unit === "m" ? "bg-[#173560] text-white" : "text-[var(--ink)]"
                      }`}
                    >
                      Meter
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnit("ft")}
                      className={`rounded-full px-3 py-1 ${
                        unit === "ft" ? "bg-[#173560] text-white" : "text-[var(--ink)]"
                      }`}
                    >
                      Feet
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-auto w-full min-w-[520px]">
                    <defs>
                      <linearGradient id="elevFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D98216" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#D98216" stopOpacity="0.04" />
                      </linearGradient>
                    </defs>
                    <path d={areaPath} fill="url(#elevFill)" />
                    <path d={linePath} fill="none" stroke="#0260a5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    {polyCoords.map((c) => {
                      const val =
                        unit === "m"
                          ? `${c.pt.meters.toLocaleString()}m`
                          : `${Math.round(c.pt.meters * 3.28084).toLocaleString()}ft`;
                      return (
                        <g key={`${c.pt.day}-${c.pt.label}`}>
                          <circle cx={c.x} cy={c.y} r="4.5" fill="#D98216" stroke="#173560" strokeWidth="1.5" />
                          <text x={c.x} y={c.y - 10} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#173560">
                            {val}
                          </text>
                          <text x={c.x} y={svgH - 6} textAnchor="middle" fontSize="9.5" fill="#4b6584">
                            D{c.pt.day}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Distance Table */}
              {itinerary.some((d) => d.distance) && (
                <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--line)]">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="bg-[var(--chip)] text-[12px] uppercase tracking-wider text-[var(--muted)]">
                      <tr>
                        <th className="px-4 py-3">Day</th>
                        <th className="px-4 py-3">Route</th>
                        <th className="px-4 py-3">Distance</th>
                        <th className="px-4 py-3">Duration</th>
                        <th className="px-4 py-3">Max. altitude</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)] bg-white">
                      {itinerary.map((d) => (
                        <tr key={d.day}>
                          <td className="px-4 py-2.5 font-bold">Day {String(d.day).padStart(2, "0")}</td>
                          <td className="px-4 py-2.5">{d.title}</td>
                          <td className="px-4 py-2.5 whitespace-nowrap">{d.distance ?? "—"}</td>
                          <td className="px-4 py-2.5 whitespace-nowrap">{d.duration ?? "—"}</td>
                          <td className="px-4 py-2.5 whitespace-nowrap">{d.maxAltitude}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* 7. Trek Video (#tp-videosec) */}
            <section id="tp-videosec" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <h2 className="ace-h2-sm">Trek video</h2>
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="group relative mt-5 block aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#141413]"
              >
                <img
                  src={trip.image}
                  alt={`Play ${trip.title} video`}
                  className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-white">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D98216] text-white shadow-xl transition-transform group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                  <span className="mt-3 text-[15px] font-bold">Play the trek video</span>
                </div>
              </button>
            </section>

            {/* 8. Trip FAQs (#tp-faqs) */}
            <section id="tp-faqs" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <h2 className="ace-h2-sm">FAQs for {trip.title}</h2>
              <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {HOMEPAGE_FAQS.slice(0, 8).map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 text-[16px] font-semibold text-[var(--ink)]">
                      {faq.question}
                      <ChevronDown className="h-4 w-4 shrink-0 text-[var(--muted)] group-open:rotate-180" />
                    </summary>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--t2ink)]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* 9. Good to Know (#tp-good) */}
            <section id="tp-good" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <h2 className="ace-h2-sm">Good to know</h2>
              <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {GOOD_TO_KNOW_TOPICS.map((item) => (
                  <details key={item.title} className="group py-4">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 text-[16px] font-semibold text-[var(--ink)]">
                      {item.title}
                      <ChevronDown className="h-4 w-4 shrink-0 text-[var(--muted)] group-open:rotate-180" />
                    </summary>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--t2ink)]">
                      {item.body}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* 10. Reviews (#tp-reviews) */}
            <section id="tp-reviews" className="scroll-mt-24 border-t border-[var(--line)] pt-10">
              <div className="flex items-end justify-between gap-4">
                <h2 className="ace-h2-sm">Traveller reviews</h2>
                <Link href="/reviews/" className="text-[14px] font-semibold text-[var(--link)] hover:underline">
                  Read all reviews →
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {REVIEWS_DATA.slice(0, 4).map((review) => (
                  <article key={review.id} className="rounded-2xl border border-[var(--line)] p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-bold">{review.author}</span>
                      <PlatformMark platform={review.platform} className="h-4 w-4" />
                    </div>
                    <div className="mt-2 flex gap-0.5 text-[#D98216]">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <h3 className="mt-2 text-[14.5px] font-bold">{review.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--t2ink)]">
                      {review.excerpt}
                    </p>
                  </article>
                ))}
              </div>

              {/* Video reviews strip */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-[18px] font-bold">Video reviews</h3>
                  <Link href="/video-reviews/" className="text-[13.5px] font-semibold text-[var(--link)] hover:underline">
                    View all video reviews →
                  </Link>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {VIDEO_REVIEWS.slice(0, 3).map((v) => (
                    <Link
                      key={v.id}
                      href="/video-reviews/"
                      className="group overflow-hidden rounded-xl border border-[var(--line)]"
                    >
                      <div className="relative aspect-video overflow-hidden bg-black">
                        <img src={v.image} alt={v.traveler} className="h-full w-full object-cover opacity-85 group-hover:scale-105 transition-transform" />
                        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#D98216] text-white">
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="truncate text-[13.5px] font-bold">{v.traveler}</p>
                        <p className="text-[12px] text-[var(--muted)]">{v.trip}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT STICKY BOOKING SIDEBAR (aside.tp-side, 380px) */}
          <aside className="sticky top-[74px] space-y-4">
            <div className="rounded-2xl border border-[var(--line)] bg-white p-6 shadow-md">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-[var(--muted)]">
                  {trip.priceUsd !== null ? "From" : "Pricing"}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--sx-av-bg)] px-3 py-1 text-[12px] font-semibold text-[var(--sx-gu-fg)]">
                  <Users className="h-3.5 w-3.5 shrink-0" />
                  {trip.tripType}
                </span>
              </div>

              <div className="mt-1">
                {trip.priceUsd !== null ? (
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="whitespace-nowrap text-[28px] font-bold leading-tight tracking-tight text-[var(--ink)]">
                      USD {trip.priceUsd.toLocaleString()}
                    </span>
                    <span className="whitespace-nowrap text-[13px] text-[var(--muted)]">
                      per person
                    </span>
                  </div>
                ) : (
                  <span className="text-[20px] font-bold text-[var(--ink)]">Price on request</span>
                )}
              </div>

              {/* Group Discount Accordion */}
              {trip.groupDiscounts && trip.groupDiscounts.length > 0 && (
                <div className="mt-4 overflow-hidden rounded-xl border border-[var(--line)]">
                  <button
                    type="button"
                    onClick={() => setDiscountOpen((v) => !v)}
                    className="flex w-full items-center justify-between bg-[var(--chip)]/60 px-4 py-3 text-[13.5px] font-semibold text-[var(--ink)]"
                  >
                    See group booking discount
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${discountOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {discountOpen && (
                    <div className="divide-y divide-[var(--line)] bg-white px-4 py-2 text-[13px]">
                      <div className="flex justify-between py-2 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                        <span>No. of people</span>
                        <span>Price per person</span>
                      </div>
                      {trip.groupDiscounts.map((tier) => (
                        <div key={tier.pax} className="flex justify-between py-2">
                          <span className="text-[var(--t2ink)]">{tier.pax}</span>
                          <span className="font-bold text-[var(--ink)]">
                            USD {tier.priceUsd.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-5 space-y-2.5">
                <a
                  href="#tp-departures"
                  onClick={() => setDepartureMode("group")}
                  className="ace-btn-gold w-full py-3.5 text-[15px]"
                >
                  See Availability
                </a>
                <a
                  href="#tp-departures"
                  onClick={() => setDepartureMode("private")}
                  className="ace-btn-line w-full py-3 text-[15px]"
                >
                  Inquire Now
                </a>
              </div>
            </div>

            {/* WhatsApp Quick Card */}
            <div className="flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-md">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <div className="text-[13.5px]">
                <p className="font-bold text-[#173560]">Questions about this trip?</p>
                <a
                  href="https://wa.me/9779851233710"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#173560] underline decoration-[#D98216] decoration-2 underline-offset-2"
                >
                  WhatsApp +977 985 1233710
                </a>
              </div>
            </div>

            {/* Download PDF Button */}
            <button
              type="button"
              onClick={() => window.print()}
              className="ace-btn-line w-full shadow-md"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </button>

            {/* Quick Help Link */}
            <div className="flex items-center gap-2 rounded-xl bg-[#173560]/60 px-3.5 py-2.5 text-[12.5px] text-white/90">
              <HelpCircle className="h-4 w-4 shrink-0 text-[#f5b452]" />
              <span>
                Protected by{" "}
                <Link href="/book-with-confidence/" className="font-semibold text-[#f5b452] hover:underline">
                  Lifetime Deposit Protection
                </Link>
              </span>
            </div>
          </aside>
        </div>
      </div>

      {/* Full-Width Similar Trips Band (#173560 Deep Navy) */}
      <section className="w-full border-t border-white/15 bg-[#173560] py-14 text-white">
        <div className="ace-wrap">
          <h2 className="ace-h2-sm-white">Other Similar Trips</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similarTrips.map((rel) => (
              <TripCard key={rel.slug} trip={rel} variant="grid" />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="w-full max-w-[900px] rounded-2xl bg-[#173560] p-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[14px] font-semibold">
                {trip.title} — Photo {lightboxIdx + 1} of {trip.gallery.length}
              </p>
              <button type="button" onClick={() => setLightboxIdx(null)} className="rounded-lg p-1 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={trip.gallery[lightboxIdx]}
              alt={trip.title}
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <div className="mt-3 flex justify-center gap-2">
              {trip.gallery.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`h-14 w-20 overflow-hidden rounded-lg border-2 ${
                    idx === lightboxIdx ? "border-[#D98216]" : "border-transparent opacity-60"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Map Modal */}
      {mapModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setMapModalOpen(false)}
        >
          <div
            className="w-full max-w-[980px] rounded-2xl bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[16px] font-bold">{trip.title} Route Map</h3>
              <button type="button" onClick={() => setMapModalOpen(false)} className="rounded-lg p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
            <img src="/images/ebc-route-map.svg" alt={trip.title} className="w-full rounded-xl" />
          </div>
        </div>
      )}

      {/* Trek Video Modal */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="w-full max-w-[820px] rounded-2xl bg-[#141413] p-5 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[16px] font-bold">{trip.title} — Trek Film</h3>
              <button type="button" onClick={() => setVideoModalOpen(false)} className="rounded-lg p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                src="https://www.youtube.com/embed/nxgR21SWsak?autoplay=1"
                title={trip.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
