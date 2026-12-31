"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  TabBestSellersIcon,
  TabBhutanIcon,
  TabClimbingIcon,
  TabLuxuryIcon,
  TabShortTreksIcon,
} from "@/components/ExactIcons";
import { TripCard } from "@/components/TripCard";
import { getTripsByTab } from "@/data/trips";

const TABS = [
  { key: "best-sellers", label: "Best Sellers for 2027", icon: TabBestSellersIcon },
  { key: "luxury", label: "Luxury & VIP Adventures", icon: TabLuxuryIcon },
  { key: "climbing", label: "Peak Climbing", icon: TabClimbingIcon },
  { key: "short-treks", label: "Short Treks", icon: TabShortTreksIcon },
  { key: "bhutan", label: "Bhutan Tours", icon: TabBhutanIcon },
];

export function AdventureTabsSection() {
  const [activeTab, setActiveTab] = useState("best-sellers");
  const [progress, setProgress] = useState(38);
  const railRef = useRef<HTMLDivElement>(null);

  const trips = getTripsByTab(activeTab);

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgress(100);
      return;
    }
    const pct = Math.min(100, Math.max(20, ((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100));
    setProgress(pct);
  };

  return (
    <section className="w-full bg-[#0B3150] pb-10 pt-16 lg:pt-20">
      <div className="ace-wrap">
        {/* Title Row + Prev/Next Buttons */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="ace-h2-sm-white">Find your next adventure</h2>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous trips"
              onClick={() => scrollRail(-1)}
              className="ace-rb-dark"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next trips"
              onClick={() => scrollRail(1)}
              className="ace-rb-dark"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 5 Pill Tabs */}
        <div
          role="tablist"
          aria-label="Adventure categories"
          className="no-scrollbar mt-5 flex items-center gap-2.5 overflow-x-auto pb-2"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.key);
                  setProgress(38);
                  railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                }}
                className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[0.875rem] font-semibold transition-all ${
                  active
                    ? "bg-[#D98216] text-white shadow-[0_8px_18px_-6px_rgba(9,24,48,0.5)]"
                    : "border border-white/25 bg-white/12 text-white hover:bg-white/20"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "text-white" : "text-[#f5b452]"}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Snap Carousel (Crisp White Option A Cards) */}
        <div
          ref={railRef}
          onScroll={handleScroll}
          className="ace-rail mt-6"
        >
          {trips.map((trip) => (
            <TripCard key={trip.slug} trip={trip} variant="carousel" />
          ))}
        </div>

        {/* Amber Progress Indicator Bar */}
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
