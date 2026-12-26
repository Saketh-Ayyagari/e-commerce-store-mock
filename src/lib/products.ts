import type { CategorySlug } from "./site";

// Types and helpers shared by server and client code. The products themselves
// come from getProducts() in src/db/queries.ts, which only server code can call.

export type Audience = "men" | "women" | "unisex" | "child";

export type Colorway = {
  id: string;
  name: string;
  family: string;
  /** Pairs in stock. */
  quantity: number;
  /** Path under public/, such as "/products/tempo-navy.svg". */
  image: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  audience: Audience;
  /** What the customer pays now, in US dollars. */
  price: number;
  /** The price before the offer, or null when the shoe isn't on offer. */
  originalPrice: number | null;
  colors: Colorway[];
};

/** Each colorway has its own URL, so a chosen color survives a click or a share. */
export const colorwaySlug = (product: Product, color: Colorway) =>
  `${product.id}-${color.id}`;

export const productHref = (product: Product, color: Colorway) =>
  `/product/${colorwaySlug(product, color)}`;

export const allColorways = (products: Product[]) =>
  products.flatMap((product) => product.colors.map((color) => ({ product, color })));

export const findColorway = (products: Product[], slug: string) =>
  allColorways(products).find(
    ({ product, color }) => colorwaySlug(product, color) === slug,
  );

export function productsIn(products: Product[], category: CategorySlug): Product[] {
  switch (category) {
    case "all":
      return products;
    case "offers":
      return products.filter((p) => p.originalPrice !== null);
    case "kids":
      return products.filter((p) => p.audience === "child");
    case "adult":
      return products.filter((p) => p.audience !== "child");
    case "men":
      return products.filter((p) => p.audience === "men" || p.audience === "unisex");
    case "women":
      return products.filter((p) => p.audience === "women" || p.audience === "unisex");
  }
}

const AUDIENCE_LABEL: Record<Audience, string> = {
  men: "Men's",
  women: "Women's",
  unisex: "Unisex",
  child: "Kids'",
};

export const productSubtitle = (p: Product) => AUDIENCE_LABEL[p.audience];

export const formatPrice = (amount: number) => `$${amount.toFixed(2)}`;

export const percentOff = (p: Product) =>
  p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
