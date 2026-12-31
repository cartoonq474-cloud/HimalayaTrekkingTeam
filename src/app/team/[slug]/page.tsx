import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getTeamMemberBySlug, TEAM_MEMBERS } from "@/data/company";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) return { title: "Team Member Not Found" };
  return {
    title: `${member.name} — ${member.role}`,
    description: member.bio,
  };
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) notFound();

  return (
    <div className="w-full bg-[#0B3150] pb-20 pt-7">
      <div className="ace-wrap">
        <div className="htt-sheet px-5 pb-12 pt-1 sm:px-9">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Meet our team", href: "/team/" },
              { label: member.name },
            ]}
          />

          <div className="mt-4 grid max-w-[920px] grid-cols-1 gap-8 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-8 md:grid-cols-[240px_1fr]">
            <div
              className="flex aspect-square w-full max-w-[240px] items-center justify-center rounded-2xl text-[3.375rem] font-bold text-white"
              style={{ backgroundColor: member.accentBg }}
            >
              {member.initials}
            </div>

            <div>
              <p className="ace-eyebrow-dark">{member.department}</p>
              <h1 className="text-[2.125rem] font-bold text-[var(--ink)]">{member.name}</h1>
              <p className="mt-1 text-[1rem] font-semibold text-[#D98216]">{member.role}</p>
            <p className="mt-2 text-[0.8438rem] font-medium text-[var(--muted)]">{member.experience}</p>
            <p className="mt-5 text-[0.9688rem] leading-[1.75] text-[var(--t2ink)]">{member.bio}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact-us/" className="ace-btn-gold">
                Contact Our Team
              </Link>
              <Link href="/team/" className="ace-btn-line">
                Back to All Team Members
              </Link>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
