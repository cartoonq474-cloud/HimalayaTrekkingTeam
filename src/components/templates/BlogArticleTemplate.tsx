import Link from "next/link";
import { ChevronDown, Clock, Share2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BLOG_ARTICLES, type BlogArticle } from "@/data/blog";
import { assetPath } from "@/lib/assets";

export function BlogArticleTemplate({ article }: { article: BlogArticle }) {
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: "Himalaya Trekking Team" },
    datePublished: article.date,
  };

  return (
    <article className="w-full bg-[#0B3150] pb-20 pt-7">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog/" },
            { label: article.categoryName, href: `/category/${article.categorySlug}/` },
          ]}
        />

        {/* Article Header */}
        <header className="max-w-[900px] pb-8 pt-2">
          <Link
            href={`/category/${article.categorySlug}/`}
            className="inline-block rounded-full bg-[#eff6ff] px-3 py-1 text-[0.75rem] font-semibold text-[#1d4ed8]"
          >
            {article.categoryName}
          </Link>
          <h1 className="mt-3 text-[2.125rem] font-bold leading-[1.18] tracking-[-0.02em] text-[var(--ink)] sm:text-[2.625rem] lg:text-[2.75rem] lg:leading-[3.25rem]">
            {article.title}
          </h1>
          <p className="mt-4 max-w-[820px] text-[1.1875rem] leading-[1.58] text-[var(--t2ink)]">
            {article.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--line)] py-3.5 text-[0.8438rem] text-[var(--muted)]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-semibold text-[var(--ink)]">{article.author}</span>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {article.readTime}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              <a
                href={`https://wa.me/?text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--chip)] px-3 py-1 text-[0.75rem] font-semibold text-[var(--ink)] hover:bg-[#D98216] hover:text-white"
              >
                WhatsApp
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--chip)] px-3 py-1 text-[0.75rem] font-semibold text-[var(--ink)] hover:bg-[#D98216] hover:text-white"
              >
                X
              </a>
            </div>
          </div>
        </header>

        {/* Full-Width Rounded Hero Image */}
        <div className="mb-12 overflow-hidden rounded-2xl bg-[#1a242c]">
          <img
            src={assetPath(article.image)}
            alt={article.title}
            className="aspect-[16/9] max-h-[500px] w-full object-cover"
          />
        </div>

        {/* 2-Column Editorial Layout (.bs-grid: 270px sticky TOC + 820px prose) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[270px_minmax(0,820px)] lg:gap-16">
          <aside className="sticky top-[calc(var(--hdr-offset)+1.25rem)] rounded-2xl border border-[var(--line)] bg-[var(--chip)]/50 p-5 transition-[top] duration-300 ease-in-out">
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              Table of contents
            </p>
            <ul className="mt-3 space-y-2.5 text-[0.8438rem]">
              {article.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block font-medium text-[var(--t2ink)] hover:text-[var(--link)] hover:underline"
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-[var(--line)] pt-4">
              <p className="text-[0.7813rem] font-bold text-[var(--ink)]">Planning your trek?</p>
              <Link href="/find-trips/" className="ace-btn-gold mt-2.5 w-full py-2 text-[0.8125rem]">
                Find Your Trip
              </Link>
            </div>
          </aside>

          <div className="space-y-10 text-[1.0313rem] leading-[1.8] text-[var(--t2ink)]">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28">
                <h2 className="text-[1.625rem] font-bold leading-snug tracking-tight text-[var(--ink)]">
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            {/* Article FAQs */}
            {article.faqs.length > 0 && (
              <section className="border-t border-[var(--line)] pt-8">
                <h2 className="text-[1.5rem] font-bold text-[var(--ink)]">Frequently Asked Questions</h2>
                <div className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {article.faqs.map((faq) => (
                    <details key={faq.question} className="group py-4">
                      <summary className="flex cursor-pointer items-center justify-between gap-4 text-[1rem] font-semibold text-[var(--ink)]">
                        {faq.question}
                        <ChevronDown className="h-4 w-4 text-[var(--muted)] group-open:rotate-180" />
                      </summary>
                      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--t2ink)]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Keep Reading Related Articles */}
        <section className="mt-16 border-t border-[var(--line)] pt-12">
          <h2 className="ace-h2-sm">Keep reading</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((rel) => (
              <Link key={rel.slug} href={`/${rel.slug}/`} className="ace-trip-card group overflow-hidden">
                <div className="aspect-[3/2] overflow-hidden bg-[#1a242c]">
                  <img src={assetPath(rel.image)} alt={rel.title} className="ace-card-img h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <span className="text-[0.7188rem] font-semibold text-[#0260a5]">{rel.categoryName}</span>
                  <h3 className="mt-1.5 text-[1rem] font-bold leading-snug text-[#173560] group-hover:text-[#0260a5]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-[0.75rem] text-[#4b6584]">
                    {rel.date} · {rel.readTime}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        </div>
      </div>
    </article>
  );
}
