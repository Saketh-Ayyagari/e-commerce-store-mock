import type { Product } from "@/lib/products";

// Sample catalog, inserted into the database by seed.ts. The quantities are
// placeholders.
export const sampleProducts: Product[] = [
  {
    id: "tempo",
    name: "Tempo 1",
    description: "A daily trainer with a cushioned midsole and a breathable mesh upper.",
    audience: "unisex",
    price: 119.99,
    originalPrice: null,
    colors: [
      { id: "slate", name: "Slate with black", family: "Grey", quantity: 25, image: "/products/tempo-slate.svg" },
      { id: "navy", name: "Navy with sea salt", family: "Blue", quantity: 25, image: "/products/tempo-navy.svg" },
      { id: "black", name: "Black with silver", family: "Black", quantity: 25, image: "/products/tempo-black.svg" },
    ],
  },
  {
    id: "metro",
    name: "Metro 70",
    description: "A retro runner in suede and nylon, made for everyday wear.",
    audience: "unisex",
    price: 94.99,
    originalPrice: null,
    colors: [
      { id: "brown", name: "Brown with gold", family: "Brown", quantity: 25, image: "/products/metro-brown.svg" },
      { id: "stone", name: "Stone with taupe", family: "Grey", quantity: 25, image: "/products/metro-stone.svg" },
      { id: "forest", name: "Sea salt with forest", family: "White", quantity: 25, image: "/products/metro-forest.svg" },
    ],
  },
  {
    id: "court",
    name: "Court Classic",
    description: "A clean court shoe with a leather upper and a gum outsole.",
    audience: "women",
    price: 74.99,
    originalPrice: 99.99,
    colors: [
      { id: "crimson", name: "White with crimson", family: "White", quantity: 25, image: "/products/court-crimson.svg" },
      { id: "blush", name: "Blush with clay", family: "Pink", quantity: 25, image: "/products/court-blush.svg" },
    ],
  },
  {
    id: "ridge",
    name: "Ridge Trail",
    description: "A lugged trail shoe that grips on loose and wet ground.",
    audience: "men",
    price: 134.99,
    originalPrice: null,
    colors: [
      { id: "moss", name: "Moss with amber", family: "Green", quantity: 25, image: "/products/ridge-moss.svg" },
      { id: "umber", name: "Umber with sand", family: "Brown", quantity: 25, image: "/products/ridge-umber.svg" },
    ],
  },
  {
    id: "drift",
    name: "Drift Foam",
    description: "Soft foam underfoot and a light knit upper for longer runs.",
    audience: "women",
    price: 139.99,
    originalPrice: null,
    colors: [
      { id: "mauve", name: "Mauve with rose", family: "Pink", quantity: 25, image: "/products/drift-mauve.svg" },
      { id: "ice", name: "Ice with coral", family: "White", quantity: 25, image: "/products/drift-ice.svg" },
    ],
  },
  {
    id: "daily",
    name: "Daily Utility",
    description: "A simple, durable trainer for the gym, errands and easy miles.",
    audience: "men",
    price: 55.99,
    originalPrice: 79.99,
    colors: [
      { id: "black", name: "Triple black", family: "Black", quantity: 25, image: "/products/daily-black.svg" },
      { id: "grey", name: "Light grey", family: "Grey", quantity: 25, image: "/products/daily-grey.svg" },
    ],
  },
  {
    id: "metro-jr",
    name: "Metro 70 Junior",
    description: "The Metro 70 in kids' sizes, with an easy-on tongue.",
    audience: "child",
    price: 59.99,
    originalPrice: null,
    colors: [
      { id: "navy", name: "Navy with yellow", family: "Blue", quantity: 25, image: "/products/metro-jr-navy.svg" },
      { id: "forest", name: "Sea salt with forest", family: "White", quantity: 25, image: "/products/metro-jr-forest.svg" },
    ],
  },
  {
    id: "ridge-jr",
    name: "Ridge Trail Junior",
    description: "Trail grip for the playground and the path.",
    audience: "child",
    price: 64.99,
    originalPrice: null,
    colors: [
      { id: "coral", name: "Coral with cream", family: "Pink", quantity: 25, image: "/products/ridge-jr-coral.svg" },
      { id: "moss", name: "Moss with amber", family: "Green", quantity: 25, image: "/products/ridge-jr-moss.svg" },
    ],
  },
  {
    id: "tempo-jr",
    name: "Tempo 1 Junior",
    description: "A light, cushioned runner for kids who don't slow down.",
    audience: "child",
    price: 44.99,
    originalPrice: 54.99,
    colors: [
      { id: "navy", name: "Navy with red", family: "Blue", quantity: 25, image: "/products/tempo-jr-navy.svg" },
      { id: "coral", name: "Coral with white", family: "Pink", quantity: 25, image: "/products/tempo-jr-coral.svg" },
    ],
  },
];
