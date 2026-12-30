import type { MetadataRoute } from "next";
import { ACTIVITIES, DESTINATIONS, REGIONS } from "@/data/destinations";
import { ALL_TRIPS } from "@/data/trips";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/data/blog";
import { ALL_COMPANY_PAGES, TEAM_MEMBERS } from "@/data/company";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.himalayatrekkingteam.com";
  const now = new Date();

  const staticPaths = [
    "/",
    "/find-trips/",
    "/blog/",
    "/about-us/",
    "/why-ace/",
    "/reviews/",
    "/video-reviews/",
    "/contact-us/",
    "/team/",
    "/site-map/",
  ];

  const allPaths = [
    ...staticPaths,
    ...DESTINATIONS.map((d) => `/${d.slug}/`),
    ...ACTIVITIES.map((a) => `/${a.slug}/`),
    ...REGIONS.map((r) => `/${r.slug}/`),
    ...ALL_TRIPS.map((t) => `/trip/${t.slug}/`),
    ...BLOG_CATEGORIES.map((c) => `/category/${c.slug}/`),
    ...BLOG_ARTICLES.map((b) => `/${b.slug}/`),
    ...ALL_COMPANY_PAGES.map((p) => `/${p.slug}/`),
    ...TEAM_MEMBERS.map((m) => `/team/${m.slug}/`),
  ];

  const unique = Array.from(new Set(allPaths));
  return unique.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : path.startsWith("/trip/") ? 0.9 : 0.7,
  }));
}
