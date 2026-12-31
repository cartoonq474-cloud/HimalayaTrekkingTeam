import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ACTIVITIES, DESTINATIONS, REGIONS } from "@/data/destinations";
import { ALL_TRIPS, getTripsByActivity } from "@/data/trips";
import { ALL_COMPANY_PAGES } from "@/data/company";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/data/blog";

export const metadata: Metadata = {
  title: "Site Map — Complete Directory of Himalaya Trekking Team Pages",
  description:
    "Browse every destination, trekking region, activity category, individual trip package, blog article, and company policy on Himalaya Trekking Team.",
};

export default function SiteMapPage() {
  const companyLinks = [
    { title: "About us", href: "/about-us/" },
    { title: "Blog", href: "/blog/" },
    { title: "Contact us", href: "/contact-us/" },
    { title: "Find Trips", href: "/find-trips/" },
    { title: "Meet our team", href: "/team/" },
    { title: "Reviews", href: "/reviews/" },
    { title: "Video reviews", href: "/video-reviews/" },
    { title: "Why Choose Us?", href: "/why-ace/" },
    ...ALL_COMPANY_PAGES.map((p) => ({ title: p.title, href: `/${p.slug}/` })),
  ].sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Site Map" }]} />

        <header className="pb-10 pt-2">
          <h1 className="text-[2.25rem] font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
            Site Map
          </h1>
          <p className="mt-2 text-[0.9688rem] text-[var(--muted)]">
            Complete directory of Himalaya Trekking Team&apos;s destinations, {ALL_TRIPS.length} trips,
            trekking regions, blog guides, and company policies.
          </p>
        </header>

        <div className="space-y-14">
          {/* Company */}
          <section className="border-t border-[var(--line)] pt-8">
            <h2 className="ace-h2-sm">Company ({companyLinks.length})</h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 text-[0.875rem] sm:grid-cols-2 lg:grid-cols-4">
              {companyLinks.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-[var(--t2ink)] hover:text-[var(--link)] hover:underline">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Destinations & Activities & Trips */}
          {DESTINATIONS.map((dest) => {
            const acts = ACTIVITIES.filter((a) => a.countrySlug === dest.slug);
            return (
              <section key={dest.slug} className="border-t border-[var(--line)] pt-8">
                <h2 className="ace-h2-sm">
                  <Link href={`/${dest.slug}/`} className="hover:text-[var(--link)] hover:underline">
                    {dest.name}
                  </Link>
                </h2>

                <div className="mt-6 space-y-8">
                  {acts.map((act) => {
                    const actTrips = getTripsByActivity(act.slug);
                    return (
                      <div key={act.slug}>
                        <h3 className="text-[1rem] font-bold text-[var(--ink)]">
                          <Link href={`/${act.slug}/`} className="hover:text-[var(--link)] hover:underline">
                            {act.title} ({actTrips.length})
                          </Link>
                        </h3>
                        {actTrips.length > 0 && (
                          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[0.8438rem] sm:grid-cols-2 lg:grid-cols-3">
                            {actTrips.map((t) => (
                              <li key={`${act.slug}-${t.slug}`}>
                                <Link
                                  href={`/trip/${t.slug}/`}
                                  className="text-[var(--t2ink)] hover:text-[var(--link)] hover:underline"
                                >
                                  {t.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}

                  {dest.slug === "nepal" && (
                    <div>
                      <h3 className="text-[1rem] font-bold text-[var(--ink)]">Treks by region (9)</h3>
                      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[0.8438rem] sm:grid-cols-2 lg:grid-cols-3">
                        {REGIONS.map((reg) => (
                          <li key={reg.slug}>
                            <Link
                              href={`/${reg.slug}/`}
                              className="text-[var(--t2ink)] hover:text-[var(--link)] hover:underline"
                            >
                              {reg.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            );
          })}

          {/* Blog */}
          <section className="border-t border-[var(--line)] pt-8">
            <h2 className="ace-h2-sm">
              <Link href="/blog/" className="hover:text-[var(--link)] hover:underline">
                Blog
              </Link>
            </h2>
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="text-[1rem] font-bold text-[var(--ink)]">Topics ({BLOG_CATEGORIES.length})</h3>
                <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[0.8438rem] sm:grid-cols-2 lg:grid-cols-4">
                  {BLOG_CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/category/${cat.slug}/`}
                        className="text-[var(--t2ink)] hover:text-[var(--link)] hover:underline"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[1rem] font-bold text-[var(--ink)]">
                  Featured Articles ({BLOG_ARTICLES.length})
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[0.8438rem] sm:grid-cols-2 lg:grid-cols-3">
                  {BLOG_ARTICLES.map((art) => (
                    <li key={art.slug}>
                      <Link
                        href={`/${art.slug}/`}
                        className="text-[var(--t2ink)] hover:text-[var(--link)] hover:underline"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
        </div>
      </div>
    </div>
  );
}
