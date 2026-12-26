import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBag } from "@/components/add-to-bag";
import { PageTransition } from "@/components/page-transition";
import { ProductPrice } from "@/components/product-price";
import { getProducts } from "@/db/queries";
import {
  allColorways,
  colorwaySlug,
  findColorway,
  productHref,
  productSubtitle,
} from "@/lib/products";

// PAGE FADE - wait for the whole page instead of showing a placeholder first, so
// the fade reveals finished content. Every listed URL is prerendered.
export const instant = false;

export async function generateStaticParams() {
  return allColorways(await getProducts()).map(({ product, color }) => ({
    slug: colorwaySlug(product, color),
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const match = findColorway(await getProducts(), (await params).slug);
  return { title: match?.product.name, description: match?.product.description };
}

// The NB screenshots don't include a product page. This one applies the same
// tiles, swatches, type and buttons rather than copying a specific layout.
export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const match = findColorway(await getProducts(), (await params).slug);
  if (!match) notFound();
  const { product, color } = match;

  return (
    <PageTransition>
      <div className="page-container grid gap-8 pt-4 lg:grid-cols-[3fr_2fr] lg:gap-16">
        {/* PRODUCT PRESENTATION - the same flat grey tile, larger. */}
        <div className="bg-tile">
          <Image
            src={color.image}
            alt={`${product.name} in ${color.name}`}
            width={800}
            height={800}
            loading="eager"
            className="mx-auto w-full max-w-3xl"
          />
        </div>

        <div className="lg:pt-10">
          {/* PRODUCT PRESENTATION - same text order as the product cards. */}
          <h1 className="font-serif text-title">{product.name}</h1>
          <p className="mb-3">{productSubtitle(product)}</p>
          <div className="text-base">
            <ProductPrice product={product} />
          </div>

          <p className="mt-6 mb-2">
            <span className="font-semibold">Color:</span> {color.name}
          </p>
          <ul className="flex gap-1.5">
            {product.colors.map((option) => (
              <li key={option.id}>
                <Link
                  href={productHref(product, option)}
                  aria-label={option.name}
                  aria-current={option.id === color.id ? "page" : undefined}
                  className="block border border-transparent bg-tile hover:border-brand aria-[current=page]:border-ink"
                >
                  <Image
                    src={option.image}
                    alt=""
                    width={64}
                    height={64}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <p className="my-6 max-w-prose text-base">{product.description}</p>

          <AddToBag slug={colorwaySlug(product, color)} stock={color.quantity} />
        </div>
      </div>
    </PageTransition>
  );
}
