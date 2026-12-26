import { formatPrice, percentOff, type Product } from "@/lib/products";

// PRODUCT PRESENTATION - NB shows the current price in black, the old price
// struck through in grey, and the discount on its own line in red.
export function ProductPrice({ product }: { product: Product }) {
  const { price, originalPrice } = product;

  return (
    <>
      <p>
        {originalPrice !== null && <span className="sr-only">Now </span>}
        {formatPrice(price)}
        {originalPrice !== null && (
          <>
            <span className="sr-only">, was </span>
            <s className="ml-1.5 text-muted">{formatPrice(originalPrice)}</s>
          </>
        )}
      </p>
      {originalPrice !== null && (
        <p className="text-sale">{percentOff(product)}% off</p>
      )}
    </>
  );
}
