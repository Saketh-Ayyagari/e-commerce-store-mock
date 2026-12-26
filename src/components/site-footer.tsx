import Link from "next/link";
import { NAV_CATEGORIES, SITE_NAME } from "@/lib/site";

// Same tile grey and small text as the rest of the system. The NB screenshots
// don't show a footer, so this layout is not based on theirs.
export function SiteFooter() {
  return (
    <footer className="mt-section bg-tile">
      <div className="page-container flex flex-wrap justify-between gap-6 py-10">
        <p className="font-semibold">{SITE_NAME}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_CATEGORIES.map(({ slug, label }) => (
            <li key={slug}>
              <Link href={`/shop/${slug}`} className="hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
