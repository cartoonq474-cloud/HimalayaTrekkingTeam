"use client";

import React, { useState } from "react";

export interface PackingItem {
  name: string;
  qty: string;
  note?: string;
}

export interface PackingCategory {
  category: string;
  items: PackingItem[];
}

interface PackingListSectionProps {
  tripTitle: string;
  categories: PackingCategory[];
}

function PackingCategoryIcon({ category }: { category: string }) {
  const c = category.toLowerCase();
  const base = "#526680";
  const accent = "#0260a5";
  const medAccent = "#EC5626";

  const svgProps = {
    viewBox: "0 0 32 32",
    width: 26,
    height: 26,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-[26px] w-[26px] block",
    "aria-hidden": true,
  };

  // 1. General / Essential Gear (Backpack)
  if (c.includes("general") || c.includes("essential gear")) {
    return (
      <svg {...svgProps}>
        <path d="M12 8V6a4 4 0 0 1 8 0v2" stroke={base} strokeWidth={1.8} />
        <rect x="7" y="8" width="18" height="20" rx="5" stroke={base} strokeWidth={1.8} />
        <rect x="10.5" y="15.5" width="11" height="8" rx="2.5" stroke={accent} strokeWidth={1.8} />
        <path d="M11 12h10" stroke={accent} strokeWidth={1.8} />
        <path d="M7 14H5a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 5 22h2M25 14h2a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 27 22h-2" stroke={base} strokeWidth={1.6} />
      </svg>
    );
  }

  // 2. Head (Cap & Sunglasses)
  if (c.includes("head")) {
    return (
      <svg {...svgProps}>
        <path d="M7 17a9 9 0 0 1 18 0" stroke={base} strokeWidth={1.8} />
        <path d="M5 17h20a3 3 0 0 1 3 3H5v-3Z" stroke={accent} strokeWidth={1.8} />
        <path d="M16 8v9" stroke={base} strokeWidth={1.5} />
        <circle cx="11.5" cy="24.5" r="2.5" stroke={accent} strokeWidth={1.7} />
        <circle cx="20.5" cy="24.5" r="2.5" stroke={accent} strokeWidth={1.7} />
        <path d="M14 24.5h4" stroke={base} strokeWidth={1.6} />
      </svg>
    );
  }

  // 3. Upper Body (Down Jacket)
  if (c.includes("upper")) {
    return (
      <svg {...svgProps}>
        <path d="M11.5 6.5 16 9l4.5-2.5 5.5 3.5-2 5.5-2.5-1V26h-11V14.5l-2.5 1-2-5.5 5.5-3.5Z" stroke={base} strokeWidth={1.8} />
        <path d="M16 9v17" stroke={accent} strokeWidth={1.8} />
        <path d="M11 14h10M11 19h10" stroke={accent} strokeWidth={1.5} />
      </svg>
    );
  }

  // 4. Lower Body (Trekking Pants)
  if (c.includes("lower")) {
    return (
      <svg {...svgProps}>
        <path d="M9 6h14l1.5 20h-5.2L16 14.5 12.7 26H7.5L9 6Z" stroke={base} strokeWidth={1.8} />
        <path d="M9 10h14" stroke={accent} strokeWidth={1.8} />
        <path d="M16 6v4" stroke={accent} strokeWidth={1.6} />
      </svg>
    );
  }

  // 5. Hand (Gloves)
  if (c.includes("hand") || c.includes("glove")) {
    return (
      <svg {...svgProps}>
        <path d="M11 18V9.5a1.5 1.5 0 0 1 3 0V14M14 14V7.5a1.5 1.5 0 0 1 3 0V14M17 14V8.5a1.5 1.5 0 0 1 3 0V15M20 15v-4a1.5 1.5 0 0 1 3 0v8.5a7 7 0 0 1-7 7h-2a6 6 0 0 1-5.4-3.4l-2.2-4.6a1.6 1.6 0 0 1 2.7-1.6L11 19" stroke={base} strokeWidth={1.7} />
        <path d="M11.5 23h9.5" stroke={accent} strokeWidth={1.8} />
      </svg>
    );
  }

  // 6. Footwear (Hiking Boot)
  if (c.includes("foot") || c.includes("boot")) {
    return (
      <svg {...svgProps}>
        <path d="M7 8h8v8.5l7.5 2.5a3.5 3.5 0 0 1 2.5 3.3V24H6V9a1 1 0 0 1 1-1Z" stroke={base} strokeWidth={1.8} />
        <path d="M6 24h20v2.5H6V24Z" stroke={accent} strokeWidth={1.8} />
        <path d="M15 11.5h2M15 14.5h2.5" stroke={accent} strokeWidth={1.8} />
      </svg>
    );
  }

  // 7. Undergarments & Sleeping Clothes
  if (c.includes("under") || c.includes("sleep")) {
    return (
      <svg {...svgProps}>
        <path d="M9 8h14v5l-4.5 7h-5L9 13V8Z" stroke={base} strokeWidth={1.8} />
        <path d="M9 11h14" stroke={accent} strokeWidth={1.8} />
        <path d="M11 23h10" stroke={accent} strokeWidth={1.8} />
      </svg>
    );
  }

  // 8. Personal First Aid & Toiletries (Red-orange accent like Ace!)
  if (c.includes("first aid") || c.includes("medical") || c.includes("toiletr")) {
    return (
      <svg {...svgProps}>
        <path d="M12 10V7.5A1.5 1.5 0 0 1 13.5 6h5A1.5 1.5 0 0 1 20 7.5V10" stroke={base} strokeWidth={1.8} />
        <rect x="5" y="10" width="22" height="16" rx="3.5" stroke={base} strokeWidth={1.8} />
        <path d="M16 14v8M12 18h8" stroke={medAccent} strokeWidth={2.2} />
      </svg>
    );
  }

  // 9. Other Essentials (Water bottle & trekking gear)
  if (c.includes("other") || c.includes("essential")) {
    return (
      <svg {...svgProps}>
        <path d="M13 5h6v3h-6V5Z" stroke={accent} strokeWidth={1.8} />
        <path d="M12 8h8l1.5 3.5V24a2.5 2.5 0 0 1-2.5 2.5h-6A2.5 2.5 0 0 1 10.5 24V11.5L12 8Z" stroke={base} strokeWidth={1.8} />
        <path d="M10.5 15.5h11M10.5 20.5h11" stroke={accent} strokeWidth={1.6} />
      </svg>
    );
  }

  // 10. Optional Items (Camera)
  return (
    <svg {...svgProps}>
      <path d="M6 11h4l1.8-3h8.4L22 11h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2Z" stroke={base} strokeWidth={1.8} />
      <circle cx="16" cy="18.5" r="4.2" stroke={accent} strokeWidth={1.8} />
      <circle cx="23.5" cy="14.5" r="1" fill={accent} />
    </svg>
  );
}

