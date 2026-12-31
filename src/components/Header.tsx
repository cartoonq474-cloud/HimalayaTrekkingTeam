"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, Search, X } from "lucide-react";
import { AceLogo, FlagIcon, WhatsAppIcon } from "./AceLogo";
import { HEADER_MENUS, type MegaMenuItem } from "@/data/navigation";
import { REPRESENTATIVES, SITE_INFO } from "@/data/site";
import { ALL_TRIPS } from "@/data/trips";

const QUICK_POPULAR_SLUGS = [
  "everest-base-camp-trek",
  "annapurna-base-camp-trek",
  "manaslu-circuit-trek",
  "annapurna-circuit-trek",
  "gokyo-to-everest-base-camp-trek",
];

export function Header() {
  const router = useRouter();
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);
  const [activeTabIdx, setActiveTabIdx] = useState<number>(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [repOpen, setRepOpen] = useState(false);
  const [selectedRepId, setSelectedRepId] = useState(REPRESENTATIVES[0].id);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [navHidden, setNavHidden] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const lastScrollYRef = useRef(0);

  const selectedRep = useMemo(
    () => REPRESENTATIVES.find((r) => r.id === selectedRepId) ?? REPRESENTATIVES[0],
    [selectedRepId]
  );

  const activeMenu: MegaMenuItem | undefined = useMemo(
    () => HEADER_MENUS.find((m) => m.key === openMenuKey),
    [openMenuKey]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return QUICK_POPULAR_SLUGS.map((s) => ALL_TRIPS.find((t) => t.slug === s)).filter(Boolean);
    }
    return ALL_TRIPS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.destination.toLowerCase().includes(q) ||
        (t.region && t.region.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [searchQuery]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenuKey(null);
        setSearchOpen(false);
        setRepOpen(false);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuKey(null);
        setRepOpen(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  const overlayActive = Boolean(openMenuKey || searchOpen || repOpen || mobileOpen);

  useEffect(() => {
    if (overlayActive) {
      setNavHidden(false);
    }
  }, [overlayActive]);

  useEffect(() => {
    lastScrollYRef.current = Math.max(window.scrollY, 0);

    const onScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      if (overlayActive || currentY <= 80) {
        setNavHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 8) return;

      setNavHidden(delta > 0);
      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlayActive]);

  useEffect(() => {
    if (navHidden) {
      document.documentElement.dataset.navHidden = "true";
    } else {
      delete document.documentElement.dataset.navHidden;
    }
    return () => {
      delete document.documentElement.dataset.navHidden;
    };
  }, [navHidden]);

  const handleToggleMenu = (key: string) => {
    if (openMenuKey === key) {
      setOpenMenuKey(null);
    } else {
      setOpenMenuKey(key);
      setActiveTabIdx(0);
      setRepOpen(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    router.push(`/find-trips/?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header
        ref={headerRef}
        id="hdr"
        className={`sticky top-0 z-40 h-[3.75rem] w-full border-b border-white/15 bg-[#173560] text-white shadow-md transition-transform duration-300 ease-in-out lg:h-[4rem] ${
          navHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1560px] items-center justify-between px-4 sm:px-6 lg:px-[clamp(20px,3.5vw,60px)]">
          {/* Left: Ace Logo */}
          <Link
            href="/"
            aria-label="Himalaya Trekking Team, home"
            className="flex shrink-0 items-center"
            onClick={() => setOpenMenuKey(null)}
          >
            <AceLogo className="h-[2.625rem] w-auto lg:h-[3rem]" />
          </Link>

          {/* Center: Desktop Nav */}
          <nav id="nav" aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {HEADER_MENUS.map((menu) => {
              const isOpen = openMenuKey === menu.key;
              return (
                <button
                  key={menu.key}
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  onClick={() => handleToggleMenu(menu.key)}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-[8px] px-3.5 text-[0.9375rem] font-semibold transition-colors ${
                    isOpen
                      ? "bg-[#0f2647] text-[#f5b452]"
                      : "text-white hover:bg-[#0f2647]"
                  }`}
                >
                  {menu.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#f5b452]" : "text-white/75"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: Desktop Tools */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              aria-label="Search trips"
              onClick={() => {
                setOpenMenuKey(null);
                setRepOpen(false);
                setSearchOpen(true);
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-[#0f2647]"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* WhatsApp + Country Rep Pill */}
            <div className="relative flex items-center rounded-[10px] border border-white/20 bg-[#0f2647]">
              <a
                href={selectedRep.href}
                target={selectedRep.channel === "WhatsApp" ? "_blank" : undefined}
                rel={selectedRep.channel === "WhatsApp" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 rounded-l-[10px] px-3 py-1.5 transition-colors hover:bg-[#1e4378]"
              >
                {selectedRep.channel === "WhatsApp" ? (
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                ) : (
                  <Phone className="h-4 w-4 shrink-0 text-[#D98216]" />
                )}
                <div className="leading-tight">
                  <span className="block text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-white/70">
                    {selectedRep.channel}
                  </span>
                  <span className="block text-[0.875rem] font-bold tracking-tight text-white">
                    {selectedRep.phoneDisplay}
                  </span>
                </div>
              </a>

              <div className="h-6 w-[1px] bg-white/15" />

              <button
                type="button"
                aria-label="Choose regional representative"
                aria-expanded={repOpen}
                onClick={() => {
                  setRepOpen((prev) => !prev);
                  setOpenMenuKey(null);
                }}
                className="flex items-center gap-1.5 rounded-r-[10px] px-2.5 py-2 transition-colors hover:bg-[#1e4378]"
              >
                <FlagIcon code={selectedRep.countryCode} className="h-4 w-5" />
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#f5b452] transition-transform ${
                    repOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Regional Representatives Dialog */}
              {repOpen && (
                <div
                  role="dialog"
                  aria-label="Worldwide representatives"
                  className="absolute right-0 top-[calc(100%+10px)] z-50 w-[320px] rounded-2xl border border-[#e3e3e3] bg-white p-3 text-[#0d0d0d] shadow-2xl"
                >
                  <p className="px-2 pb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#6b6b6b]">
                    Regional Travel Specialists
                  </p>
                  <ul className="space-y-1">
                    {REPRESENTATIVES.filter((r) => r.id !== "prem").map((rep) => {
                      const active = rep.id === selectedRep.id;
                      return (
                        <li key={rep.id}>
                          <div
                            className={`flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors ${
                              active ? "bg-[#f5f5f5]" : "hover:bg-[#f5f5f5]"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedRepId(rep.id);
                                setRepOpen(false);
                              }}
                              className="flex flex-1 items-center gap-2.5 text-left"
                            >
                              <FlagIcon code={rep.countryCode} className="h-4 w-5 shrink-0" />
                              <div>
                                <div className="text-[0.8125rem] font-semibold text-[#0d0d0d]">
                                  {rep.country} · {rep.name}
                                </div>
                                <div className="text-[0.75rem] text-[#6b6b6b]">
                                  {rep.channel}: {rep.phoneDisplay}
                                </div>
                              </div>
                            </button>
                            <a
                              href={rep.href}
                              target={rep.channel === "WhatsApp" ? "_blank" : undefined}
                              rel={rep.channel === "WhatsApp" ? "noopener noreferrer" : undefined}
                              className="rounded-lg bg-[#edf4fb] px-2.5 py-1 text-[0.6875rem] font-semibold text-[#173560] hover:bg-[#D98216] hover:text-white"
                            >
                              {rep.channel}
                            </a>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-2.5 border-t border-[#e3e3e3] px-2 pt-2.5 text-[0.75rem] text-[#6b6b6b]">
                    Email us any time:{" "}
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="font-semibold text-[#1d4ed8] hover:underline"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Right Tools (390px: Search, Green WhatsApp, Gold-bordered Burger) */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              aria-label="Search trips"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white hover:bg-[#202020]"
            >
              <Search className="h-5 w-5" />
            </button>
            <a
              href={selectedRep.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-[#202020]"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D98216] bg-[#0f2647] text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel (#panel) */}
        {activeMenu && (
          <div
            id="panel"
            className="absolute left-0 top-full z-50 hidden w-full border-b border-[#e3e3e3] bg-white text-[#0d0d0d] shadow-2xl lg:block"
          >
            <div className="mx-auto max-w-[1440px] px-10 py-8">
              {activeMenu.type === "tabbed" ? (
                <div className="grid grid-cols-[270px_1fr] gap-8">
                  {/* Left Tab Rail */}
                  <div className="border-r border-[#e3e3e3] pr-6">
                    {activeMenu.destHref ? (
                      <Link
                        href={activeMenu.destHref}
                        onClick={() => setOpenMenuKey(null)}
                        className="mb-3 inline-flex items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[#6b6b6b] hover:text-[#0d0d0d]"
                      >
                        {activeMenu.destHeading}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <p className="mb-3 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[#6b6b6b]">
                        {activeMenu.destHeading}
                      </p>
                    )}

                    <ul className="space-y-1">
                      {activeMenu.tabs.map((tab, idx) => {
                        const isActive = idx === activeTabIdx;
                        return (
                          <li key={tab.tabName}>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveTabIdx(idx)}
                              onClick={() => setActiveTabIdx(idx)}
                              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[0.875rem] font-semibold transition-colors ${
                                isActive
                                  ? "bg-[#f5f5f5] text-[#0d0d0d]"
                                  : "text-[#6b6b6b] hover:bg-[#f5f5f5] hover:text-[#0d0d0d]"
                              }`}
                            >
                              <span>{tab.tabName}</span>
                              <ArrowRight
                                className={`h-3.5 w-3.5 transition-opacity ${
                                  isActive ? "opacity-100 text-[#0d0d0d]" : "opacity-0"
                                }`}
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Right 2-Column Trips List */}
                  <div className="min-h-[300px]">
                    {(() => {
                      const currentTab = activeMenu.tabs[activeTabIdx] ?? activeMenu.tabs[0];
                      return (
                        <>
                          <div className="mb-4 flex items-center justify-between border-b border-[#e3e3e3] pb-3">
                            <h3 className="text-[1rem] font-bold text-[#0d0d0d]">
                              {currentTab.tabName}
                            </h3>
                            {currentTab.viewAllHref && currentTab.viewAllText && (
                              <Link
                                href={currentTab.viewAllHref}
                                onClick={() => setOpenMenuKey(null)}
                                className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[#1d4ed8] hover:underline"
                              >
                                {currentTab.viewAllText}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            )}
                          </div>
                          <ul className="grid max-h-[360px] grid-cols-2 gap-x-6 gap-y-2 overflow-y-auto pr-2">
                            {currentTab.trips.map((trip) => (
                              <li key={`${currentTab.tabName}-${trip.href}`}>
                                <Link
                                  href={trip.href}
                                  onClick={() => setOpenMenuKey(null)}
                                  className="block rounded-md px-2 py-1.5 text-[0.8438rem] font-medium text-[#262622] transition-colors hover:bg-[#f5f5f5] hover:text-[#0d0d0d]"
                                >
                                  {trip.text}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      );
                    })()}
                  </div>
                </div>
              ) : (
                /* 4-Column Company Menu (About Us) */
                <div className="grid grid-cols-4 gap-8 py-2">
                  {activeMenu.cols.map((col) => (
                    <div key={col.heading}>
                      <p className="mb-3 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[#6b6b6b]">
                        {col.heading}
                      </p>
                      <ul className="space-y-2">
                        {col.links.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenuKey(null)}
                              className="block text-[0.875rem] font-medium text-[#262622] transition-colors hover:text-[#1d4ed8]"
                            >
                              {item.text}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Search Modal (.sbox) */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search trips"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-16 backdrop-blur-xs sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-[640px] overflow-hidden rounded-2xl border border-[#e3e3e3] bg-white text-[#0d0d0d] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center border-b border-[#e3e3e3] px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-[#6b6b6b]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treks, tours, expeditions"
                className="w-full bg-transparent px-3 text-[1rem] text-[#0d0d0d] placeholder:text-[#6b6b6b] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-md border border-[#e3e3e3] bg-[#f5f5f5] px-2 py-1 text-[0.6875rem] font-semibold text-[#6b6b6b] hover:text-[#0d0d0d]"
              >
                Esc
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              <p className="px-3 pb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#6b6b6b]">
                {searchQuery.trim() ? `Matching trips (${searchResults.length})` : "Popular trips"}
              </p>
              {searchResults.length > 0 ? (
                <ul className="space-y-1">
                  {searchResults.map((trip) => {
                    if (!trip) return null;
                    return (
                      <li key={trip.slug}>
                        <Link
                          href={`/trip/${trip.slug}/`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-[#f5f5f5]"
                        >
                          <div>
                            <span className="block text-[0.875rem] font-semibold text-[#0d0d0d]">
                              {trip.title} - {trip.days} {trip.days === 1 ? "Day" : "Days"}
                            </span>
                            <span className="text-[0.75rem] text-[#6b6b6b]">
                              {trip.destination}
                              {trip.region ? ` · ${trip.region}` : ""}
                            </span>
                          </div>
                          <span className="text-[0.8125rem] font-semibold text-[#16130a]">
                            {trip.priceUsd ? `USD ${trip.priceUsd.toLocaleString()}` : "Inquire"}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="px-3 py-6 text-center text-[0.875rem] text-[#6b6b6b]">
                  No trips found for &ldquo;{searchQuery}&rdquo;.{" "}
                  <Link
                    href="/find-trips/"
                    onClick={() => setSearchOpen(false)}
                    className="font-semibold text-[#1d4ed8] hover:underline"
                  >
                    Browse all 108+ trips
                  </Link>
                </div>
              )}

              <div className="mt-3 border-t border-[#e3e3e3] pt-3 px-3 flex items-center justify-between">
                <Link
                  href={`/find-trips/${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ""}`}
                  onClick={() => setSearchOpen(false)}
                  className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[#1d4ed8] hover:underline"
                >
                  Open full Trip Finder with filters
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Full-Screen Drawer (#drawer) */}
      {mobileOpen && (
        <div
          id="drawer"
          className="fixed inset-0 top-[3.75rem] z-50 overflow-y-auto bg-[#173560] px-5 pb-10 pt-4 text-white lg:hidden"
        >
          <div className="divide-y divide-[#2b2b2b]">
            {HEADER_MENUS.map((menu) => {
              const expanded = mobileAccordion === menu.key;
              return (
                <div key={menu.key} className="py-3">
                  <button
                    type="button"
                    onClick={() => setMobileAccordion(expanded ? null : menu.key)}
                    className="flex w-full items-center justify-between py-2 text-left text-[1.0625rem] font-semibold text-white"
                  >
                    {menu.label}
                    <ChevronDown
                      className={`h-5 w-5 text-[#a8a59a] transition-transform ${
                        expanded ? "rotate-180 text-[#f5b452]" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="mt-2 space-y-4 pl-2 pb-2">
                      {menu.type === "tabbed" ? (
                        <>
                          {menu.destHref && (
                            <Link
                              href={menu.destHref}
                              onClick={() => setMobileOpen(false)}
                              className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-[#f5b452]"
                            >
                              Explore {menu.label} overview <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          )}
                          {menu.tabs.map((tab) => (
                            <div key={tab.tabName}>
                              <div className="mb-1.5 flex items-center justify-between">
                                <span className="text-[0.75rem] font-bold uppercase tracking-wider text-[#a8a59a]">
                                  {tab.tabName}
                                </span>
                                {tab.viewAllHref && (
                                  <Link
                                    href={tab.viewAllHref}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-[0.75rem] font-semibold text-[#f5b452]"
                                  >
                                    View all
                                  </Link>
                                )}
                              </div>
                              <ul className="space-y-1.5">
                                {tab.trips.slice(0, 6).map((trip) => (
                                  <li key={trip.href}>
                                    <Link
                                      href={trip.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="block text-[0.875rem] text-[#f5f3ec]/90"
                                    >
                                      {trip.text}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </>
                      ) : (
                        menu.cols.map((col) => (
                          <div key={col.heading}>
                            <p className="mb-1.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#a8a59a]">
                              {col.heading}
                            </p>
                            <ul className="space-y-1.5">
                              {col.links.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block text-[0.875rem] text-[#f5f3ec]/90"
                                  >
                                    {item.text}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Quick Links */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/15 pt-5">
            {[
              { label: "Find Trips", href: "/find-trips/" },
              { label: "Blog", href: "/blog/" },
              { label: "Customer Reviews", href: "/reviews/" },
              { label: "Contact Us", href: "/contact-us/" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-white/20 bg-[#173560] px-4 py-2 text-[0.8125rem] font-semibold text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Bottom WhatsApp & Email */}
          <div className="mt-6 rounded-2xl border border-white/15 bg-[#173560] p-4">
            <a
              href={selectedRep.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <WhatsAppIcon className="h-7 w-7" />
              <div>
                <span className="block text-[0.6875rem] uppercase tracking-wider text-white/70">
                  WhatsApp · {selectedRep.name} ({selectedRep.country})
                </span>
                <span className="text-[0.9375rem] font-bold text-white">{selectedRep.phoneDisplay}</span>
              </div>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="mt-3 flex items-center gap-2 border-t border-white/15 pt-3 text-[0.8125rem] text-white/80"
            >
              <Mail className="h-4 w-4 text-[#f5b452]" />
              {SITE_INFO.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
