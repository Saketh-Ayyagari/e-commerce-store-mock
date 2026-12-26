import Link from "next/link";
import { Suspense } from "react";
import { SITE_NAME } from "@/lib/site";
import { Icon } from "./icons";
import { NavLinks, NavList } from "./nav-links";

const ICON_LINKS = [
  { href: "/search", label: "Search", icon: "search" },
  { href: "/account", label: "Account", icon: "account" },
  { href: "/bag", label: "Bag", icon: "bag" },
] as const;

export function SiteHeader() {
  return (
    // LAYOUT - NB's header sticks to the top: a thin dark bar, then a white row
    // with a pale line under it. The transition name keeps it still during fades.
    <header
      className="sticky top-0 z-50 border-b border-rule-soft bg-canvas"
      style={{ viewTransitionName: "site-header" }}
    >
      <a
        href="#content"
        className="btn btn-primary sr-only focus:not-sr-only focus:absolute focus:z-10"
      >
        Skip to content
      </a>
      <div className="h-1.5 bg-topbar" />

      {/* LAYOUT - logo and links on the left, icons on the right, as on NB.
          On small screens the links drop to their own scrollable row. */}
      <div className="page-container flex flex-wrap items-center gap-x-10 md:h-14 md:flex-nowrap">
        {/* LOGO - red, italic and heavy, in the spirit of NB's mark. */}
        <Link
          href="/"
          className="py-2 text-2xl font-black tracking-tighter text-brand italic"
        >
          {SITE_NAME}
        </Link>

        <nav aria-label="Main" className="order-last w-full md:order-none md:w-auto">
          {/* usePathname suspends on routes with unknown params, so the plain
              list renders until it resolves. */}
          <Suspense fallback={<NavList />}>
            <NavLinks />
          </Suspense>
        </nav>

        <ul className="ml-auto flex">
          {ICON_LINKS.map(({ href, label, icon }) => (
            <li key={href}>
              <Link
                href={href}
                aria-label={label}
                className="block rounded-control p-2.5 hover:bg-tile"
              >
                <Icon name={icon} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
