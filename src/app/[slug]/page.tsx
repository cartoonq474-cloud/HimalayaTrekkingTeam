import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ACTIVITIES, DESTINATIONS, REGIONS } from "@/data/destinations";
import { BLOG_ARTICLES, getBlogBySlug } from "@/data/blog";
import { ALL_COMPANY_PAGES, getCompanyPageBySlug } from "@/data/company";
import { DestinationTemplate } from "@/components/templates/DestinationTemplate";
import {
  ActivityTemplate,
  RegionTemplate,
} from "@/components/templates/ActivityRegionTemplates";
import { BlogArticleTemplate } from "@/components/templates/BlogArticleTemplate";
import { CompanyPolicyTemplate } from "@/components/templates/CompanyPolicyTemplate";

export function generateStaticParams() {
  const slugs = new Set<string>([
    ...DESTINATIONS.map((d) => d.slug),
    ...ACTIVITIES.map((a) => a.slug),
    ...REGIONS.map((r) => r.slug),
    ...BLOG_ARTICLES.map((b) => b.slug),
    ...ALL_COMPANY_PAGES.map((c) => c.slug),
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (dest) return { title: dest.title, description: dest.lead, alternates: { canonical: `/${slug}/` } };

  const act = ACTIVITIES.find((a) => a.slug === slug);
  if (act) return { title: act.title, description: act.lead, alternates: { canonical: `/${slug}/` } };

  const reg = REGIONS.find((r) => r.slug === slug);
  if (reg) return { title: reg.title, description: reg.lead, alternates: { canonical: `/${slug}/` } };

  const art = getBlogBySlug(slug);
  if (art) return { title: art.title, description: art.excerpt, alternates: { canonical: `/${slug}/` } };

  const comp = getCompanyPageBySlug(slug);
  if (comp) return { title: comp.title, description: comp.lead, alternates: { canonical: `/${slug}/` } };

  return { title: "Page Not Found" };
}

export default async function UniversalSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (dest) return <DestinationTemplate destination={dest} />;

  const act = ACTIVITIES.find((a) => a.slug === slug);
  if (act) return <ActivityTemplate activity={act} />;

  const reg = REGIONS.find((r) => r.slug === slug);
  if (reg) return <RegionTemplate region={reg} />;

  const art = getBlogBySlug(slug);
  if (art) return <BlogArticleTemplate article={art} />;

  const comp = getCompanyPageBySlug(slug);
  if (comp) return <CompanyPolicyTemplate page={comp} />;

  notFound();
}
