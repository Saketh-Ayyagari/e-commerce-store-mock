import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ProductSearch } from "@/components/product-search";
import { getProducts } from "@/db/queries";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage() {
  const products = await getProducts();

  return (
    <PageTransition>
      <div className="page-container pt-8">
        <h1 className="mb-6 font-serif text-title">Search</h1>
        <ProductSearch products={products} />
      </div>
    </PageTransition>
  );
}
