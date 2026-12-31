"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TEAM_MEMBERS } from "@/data/company";
import { assetPath } from "@/lib/assets";

export default function TeamPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="w-full bg-[#0B3150] pb-20">
      {/* Banner */}
      <section className="relative h-[260px] w-full overflow-hidden bg-[#173560] sm:h-[340px]">
        <img
          src={assetPath("/images/abc-trek.jpg")}
          alt="Himalaya Trekking Team local guides and office team"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#173560]/90 via-[#173560]/35 to-transparent" />
        <div className="ace-wrap absolute inset-x-0 bottom-8 text-white">
          <p className="text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[#f5b452]">
            OUR PEOPLE
          </p>
          <h1 className="mt-1 text-[2.125rem] font-bold sm:text-[2.75rem]">Meet Our Team</h1>
        </div>
      </section>

      <div className="ace-wrap pt-7">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about-us/" },
            { label: "Meet our team" },
          ]}
        />

        <div className="flex flex-col justify-between gap-4 pb-8 pt-2 sm:flex-row sm:items-end">
          <p className="max-w-[620px] text-[1rem] leading-relaxed text-[var(--t2ink)]">
            Every Himalaya Trekking Team trek and tour is powered by our dedicated local guides, NMA
            climbing leaders, Kathmandu operations specialists, and worldwide representatives.
          </p>

          <div className="relative w-full max-w-[300px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name"
              className="h-11 w-full rounded-full border border-[var(--line)] bg-white pl-10 pr-4 text-[0.875rem] focus:border-[#0d0d0d] focus:outline-none"
            />
          </div>
        </div>

        {/* 4-Column Team Grid */}
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((member) => (
            <li key={member.slug}>
              <Link
                href={`/team/${member.slug}/`}
                className="ace-trip-card group flex h-full flex-col overflow-hidden p-5"
              >
                <div
                  className="flex aspect-square w-full items-center justify-center rounded-xl text-[2.25rem] font-bold text-white transition-transform duration-300 group-hover:scale-[1.02]"
                  style={{ backgroundColor: member.accentBg }}
                >
                  {member.initials}
                </div>
                <div className="mt-4">
                  <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#D98216]">
                    {member.department}
                  </span>
                  <h2 className="mt-1 text-[1.0625rem] font-bold text-[#173560]">{member.name}</h2>
                  <p className="mt-0.5 text-[0.8438rem] text-[#4b6584]">{member.role}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </div>
  );
}
