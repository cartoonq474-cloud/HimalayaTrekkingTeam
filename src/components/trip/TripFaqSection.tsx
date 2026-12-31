"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/site";

interface FaqTab {
  id: string;
  label: string;
  items: FaqItem[];
}

interface TripFaqSectionProps {
  tripTitle: string;
  baseFaqs: FaqItem[];
}

export function TripFaqSection({ tripTitle, baseFaqs }: TripFaqSectionProps) {
  const tabs: FaqTab[] = useMemo(
    () => [
      {
        id: "general",
        label: "General",
        items: [
          baseFaqs[0] ?? {
            question: "Why trek with Himalaya Trekking Team?",
            answer:
              "Founded in 2006 by former mountain guide Prem K. Khatry, Himalaya Trekking Team combines 20+ years of local operations, Travelife Certified sustainability, Wilderness First Aid trained guides, and over 4,800 independent 5-star traveler reviews.",
          },
          baseFaqs[1] ?? {
            question: "Can a first-timer trek in Nepal?",
            answer:
              "Yes. Many of our guests are first-time Himalayan trekkers. With steady cardiovascular preparation and our gradual acclimatization schedule, this trek is very achievable for determined beginners.",
          },
          baseFaqs[2] ?? {
            question: "What is the best time of year for this trek?",
            answer:
              "Spring (March–May) and Autumn (September–November) offer the clearest mountain views, stable weather, and comfortable trail temperatures. Winter departures are also possible with extra cold-weather layers.",
          },
          baseFaqs[5] ?? {
            question: "Who are your guides, and how experienced are they?",
            answer:
              "Our guides are licensed, English-speaking Nepali mountain professionals who work directly with Himalaya Trekking Team and bring years of high-altitude experience across the Himalayas.",
          },
          baseFaqs[6] ?? {
            question: "Can I customize a private itinerary?",
            answer:
              "Yes. Almost every itinerary can be tailored as a private trip with your preferred start date, pace, lodge comfort tier, helicopter upgrades, or cultural extensions.",
          },
        ],
      },
      {
        id: "trail-logistics",
        label: "Trail & Logistics",
        items: [
          {
            question: "How is drinking water handled along the trail?",
            answer:
              "Our trekking guides carry Katadyn Pocket Water Filters on the trail so you have reliable, safe drinking water throughout the trek while eliminating single-use plastic bottles and saving USD 1 to 5 per bottle.",
          },
          {
            question: "What are the teahouses and meals like during the trek?",
            answer:
              "You stay in carefully vetted family-run mountain lodges with warm dining halls and hearty set-menu meals—including dal bhat, noodles, soups, pasta, eggs, pancakes, and hot tea or coffee three times a day.",
          },
          {
            question: "How do Lukla / mountain flight delays work?",
            answer:
              "Mountain flights operate under visual flight rules and can occasionally be delayed by morning cloud or wind. We strongly recommend keeping 1–2 buffer days in Kathmandu after your trek before your international flight home.",
          },
          {
            question: "Is Wi-Fi, electricity, and mobile network available?",
            answer:
              "Most teahouses offer paid device charging and Wi-Fi (or Everest Link cards in the Khumbu). NTC and Ncell SIM cards work across many lower and mid-altitude villages; bring a 10,000–20,000 mAh power bank for higher camps.",
          },
          {
            question: "How much luggage can porters carry, and where do I store extra bags?",
            answer:
              "Our ethical porter policy pairs 1 porter for every 2 trekkers with a strict 9–12.5 kg limit per trekker inside our complimentary 80L duffel bag. Extra city luggage can be stored free of charge at your Kathmandu hotel.",
          },
        ],
      },
      {
        id: "safety-booking",
        label: "Safety & Booking",
        items: [
          baseFaqs[4] ?? {
            question: "How does Himalaya Trekking Team ensure safe travel at high altitude?",
            answer:
              "Every lead guide holds Wilderness First Aid training and carries a pulse oximeter, comprehensive medical kit, and Katadyn water filter. Itineraries include structured acclimatization days, and our 24/7 Kathmandu operations desk coordinates rapid helicopter rescue if required.",
          },
          baseFaqs[3] ?? {
            question: "What is your booking process and deposit protection?",
            answer:
              "Choose your trip and preferred departure date (group or private), submit your booking or inquiry, and confirm your spot with an initial deposit backed by our Lifetime Deposit Protection. Our Kathmandu team then handles permits, flights, hotels, and pre-trek briefings.",
            linkText: "Book with Confidence",
            linkHref: "/book-with-confidence/",
          },
          {
            question: "What kind of travel insurance do I need?",
            answer:
              "Comprehensive travel insurance covering high-altitude trekking up to 6,000 m (19,685 ft) along with emergency helicopter evacuation and medical repatriation is mandatory for all trekkers.",
          },
          {
            question: "Can I rent a down jacket or sleeping bag in Kathmandu?",
            answer:
              "Yes. High-grade expedition down jackets and four-season (-15°C to -20°C) sleeping bags are available to rent through our Kathmandu office for USD 35 each for the entire trek.",
          },
          baseFaqs[7] ?? {
            question: "How does Himalaya Trekking Team support sustainable trekking?",
            answer:
              "As a Travelife Certified operator, we follow GSTC sustainability criteria, provide Katadyn water filtration to eliminate single-use plastic bottles, follow strict ethical porter policies, and invest in rural communities through Sambhav Nepal.",
          },
        ],
      },
    ],
    [baseFaqs]
  );

  const [activeTabId, setActiveTabId] = useState<string>(tabs[0].id);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  const handleSelectTab = (tabId: string) => {
    setActiveTabId(tabId);
    setOpenIndex(0);
  };

  return (
    <section
      id="tp-faqs"
      className="scroll-mt-40 border-t border-[var(--line)] pt-10"
    >
      {/* Header */}
      <div>
        <h2 className="ace-h2-sm">Frequently Asked Questions</h2>
        <p className="mt-1.5 text-[0.9063rem] text-[var(--muted)]">
          Here you will find answers to the most common questions about{" "}
          {tripTitle}.
        </p>
      </div>

      {/* 3 Equal-Width Category Tab Cards */}
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`faq-panel-${tab.id}`}
              id={`faq-tab-${tab.id}`}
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

      {/* Independent Rounded FAQ Accordion Cards */}
      <div
        id={`faq-panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`faq-tab-${activeTab.id}`}
        className="mt-5 space-y-3"
      >
        {activeTab.items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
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
                  {faq.question}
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
                  <p className="m-0">{faq.answer}</p>
                  {faq.linkText && faq.linkHref && (
                    <Link
                      href={faq.linkHref}
                      className="mt-2.5 inline-block text-[0.875rem] font-semibold text-[var(--link)] hover:underline"
                    >
                      {faq.linkText} →
                    </Link>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
