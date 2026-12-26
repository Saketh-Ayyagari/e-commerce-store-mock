import { ViewTransition } from "react";

/**
 * PAGE FADE - wrap each page's content in this. It belongs in page.tsx rather
 * than the layout, because layouts persist and never enter or exit. The timing
 * is in globals.css under `.page-fade`.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      <main id="content" className="flex-1">
        {children}
      </main>
    </ViewTransition>
  );
}
