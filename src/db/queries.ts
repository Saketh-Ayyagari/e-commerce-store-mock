import "server-only";
import { sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import type { Product } from "@/lib/products";
import { db } from "./index";

/**
 * Every product from A to Z, each with its colors from A to Z.
 *
 * Cached, so an edit made directly in the database can take an hour or more to
 * appear. Code that changes products should call revalidateTag("products", "max").
 */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const rows = await db.query.products.findMany({
    // lower() because Postgres can otherwise sort capitals before small letters.
    orderBy: (product) => sql`lower(${product.name})`,
    with: {
      colors: {
        columns: { id: true, name: true, family: true, quantity: true, image: true },
        orderBy: (color) => sql`lower(${color.name})`,
      },
    },
  });

  // A shoe without colors has no picture or page to link to, so it isn't shown.
  return rows.filter((product) => product.colors.length > 0);
}
