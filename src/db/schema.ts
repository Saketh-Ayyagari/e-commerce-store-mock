import { relations, sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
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

/*
 * Better Auth's tables. It looks them up by export name (`user`, `session`,
 * `account`, `verification`) and by property name, so don't rename either.
 */

/** One row per customer. */
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** One row per signed-in browser. */
export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    token: text("token").notNull().unique(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("session_user_id_idx").on(table.userId)],
);

/** One row per way a customer can sign in. Email sign-in keeps its password hash here. */
export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    // A hash, never the password itself.
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("account_user_id_idx").on(table.userId)],
);

/** Short-lived tokens, such as those for verifying an email or resetting a password. */
export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);
