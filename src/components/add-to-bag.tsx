"use client";

import Link from "next/link";
import { bagLimit, setQuantity, useBag } from "@/lib/bag";

export function AddToBag({ slug, stock }: { slug: string; stock: number }) {
  const bag = useBag();
  const limit = bagLimit(stock);
  const saved = bag?.find((item) => item.slug === slug)?.quantity ?? 0;
  // Stock may have dropped since the item was added.
  const quantity = Math.min(saved, limit);
  const isFull = quantity >= limit;

  let label = "Add to bag";
  if (stock === 0) label = "Out of stock";
  else if (isFull) label = `Limit of ${limit} reached`;

  return (
    <>
      <button
        type="button"
        disabled={bag === null || isFull}
        onClick={() => setQuantity(slug, quantity + 1)}
        className="btn btn-primary w-full max-w-sm"
      >
        {label}
      </button>
      {/* Always rendered, at a fixed height, so screen readers announce changes
          and the page doesn't jump. */}
      <p role="status" className="mt-3 min-h-5">
        {quantity > 0 && (
          <>
            {quantity} in your bag.{" "}
            <Link href="/bag" className="font-semibold underline">
              View bag
            </Link>
          </>
        )}
      </p>
    </>
  );
}
