import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, Heart, Leaf, ShieldCheck, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WHY_ACE_PILLARS } from "@/data/site";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About Us — Himalaya Trekking Team (Est. 2006)",
  description:
    "Founded in 2006 by former mountain guide Prem K. Khatry, Himalaya Trekking Team is Nepal's Travelife Certified, Tripadvisor Best of the Best trekking and tour company.",
};

const CORE_VALUES = [
  { title: "Safety First", desc: "Wilderness First Aid training, pulse oximeters, and gradual acclimatization." },
  { title: "Authenticity", desc: "Locally owned and operated from Kathmandu since 2006." },
  { title: "Sustainability", desc: "Travelife Certified operations and Katadyn plastic-free water." },
  { title: "Integrity", desc: "Transparent pricing, Lifetime Deposit Protection, and honest reviews." },
  { title: "Community", desc: "Long-term education, health, and relief impact via Sambhav Nepal." },
];

export default function AboutUsPage() {
  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

          {/* Intro Hero */}
          <section className="grid grid-cols-1 items-center gap-10 pb-14 pt-2 lg:grid-cols-2">
            <div>
              <p className="ace-eyebrow-dark">ABOUT HIMALAYA TREKKING TEAM</p>
            <h1 className="text-[2.25rem] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
              Local Himalayan Experts Since 2006
            </h1>
            <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[var(--t2ink)]">
              Founded in Kathmandu by former mountain guide Prem K. Khatry, Himalaya Trekking Team brings
              together over 20 years of company leadership and 30 years of on-ground Himalayan
              guiding expertise across Nepal, Bhutan, and Tibet.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/team/prem-k-khatry/" className="ace-btn-gold">
                Meet Our Founder
              </Link>
              <Link href="/why-ace/" className="ace-btn-line">
                19 Reasons to Trek With Us
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-[#1a242c]">
            <img src={assetPath("/images/ebc-trek.jpg")} alt="Himalaya Trekking Team trekking team" className="aspect-[3/2] w-full object-cover" />
          </div>
        </section>

        {/* Story + Vision & Mission */}
        <section className="grid grid-cols-1 gap-8 border-t border-[var(--line)] py-14 lg:grid-cols-2">
          <div>
            <h2 className="ace-h2-sm">Our Story</h2>
            <p className="mt-3 text-[0.9688rem] leading-[1.75] text-[var(--t2ink)]">
              Before establishing Himalaya Trekking Team in 2006, Prem K. Khatry spent ten years guiding
              international trekkers across Everest, Annapurna, Langtang, and Manaslu. Seeing how
              ethical porter welfare, conservative acclimatization, and genuine local care transform
              a mountain journey, he built a company where local staff and travelers thrive
              together — achieving a 97.4% trek success rate in 2025.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip)]/60 p-6">
              <h3 className="text-[1.125rem] font-bold text-[var(--ink)]">Our Vision</h3>
              <p className="mt-2 text-[0.9063rem] leading-relaxed text-[var(--t2ink)]">
                To set the global benchmark for safe, sustainable, locally led Himalayan adventure
                travel.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip)]/60 p-6">
              <h3 className="text-[1.125rem] font-bold text-[var(--ink)]">Our Mission</h3>
              <p className="mt-2 text-[0.9063rem] leading-relaxed text-[var(--t2ink)]">
                To deliver authentic journeys across Nepal, Bhutan, and Tibet while protecting
                fragile mountain ecosystems and uplifting rural Nepali communities.
              </p>
            </div>
          </div>
        </section>

        {/* 5 Core Values */}
        <section className="border-t border-[var(--line)] py-14">
          <h2 className="ace-h2-sm">Our Values</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
                <CheckCircle2 className="h-5 w-5 text-[#D98216]" />
                <h3 className="mt-3 text-[1rem] font-bold">{v.title}</h3>
                <p className="mt-1.5 text-[0.8438rem] leading-relaxed text-[var(--muted)]">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Himalaya Trekking Team 6 Pillars */}
        <section className="border-t border-[var(--line)] py-14">
          <h2 className="ace-h2-sm">Why choose Himalaya Trekking Team</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ACE_PILLARS.map((p) => (
              <div key={p.title} className="rounded-2xl border border-[var(--line)] bg-[var(--chip)]/50 p-6">
                <h3 className="text-[1.0313rem] font-bold text-[var(--ink)]">{p.title}</h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--t2ink)]">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sustainability, Awards & Team Highlight Cards */}
        <section className="grid grid-cols-1 gap-6 border-t border-[var(--line)] py-14 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--line)] p-6">
            <Leaf className="h-7 w-7 text-[#0a7253]" />
            <h3 className="mt-3 text-[1.125rem] font-bold">Travelife &amp; Sambhav Nepal</h3>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--t2ink)]">
              Independently Travelife Certified and partnering with Sambhav Nepal since 2007 to
              support 25,000+ students and 200,000+ rural health beneficiaries.
            </p>
            <Link href="/responsible-travel/" className="mt-3 inline-block text-[0.8438rem] font-semibold text-[var(--link)] hover:underline">
              Explore responsible travel →
            </Link>
          </div>

          <div className="rounded-2xl border border-[var(--line)] p-6">
            <Award className="h-7 w-7 text-[#d97706]" />
            <h3 className="mt-3 text-[1.125rem] font-bold">Tripadvisor Best of the Best</h3>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--t2ink)]">
              Honored in 2022, 2024, 2025, and 2026 — awarded to fewer than 1% of experiences
              worldwide across 4,800+ independent reviews.
            </p>
            <Link href="/awards/" className="mt-3 inline-block text-[0.8438rem] font-semibold text-[var(--link)] hover:underline">
              View awards &amp; reviews →
            </Link>
          </div>

          <div className="rounded-2xl border border-[var(--line)] p-6">
            <Users className="h-7 w-7 text-[#1d4ed8]" />
            <h3 className="mt-3 text-[1.125rem] font-bold">Meet Our Local Team</h3>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--t2ink)]">
              Licensed Nepali mountain guides, climbing leaders, Kathmandu operations staff, and
              worldwide representatives dedicated to your journey.
            </p>
            <Link href="/team/" className="mt-3 inline-block text-[0.8438rem] font-semibold text-[var(--link)] hover:underline">
              Meet the team →
            </Link>
          </div>
        </section>

        {/* Bottom Light CTA */}
        <section className="rounded-3xl border border-[var(--line)] bg-[var(--chip)] p-8 text-center lg:p-12">
          <div className="mx-auto flex max-w-[600px] flex-col items-center">
            <div className="flex items-center gap-2 text-[#0a7253]">
              <ShieldCheck className="h-5 w-5" />
              <Heart className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-[1.75rem] font-bold text-[var(--ink)]">
              Plan your trip with a local expert
            </h2>
            <p className="mt-2 text-[0.9375rem] text-[var(--t2ink)]">
              Whether you&apos;re choosing your first Himalayan trek or customizing a multi-country
              expedition, our Kathmandu team is ready to help.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/contact-us/" className="ace-btn-gold">
                Contact us
              </Link>
              <Link href="/find-trips/" className="ace-btn-line">
                Browse trips
              </Link>
            </div>
          </div>
        </section>
        </div>
      </div>
    </div>
  );
}
