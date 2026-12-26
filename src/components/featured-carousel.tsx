"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  allColorways,
  productHref,
  productsIn,
  type Product,
} from "@/lib/products";
import { Icon } from "./icons";

const TABS = [
  { slug: "women", label: "Women" },
  { slug: "men", label: "Men" },
  { slug: "kids", label: "Kids" },
] as const;

export function FeaturedCarousel({ products }: { products: Product[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["slug"]>("women");

  return (
    <>
      {/* BUTTONS - NB's segmented control: a pale grey track where the selected
          option is a white, bold block. */}
      <div
        role="group"
        aria-label="Shop for"
        className="mx-auto mt-3 mb-5 grid max-w-120 grid-cols-3 rounded-control bg-track p-0.75"
      >
        {TABS.map(({ slug, label }) => (
          <button
            key={slug}
            type="button"
            aria-pressed={slug === tab}
            onClick={() => setTab(slug)}
            className="hover-red rounded-control py-2 font-medium aria-pressed:bg-canvas aria-pressed:font-bold"
          >
            {label}
          </button>
        ))}
      </div>
      {/* The key starts each tab scrolled back to the beginning. */}
      <Track key={tab} items={allColorways(productsIn(products, tab))} />
    </>
  );
}

function Track({ items }: { items: ReturnType<typeof allColorways> }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdges = () => {
    const el = track.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 2,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 2,
    });
  };

  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.75 });
  };

  return (
    <div className="relative">
      {/* LAYOUT - NB cuts the last tile off at the edge to show that the row
          scrolls. 22.5% wide tiles leave the fifth one partly visible. */}
      <ul
        ref={track}
        onScroll={updateEdges}
        className="flex snap-x gap-tile overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {items.map(({ product, color }) => (
          <li
            key={productHref(product, color)}
            className="w-[70%] shrink-0 snap-start bg-tile sm:w-[40%] lg:w-[22.5%]"
          >
            <Link href={productHref(product, color)} className="block -outline-offset-2">
              <Image
                src={color.image}
                alt={`${product.name}, ${color.name}`}
                width={800}
                height={800}
                className="aspect-square w-full"
              />
            </Link>
          </li>
        ))}
      </ul>
      {!edge.start && <Arrow direction="previous" onClick={() => scroll(-1)} />}
      {!edge.end && <Arrow direction="next" onClick={() => scroll(1)} />}
    </div>
  );
}

// NAVIGATION BUTTONS - NB's carousel arrow: a small dark grey rectangle with a
// thin white chevron, sitting over the tiles.
function Arrow({
  direction,
  onClick,
}: {
  direction: "previous" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={direction === "next" ? "Next products" : "Previous products"}
      onClick={onClick}
      className={`absolute top-1/2 -translate-y-1/2 rounded-control bg-control px-1.5 py-3 text-canvas hover-red ${
        direction === "next" ? "right-6" : "left-6 rotate-180"
      }`}
    >
      <Icon name="chevron" />
    </button>
  );
}
