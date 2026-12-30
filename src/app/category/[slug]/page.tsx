import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_CATEGORIES, getBlogCategoryBySlug } from "@/data/blog";
import { BlogListClient } from "@/components/BlogListClient";

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getBlogCategoryBySlug(slug);
  if (!cat) return { title: "Category Not Found" };
  return { title: `${cat.name} — Himalaya Trekking Team Blog`, description: cat.description };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getBlogCategoryBySlug(slug);
  if (!cat) notFound();
  return <BlogListClient initialCategorySlug={cat.slug} />;
}
