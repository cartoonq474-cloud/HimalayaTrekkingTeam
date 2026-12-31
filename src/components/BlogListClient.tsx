"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Clock, Search } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BLOG_ARTICLES, BLOG_CATEGORIES, type BlogArticle } from "@/data/blog";
import { assetPath } from "@/lib/assets";

export function BlogListClient({ initialCategorySlug }: { initialCategorySlug?: string }) {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);
  const chipRailRef = useRef<HTMLDivElement>(null);

  const activeCategory = initialCategorySlug
    ? BLOG_CATEGORIES.find((c) => c.slug === initialCategorySlug)
    : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((a) => {
      if (initialCategorySlug && a.categorySlug !== initialCategorySlug) return false;
      if (
        q &&
        !a.title.toLowerCase().includes(q) &&
        !a.excerpt.toLowerCase().includes(q) &&
        !a.categoryName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [initialCategorySlug, query]);

  const featured = !query.trim() && !initialCategorySlug ? filtered[0] : undefined;
  const sideFeatured = !query.trim() && !initialCategorySlug ? filtered.slice(1, 4) : [];
  const gridArticles = featured ? filtered.slice(4, 4 + visibleCount) : filtered.slice(0, visibleCount);
  const totalGridRemaining = featured
    ? Math.max(0, filtered.length - (4 + visibleCount))
    : Math.max(0, filtered.length - visibleCount);

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
          items={
            activeCategory
              ? [
                  { label: "Home", href: "/" },
                  { label: "Blog", href: "/blog/" },
                  { label: activeCategory.name },
                ]
              : [{ label: "Home", href: "/" }, { label: "Blog" }]
          }
        />

        {/* Split Header */}
        <div className="flex flex-col justify-between gap-6 pb-6 pt-1 lg:flex-row lg:items-end">
          <div className="max-w-[600px]">
            <h1 className="text-[2.25rem] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
              {activeCategory ? activeCategory.name : "Blog from the Himalayas"}
            </h1>
            <p className="mt-2 text-[1rem] text-[var(--muted)]">
              {activeCategory
                ? activeCategory.description
                : "Trek guides, seasons, safety and stories from our guides and travelers in Nepal, Bhutan and Tibet."}
            </p>
          </div>

          <div className="relative w-full max-w-[360px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, e.g. EBC in April"
              className="h-12 w-full rounded-full border border-[var(--line)] bg-white pl-11 pr-4 text-[0.875rem] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[#0d0d0d] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Rail with Arrows */}
        <div className="relative flex items-center gap-2 pb-6">
          <button
            type="button"
            aria-label="Scroll categories left"
            onClick={() => chipRailRef.current?.scrollBy({ left: -260, behavior: "smooth" })}
            className="ace-rb hidden sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={chipRailRef}
            className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto py-1"
          >
            <Link
              href="/blog/"
              className={`shrink-0 rounded-full px-4 py-2 text-[0.8438rem] font-semibold transition-colors ${
                !initialCategorySlug
                  ? "bg-[#173560] text-white"
                  : "border border-[var(--line)] bg-[var(--chip)] text-[var(--ink)] hover:bg-[var(--chip-h)]"
              }`}
            >
              All posts
            </Link>
            {BLOG_CATEGORIES.map((cat) => {
              const active = initialCategorySlug === cat.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}/`}
                  className={`shrink-0 rounded-full px-4 py-2 text-[0.8438rem] font-semibold transition-colors ${
                    active
                      ? "bg-[#173560] text-white"
                      : "border border-[var(--line)] bg-[var(--chip)] text-[var(--ink)] hover:bg-[var(--chip-h)]"
                  }`}
                >
                  {cat.name}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Scroll categories right"
            onClick={() => chipRailRef.current?.scrollBy({ left: 260, behavior: "smooth" })}
            className="ace-rb hidden sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Asymmetric Featured Hero Block */}
        {featured && (
          <section className="grid grid-cols-1 gap-7 pb-12 lg:grid-cols-[1.35fr_1fr]">
            <Link href={`/${featured.slug}/`} className="group block">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#1a242c]">
                <img
                  src={assetPath(featured.image)}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="mt-4 inline-block rounded-full bg-[#eff6ff] px-3 py-1 text-[0.75rem] font-semibold text-[#1d4ed8]">
                {featured.categoryName}
              </span>
              <h2 className="mt-2.5 text-[1.625rem] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--link)]">
                {featured.title}
              </h2>
              <p className="mt-2 text-[0.9063rem] leading-relaxed text-[var(--muted)]">
                {featured.excerpt}
              </p>
              <p className="mt-2.5 flex items-center gap-1.5 text-[0.7813rem] text-[var(--muted)]">
                {featured.date} · <Clock className="h-3.5 w-3.5" /> {featured.readTime}
              </p>
            </Link>

            <div className="flex flex-col gap-5">
              {sideFeatured.map((post: BlogArticle) => (
                <Link
                  key={post.slug}
                  href={`/${post.slug}/`}
                  className="group grid grid-cols-[140px_1fr] items-center gap-4 sm:grid-cols-[190px_1fr]"
                >
                  <div className="aspect-[3/2] overflow-hidden rounded-xl bg-[#1a242c]">
                    <img
                      src={assetPath(post.image)}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-[0.7188rem] font-semibold text-[#1d4ed8]">
                      {post.categoryName}
                    </span>
                    <h3 className="mt-2 text-[1rem] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--link)]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-[var(--muted)]">
                      {post.date} · <Clock className="h-3.5 w-3.5" /> {post.readTime}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Main 3-Column Blog Card Grid */}
        {gridArticles.length > 0 ? (
          <section className="border-t border-[var(--line)] pt-10">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {gridArticles.map((post) => (
                <Link
                  key={post.slug}
                  href={`/${post.slug}/`}
                  className="ace-trip-card group flex flex-col overflow-hidden"
                >
                  <div className="aspect-[3/2] overflow-hidden bg-[#1a242c]">
                    <img
                      src={assetPath(post.image)}
                      alt={post.title}
                      loading="lazy"
                      className="ace-card-img h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-block rounded-full border border-[#dedad6] bg-white px-2.5 py-0.5 text-[0.7188rem] font-semibold text-[#0260a5]">
                        {post.categoryName}
                      </span>
                      <h3 className="mt-2.5 text-[1.0625rem] font-bold leading-snug text-[#173560] group-hover:text-[#0260a5]">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[0.8438rem] leading-relaxed text-[#4b6584]">
                        {post.excerpt}
                      </p>
                    </div>
                    <p className="mt-4 flex items-center gap-1.5 text-[0.75rem] text-[#4b6584]">
                      {post.date} · <Clock className="h-3.5 w-3.5" /> {post.readTime}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {totalGridRemaining > 0 && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + 9)}
                  className="ace-btn-line"
                >
                  Show more articles
                </button>
              </div>
            )}
          </section>
        ) : (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip)]/50 p-10 text-center">
            <p className="text-[1rem] font-bold">No articles found in this view.</p>
            <Link href="/blog/" className="ace-btn-gold mt-4">
              Browse all blog articles
            </Link>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
