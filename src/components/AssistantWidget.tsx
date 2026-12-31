"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageSquare, Send, X } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [dismissedPrompt, setDismissedPrompt] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { role: "bot" | "user"; text: string; link?: { label: string; href: string } }[]
  >([
    {
      role: "bot",
      text: "Namaste! Welcome to Himalaya Trekking Team. Ask about Everest Base Camp, Annapurna, Manaslu, Bhutan, Tibet, or departure dates.",
    },
  ]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    let reply =
      "Thanks for reaching out! Our Kathmandu specialists are happy to help customize your Himalayan itinerary via WhatsApp (+977 985 1233710) or our Contact page.";
    let link: { label: string; href: string } | undefined = {
      label: "Talk to an expert",
      href: "/contact-us/",
    };

    if (lower.includes("everest") || lower.includes("ebc")) {
      reply =
        "Our signature 14-day Everest Base Camp Trek starts from USD 1,500 per person (12-day Helicopter Return from USD 2,300; 14-day Luxury from USD 3,150).";
      link = { label: "View Everest Base Camp Trek", href: "/trip/everest-base-camp-trek/" };
    } else if (lower.includes("annapurna") || lower.includes("abc")) {
      reply =
        "Annapurna Base Camp Trek (12 days) starts from USD 980, Annapurna Circuit (13 days) from USD 1,250, and Ghorepani Poon Hill (9 days) from USD 780.";
      link = { label: "Explore Annapurna Region", href: "/annapurna-region/" };
    } else if (lower.includes("manaslu")) {
      reply =
        "Our 15-day Manaslu Circuit Trek crosses Larkya La Pass (5,160 m) and starts from USD 1,500 per person with all restricted permits arranged.";
      link = { label: "View Manaslu Circuit Trek", href: "/trip/manaslu-circuit-trek/" };
    } else if (lower.includes("bhutan")) {
      reply =
        "We operate 16 Bhutan tours and treks — including Bhutan Vistas (5 days, from USD 1,560), Druk Path Trek (8 days, from USD 2,760), and Paro Tshechu Festival (8 days, from USD 2,850).";
      link = { label: "Explore Bhutan Tours", href: "/bhutan/" };
    } else if (lower.includes("tibet") || lower.includes("kailash")) {
      reply =
        "Explore Tibet from Kathmandu including Lhasa Tours (from USD 1,135), Overland EBC Tours (from USD 1,835), and Kailash Mansarovar Yatra (from USD 2,850).";
      link = { label: "Explore Tibet Tours", href: "/tibet/" };
    }

    setMessages((prev) => [...prev, { role: "user", text: q }, { role: "bot", text: reply, link }]);
    setInput("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open ? (
        <div className="w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-[#d4e2f0] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#173560] px-4 py-3.5 text-white">
            <div>
              <p className="text-[0.875rem] font-bold">Himalaya Trekking Team Assistant</p>
              <p className="text-[0.6875rem] text-[#f5b452]">Local Himalayan Trip Guide</p>
            </div>
            <button
              type="button"
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-white/75 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[300px] space-y-3 overflow-y-auto bg-[#edf4fb] p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[0.8125rem] leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0B3150] text-white"
                      : "border border-[#d4e2f0] bg-white text-[#173560]"
                  }`}
                >
                  {m.text}
                  {m.link && (
                    <Link
                      href={m.link.href}
                      onClick={() => setOpen(false)}
                      className="mt-2 block font-semibold text-[#0260a5] hover:underline"
                    >
                      {m.link.label} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-[#d4e2f0] bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about treks, dates, prices..."
              className="flex-1 rounded-full bg-[#edf4fb] px-3.5 py-2 text-[0.8125rem] text-[#173560] placeholder:text-[#4b6584] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D98216] text-white transition-colors hover:bg-[#e89226]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          <div className="border-t border-[#d4e2f0] bg-white px-4 py-2 text-center text-[0.6875rem] text-[#4b6584]">
            Need a live specialist?{" "}
            <a
              href={`https://wa.me/9779851233710`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0a7253] hover:underline"
            >
              WhatsApp {SITE_INFO.headOffice.phonesDisplay[0]}
            </a>
          </div>
        </div>
      ) : (
        !dismissedPrompt && (
          <div className="hidden items-center gap-2 rounded-2xl border border-[#d4e2f0] bg-white px-4 py-2.5 text-[0.8125rem] font-medium text-[#173560] shadow-lg sm:flex">
            <button type="button" onClick={() => setOpen(true)} className="text-left">
              Hi! What can I help you with?
            </button>
            <button
              type="button"
              aria-label="Dismiss greeting"
              onClick={() => setDismissedPrompt(true)}
              className="text-[#4b6584] hover:text-[#173560]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )
      )}

      <button
        type="button"
        aria-label="Open Himalaya Trekking Team chat assistant"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/25 bg-[#173560] text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#D98216]"
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
    </div>
  );
}
