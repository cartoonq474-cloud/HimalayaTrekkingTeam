import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { CompanyPageData } from "@/data/company";

export function CompanyPolicyTemplate({ page }: { page: CompanyPageData }) {
  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about-us/" },
              { label: page.breadcrumb },
            ]}
          />

          <div className="max-w-[860px] pb-12 pt-2">
            <p className="ace-eyebrow-dark">{page.eyebrow}</p>
          <h1 className="text-[2.125rem] font-bold leading-[1.16] tracking-[-0.02em] text-[var(--ink)] sm:text-[2.75rem]">
            {page.title}
          </h1>
          <p className="mt-4 text-[1.125rem] leading-[1.6] text-[var(--t2ink)]">{page.lead}</p>
        </div>

        <div className="max-w-[860px] space-y-10 border-t border-[var(--line)] pt-10">
          {page.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-[1.5rem] font-bold text-[var(--t2head)]">{sec.heading}</h2>
              <div className="mt-3 space-y-4 text-[0.9688rem] leading-[1.75] text-[var(--t2ink)]">
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {sec.bullets && (
                <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-[var(--t2ink)]">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0a7253]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--chip)]/60 p-7">
            <div className="flex-1">
              <h3 className="text-[1.125rem] font-bold text-[var(--ink)]">
                Have questions for our Kathmandu team?
              </h3>
              <p className="mt-1 text-[0.875rem] text-[var(--muted)]">
                Reach our local specialists anytime via WhatsApp (+977 985 1233710) or email.
              </p>
            </div>
            <Link href={page.ctaHref ?? "/contact-us/"} className="ace-btn-gold">
              {page.ctaText ?? "Contact Us"}
            </Link>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
