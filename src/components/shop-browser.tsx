"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  productHref,
  type Audience,
  type Product,
} from "@/lib/products";
import { Icon } from "./icons";
import { ProductGrid } from "./product-grid";

const AUDIENCES: Record<string, Audience> = {
  Men: "men",
  Women: "women",
  Unisex: "unisex",
  Kids: "child",
};

type FilterGroup = {
  label: string;
  options: string[];
  matches: (product: Product, option: string) => boolean;
};

const PRICE_BANDS: Record<string, (price: number) => boolean> = {
  "Under $75": (price) => price < 75,
  "$75 to $125": (price) => price >= 75 && price <= 125,
  "Over $125": (price) => price > 125,
};

const FILTERS: FilterGroup[] = [
  {
    label: "Gender",
    options: Object.keys(AUDIENCES),
    matches: (p, option) => p.audience === AUDIENCES[option],
  },
  {
    label: "Color",
    options: ["Black", "Blue", "Brown", "Green", "Grey", "Pink", "White"],
    matches: (p, option) => p.colors.some((c) => c.family === option),
  },
  {
    label: "Price",
    options: Object.keys(PRICE_BANDS),
    matches: (p, option) => PRICE_BANDS[option](p.price),
  },
];

const SORTS: Record<string, (a: Product, b: Product) => number> = {
  // Products already arrive in this order.
  "Name: A to Z": () => 0,
  "Price: low to high": (a, b) => a.price - b.price,
  "Price: high to low": (a, b) => b.price - a.price,
};

export function ShopBrowser({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [sort, setSort] = useState("Name: A to Z");
  // Filters start open on desktop and closed on mobile; this flips both.
  const [flipped, setFlipped] = useState(false);

  const toggle = (group: string, option: string) =>
    setSelected((current) => {
      const options = current[group] ?? [];
      return {
        ...current,
        [group]: options.includes(option)
          ? options.filter((o) => o !== option)
          : [...options, option],
      };
    });

  // Options within a group widen the results; separate groups narrow them.
  const results = products
    .filter((p) =>
      FILTERS.every(({ label, matches }) => {
        const options = selected[label] ?? [];
        return options.length === 0 || options.some((o) => matches(p, o));
      }),
    )
    .sort(SORTS[sort]);

  const isFiltered = Object.values(selected).some((o) => o.length > 0);

  return (
    <>
      {/* LAYOUT - filter toggle on the left, sort on the right, both outlined. */}
      <div className="my-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setFlipped(!flipped)}
          className="btn btn-outline"
        >
          <Icon name="filter" className="size-4" />
          <span className="lg:hidden">{flipped ? "Hide" : "Show"} filters</span>
          <span className="hidden lg:inline">{flipped ? "Show" : "Hide"} filters</span>
        </button>
        <p role="status" className="sr-only">
          {results.length} products shown
        </p>
        <select
          aria-label="Sort"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="btn btn-outline"
        >
          {Object.keys(SORTS).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>

      {/* LAYOUT - a narrow filter column beside the grid. */}
      <div className="gap-6 lg:flex">
        <aside
          aria-label="Filters"
          className={`mb-6 shrink-0 lg:w-64 ${flipped ? "lg:hidden" : "hidden lg:block"}`}
        >
          {FILTERS.map(({ label, options }) => (
            // BORDERS - NB divides filter groups with 1px grey lines, with a
            // plus sign on the right that turns into a minus when open.
            <details key={label} className="group border-t border-rule last:border-b">
              <summary className="flex list-none items-center justify-between py-2.5 font-medium [&::-webkit-details-marker]:hidden">
                {label}
                <span aria-hidden="true" className="text-xl font-light">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <div className="space-y-2 pb-4">
                {options.map((option) => (
                  <label key={option} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selected[label]?.includes(option) ?? false}
                      onChange={() => toggle(label, option)}
                      className="size-4 accent-ink"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </details>
          ))}
        </aside>

        <div className="min-w-0 flex-1">
          {results.length > 0 ? (
            <ProductGrid
              products={results}
              lead={!isFiltered && <EditorialTile product={products[0]} />}
            />
          ) : (
            <div className="py-16 text-center">
              <p className="mb-4">No shoes match these filters.</p>
              <button
                type="button"
                onClick={() => setSelected({})}
                className="btn btn-primary"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// PRODUCT PRESENTATION - NB starts its grid with a taller campaign tile on a
// tinted backdrop, with the shoe's name in the serif at the bottom.
function EditorialTile({ product }: { product: Product }) {
  const color = product.colors.at(-1)!;
  return (
    <Link
      href={productHref(product, color)}
      className="flex flex-col justify-between bg-mist"
    >
      <Image
        src={color.image}
        alt=""
        width={800}
        height={800}
        loading="eager"
        className="my-auto w-full"
      />
      <span className="pb-4 text-center font-serif text-3xl">The {product.name}</span>
    </Link>
  );
}
