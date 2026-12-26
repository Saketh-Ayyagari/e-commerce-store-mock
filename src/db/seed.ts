// Run with `npm run db:seed`, after the migrations. Rows that already exist are
// left alone, so rerunning it never overwrites edits.
import { db } from "./index";
import { sampleProducts } from "./sample-data";
import { productColors, products } from "./schema";

const productRows = sampleProducts.map((product) => ({
  id: product.id,
  name: product.name,
  description: product.description,
  audience: product.audience,
  price: product.price,
  originalPrice: product.originalPrice,
}));

const colorRows = sampleProducts.flatMap((product) =>
  product.colors.map((color) => ({ ...color, productId: product.id })),
);

async function seed() {
  const [addedProducts, addedColors] = await db.batch([
    db
      .insert(products)
      .values(productRows)
      .onConflictDoNothing()
      .returning({ id: products.id }),
    db
      .insert(productColors)
      .values(colorRows)
      .onConflictDoNothing()
      .returning({ id: productColors.id }),
  ]);
  console.log(`Added ${addedProducts.length} products and ${addedColors.length} colors.`);
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
