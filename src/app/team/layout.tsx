import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet Our Team — Guides, Leadership & Worldwide Reps",
  description:
    "Meet founder Prem K. Khatry, Wilderness First Aid trained mountain guides, Kathmandu logistics staff, and global specialists at Himalaya Trekking Team.",
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return children;
}
