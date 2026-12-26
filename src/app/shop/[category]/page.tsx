import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/page-transition";
import { ShopBrowser } from "@/components/shop-browser";
import { getProducts } from "@/db/queries";
import { productsIn } from "@/lib/products";
import { CATEGORIES } from "@/lib/site";

// PAGE FADE - wait for the whole page instead of showing a placeholder first, so
// the fade reveals finished content. Every listed URL is prerendered.
export const instant = false;

export function generateStaticParams() {
  return CATEGORIES.map(({ slug }) => ({ category: slug }));
}

async function getCategory(params: PageProps<"/shop/[category]">["params"]) {
  const { category } = await params;
  return CATEGORIES.find(({ slug }) => slug === category);
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[category]">): Promise<Metadata> {
  return { title: (await getCategory(params))?.label };
}

export default async function ShopPage({ params }: PageProps<"/shop/[category]">) {
  const category = await getCategory(params);
  if (!category) notFound();
  const products = productsIn(await getProducts(), category.slug);

  return (
    <PageTransition>
      <div className="page-container pt-8">
        {/* FONT - NB's listing title: large serif, with the item count beside it
            in small sans. */}
        <h1 className="mb-6 font-serif text-title">
          {category.label}{" "}
          <span className="font-sans text-ui">({products.length})</span>
        </h1>
        <ShopBrowser products={products} />
      </div>
    </PageTransition>
  );
}
