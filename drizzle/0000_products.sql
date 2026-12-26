--> SQL Queries that create each table in the PostgreSQL database in Neon.
CREATE TYPE "public"."audience" AS ENUM('men', 'women', 'unisex', 'child');--> statement-breakpoint
CREATE TABLE "product_colors" (
	"product_id" text NOT NULL,
	"id" text NOT NULL,
	"name" text NOT NULL,
	"family" text NOT NULL,
	"quantity" integer NOT NULL,
	"image" text NOT NULL,
	"slug" text GENERATED ALWAYS AS (product_id || '-' || id) STORED NOT NULL,
	CONSTRAINT "product_colors_product_id_id_pk" PRIMARY KEY("product_id","id"),
	CONSTRAINT "product_colors_slug_unique" UNIQUE("slug"),
	CONSTRAINT "product_colors_quantity_not_negative" CHECK ("product_colors"."quantity" >= 0)
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"audience" "audience" NOT NULL,
	"price" numeric(10, 2) NOT NULL,
	"original_price" numeric(10, 2),
	CONSTRAINT "products_price_positive" CHECK ("products"."price" > 0),
	CONSTRAINT "products_original_price_higher" CHECK ("products"."original_price" > "products"."price")
);
--> statement-breakpoint
ALTER TABLE "product_colors" ADD CONSTRAINT "product_colors_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;