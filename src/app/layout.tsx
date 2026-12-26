import type { Metadata } from "next";
import { Figtree, Instrument_Serif } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_NAME } from "@/lib/site";
import "./globals.css";

// FONT - stand-in for the geometric sans NB uses for its interface.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

// FONT - stand-in for the narrow serif NB uses for titles.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: { default: `${SITE_NAME} | Shoes for every day`, template: `%s | ${SITE_NAME}` },
  description: "Running, trail and everyday shoes for men, women and kids.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      {/* LAYOUT - every page shares this header and footer. They sit outside the
          page fade, so only the content between them changes. */}
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
