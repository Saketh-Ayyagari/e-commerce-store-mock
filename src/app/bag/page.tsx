import type { Metadata } from "next";
import { BagContents } from "@/components/bag-contents";
import { PageTransition } from "@/components/page-transition";
import { getProducts } from "@/db/queries";

export const metadata: Metadata = { title: "Bag" };

export default async function BagPage() {
  const products = await getProducts();

  return (
    <PageTransition>
      <BagContents products={products} />
    </PageTransition>
  );
}
