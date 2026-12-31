"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { PlatformMark } from "@/components/AceLogo";
import type { ReviewItem, VideoReviewItem } from "@/data/site";
import { assetPath } from "@/lib/assets";

const AVATAR_PALETTE = [
  "#7E22CE",
  "#0F766E",
  "#A16207",
  "#0369A1",
  "#9A3412",
  "#BE185D",
  "#4D7C0F",
  "#1D4ED8",
];

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ChevronIcon({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {dir === "prev" ? (
        <path d="m15 5-7 7 7 7" />
      ) : (
        <path d="m9 5 7 7-7 7" />
      )}
    </svg>
  );
}

function StarSvg({ filled, color }: { filled: boolean; color: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        d="m12 2.8 2.8 6 6.5.8-4.8 4.5 1.3 6.5L12 17.4l-5.8 3.2 1.3-6.5-4.8-4.5 6.5-.8Z"
        fill={filled ? color : "var(--line)"}
      />
    </svg>
  );
}

interface TripReviewsSectionProps {
  tripSlug: string;
  reviews: ReviewItem[];
  videoReviews: VideoReviewItem[];
}

export function TripReviewsSection({
  tripSlug,
  reviews,
  videoReviews,
}: TripReviewsSectionProps) {
  const reviewTrackRef = useRef<HTMLDivElement>(null);
  const videoTrackRef = useRef<HTMLDivElement>(null);

  const [revCanPrev, setRevCanPrev] = useState(false);
  const [revCanNext, setRevCanNext] = useState(true);
  const [vidCanPrev, setVidCanPrev] = useState(false);
  const [vidCanNext, setVidCanNext] = useState(true);
  const [activeVideo, setActiveVideo] = useState<VideoReviewItem | null>(null);

  // Prioritize reviews & videos matching this trip first
  const orderedReviews = useMemo(() => {
    const matching = reviews.filter((r) => r.tripSlug === tripSlug);
    const others = reviews.filter((r) => r.tripSlug !== tripSlug);
    return [...matching, ...others];
  }, [reviews, tripSlug]);

  const orderedVideos = useMemo(() => {
    const matching = videoReviews.filter((v) => v.tripSlug === tripSlug);
    const others = videoReviews.filter((v) => v.tripSlug !== tripSlug);
    return [...matching, ...others];
  }, [videoReviews, tripSlug]);

  const syncTrackButtons = useCallback(
    (
      el: HTMLDivElement | null,
      setPrev: (v: boolean) => void,
      setNext: (v: boolean) => void
    ) => {
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      setPrev(el.scrollLeft > 4);
      setNext(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
    },
    []
  );

  useEffect(() => {
    const syncAll = () => {
      syncTrackButtons(reviewTrackRef.current, setRevCanPrev, setRevCanNext);
      syncTrackButtons(videoTrackRef.current, setVidCanPrev, setVidCanNext);
    };
    syncAll();
    window.addEventListener("resize", syncAll);
    return () => window.removeEventListener("resize", syncAll);
  }, [orderedReviews.length, orderedVideos.length, syncTrackButtons]);

  const scrollTrack = (el: HTMLDivElement | null, dir: -1 | 1) => {
    if (!el) return;
    const step = Math.max(300, el.clientWidth - 40);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <>
      {/* 10. Traveller Reviews Carousel (#tp-reviews) */}
      <section
        id="tp-reviews"
        className="scroll-mt-40 border-t border-[var(--line)] pt-10"
      >
        {/* Header Row (.tp-sh) */}
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <h2 id="tp-rv-h" className="ace-h2-sm">
            Traveller reviews
          </h2>
          <Link
            href="/reviews/"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap text-[1rem] font-semibold text-[var(--t2head)] underline decoration-[#D98216] decoration-2 underline-offset-4"
          >
            Read all reviews
            <ArrowRightIcon />
          </Link>
        </div>

        <p className="mb-4 text-[1rem] leading-6 text-[var(--t2ink)]">
          Full and frank reviews from travellers who have joined Himalaya
          Trekking Team before.
        </p>

        {/* Horizontal Scroll-Snap Carousel (.tp-row / .rtrack) */}
        <div className="relative">
          {/* Floating Left Prev Button (.tp-rnav.prev) */}
          {revCanPrev && (
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => scrollTrack(reviewTrackRef.current, -1)}
              className="absolute -left-1.5 top-[calc(50%-8px)] z-10 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-colors hover:border-[#D98216] hover:bg-[#D98216] hover:text-white sm:-left-3 sm:h-11 sm:w-11"
            >
              <ChevronIcon dir="prev" />
            </button>
          )}

          {/* Scroll Track */}
          <div
            ref={reviewTrackRef}
            role="list"
            tabIndex={0}
            aria-label="Traveller reviews"
            onScroll={() =>
              syncTrackButtons(
                reviewTrackRef.current,
                setRevCanPrev,
                setRevCanNext
              )
            }
            className="no-scrollbar -mx-1 -mt-2 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-1 pb-4 pt-2 sm:gap-6"
          >
            {orderedReviews.map((review, idx) => {
              const avatarBg = AVATAR_PALETTE[idx % AVATAR_PALETTE.length];
              const starColor =
                review.platform === "Tripadvisor" ? "#00AA6C" : "#D98216";

              return (
                <article
                  key={review.id}
                  role="listitem"
                  className="relative flex w-[min(340px,calc(100%-24px))] min-w-0 shrink-0 snap-start flex-col gap-3 rounded-[20px] border border-[var(--line)] bg-white p-5 transition-[box-shadow,transform] duration-[250ms] hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.22)] sm:w-[356px]"
                >
                  {/* Top-Right Platform Mark (.rsrc) */}
                  <span
                    title={review.platform}
                    role="img"
                    aria-label={`${review.platform} review`}
                    className="absolute right-4 top-4 grid h-7 w-7 place-items-center"
                  >
                    <PlatformMark
                      platform={review.platform}
                      className="h-5 w-5"
                    />
                  </span>

                  {/* Top Author & Rating Header (.ruser) */}
                  <div className="flex items-center gap-3 pr-9">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: avatarBg }}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[0.875rem] font-bold tracking-[0.02em] text-white"
                    >
                      {review.initials}
                    </span>

                    <div className="flex min-w-0 flex-col">
                      <b className="truncate text-[0.875rem] font-semibold leading-5 text-[var(--t2head)]">
                        {review.author}
                      </b>
                      <div
                        className="mt-0.5 flex gap-0.5"
                        role="img"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <StarSvg
                            key={n}
                            filled={n <= review.rating}
                            color={starColor}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review Headline */}
                  <h3 className="m-0 line-clamp-2 text-[1rem] font-bold leading-6 text-[var(--t2head)]">
                    {review.title}
                  </h3>

                  {/* Review Body */}
                  <p className="m-0 line-clamp-4 text-[0.875rem] font-normal leading-6 text-[var(--t2ink)]">
                    {review.excerpt}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Floating Right Next Button (.tp-rnav.next) */}
          {revCanNext && (
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => scrollTrack(reviewTrackRef.current, 1)}
              className="absolute -right-1.5 top-[calc(50%-8px)] z-10 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-colors hover:border-[#D98216] hover:bg-[#D98216] hover:text-white sm:-right-3 sm:h-11 sm:w-11"
            >
              <ChevronIcon dir="next" />
            </button>
          )}
        </div>
      </section>

      {/* Connected Video Reviews Section (#tp-vreviews) */}
      <section
        id="tp-vreviews"
        className="scroll-mt-40 border-t border-[var(--line)] pt-10"
      >
        {/* Header Row with Top-Right Prev/Next Controls */}
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <h2 className="ace-h2-sm">Video reviews</h2>
          <div className="flex items-center gap-5">
            <Link
              href="/video-reviews/"
              className="group inline-flex items-center gap-1.5 whitespace-nowrap text-[1rem] font-semibold text-[var(--t2head)] underline decoration-[#D98216] decoration-2 underline-offset-4"
            >
              View all video reviews
              <ArrowRightIcon />
            </Link>
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Previous video reviews"
                disabled={!vidCanPrev}
                onClick={() => scrollTrack(videoTrackRef.current, -1)}
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] transition-colors hover:border-[#173560] hover:bg-[#173560] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--line)] disabled:hover:bg-white disabled:hover:text-[var(--ink)]"
              >
                <ChevronIcon dir="prev" />
              </button>
              <button
                type="button"
                aria-label="Next video reviews"
                disabled={!vidCanNext}
                onClick={() => scrollTrack(videoTrackRef.current, 1)}
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] transition-colors hover:border-[#173560] hover:bg-[#173560] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--line)] disabled:hover:bg-white disabled:hover:text-[var(--ink)]"
              >
                <ChevronIcon dir="next" />
              </button>
            </div>
          </div>
        </div>

        <p className="mb-4 text-[1rem] leading-6 text-[var(--t2ink)]">
          Hear it from travellers who have done this trek with Himalaya Trekking
          Team.
        </p>

        {/* Horizontal Video Scroll Track (.tp-vrtrack) */}
        <div
          ref={videoTrackRef}
          onScroll={() =>
            syncTrackButtons(
              videoTrackRef.current,
              setVidCanPrev,
              setVidCanNext
            )
          }
          className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 pt-1 [scrollbar-width:thin]"
        >
          {orderedVideos.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setActiveVideo(v)}
              className="group flex w-[min(300px,calc(100%-32px))] shrink-0 cursor-pointer snap-start flex-col gap-2.5 border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-[12px] bg-black">
                <img
                  src={assetPath(v.image)}
                  alt={`${v.traveler} — ${v.trip}`}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#D98216] text-white shadow-lg transition-transform duration-200 group-hover:scale-105"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width={22}
                    height={22}
                    fill="currentColor"
                    className="ml-0.5 h-[22px] w-[22px]"
                  >
                    <path d="M8 5.5v13l11-6.5Z" />
                  </svg>
                </span>
              </div>
              <b className="line-clamp-2 text-[0.875rem] font-semibold leading-5 text-[var(--t2head)]">
                {v.traveler}
              </b>
            </button>
          ))}
        </div>
      </section>

      {/* Inline Video Review Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Video review by ${activeVideo.traveler}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-[840px] rounded-2xl bg-[#173560] p-4 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-[0.9375rem] font-bold">
                  {activeVideo.traveler}
                </p>
                <p className="truncate text-[0.7813rem] text-white/75">
                  {activeVideo.trip}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setActiveVideo(null)}
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={`${activeVideo.traveler} — ${activeVideo.trip}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
