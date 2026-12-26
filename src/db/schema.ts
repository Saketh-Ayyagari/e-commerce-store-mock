import { relations, sql } from "drizzle-orm";
import {
  check,
  integer,
  numeric,
  pgEnum,
  pgTable,
  primaryKey,
  text,
} from "drizzle-orm/pg-core";

export const audienceEnum = pgEnum("audience", ["men", "women", "unisex", "child"]);

/** One row per shoe model. */
export const products = pgTable(
  "products",
  {
    // Also used in URLs and image names, so it must never change.
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    audience: audienceEnum("audience").notNull(),
    // What the customer pays now, in US dollars.
    price: numeric("price", { precision: 10, scale: 2, mode: "number" }).notNull(),
    // The price before the offer. Null when the shoe isn't on offer.
    originalPrice: numeric("original_price", {
      precision: 10,
      scale: 2,
      mode: "number",
    }),
  },
  (table) => [
    check("products_price_positive", sql`${table.price} > 0`),
    check(
      "products_original_price_higher",
      sql`${table.originalPrice} > ${table.price}`,
    ),
  ],
);

/** One row per color of a shoe. */
export const productColors = pgTable(
  "product_colors",
  {
    productId: text("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    // Unique within a shoe only: several shoes come in "navy".
    id: text("id").notNull(),
    name: text("name").notNull(),
    // The basic color used by the Color filter, such as "Blue".
    family: text("family").notNull(),
    // Pairs in stock.
    quantity: integer("quantity").notNull(),
    // Path under public/, such as "/products/tempo-navy.svg".
    image: text("image").notNull(),
    // Unique, so two colors can't share a URL.
    slug: text("slug")
      .notNull()
      .generatedAlwaysAs(sql`product_id || '-' || id`)
      .unique(),
  },
  (table) => [
    primaryKey({ columns: [table.productId, table.id] }),
    check("product_colors_quantity_not_negative", sql`${table.quantity} >= 0`),
  ],
);

export const productsRelations = relations(products, ({ many }) => ({
  colors: many(productColors),
}));

export const productColorsRelations = relations(productColors, ({ one }) => ({
  product: one(products, {
    fields: [productColors.productId],
    references: [products.id],
  }),
}));
