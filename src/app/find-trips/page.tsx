import React, { Suspense } from "react";
import type { Metadata } from "next";
import { TripFinderClient } from "@/components/TripFinderClient";

export const metadata: Metadata = {
  title: "Find Your Trip — Nepal, Bhutan & Tibet Adventures",
  description:
    "Filter 108+ guided treks, peak climbs, cultural tours, luxury holidays, and festival journeys across Nepal, Bhutan, and Tibet.",
};

export default function FindTripsPage() {
  return (
    <Suspense fallback={<div className="ace-wrap py-16 text-[0.9375rem] text-[var(--muted)]">Loading trip finder...</div>}>
      <TripFinderClient />
    </Suspense>
  );
}
