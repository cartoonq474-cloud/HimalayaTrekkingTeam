import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WHY_ACE_19_REASONS } from "@/data/site";

export const metadata: Metadata = {
  title: "Why Choose Us? — 19 Reasons to Choose Himalaya Trekking Team",
  description:
    "Discover 19 reasons travelers choose Himalaya Trekking Team: 20+ years local expertise, Wilderness First Aid guides, Travelife certification, Katadyn filtered water, and 4,800+ 5-star reviews.",
};

export default function WhyAcePage() {
  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about-us/" },
              { label: "Why Choose Us?" },
            ]}
          />

          <header className="max-w-[820px] pb-8 pt-2">
            <p className="ace-eyebrow-dark">19 REASONS TO TREK WITH US</p>
          <h1 className="text-[2.25rem] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
            Why Himalaya Trekking Team?
          </h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-[var(--t2ink)]">
            Combining 20+ years of direct Kathmandu operations with founder Prem K. Khatry&apos;s 10
            years of mountain guiding, here are 19 pillars behind our 97.4% trek success rate and
            4,800+ five-star reviews.
          </p>
        </header>

        {/* Sticky Anchor Pill Bar */}
        <nav
          aria-label="Jump to reason"
          className="no-scrollbar sticky top-[var(--hdr-offset)] z-20 -mx-4 flex items-center gap-2 overflow-x-auto border-y border-[var(--line)] bg-white/95 px-4 py-3 backdrop-blur-xs transition-[top] duration-300 ease-in-out"
        >
          {WHY_ACE_19_REASONS.map((r, idx) => (
            <a
              key={r.id}
              href={`#${r.id}`}
              className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--chip)] px-3.5 py-1.5 text-[0.7813rem] font-semibold text-[var(--ink)] hover:bg-[#173560] hover:text-white"
            >
              {idx + 1}. {r.title.replace(/^\d+\.\s*/, "")}
            </a>
          ))}
        </nav>

        {/* All 19 Reasons */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {WHY_ACE_19_REASONS.map((reason) => (
            <section
              key={reason.id}
              id={reason.id}
              className="scroll-mt-40 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6"
            >
              <h2 className="text-[1.125rem] font-bold text-[var(--ink)]">{reason.title}</h2>
              <p className="mt-2 text-[0.9063rem] leading-relaxed text-[var(--t2ink)]">{reason.body}</p>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#173560] p-8 text-white sm:flex-row lg:p-10">
          <div>
            <h2 className="text-[1.5rem] font-bold">Ready to Experience the Difference?</h2>
            <p className="mt-1 text-[0.9063rem] text-white/80">
              Browse 108+ guided adventures across Nepal, Bhutan, and Tibet.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/find-trips/" className="ace-btn-gold">
              Find Your Trip
            </Link>
            <Link href="/contact-us/" className="rounded-full border border-white/30 px-6 py-3 text-[0.875rem] font-semibold text-white hover:bg-white/10">
              Contact Us
            </Link>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
