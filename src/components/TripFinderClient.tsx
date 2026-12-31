"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, Filter, Search, X } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TripCard } from "@/components/TripCard";
import { ALL_TRIPS } from "@/data/trips";
import { ACTIVITIES, REGIONS } from "@/data/destinations";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LENGTH_BUCKETS = [
  { id: "short", label: "Up to 7 days", min: 1, max: 7 },
  { id: "medium", label: "8 to 14 days", min: 8, max: 14 },
  { id: "long", label: "15 to 21 days", min: 15, max: 21 },
  { id: "expedition", label: "22 and more", min: 22, max: 99 },
];

export function TripFinderClient() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const initialDest = searchParams.get("destination");

  const [query, setQuery] = useState(initialQ);
  const [selectedDests, setSelectedDests] = useState<string[]>(initialDest ? [initialDest] : []);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedTripTypes, setSelectedTripTypes] = useState<string[]>([]);
  const [selectedLengths, setSelectedLengths] = useState<string[]>([]);
  const [selectedDiffs, setSelectedDiffs] = useState<number[]>([]);
  const [selectedMonths, setSelectedMonths] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(10500);
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleItem = <T,>(list: T[], item: T, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
    setVisibleCount(12);
  };

  const clearAll = () => {
    setQuery("");
    setSelectedDests([]);
    setSelectedActivities([]);
    setSelectedRegions([]);
    setSelectedTripTypes([]);
    setSelectedLengths([]);
    setSelectedDiffs([]);
    setSelectedMonths([]);
    setMaxPrice(10500);
    setVisibleCount(12);
  };

  const filteredTrips = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL_TRIPS.filter((trip) => {
      if (
        q &&
        !trip.title.toLowerCase().includes(q) &&
        !trip.destination.toLowerCase().includes(q) &&
        !(trip.region && trip.region.toLowerCase().includes(q))
      ) {
        return false;
      }
      if (selectedDests.length > 0 && !selectedDests.includes(trip.destinationSlug)) return false;
      if (
        selectedActivities.length > 0 &&
        !selectedActivities.some((a) => trip.activities.includes(a))
      ) {
        return false;
      }
      if (selectedRegions.length > 0 && (!trip.regionSlug || !selectedRegions.includes(trip.regionSlug))) {
        return false;
      }
      if (selectedTripTypes.length > 0) {
        const matchesGroup = selectedTripTypes.includes("group") && trip.tripType === "Group & Private";
        const matchesPrivate = selectedTripTypes.includes("private");
        if (!matchesGroup && !matchesPrivate) return false;
      }
      if (selectedLengths.length > 0) {
        const ok = selectedLengths.some((id) => {
          const b = LENGTH_BUCKETS.find((x) => x.id === id);
          return b ? trip.days >= b.min && trip.days <= b.max : false;
        });
        if (!ok) return false;
      }
      if (selectedDiffs.length > 0 && !selectedDiffs.includes(trip.difficultyLevel)) return false;
      if (maxPrice < 10500 && trip.priceUsd !== null && trip.priceUsd > maxPrice) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => (a.priceUsd ?? 99999) - (b.priceUsd ?? 99999));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => (b.priceUsd ?? -1) - (a.priceUsd ?? -1));
    } else if (sortBy === "days-asc") {
      sorted.sort((a, b) => a.days - b.days);
    } else if (sortBy === "days-desc") {
      sorted.sort((a, b) => b.days - a.days);
    } else if (sortBy === "diff-asc") {
      sorted.sort((a, b) => a.difficultyLevel - b.difficultyLevel);
    }
    return sorted;
  }, [
    query,
    selectedDests,
    selectedActivities,
    selectedRegions,
    selectedTripTypes,
    selectedLengths,
    selectedDiffs,
    maxPrice,
    sortBy,
  ]);

  const activeFilterCount =
    selectedDests.length +
    selectedActivities.length +
    selectedRegions.length +
    selectedTripTypes.length +
    selectedLengths.length +
    selectedDiffs.length +
    selectedMonths.length +
    (maxPrice < 10500 ? 1 : 0);

  const filterSidebarContent = (
    <div className="divide-y divide-[var(--line)]">
      {/* 1. Destination */}
      <details open className="group py-3.5">
        <summary className="flex cursor-pointer items-center justify-between text-[0.875rem] font-bold text-[var(--ink)]">
          Destination
          <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="mt-3 space-y-2">
          {[
            { slug: "nepal", label: "Nepal", count: ALL_TRIPS.filter((t) => t.destinationSlug === "nepal").length },
            { slug: "bhutan", label: "Bhutan", count: ALL_TRIPS.filter((t) => t.destinationSlug === "bhutan").length },
            { slug: "tibet", label: "Tibet", count: ALL_TRIPS.filter((t) => t.destinationSlug === "tibet").length },
            { slug: "multi-country", label: "Multi Country", count: ALL_TRIPS.filter((t) => t.destinationSlug === "multi-country").length },
          ].map((d) => (
            <label key={d.slug} className="flex cursor-pointer items-center justify-between text-[0.8438rem]">
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={selectedDests.includes(d.slug)}
                  onChange={() => toggleItem(selectedDests, d.slug, setSelectedDests)}
                  className="h-4 w-4 rounded accent-[#173560]"
                />
                {d.label}
              </span>
              <span className="text-[0.75rem] text-[var(--muted)]">{d.count}</span>
            </label>
          ))}
        </div>
      </details>

      {/* 2. Activity */}
      <details open className="group py-3.5">
        <summary className="flex cursor-pointer items-center justify-between text-[0.875rem] font-bold text-[var(--ink)]">
          Activity
          <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="mt-3 max-h-[210px] space-y-2 overflow-y-auto pr-1">
          {ACTIVITIES.slice(0, 14).map((act) => (
            <label key={act.slug} className="flex cursor-pointer items-center justify-between gap-2 text-[0.8125rem]">
              <span className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={selectedActivities.includes(act.slug)}
                  onChange={() => toggleItem(selectedActivities, act.slug, setSelectedActivities)}
                  className="mt-0.5 h-4 w-4 rounded accent-[#173560]"
                />
                <span>{act.title}</span>
              </span>
              <span className="shrink-0 text-[0.75rem] text-[var(--muted)]">{act.tripCount}</span>
            </label>
          ))}
        </div>
      </details>

      {/* 3. Region */}
      <details className="group py-3.5">
        <summary className="flex cursor-pointer items-center justify-between text-[0.875rem] font-bold text-[var(--ink)]">
          Region
          <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="mt-3 space-y-2">
          {REGIONS.map((reg) => (
            <label key={reg.slug} className="flex cursor-pointer items-center justify-between text-[0.8125rem]">
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={selectedRegions.includes(reg.slug)}
                  onChange={() => toggleItem(selectedRegions, reg.slug, setSelectedRegions)}
                  className="h-4 w-4 rounded accent-[#173560]"
                />
                {reg.name}
              </span>
              <span className="text-[0.75rem] text-[var(--muted)]">{reg.tripCount}</span>
            </label>
          ))}
        </div>
      </details>

      {/* 4. Trip type */}
      <details className="group py-3.5">
        <summary className="flex cursor-pointer items-center justify-between text-[0.875rem] font-bold text-[var(--ink)]">
          Trip type
          <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="mt-3 space-y-2 text-[0.8438rem]">
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={selectedTripTypes.includes("group")}
              onChange={() => toggleItem(selectedTripTypes, "group", setSelectedTripTypes)}
              className="h-4 w-4 rounded accent-[#0d0d0d]"
            />
            Group departures
          </label>
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={selectedTripTypes.includes("private")}
              onChange={() => toggleItem(selectedTripTypes, "private", setSelectedTripTypes)}
              className="h-4 w-4 rounded accent-[#0d0d0d]"
            />
            Private trips
          </label>
        </div>
      </details>

      {/* 5. Trip length */}
      <details className="group py-3.5">
        <summary className="flex cursor-pointer items-center justify-between text-[0.875rem] font-bold text-[var(--ink)]">
          Trip length
          <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="mt-3 space-y-2 text-[0.8438rem]">
          {LENGTH_BUCKETS.map((b) => (
            <label key={b.id} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={selectedLengths.includes(b.id)}
                onChange={() => toggleItem(selectedLengths, b.id, setSelectedLengths)}
                className="h-4 w-4 rounded accent-[#0d0d0d]"
              />
              {b.label}
            </label>
          ))}
        </div>
      </details>

      {/* 6. Price per person */}
      <details className="group py-3.5">
        <summary className="flex cursor-pointer items-center justify-between text-[0.875rem] font-bold text-[var(--ink)]">
          Price per person
          <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="mt-3">
          <div className="flex items-center justify-between text-[0.7813rem] font-semibold">
            <span>$100</span>
            <span>Up to ${maxPrice.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={500}
            max={10500}
            step={100}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="mt-2 w-full accent-[#D98216]"
          />
        </div>
      </details>

      {/* 7. Difficulty */}
      <details className="group py-3.5">
        <summary className="flex cursor-pointer items-center justify-between text-[0.875rem] font-bold text-[var(--ink)]">
          Difficulty
          <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="mt-3 space-y-2 text-[0.8438rem]">
          {[
            { lvl: 1, label: "Level 1 · Easy" },
            { lvl: 2, label: "Level 2 · Moderate" },
            { lvl: 3, label: "Level 3 · Demanding" },
            { lvl: 4, label: "Level 4 · Strenuous" },
            { lvl: 5, label: "Level 5 · Challenging" },
          ].map((d) => (
            <label key={d.lvl} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={selectedDiffs.includes(d.lvl)}
                onChange={() => toggleItem(selectedDiffs, d.lvl, setSelectedDiffs)}
                className="h-4 w-4 rounded accent-[#0d0d0d]"
              />
              {d.label}
            </label>
          ))}
        </div>
      </details>

      {/* 8. Travel month */}
      <details className="group py-3.5">
        <summary className="flex cursor-pointer items-center justify-between text-[0.875rem] font-bold text-[var(--ink)]">
          Travel month
          <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {MONTHS.map((m) => {
            const active = selectedMonths.includes(m);
            return (
              <button
                key={m}
                type="button"
                onClick={() => toggleItem(selectedMonths, m, setSelectedMonths)}
                className={`rounded-lg border py-1.5 text-[0.75rem] font-semibold transition-colors ${
                  active
                    ? "border-[#173560] bg-[#173560] text-white"
                    : "border-[var(--line)] bg-[var(--chip)] text-[var(--ink)]"
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
      </details>
    </div>
  );

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Find Trips" }]} />

        {/* Finder Header */}
        <header className="pb-6 pt-1">
          <h1 className="text-[2.25rem] font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
            Find your trip
          </h1>
          <p className="mt-2 max-w-[660px] text-[0.9688rem] text-[var(--muted)]">
            Treks, tours and climbs in Nepal, Bhutan and Tibet. Narrow the list by where, how long,
            how hard and when.
          </p>

          {/* Popular Quick Filter Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[0.8125rem]">
            <span className="font-semibold text-[var(--muted)]">Popular:</span>
            <button
              type="button"
              onClick={() => {
                clearAll();
                setSelectedActivities(["trekking-in-nepal"]);
              }}
              className="rounded-full bg-[var(--chip)] px-3.5 py-1.5 font-semibold text-[var(--ink)] hover:bg-[var(--chip-h)]"
            >
              Treks in Nepal
            </button>
            <button
              type="button"
              onClick={() => {
                clearAll();
                setSelectedLengths(["short"]);
              }}
              className="rounded-full bg-[var(--chip)] px-3.5 py-1.5 font-semibold text-[var(--ink)] hover:bg-[var(--chip-h)]"
            >
              Short trips
            </button>
            <button
              type="button"
              onClick={() => {
                clearAll();
                setSelectedDests(["bhutan"]);
              }}
              className="rounded-full bg-[var(--chip)] px-3.5 py-1.5 font-semibold text-[var(--ink)] hover:bg-[var(--chip-h)]"
            >
              Bhutan
            </button>
            <button
              type="button"
              onClick={() => {
                clearAll();
                setSelectedTripTypes(["group"]);
              }}
              className="rounded-full bg-[var(--chip)] px-3.5 py-1.5 font-semibold text-[var(--ink)] hover:bg-[var(--chip-h)]"
            >
              Group departures
            </button>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="ml-1 text-[0.8125rem] font-semibold text-[var(--link)] hover:underline"
              >
                Clear all ({activeFilterCount})
              </button>
            )}
          </div>
        </header>

        {/* 2-Column Finder Layout (316px sidebar + 1fr results) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[316px_1fr]">
          {/* Desktop Sticky Filter Sidebar */}
          <aside className="sticky top-[calc(var(--hdr-offset)+1.25rem)] hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] px-5 py-2 transition-[top] duration-300 ease-in-out lg:block">
            {filterSidebarContent}
          </aside>

          {/* Right Results Column */}
          <div>
            {/* Search & Sort Bar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(12);
                  }}
                  placeholder="Search by trip name, e.g. Everest"
                  className="h-12 w-full rounded-full border border-[var(--line)] bg-white pl-11 pr-4 text-[0.875rem] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[#0d0d0d] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 text-[0.8438rem] font-semibold lg:hidden"
                >
                  <Filter className="h-4 w-4" />
                  Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
                </button>

                <label className="flex h-12 items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 text-[0.8438rem]">
                  <span className="text-[var(--muted)]">Sort by</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent font-semibold text-[var(--ink)] focus:outline-none"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                    <option value="days-asc">Duration: shortest</option>
                    <option value="days-desc">Duration: longest</option>
                    <option value="diff-asc">Difficulty: easiest</option>
                  </select>
                </label>
              </div>
            </div>

            <p className="mt-5 text-[0.875rem] font-semibold text-[var(--ink)]">
              {filteredTrips.length} {filteredTrips.length === 1 ? "trip" : "trips"} found
            </p>

            {/* 3-Column Results Grid */}
            {filteredTrips.length > 0 ? (
              <>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredTrips.slice(0, visibleCount).map((trip) => (
                    <TripCard key={trip.slug} trip={trip} variant="finder" />
                  ))}
                </div>

                {visibleCount < filteredTrips.length && (
                  <div className="mt-9 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + 12)}
                      className="ace-btn-line"
                    >
                      Show more trips ({filteredTrips.length - visibleCount} more)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--chip)]/50 p-10 text-center">
                <p className="text-[1rem] font-bold">No trips match your current filters.</p>
                <p className="mt-1 text-[0.875rem] text-[var(--muted)]">
                  Try widening your duration, difficulty, or destination selection.
                </p>
                <button type="button" onClick={clearAll} className="ace-btn-gold mt-5">
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>

      {/* Mobile Filters Modal Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
            <h2 className="text-[1.0625rem] font-bold">Filter trips</h2>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="rounded-lg p-1.5"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-2">{filterSidebarContent}</div>
          <div className="flex items-center gap-3 border-t border-[var(--line)] p-4">
            <button type="button" onClick={clearAll} className="ace-btn-line flex-1">
              Clear all
            </button>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="ace-btn-gold flex-1"
            >
              Show {filteredTrips.length} trips
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
