import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Traveler Video Reviews — Traveler Stories",
  description:
    "Watch real traveler stories from Everest Base Camp, Annapurna Base Camp, Manaslu Circuit, and Mardi Himal treks with Himalaya Trekking Team.",
};

export default function VideoReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
