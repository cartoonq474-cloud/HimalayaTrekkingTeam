"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, Play, X } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VIDEO_REVIEWS } from "@/data/site";
import { assetPath } from "@/lib/assets";

export default function VideoReviewsPage() {
  const [active, setActive] = useState<(typeof VIDEO_REVIEWS)[number] | null>(null);

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Customer Reviews", href: "/reviews/" },
              { label: "Video Reviews" },
            ]}
          />

          <header className="max-w-[740px] pb-8 pt-1">
            <p className="ace-eyebrow-dark">TRAVELER STORIES</p>
          <h1 className="text-[2.25rem] font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
            Traveler Video Reviews
          </h1>
          <p className="mt-2 text-[1rem] text-[var(--muted)]">
            Hear directly from trekkers and groups who completed Everest Base Camp, Annapurna Base
            Camp, Manaslu Circuit, and Mardi Himal with Himalaya Trekking Team.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_REVIEWS.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
              <button
                type="button"
                onClick={() => setActive(item)}
                className="group relative block aspect-video w-full overflow-hidden bg-black"
              >
                <img
                  src={assetPath(item.image)}
                  alt={item.traveler}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#D98216] text-white shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </button>
              <div className="p-4">
                <h2 className="line-clamp-1 text-[0.9375rem] font-bold text-[var(--ink)]">
                  {item.traveler}
                </h2>
                <Link
                  href={`/trip/${item.tripSlug}/`}
                  className="mt-1 block text-[0.8125rem] text-[var(--link)] hover:underline"
                >
                  {item.trip}
                </Link>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-[800px] rounded-2xl bg-[#173560] p-5 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-[1rem] font-bold">{active.traveler}</h3>
                <p className="text-[0.8125rem] text-[#f5b452]">{active.trip}</p>
              </div>
              <button type="button" onClick={() => setActive(null)} className="rounded-lg p-1 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            {active.youtubeId ? (
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${active.youtubeId}?autoplay=1`}
                  title={active.traveler}
                  className="h-full w-full"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center rounded-xl bg-[#0f2647] p-8 text-center">
                <Play className="h-10 w-10 text-[#D98216]" />
                <p className="mt-3 text-[1rem] font-bold">{active.traveler}</p>
                <a
                  href="https://www.youtube.com/@acethehimalayas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ace-btn-gold mt-4"
                >
                  Watch on Himalaya Trekking Team YouTube <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
