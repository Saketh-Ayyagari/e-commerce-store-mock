"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_CATEGORIES } from "@/lib/site";

export function NavLinks() {
  return <NavList pathname={usePathname()} />;
}

/** Takes the pathname as a prop so it can also render as the Suspense fallback. */
export function NavList({ pathname }: { pathname?: string }) {
  return (
    <ul className="flex gap-6 overflow-x-auto md:gap-8">
      {NAV_CATEGORIES.map(({ slug, label }) => {
        const href = `/shop/${slug}`;
        return (
          <li key={slug} className="shrink-0">
            {/* NAVIGATION - NB's links are medium-weight black text with no
                background. Offers is the only one in red. */}
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`block border-b-2 border-transparent py-2 font-medium transition-colors hover:border-current aria-[current=page]:border-current ${
                slug === "offers" ? "text-brand" : ""
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
