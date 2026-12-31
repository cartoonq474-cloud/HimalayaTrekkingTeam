"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlatformMark } from "@/components/AceLogo";
import { REVIEWS_DATA, SITE_INFO } from "@/data/site";

const PLATFORM_CARDS = [
  { name: "Tripadvisor" as const, count: "3,765 reviews", bg: "bg-[#eafaf3] border-[#bcecd6]", href: SITE_INFO.recommendedPlatforms[0].href },
  { name: "Google" as const, count: "888 reviews", bg: "bg-[#fff8e6] border-[#f4df9e]", href: SITE_INFO.recommendedPlatforms[1].href },
  { name: "Trustpilot" as const, count: "161 reviews", bg: "bg-[#ecfdf5] border-[#a7f3d0]", href: SITE_INFO.recommendedPlatforms[2].href },
  { name: "Exped Review" as const, count: "59 reviews", bg: "bg-[#eff4ff] border-[#c7d7fe]", href: SITE_INFO.recommendedPlatforms[5].href },
];

export default function ReviewsPage() {
  const [filter, setFilter] = useState<"All" | "Tripadvisor" | "Google" | "Trustpilot" | "Exped Review">("All");
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const visible = useMemo(
    () => (filter === "All" ? REVIEWS_DATA : REVIEWS_DATA.filter((r) => r.platform === filter)),
    [filter]
  );

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about-us/" },
            { label: "Customer reviews" },
          ]}
        />

        <header className="pb-6 pt-1">
          <h1 className="text-[2.25rem] font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
            Traveler Reviews
          </h1>
          <p className="mt-2 max-w-[660px] text-[1rem] text-[var(--muted)]">
            See what travelers say about their experience with Himalaya Trekking Team on Tripadvisor,
            Google, Trustpilot and Exped Review.
          </p>
        </header>

        {/* Warm Amber Overall Rating Banner */}
        <section className="flex flex-col items-start gap-5 rounded-2xl border border-[#f5d3a3] bg-[#fff7eb] p-6 sm:flex-row sm:items-center">
          <div className="sm:border-r sm:border-[#f0c78b] sm:pr-7">
            <div className="text-[2.75rem] font-bold leading-none text-[#173560]">5.0</div>
            <div className="mt-2 flex gap-0.5 text-[#D98216]">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-[1.25rem] font-bold text-[#173560]">
              Rated 5 out of 5 by more than 4,800 travelers
            </h2>
            <p className="mt-1 text-[0.9063rem] text-[#4b6584]">
              We value honest feedback and never edit or remove reviews.
            </p>
          </div>
        </section>

        {/* 4 Pastel Platform Stat Cards */}
        <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_CARDS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between rounded-2xl border p-4 transition-transform hover:-translate-y-0.5 ${p.bg}`}
            >
              <div className="flex items-center gap-3">
                <PlatformMark platform={p.name} className="h-7 w-7 shrink-0" />
                <div>
                  <p className="text-[0.9375rem] font-bold text-[#16130a]">{p.name}</p>
                  <p className="text-[0.7813rem] text-[#59523c]">{p.count}</p>
                </div>
              </div>
              <span className="text-[0.875rem] font-bold text-[#16130a]">★ 5.0</span>
            </a>
          ))}
        </section>

        {/* Filter Pills + Watch Video Reviews Link */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(["All", "Tripadvisor", "Google", "Trustpilot", "Exped Review"] as const).map((plat) => {
              const active = filter === plat;
              return (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setFilter(plat)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.8438rem] font-semibold transition-colors ${
                    active
                      ? "bg-[#173560] text-white"
                      : "border border-[var(--line)] bg-white text-[var(--ink)] hover:bg-[var(--chip)]"
                  }`}
                >
                  {plat !== "All" && <PlatformMark platform={plat} className="h-4 w-4" />}
                  {plat === "All" ? "All reviews" : plat}
                </button>
              );
            })}
          </div>

          <Link
            href="/video-reviews/"
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[var(--link)] hover:underline"
          >
            Watch video reviews <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3-Column Review Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((review) => {
            const expanded = expandedIds.includes(review.id);
            return (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--chip)] text-[0.8125rem] font-bold">
                        {review.initials}
                      </span>
                      <div>
                        <p className="text-[0.9063rem] font-bold text-[var(--ink)]">{review.author}</p>
                        <p className="text-[0.75rem] text-[var(--muted)]">{review.date}</p>
                      </div>
                    </div>
                    <PlatformMark platform={review.platform} className="h-5 w-5" />
                  </div>

                  <div className="mt-3 flex gap-0.5 text-[#D98216]">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  <h3 className="mt-2.5 text-[1rem] font-bold text-[var(--ink)]">{review.title}</h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--t2ink)]">
                    {expanded ? review.fullText : review.excerpt}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedIds((prev) =>
                        prev.includes(review.id)
                          ? prev.filter((id) => id !== review.id)
                          : [...prev, review.id]
                      )
                    }
                    className="text-[0.8125rem] font-semibold text-[var(--link)] hover:underline"
                  >
                    {expanded ? "Show less" : "Read full review"}
                  </button>
                  {review.tripSlug && (
                    <Link
                      href={`/trip/${review.tripSlug}/`}
                      className="text-[0.7813rem] font-medium text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      View trip →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Write-a-Review CTA */}
        <section className="mt-14 rounded-3xl border border-[var(--line)] bg-[var(--chip)] p-8 text-center">
          <h2 className="text-[1.5rem] font-bold text-[var(--ink)]">Travelled with us?</h2>
          <p className="mt-2 text-[0.9375rem] text-[var(--t2ink)]">
            Share your Himalayan story to help future trekkers choose with confidence.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href={SITE_INFO.recommendedPlatforms[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="ace-btn-gold"
            >
              Review on Tripadvisor
            </a>
            <a
              href={SITE_INFO.recommendedPlatforms[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="ace-btn-line"
            >
              Review on Google
            </a>
          </div>
        </section>
        </div>
      </div>
    </div>
  );
}
