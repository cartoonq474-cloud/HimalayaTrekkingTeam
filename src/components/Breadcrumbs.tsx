import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 pt-6">
      <ol
        className={`flex flex-wrap items-center gap-2 text-[0.8125rem] ${
          light ? "text-white/75" : "text-[#4b6584]"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && <span className={light ? "text-white/40" : "text-[#c4d5e8]"}>/</span>}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors hover:underline ${
                    light ? "hover:text-white" : "hover:text-[#0260a5]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={`font-semibold ${light ? "text-white" : "text-[#173560]"}`}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
