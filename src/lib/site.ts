// Placeholder brand name. Change it here and it updates everywhere.
export const SITE_NAME = "Stride";

// Every category page under /shop.
export const CATEGORIES = [
  { slug: "all", label: "All" },
  { slug: "adult", label: "Adult" },
  { slug: "men", label: "Men" },
  { slug: "women", label: "Women" },
  { slug: "kids", label: "Kids" },
  { slug: "offers", label: "Seasonal offers" },
] as const;

// NAVIGATION - everything first, then audiences, then offers last as on NB. NB
// lists Men and Women separately; here one Adult link covers both. Their own
// pages are still linked from the home page tiles.
export const NAV_CATEGORIES = CATEGORIES.filter(
  ({ slug }) => slug !== "men" && slug !== "women",
);

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
