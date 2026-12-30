import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Traveler Reviews — 4,800+ 5-Star Ratings",
  description:
    "Read verified 5-star reviews of Himalaya Trekking Team across Tripadvisor (3,765+), Google (888+), Trustpilot (161+), and Exped Review (59+).",
};

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
