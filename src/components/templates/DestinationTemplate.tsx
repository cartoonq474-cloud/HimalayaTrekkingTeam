"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TripCard } from "@/components/TripCard";
import { PlatformMark } from "@/components/AceLogo";
import type { DestinationPageData } from "@/data/destinations";
import { ACTIVITIES } from "@/data/destinations";
import { ALL_TRIPS, getTripsByActivity, getTripsByDestination } from "@/data/trips";
import { REVIEWS_DATA } from "@/data/site";
import { BLOG_ARTICLES } from "@/data/blog";
import { assetPath } from "@/lib/assets";

export function DestinationTemplate({ destination }: { destination: DestinationPageData }) {
  const [introOpen, setIntroOpen] = useState(false);

  const destTrips = getTripsByDestination(destination.slug);
  const featuredTrips = destTrips.filter((t) => t.featuredDestination).slice(0, 6);
  const fallbackFeatured = featuredTrips.length > 0 ? featuredTrips : destTrips.slice(0, 6);

  const destActivities = ACTIVITIES.filter(
    (a) => a.countrySlug === destination.slug && a.slug !== "other-activities-in-nepal"
  );

  const blogFeatured = BLOG_ARTICLES[0];
  const blogSide = BLOG_ARTICLES.slice(1, 4);

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: destination.name }]} />

        {/* Split Editorial Hero (.ds-hero) */}
        <section className="grid grid-cols-1 items-center gap-8 pb-12 pt-2 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div>
            <h1 className="text-[2.125rem] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)] sm:text-[2.625rem] lg:text-[2.75rem]">
              {destination.title}
            </h1>
            <p className="mt-4 text-[1.125rem] leading-[1.55] text-[var(--t2ink)]">
              {destination.lead}
            </p>
            <p className="mt-4 text-[0.9375rem] leading-[1.7] text-[var(--muted)]">
              {destination.introShort}
            </p>
            {introOpen && (
              <div className="mt-3 space-y-3 text-[0.9375rem] leading-[1.7] text-[var(--muted)]">
                {destination.introExtended.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => setIntroOpen((v) => !v)}
              className="mt-3 inline-flex items-center gap-1 text-[0.875rem] font-semibold text-[var(--link)] hover:underline"
            >
              {introOpen ? "Show less" : "Read more"}
              <ChevronDown className={`h-4 w-4 transition-transform ${introOpen ? "rotate-180" : ""}`} />
            </button>
          </div>

          <div className="overflow-hidden rounded-2xl bg-[#1a242c] shadow-sm">
            <img
              src={assetPath(destination.image)}
              alt={destination.title}
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </section>

        {/* Featured Trips 3-Col Grid */}
        <section className="border-t border-[var(--line)] py-12">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="ace-h2-sm">Featured {destination.name} tours and travel packages</h2>
              <p className="mt-1 text-[0.9375rem] text-[var(--muted)]">
                Our most popular ways to see {destination.name}.
              </p>
            </div>
            <Link
              href={`/find-trips/?destination=${destination.slug}`}
              className="inline-flex items-center gap-1 text-[0.875rem] font-semibold text-[var(--link)] hover:underline"
            >
              Filter all {destination.name} trips <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackFeatured.map((trip) => (
              <TripCard key={trip.slug} trip={trip} variant="grid" />
            ))}
          </div>
        </section>

        {/* Activity Category Sections */}
        {destActivities.map((act) => {
          const actTrips = getTripsByActivity(act.slug);
          const displayTrips = actTrips.length > 0 ? actTrips.slice(0, 6) : ALL_TRIPS.filter((t) => t.destinationSlug === destination.slug).slice(0, 3);
          return (
            <section key={act.slug} id={`act-${act.slug}`} className="border-t border-[var(--line)] py-12">
              <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="ace-h2-sm">{act.title}</h2>
                  <p className="mt-1 max-w-[680px] text-[0.9063rem] text-[var(--muted)]">{act.lead}</p>
                </div>
                <Link
                  href={`/${act.slug}/`}
                  className="inline-flex shrink-0 items-center gap-1 text-[0.875rem] font-semibold text-[var(--link)] hover:underline"
                >
                  View all {act.tripCount} {act.tripCount === 1 ? "trip" : "trips"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {displayTrips.map((trip) => (
                  <TripCard key={`${act.slug}-${trip.slug}`} trip={trip} variant="grid" />
                ))}
              </div>
            </section>
          );
        })}

        {/* Destination Reviews */}
        <section id="ds-reviews" className="border-t border-[var(--line)] py-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="ace-h2-sm">{destination.name} tour reviews</h2>
            <Link href="/reviews/" className="text-[0.875rem] font-semibold text-[var(--link)] hover:underline">
              Read all our reviews →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {REVIEWS_DATA.slice(0, 3).map((review) => (
              <article key={review.id} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--chip)] text-[0.75rem] font-bold">
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-[0.875rem] font-bold">{review.author}</p>
                      <p className="text-[0.75rem] text-[var(--muted)]">{review.date}</p>
                    </div>
                  </div>
                  <PlatformMark platform={review.platform} className="h-5 w-5" />
                </div>
                <div className="mt-3 flex gap-0.5 text-[#D98216]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <h3 className="mt-2 text-[0.9375rem] font-bold">{review.title}</h3>
                <p className="mt-1.5 text-[0.8438rem] leading-relaxed text-[var(--t2ink)]">{review.excerpt}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Travel Guide Accordions */}
        {destination.travelGuide.length > 0 && (
          <section className="border-t border-[var(--line)] py-12">
            <h2 className="ace-h2-sm">{destination.name} travel guide</h2>
            <div className="mt-6 max-w-[880px] divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {destination.travelGuide.map((ch) => (
                <details key={ch.title} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between text-[1.0313rem] font-semibold text-[var(--ink)]">
                    {ch.title}
                    <ChevronDown className="h-4 w-4 text-[var(--muted)] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-2.5 text-[0.9063rem] leading-relaxed text-[var(--t2ink)]">{ch.content}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Destination FAQs */}
        {destination.faqs.length > 0 && (
          <section className="border-t border-[var(--line)] py-12">
            <h2 className="ace-h2-sm">{destination.name} travel FAQs</h2>
            <div className="mt-6 max-w-[880px] divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {destination.faqs.map((faq) => (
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

        {/* Destination Blogs */}
        <section className="border-t border-[var(--line)] pt-12">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="ace-h2-sm">{destination.name} travel blogs</h2>
            <Link href="/blog/" className="text-[0.875rem] font-semibold text-[var(--link)] hover:underline">
              View all blogs →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
            <Link
              href={`/${blogFeatured.slug}/`}
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl bg-[#162028] p-6"
            >
              <img src={assetPath(blogFeatured.image)} alt={blogFeatured.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="relative z-10 text-white">
                <span className="inline-block rounded-full bg-white px-3 py-1 text-[0.7188rem] font-semibold text-[#1d4ed8]">
                  {blogFeatured.categoryName}
                </span>
                <h3 className="mt-3 text-[1.375rem] font-bold leading-snug">{blogFeatured.title}</h3>
              </div>
            </Link>
            <div className="space-y-4">
              {blogSide.map((post) => (
                <Link
                  key={post.slug}
                  href={`/${post.slug}/`}
                  className="grid grid-cols-[130px_1fr] items-center gap-4 rounded-2xl border border-[var(--line)] p-3 hover:shadow-sm"
                >
                  <img src={assetPath(post.image)} alt={post.title} className="aspect-[3/2] w-full rounded-xl object-cover" />
                  <div>
                    <span className="text-[0.6875rem] font-semibold text-[#1d4ed8]">{post.categoryName}</span>
                    <h3 className="mt-1 text-[0.9063rem] font-semibold leading-snug text-[var(--ink)]">{post.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        </div>
      </div>
    </div>
  );
}
