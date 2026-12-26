"use client";

import Image from "next/image";
import Link from "next/link";
import { bagLimit, setQuantity, useBag } from "@/lib/bag";
import {
  findColorway,
  formatPrice,
  productHref,
  productSubtitle,
  type Product,
} from "@/lib/products";

export function BagContents({ products }: { products: Product[] }) {
  const saved = useBag();

  // Shown for a moment on a full page load, so a filled bag never flashes "empty".
  if (saved === null) {
    return (
      <div className="page-container min-h-96 pt-8">
        <h1 className="font-serif text-title">Bag</h1>
      </div>
    );
  }

  // Hides products no longer in the catalog. Stock may have dropped since an item
  // was added, so its quantity is capped, down to 0 when the color is sold out.
  const bag = saved.flatMap(({ slug, quantity }) => {
    const match = findColorway(products, slug);
    if (!match) return [];
    const limit = bagLimit(match.color.quantity);
    return [{ ...match, slug, limit, quantity: Math.min(quantity, limit) }];
  });

  if (bag.length === 0) {
    return (
      <div className="page-container py-24 text-center">
        <h1 className="mb-3 font-serif text-title">Your bag is empty</h1>
        <p className="mb-6">Shoes you add will show up here.</p>
        <Link href="/shop/all" className="btn btn-primary">
          Shop all shoes
        </Link>
      </div>
    );
  }

  const count = bag.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = bag.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0,
  );

  return (
    <div className="page-container pt-8">
      <h1 className="mb-6 font-serif text-title">
        Bag <span className="font-sans text-ui">({count})</span>
      </h1>

      <ul className="max-w-4xl border-t border-rule">
        {bag.map(({ product, color, slug, limit, quantity }) => {
          const label = `${product.name} in ${color.name}`;
          return (
            <li key={slug} className="flex gap-4 border-b border-rule py-4">
              <Link
                href={productHref(product, color)}
                tabIndex={-1}
                aria-hidden="true"
                className="shrink-0 self-start bg-tile"
              >
                <Image
                  src={color.image}
                  alt=""
                  width={128}
                  height={128}
                  loading="eager"
                  className="size-24 sm:size-32"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <h2 className="font-bold">
                  <Link href={productHref(product, color)} className="hover:underline">
                    {product.name}
                  </Link>
                </h2>
                <p>{productSubtitle(product)}</p>
                <p className="text-muted">{color.name}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {limit === 0 ? (
                    <p className="font-semibold">Out of stock</p>
                  ) : (
                    <>
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${label}`}
                        disabled={quantity === 1}
                        onClick={() => setQuantity(slug, quantity - 1)}
                        className="btn btn-outline disabled:text-muted"
                      >
                        −
                      </button>
                      <span role="status" className="min-w-6 text-center">
                        <span className="sr-only">Quantity: </span>
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${label}`}
                        disabled={quantity >= limit}
                        onClick={() => setQuantity(slug, quantity + 1)}
                        className="btn btn-outline disabled:text-muted"
                      >
                        +
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    aria-label={`Remove ${label}`}
                    onClick={() => setQuantity(slug, 0)}
                    className="ml-2 underline hover:text-brand"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {quantity > 0 && (
                <p className="font-semibold">{formatPrice(product.price * quantity)}</p>
              )}
            </li>
          );
        })}
      </ul>

      <p className="flex max-w-4xl justify-between py-6 text-heading font-semibold">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </p>
    </div>
  );
}
