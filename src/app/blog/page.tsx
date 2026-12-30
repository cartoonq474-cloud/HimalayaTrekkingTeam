import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";

export const metadata: Metadata = {
  title: "Blog from the Himalayas — Trek Guides, Permits & Stories",
  description:
    "Trekking permits, seasons, EBC distance guides, solo female trekking advice, and trail stories from Himalaya Trekking Team.",
};

export default function BlogPage() {
  return <BlogListClient />;
}
