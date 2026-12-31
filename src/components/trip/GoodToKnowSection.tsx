"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

interface GoodToKnowItem {
  title: string;
  body: string;
}

interface GoodToKnowTab {
  id: string;
  label: string;
  items: GoodToKnowItem[];
}

const GOOD_TO_KNOW_TABS: GoodToKnowTab[] = [
  {
    id: "health-safety",
    label: "Health & Safety",
    items: [
      {
        title: "Acclimatization & Altitude Sickness Prevention",
        body: "Himalaya Trekking Team builds structured acclimatization days, gentle daily elevation gains, and daily pulse-oximeter checks into every high-altitude itinerary. Stay hydrated with 3–4 liters of Katadyn-filtered water per day and inform your guide immediately of any headache or nausea.",
      },
      {
        title: "Travel Insurance & Emergency Helicopter Evacuation",
        body: "Every trekker must hold valid travel insurance that explicitly covers high-altitude trekking up to 6,000 m (19,685 ft) and emergency helicopter rescue. Carry both a printed copy and offline digital copy of your policy and 24-hour assistance number.",
      },
      {
        title: "Safe Drinking Water & Trail Food Hygiene",
        body: "Our guides filter drinking water daily using Katadyn Pocket Water Filters so you avoid single-use plastic bottles. Stick to freshly cooked hot meals along the trail and avoid uncooked meat above Namche Bazaar.",
      },
      {
        title: "Fitness Preparation & Trail Pacing",
        body: "Begin steady cardio training (brisk hill walks, stair climbing, or jogging) 6–8 weeks before departure. On the trail, our 'bistari, bistari' (slowly, slowly) pace prioritizes steady breathing and safe acclimatization over speed.",
      },
    ],
  },
  {
    id: "flights-trail",
    label: "Flights & Trail Life",
    items: [
      {
        title: "Lukla / Mountain Flight Delays & Weather Buffer",
        body: "Mountain flights in the Himalayas operate under visual flight rules and can be delayed by morning cloud or wind. We strongly recommend building 1–2 buffer days in Kathmandu after your trek before your international flight home.",
      },
      {
        title: "Electricity, Wi-Fi & Mobile Network on the Trail",
        body: "Most mountain teahouses offer paid device charging and Wi-Fi (or Everest Link cards in Khumbu). NTC and Ncell SIM cards work across many lower and mid-altitude villages; carry a 10,000–20,000 mAh power bank for higher camps.",
      },
      {
        title: "Teahouse Rooms, Hot Showers & Dining Halls",
        body: "Mountain teahouses provide simple twin-sharing rooms with warm blankets and heated communal dining halls. Hot gas or solar showers are available for a small local fee at most lower and mid-altitude stops.",
      },
      {
        title: "Seasonal Weather & Temperature Swings",
        body: "Daytime trekking temperatures in spring and autumn are pleasant in the sun, while night temperatures above 4,500 m frequently drop well below freezing. Layering a moisture-wicking base, fleece, windproof shell, and down jacket keeps you comfortable all day.",
      },
    ],
  },
  {
    id: "luggage-etiquette",
    label: "Luggage & Etiquette",
    items: [
      {
        title: "Porter Weight Allowance & Gear Storage in Kathmandu",
        body: "Our ethical porter policy sets a strict limit of 9–12.5 kg per trekker (1 porter for 2 trekkers) inside our complimentary 80L duffel bag. Extra city luggage can be stored safely free of charge at your Kathmandu hotel while you are on the trail.",
      },
      {
        title: "Tipping Guidelines for Guides & Porters",
        body: "Tipping is customary in Nepal as appreciation for your mountain crew's hard work. Clear suggested ranges are shared during your Kathmandu orientation briefing so you can budget comfortably in Nepali Rupees or USD.",
      },
      {
        title: "Nepal Visa, Passport Validity & Permits",
        body: "Ensure your passport has at least 6 months of remaining validity and two blank pages. Nepal tourist visas are easily obtained on arrival at Tribhuvan International Airport; all trekking and national park permits are arranged for you by our Kathmandu team.",
      },
      {
        title: "Local Culture, Monastery & Trail Etiquette",
        body: "Walk clockwise around stupas, chortens, and mani walls, dress modestly in villages and monasteries, ask permission before photographing locals, and always yield to yaks and dzos on the uphill side of narrow mountain trails.",
      },
    ],
  },
];

interface GoodToKnowSectionProps {
  tripTitle: string;
}

export function GoodToKnowSection({ tripTitle }: GoodToKnowSectionProps) {
  const [activeTabId, setActiveTabId] = useState<string>(GOOD_TO_KNOW_TABS[0].id);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const activeTab =
    GOOD_TO_KNOW_TABS.find((t) => t.id === activeTabId) ?? GOOD_TO_KNOW_TABS[0];

  const handleSelectTab = (tabId: string) => {
    setActiveTabId(tabId);
    setOpenIndex(0);
  };

  return (
    <section
      id="tp-good"
      className="scroll-mt-40 border-t border-[var(--line)] pt-10"
    >
      {/* Header */}
      <div>
        <h2 className="ace-h2-sm">Good to Know</h2>
        <p className="mt-1.5 text-[0.9063rem] text-[var(--muted)]">
          Essential preparation notes, trail tips, and local etiquette for{" "}
          {tripTitle}.
        </p>
      </div>

      {/* 3 Equal-Width Category Tab Cards */}
      <div
        role="tablist"
        aria-label="Good to know categories"
        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {GOOD_TO_KNOW_TABS.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`good-panel-${tab.id}`}
              id={`good-tab-${tab.id}`}
              onClick={() => handleSelectTab(tab.id)}
              className={`w-full cursor-pointer rounded-[10px] border px-4 py-3.5 text-center text-[0.9375rem] font-semibold transition-all duration-150 ${
                isActive
                  ? "border-[#D98216] bg-[#D98216]/[0.05] text-[#D98216]"
                  : "border-[var(--line)] bg-white text-[var(--ink)] hover:border-[#173560]/35 hover:bg-[#f8fbfe]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Independent Rounded Accordion Cards */}
      <div
        id={`good-panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`good-tab-${activeTab.id}`}
        className="mt-5 space-y-3"
      >
        {activeTab.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.title}
              className={`rounded-[10px] border bg-white transition-colors duration-150 ${
                isOpen
                  ? "border-[var(--line)]"
                  : "border-[var(--line)] hover:border-[#173560]/30"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-[18px]"
              >
                <span className="text-[0.9688rem] font-semibold leading-snug text-[var(--ink)]">
                  {item.title}
                </span>
                <Plus
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-[var(--ink)]/75 transition-transform duration-200 ${
                    isOpen ? "rotate-45" : "rotate-0"
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-0.5 text-[0.9375rem] leading-[1.68] text-[var(--t2ink)] sm:px-6 sm:pb-6">
                  <p className="m-0">{item.body}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
