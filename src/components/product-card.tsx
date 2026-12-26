"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  productHref,
  productSubtitle,
  type Product,
} from "@/lib/products";
import { ProductPrice } from "./product-price";

export function ProductCard({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]);
  const href = productHref(product, color);

  return (
    <article>
      {/* PRODUCT PRESENTATION - one side-on shoe on a square, flat grey tile.
          No border, shadow or rounded corners. */}
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block bg-tile">
        <Image
          src={color.image}
          alt=""
          width={800}
          height={800}
          className="aspect-square w-full"
        />
      </Link>

      <div className="px-2 pt-3 text-meta">
        {/* PRODUCT PRESENTATION - small grey swatches under the tile. The
            selected one gets a 1px black border. */}
        <div role="group" aria-label={`${product.name} colors`} className="flex gap-1.5">
          {product.colors.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-label={option.name}
              aria-pressed={option.id === color.id}
              onClick={() => setColor(option)}
              className="border border-transparent bg-tile hover:border-brand aria-pressed:border-ink"
            >
              <Image src={option.image} alt="" width={32} height={32} />
            </button>
          ))}
        </div>

        {/* PRODUCT PRESENTATION - NB's text order: bold name, audience, price,
            then red discount. */}
        <h3 className="mt-1 text-ui font-bold">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p>{productSubtitle(product)}</p>
        <ProductPrice product={product} />
      </div>
    </article>
  );
}
