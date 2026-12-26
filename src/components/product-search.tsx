"use client";

import { useState } from "react";
import { productSubtitle, type Product } from "@/lib/products";
import { ProductGrid } from "./product-grid";

export function ProductSearch({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = products.filter((p) =>
    [p.name, productSubtitle(p), ...p.colors.map((c) => c.name)]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );

  return (
    <>
      {/* BORDERS - same thin grey outline as the filter and sort controls. */}
      <input
        type="search"
        aria-label="Search products"
        placeholder="Search by name, audience or color"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mb-8 h-11 w-full max-w-xl rounded-control border border-field px-3 placeholder:text-muted"
      />
      {results.length > 0 ? (
        <ProductGrid products={results} />
      ) : (
        <p role="status">No shoes match “{query}”. Try “kids” or “navy”.</p>
      )}
    </>
  );
}
