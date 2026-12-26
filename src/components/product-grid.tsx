import type { Product } from "@/lib/products";
import { ProductCard } from "./product-card";

/** `lead` is an optional tile shown before the products. */
export function ProductGrid({
  products,
  lead,
}: {
  products: Product[];
  lead?: React.ReactNode;
}) {
  return (
    // SPACING - four columns with 3px between them, so tiles read as one band.
    // Rows are further apart to leave room for the text.
    <div className="grid grid-cols-2 gap-x-tile gap-y-6 md:grid-cols-3 xl:grid-cols-4">
      {lead}
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
