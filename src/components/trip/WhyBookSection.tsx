"use client";

import React from "react";

interface WhyBookSectionProps {
  tripTitle: string;
}

const WHY_BOOK_ITEMS: { lead: string; rest: string }[] = [
  {
    lead: "Over 20 years of local Himalayan expertise",
    rest: " — founded in Kathmandu in 2006, our local specialists operate directly on the ground with zero middlemen.",
  },
  {
    lead: "97.4% success rate on high-altitude treks",
    rest: " thanks to structured acclimatization days, sensible trail pacing, and daily pulse-oximeter checks.",
  },
  {
    lead: "Wilderness First Aid trained local guides",
    rest: " carrying full medical kits and backed 24/7 by our Kathmandu operations and emergency helicopter rescue desk.",
  },
  {
    lead: "Tripadvisor Travellers' Choice Best of the Best",
    rest: " winner (2022, 2024, 2025 & 2026) with more than 4,800 independent 5-star reviews across Tripadvisor and Google.",
  },
  {
    lead: "Travelife Certified sustainable operations",
    rest: " featuring Katadyn Pocket Water Filtration to eliminate single-use plastic bottles and direct community support through Sambhav Nepal.",
  },
  {
    lead: "Ethical porter welfare & transparent pricing",
    rest: " with fair pay, mountain gear, insurance, strict weight limits, and zero hidden costs on the trail.",
  },
  {
    lead: "100% guaranteed departures & customizable private treks",
    rest: " — once confirmed, your trip is guaranteed to run, or we can tailor any itinerary around your dates and pace.",
  },
  {
    lead: "Lifetime Deposit Protection",
    rest: " so your booking deposit never expires and can be applied toward future dates or another Himalayan adventure if plans change.",
  },
];

function GreenCheckBadge() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      className="h-6 w-6 shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#DCFCE7" />
      <path
        d="m7.6 12.4 3 3 5.8-6"
        fill="none"
        stroke="#15803D"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhyBookSection({ tripTitle }: WhyBookSectionProps) {
  return (
    <div id="tp-why" className="mt-9 border-t border-[var(--line)] pt-8">
      <h3
        id="tp-why-h"
        className="mb-5 text-[1.25rem] font-bold leading-[1.3] tracking-[-0.01em] text-[var(--t2head)] sm:text-[1.5rem]"
      >
        Why book the {tripTitle} with Himalaya Trekking Team?
      </h3>

      <ul
        aria-labelledby="tp-why-h"
        className="m-0 grid list-none grid-cols-1 gap-3 p-0"
      >
        {WHY_BOOK_ITEMS.map((item) => (
          <li
            key={item.lead}
            className="grid grid-cols-[24px_1fr] items-start gap-3 rounded-[14px] border border-[var(--line)] bg-white px-4 py-3.5"
          >
            <GreenCheckBadge />
            <p className="m-0 text-[0.9375rem] leading-6 text-[var(--t2ink)]">
              <strong className="font-semibold text-[var(--t2head)]">
                {item.lead}
              </strong>
              {item.rest}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
