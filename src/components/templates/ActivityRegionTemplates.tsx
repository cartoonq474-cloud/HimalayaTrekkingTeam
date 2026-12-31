"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TripCard } from "@/components/TripCard";
import type { ActivityPageData, RegionPageData } from "@/data/destinations";
import { REGIONS } from "@/data/destinations";
import { getTripsByActivity, getTripsByRegion } from "@/data/trips";
import { assetPath } from "@/lib/assets";

export function ActivityTemplate({ activity }: { activity: ActivityPageData }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const trips = getTripsByActivity(activity.slug);
  const shown = trips.slice(0, visibleCount);
  const showRegionsGrid = activity.slug === "trekking-in-nepal";

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: activity.country, href: `/${activity.countrySlug}/` },
            { label: activity.title },
          ]}
        />

        {/* Split Hero */}
        <section className="grid grid-cols-1 items-center gap-8 pb-12 pt-2 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div>
            <h1 className="text-[2.125rem] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)] sm:text-[2.625rem]">
              {activity.title}
            </h1>
            <p className="mt-4 text-[1.125rem] leading-[1.55] text-[var(--t2ink)]">{activity.lead}</p>
            <p className="mt-4 text-[0.9375rem] leading-[1.7] text-[var(--muted)]">{activity.intro}</p>
          </div>
          <div className="overflow-hidden rounded-2xl bg-[#1a242c]">
            <img src={assetPath(activity.image)} alt={activity.title} className="aspect-[3/2] w-full object-cover" />
          </div>
        </section>

        {/* Trekking Regions Grid on /trekking-in-nepal/ */}
        {showRegionsGrid && (
          <section className="border-t border-[var(--line)] py-12">
            <h2 className="ace-h2-sm">Trekking regions in Nepal</h2>
            <p className="mt-1.5 text-[0.9375rem] text-[var(--muted)]">
              Explore Nepal&apos;s iconic and off-the-beaten-path Himalayan regions.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {REGIONS.map((reg) => (
                <Link
                  key={reg.slug}
                  href={`/${reg.slug}/`}
                  className="ace-trip-card group flex flex-col overflow-hidden"
                >
                  <div className="aspect-[3/2] overflow-hidden bg-[#1a242c]">
                    <img
                      src={assetPath(reg.image)}
                      alt={reg.name}
                      loading="lazy"
                      className="ace-card-img h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[1.0625rem] font-bold text-[#173560]">{reg.name}</h3>
                      <span className="rounded-full border border-[#dedad6] bg-white px-2.5 py-0.5 text-[0.75rem] font-semibold text-[#4b6584]">
                        {reg.tripCount} {reg.tripCount === 1 ? "trip" : "trips"}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-[0.8438rem] leading-relaxed text-[#4b6584]">
                      {reg.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* All Trips Grid */}
        <section className="border-t border-[var(--line)] py-12">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="ace-h2-sm">
              All {activity.shortTitle.toLowerCase()} trips in {activity.country}
            </h2>
            <span className="text-[0.875rem] font-semibold text-[var(--muted)]">
              {trips.length} {trips.length === 1 ? "trip" : "trips"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((trip) => (
              <TripCard key={trip.slug} trip={trip} variant="grid" />
            ))}
          </div>

          {visibleCount < trips.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 9)}
                className="ace-btn-line"
              >
                Show more trips ({trips.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>

        {/* Editorial Guide */}
        <section className="border-t border-[var(--line)] py-12">
          <div className="max-w-[820px]">
            <h2 className="ace-h2-sm">{activity.guideTitle}</h2>
            <div className="mt-4 space-y-4 text-[0.9688rem] leading-[1.75] text-[var(--t2ink)]">
              {activity.guideParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        {activity.faqs.length > 0 && (
          <section className="border-t border-[var(--line)] pt-12">
            <h2 className="ace-h2-sm">{activity.title} FAQs</h2>
            <div className="mt-6 max-w-[880px] divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {activity.faqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between text-[1.0313rem] font-semibold text-[var(--ink)]">
                    {faq.question}
                    <ChevronDown className="h-4 w-4 text-[var(--muted)] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-2.5 text-[0.9063rem] leading-relaxed text-[var(--t2ink)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        </div>
      </div>
    </div>
  );
}

export function RegionTemplate({ region }: { region: RegionPageData }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const trips = getTripsByRegion(region.slug);
  const shown = trips.slice(0, visibleCount);

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Nepal", href: "/nepal/" },
            { label: "Trekking in Nepal", href: "/trekking-in-nepal/" },
            { label: region.title },
          ]}
        />

        <section className="grid grid-cols-1 items-center gap-8 pb-12 pt-2 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div>
            <h1 className="text-[2.125rem] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)] sm:text-[2.625rem]">
              {region.title}
            </h1>
            <p className="mt-4 text-[1.125rem] leading-[1.55] text-[var(--t2ink)]">{region.lead}</p>
            <p className="mt-4 text-[0.9375rem] leading-[1.7] text-[var(--muted)]">{region.intro}</p>
          </div>
          <div className="overflow-hidden rounded-2xl bg-[#1a242c]">
            <img src={assetPath(region.image)} alt={region.title} className="aspect-[3/2] w-full object-cover" />
          </div>
        </section>

        <section className="border-t border-[var(--line)] py-12">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="ace-h2-sm">All {region.name.toLowerCase()} treks</h2>
            <span className="text-[0.875rem] font-semibold text-[var(--muted)]">
              {trips.length} {trips.length === 1 ? "trip" : "trips"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((trip) => (
              <TripCard key={trip.slug} trip={trip} variant="grid" />
            ))}
          </div>

          {visibleCount < trips.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 9)}
                className="ace-btn-line"
              >
                Show more trips ({trips.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>

        <section className="border-t border-[var(--line)] py-12">
          <div className="max-w-[820px]">
            <h2 className="ace-h2-sm">{region.title}: what to know</h2>
            <div className="mt-4 space-y-4 text-[0.9688rem] leading-[1.75] text-[var(--t2ink)]">
              {region.guideParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {region.faqs.length > 0 && (
          <section className="border-t border-[var(--line)] pt-12">
            <h2 className="ace-h2-sm">{region.title} FAQs</h2>
            <div className="mt-6 max-w-[880px] divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {region.faqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between text-[1.0313rem] font-semibold text-[var(--ink)]">
                    {faq.question}
                    <ChevronDown className="h-4 w-4 text-[var(--muted)] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-2.5 text-[0.9063rem] leading-relaxed text-[var(--t2ink)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        </div>
      </div>
    </div>
  );
}
