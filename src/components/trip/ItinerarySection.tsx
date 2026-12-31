"use client";

import React, { useState } from "react";
import type { TripItineraryDay } from "@/data/trips";
import { assetPath } from "@/lib/assets";

interface ItinerarySectionProps {
  tripTitle: string;
  itinerary: TripItineraryDay[];
  onOpenPhotos: (images: string[], index: number, label: string) => void;
}

function MarkerPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={13}
      height={13}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function MarkerFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={13}
      height={13}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
    </svg>
  );
}

function SpecIcon({ type }: { type: "altitude" | "flight" | "drive" | "duration" | "distance" | "overnight" | "meals" }) {
  const props = {
    viewBox: "0 0 24 24",
    width: 22,
    height: 22,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-[22px] w-[22px] shrink-0",
    "aria-hidden": true,
  };

  switch (type) {
    case "altitude":
      return (
        <svg {...props}>
          <path d="M3 19 9.5 7l4 7 2.5-4L21 19Z" />
          <path d="M15.5 4.5v3M14 6h3" />
        </svg>
      );
    case "flight":
      return (
        <svg {...props}>
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5Z" />
        </svg>
      );
    case "drive":
      return (
        <svg {...props}>
          <path d="M4 16v-3.5L6 7.5A2 2 0 0 1 7.9 6h8.2A2 2 0 0 1 18 7.5l2 5V16" />
          <path d="M3 16h18v3h-3v-1H6v1H3Z" />
          <circle cx="7.5" cy="13" r=".8" />
          <circle cx="16.5" cy="13" r=".8" />
        </svg>
      );
    case "duration":
      return (
        <svg {...props}>
          <circle cx="13" cy="4.5" r="1.7" />
          <path d="m11 21 2-6-2.5-2.5 1-4.5M8 10l3-2 3 1.5 2.5 2.5M13 15l3 2 1 4" />
        </svg>
      );
    case "distance":
      return (
        <svg {...props}>
          <circle cx="6" cy="18" r="2" />
          <circle cx="18" cy="6" r="2" />
          <path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" />
        </svg>
      );
    case "overnight":
      return (
        <svg {...props}>
          <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
          <circle cx="7" cy="11" r="1.5" />
        </svg>
      );
    case "meals":
      return (
        <svg {...props}>
          <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 4.5-3 7h3v11" />
        </svg>
      );
  }
}

function HelicopterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px] shrink-0"
      aria-hidden="true"
    >
      <path d="M4 6h16M12 6v4M5 10h9a5 5 0 0 1 5 5v1H9l-4-2.5V10ZM5 12H2m0-2v4M8 19h11" />
    </svg>
  );
}