export function PackingListSection({
  tripTitle,
  categories,
}: PackingListSectionProps) {
  // Match Ace the Himalaya: all categories start collapsed by default
  const [openCategories, setOpenCategories] = useState<string[]>([]);

  const allExpanded =
    categories.length > 0 && openCategories.length === categories.length;

  const toggleCategory = (name: string) => {
    setOpenCategories((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  return (
    <section
      id="tp-packing"
      className="scroll-mt-40 border-t border-[var(--line)] pt-10"
    >
      {/* Header Row (.tp-sh) */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <h2 id="tp-pk-h" className="ace-h2-sm">
          Packing list for {tripTitle}
        </h2>
        <button
          id="tp-pea"
          type="button"
          aria-pressed={allExpanded}
          onClick={() =>
            setOpenCategories(allExpanded ? [] : categories.map((c) => c.category))
          }
          className="inline-flex h-10 min-w-[7rem] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-white px-4 text-[0.875rem] font-semibold text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--ink)]"
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {/* Intro Prose (.tp-ptxt) */}
      <div className="mb-4 space-y-3 text-[0.9688rem] leading-6 text-[var(--t2ink)]">
        <p>
          Use this checklist as your starting point for packing smart and light.
          Mountain temperatures drop sharply above 4,000 m, so if you are
          trekking in late autumn or winter, add an extra warm mid-layer and
          higher-rated thermal gear.
        </p>
        <p>
          Himalaya Trekking Team provides a complimentary 80-liter duffel bag
          (yours to keep after the trek) at your Kathmandu briefing. Expedition
          down jackets and four-season sleeping bags are also available to rent
          in Kathmandu for USD 35 each.
        </p>
      </div>

      {/* Independent Rounded Category Accordion Cards (.tp-pka) */}
      <div className="mt-2 grid gap-3">
        {categories.map((cat) => {
          const isOpen = openCategories.includes(cat.category);
          return (
            <div
              key={cat.category}
              className={`overflow-hidden rounded-[14px] border bg-white transition-[border-color,box-shadow] duration-150 ${
                isOpen
                  ? "border-[var(--info)] shadow-[0_8px_20px_-14px_rgba(2,96,165,0.6)]"
                  : "border-[var(--line)] hover:border-[#0260a5]/40"
              }`}
            >
              {/* Category Header */}
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleCategory(cat.category)}
                className="group relative flex w-full cursor-pointer items-center gap-[14px] py-[14px] pl-4 pr-[60px] text-left transition-colors duration-150 hover:bg-[#0260a5]/[0.05] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--gold)]"
              >
                {/* Left Duotone Icon Circle (.pi) */}
                <span
                  aria-hidden="true"
                  className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-[#0260a5]/[0.09]"
                >
                  <PackingCategoryIcon category={cat.category} />
                </span>

                {/* Category Title */}
                <h3 className="m-0 text-[1.0625rem] font-semibold leading-6 text-[var(--t2head)]">
                  {cat.category}
                </h3>

                {/* Animated Circular +/- Control (.tp-pm) */}
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-1/2 -mt-3 h-6 w-6 rounded-full shadow-[inset_0_0_0_1.5px_var(--line)] transition-shadow duration-150 group-hover:shadow-[inset_0_0_0_1.5px_var(--ink)]"
                >
                  <span className="absolute left-1/2 top-1/2 h-[2px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-[1px] bg-[var(--muted)]" />
                  <span
                    className={`absolute left-1/2 top-1/2 h-[2px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-[1px] bg-[var(--muted)] transition-all duration-[250ms] ${
                      isOpen ? "rotate-0 opacity-0" : "rotate-90 opacity-100"
                    }`}
                  />
                </span>
              </button>

              {/* Expanded Gear Items Body (.tp-pkb) */}
              {isOpen && (
                <div className="px-5 pb-[18px] sm:pl-[74px]">
                  <ul className="m-0 grid list-none gap-2.5 p-0">
                    {cat.items.map((item) => (
                      <li
                        key={item.name}
                        className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 py-0.5 pl-6 pr-2 sm:pr-4"
                      >
                        {/* Hollow Ring Bullet */}
                        <span
                          aria-hidden="true"
                          className="absolute left-[2px] top-[9px] h-[10px] w-[10px] rounded-full shadow-[inset_0_0_0_2px_var(--info)]"
                        />

                        {/* Item Name (.pkn) */}
                        <span className="col-start-1 row-start-1 block text-[0.9375rem] font-semibold leading-6 text-[var(--t2head)]">
                          {item.name}
                        </span>

                        {/* Quantity Pill (.pkq) */}
                        <span
                          aria-label={`Quantity: ${item.qty}`}
                          className="col-start-2 row-start-1 whitespace-nowrap rounded-full bg-[#0260a5]/[0.10] px-3 text-[0.8125rem] font-semibold leading-6 text-[var(--info)]"
                        >
                          {item.qty}
                        </span>

                        {/* Item Description / Note (.pkd) */}
                        {item.note && (
                          <span className="col-span-2 row-start-2 mt-0.5 block text-[0.875rem] font-normal leading-[22px] text-[var(--muted)]">
                            {item.note}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Weight, Luggage & Rental Callout (.tp-pknote) */}
      <div className="mt-7 rounded-[12px] bg-[#0260a5]/[0.08] px-6 py-5 shadow-[inset_3px_0_0_0_var(--info)]">
        <ul className="mb-3.5 grid list-disc gap-2 pl-5 text-[0.9375rem] leading-6 text-[var(--t2ink)]">
          <li>
            You will receive a complimentary 80L Himalaya Trekking Team duffel
            bag and sun cap at your Kathmandu pre-trip orientation (yours to
            keep).
          </li>
          <li>
            Our ethical porter ratio is 1 porter per 2 trekkers; please keep
            your duffel bag weight within 9–12.5 kg (20–27.5 lbs) per person.
          </li>
          <li>
            Bring your own 30–35L daypack with a waterproof rain cover to carry
            daily water, layers, camera, and personal valuables.
          </li>
          <li>
            Non-trekking city luggage can be stored safely free of charge at
            your Kathmandu hotel while you are on the trail.
          </li>
          <li>
            Domestic mountain flights (Kathmandu/Manthali–Lukla) enforce a 15 kg
            (33 lbs) total baggage limit (duffel bag plus daypack combined).
          </li>
          <li>
            Expedition down jacket rental in Kathmandu: USD 35 per trek (USD 200
            reimbursement in case of loss or damage).
          </li>
          <li>
            Four-season sleeping bag rental in Kathmandu: USD 35 per trek (USD
            200 reimbursement in case of loss or damage).
          </li>
        </ul>
        <p className="m-0 text-[0.9375rem] leading-6 text-[var(--t2ink)]">
          <strong className="font-bold text-[var(--ink)]">Note:</strong> Modest,
          layered trekking clothing is appreciated when passing through
          traditional Himalayan mountain villages and monasteries.
        </p>
      </div>
    </section>
  );
}