export function ItinerarySection({
  tripTitle,
  itinerary,
  onOpenPhotos,
}: ItinerarySectionProps) {
  const [openDays, setOpenDays] = useState<number[]>(() =>
    itinerary.slice(0, 2).map((d) => d.day)
  );

  const allDaysExpanded = openDays.length === itinerary.length && itinerary.length > 0;

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  return (
    <section id="tp-itinerary" className="scroll-mt-40 border-t border-[var(--line)] pt-10">
      {/* Header Row (.tp-sh) */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <h2 id="tp-it-h" className="ace-h2-sm">
          {tripTitle} itinerary
        </h2>
        <button
          id="tp-ea"
          type="button"
          aria-pressed={allDaysExpanded}
          onClick={() =>
            setOpenDays(allDaysExpanded ? [] : itinerary.map((d) => d.day))
          }
          className="inline-flex h-10 min-w-[7rem] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-white px-4 text-[0.875rem] font-semibold text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--ink)]"
        >
          {allDaysExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {/* Vertical Timeline Accordion (.tp-days) */}
      <div id="tp-days" className="relative pl-[30px]">
        {/* Dashed vertical connector aligned between first & last markers */}
        {itinerary.length > 1 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[30px] left-[6px] top-[30px] border-l-2 border-dashed border-[var(--line)]"
          />
        )}

        {itinerary.map((day, idx) => {
          const isOpen = openDays.includes(day.day);
          const isFirst = idx === 0;
          const isLast = idx === itinerary.length - 1;
          const isEnd = isFirst || isLast;
          const dayLabel = `Day ${String(day.day).padStart(2, "0")}`;

          const specs: {
            key: string;
            type: "altitude" | "flight" | "drive" | "duration" | "distance" | "overnight" | "meals";
            label: string;
            value: string;
            muted?: boolean;
          }[] = [];

          if (day.maxAltitude) {
            specs.push({
              key: "altitude",
              type: "altitude",
              label: "Max. altitude",
              value: day.maxAltitude,
            });
          }
          if (day.flight) {
            specs.push({
              key: "flight",
              type: "flight",
              label: "Flight",
              value: day.flight,
            });
          }
          if (day.drive) {
            specs.push({
              key: "drive",
              type: "drive",
              label: "Drive",
              value: day.drive,
            });
          }
          if (day.duration) {
            specs.push({
              key: "duration",
              type: "duration",
              label: "Trek duration",
              value: day.duration,
            });
          }
          if (day.distance) {
            specs.push({
              key: "distance",
              type: "distance",
              label: "Trekking distance",
              value: day.distance,
            });
          }
          if (day.overnight && day.overnight.toLowerCase() !== "departure") {
            specs.push({
              key: "overnight",
              type: "overnight",
              label: "Overnight",
              value: day.overnight,
            });
          }
          if (day.meals) {
            const mealsMuted = /^no\b/i.test(day.meals) || day.meals.toLowerCase() === "none";
            specs.push({
              key: "meals",
              type: "meals",
              label: "Meals",
              value: day.meals,
              muted: mealsMuted,
            });
          }

          return (
            <div
              key={day.day}
              className="relative border-t border-[var(--line)] first:border-t-0"
            >
              {/* Summary Row */}
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleDay(day.day)}
                className="group relative isolate flex w-full cursor-pointer items-start gap-2 py-[18px] pr-12 text-left"
              >
                {/* Hover highlight pill behind row */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[-10px] inset-y-[6px] -z-10 rounded-[10px] bg-transparent transition-colors duration-150 group-hover:bg-[#0260a5]/[0.07]"
                />

                {/* Left Timeline Marker */}
                {isEnd ? (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[34px] top-[19px] z-10 grid h-[22px] w-[22px] place-items-center rounded-full bg-[var(--info)] text-white shadow-[0_0_0_4px_#ffffff]"
                  >
                    {isFirst ? <MarkerPinIcon /> : <MarkerFlagIcon />}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[28px] top-[25px] z-10 h-[10px] w-[10px] rounded-full shadow-[0_0_0_5px_#ffffff] transition-colors duration-200 ${
                      isOpen ? "bg-[var(--info)]" : "bg-[var(--line)]"
                    }`}
                  />
                )}

                {/* Day Title */}
                <h3 className="min-w-0 flex-1 text-[1rem] font-semibold leading-6 text-[var(--t2head)]">
                  <span className="font-bold text-[var(--ink)]">{dayLabel}: </span>
                  {day.title}
                </h3>

                {/* Animated Circular +/- Toggle (.tp-pm) */}
                <span
                  aria-hidden="true"
                  className="absolute right-1 top-[18px] h-6 w-6 rounded-full shadow-[inset_0_0_0_1.5px_var(--line)] transition-shadow duration-150 group-hover:shadow-[inset_0_0_0_1.5px_var(--ink)]"
                >
                  <span className="absolute left-1/2 top-1/2 h-[2px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-[1px] bg-[var(--muted)]" />
                  <span
                    className={`absolute left-1/2 top-1/2 h-[2px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-[1px] bg-[var(--muted)] transition-all duration-[250ms] ${
                      isOpen ? "rotate-0 opacity-0" : "rotate-90 opacity-100"
                    }`}
                  />
                </span>
              </button>

              {/* Expanded Day Body (.tp-db) */}
              {isOpen && (
                <div className="pb-[22px]">
                  {/* 1. Description Prose */}
                  <div className="space-y-3 text-[0.9375rem] leading-6 text-[var(--t2ink)]">
                    <p>{day.description}</p>
                  </div>

                  {/* Optional Inline Tip / Note Callout (.tp-info.tp-nb) */}
                  {day.note && (
                    <div className="my-3 rounded-2xl bg-[#0260a5]/[0.08] px-5 py-4 shadow-[inset_3px_0_0_0_var(--info)]">
                      <p className="mb-1.5 flex items-center gap-2 text-[0.9375rem] font-bold leading-[22px] text-[var(--info)]">
                        <HelicopterIcon />
                        {day.note.title}
                      </p>
                      <p className="text-[0.875rem] leading-[22px] text-[var(--t2ink)]">
                        {day.note.body}
                      </p>
                    </div>
                  )}

                  {/* 2. 3-Photo Day Strip (.tp-gal3) */}
                  {day.photos && day.photos.length > 0 && (
                    <div className="mb-1 mt-4 grid grid-cols-3 gap-3">
                      {day.photos.slice(0, 3).map((src, photoIdx) => (
                        <button
                          key={`${day.day}-${photoIdx}`}
                          type="button"
                          onClick={() =>
                            onOpenPhotos(
                              day.photos!,
                              photoIdx,
                              `${dayLabel}: ${day.title}`
                            )
                          }
                          className="group block aspect-[3/2] cursor-zoom-in overflow-hidden rounded-[10px] bg-[var(--chip)] p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
                        >
                          <img
                            src={assetPath(src)}
                            alt={`${dayLabel} — ${day.title} photo ${photoIdx + 1}`}
                            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.03]"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* 3. Vertical Soft-Blue Specs Card (.tp-spec) */}
                  {specs.length > 0 && (
                    <ul className="mt-5 grid list-none rounded-[8px] bg-[#0260a5]/[0.09] px-[22px] py-[6px]">
                      {specs.map((spec) => (
                        <li
                          key={spec.key}
                          className={`flex items-start gap-2.5 py-2.5 text-[0.875rem] font-medium leading-[22px] ${
                            spec.muted ? "text-[var(--muted)]" : "text-[var(--t2head)]"
                          }`}
                        >
                          <span
                            className={
                              spec.muted ? "text-[var(--muted)]" : "text-[var(--info)]"
                            }
                          >
                            <SpecIcon type={spec.type} />
                          </span>
                          <span>
                            <span>{spec.label}: </span>
                            <strong className={spec.muted ? "font-medium" : "font-semibold"}>
                              {spec.value}
                            </strong>
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
