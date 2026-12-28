# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev                          # dev server at http://localhost:3000
npm run build                        # production build
npm run lint                         # ESLint
npx next typegen && npx tsc --noEmit # type check; typegen creates global route types such as LayoutProps

npx drizzle-kit generate             # create SQL migrations in ./drizzle from src/db/schema.ts
npx drizzle-kit migrate              # apply migrations to DATABASE_URL
npm run db:seed                      # add the sample products; skips rows that already exist
```

No test runner is configured.

## Status

E-commerce app at an early stage. The storefront UI works, with illustrated images in `public/products`. Products come from the Neon database: `getProducts()` in `src/db/queries.ts` is a Drizzle query cached with `cacheLife("hours")` and the tag `products`, so direct database edits can take an hour or more to appear, and `npm run build` needs `DATABASE_URL`. `src/db/sample-data.ts` is only used by the seed script. Pages read products only through `getProducts()`, which returns everything from A to Z, and pass them to client components as props. The bag is stored in the browser's localStorage (`src/lib/bag.ts`), and customers can sign in with an email and password through Better Auth. Accounts are optional: guests can use every page.

For every change to a file (or database) you make, be sure to mention and explain what changed.

## Architecture

Next.js 16 App Router, React 19, Tailwind 4, Drizzle ORM on Neon Postgres. `@/*` maps to `src/*`.

### Caching and rendering

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, which changes how routes must be written:

- Data fetching is dynamic by default. Opt in to caching with `use cache`, plus `cacheLife` and `cacheTag`.
- Uncached reads and runtime APIs (`cookies()`, `headers()`, `searchParams`) belong inside `<Suspense>`, or they trigger blocking-route errors.
- Don't use the older route segment configs (`dynamic`, `revalidate`, `fetchCache`, `dynamicParams`, `runtime`). Their replacements are in `node_modules/next/dist/docs/app/guides/migrating-to-cache-components.md`.
- Recently visited routes stay mounted but hidden during client navigation, so component state persists when users navigate back.

### Database

- `src/db/index.ts` exports `db` and throws on import if `DATABASE_URL` is unset. Import it only from server code.
- It uses the `neon-http` driver, which doesn't support interactive transactions (`db.transaction()`). Use `db.batch()`, or switch to the `neon-serverless` driver if a flow such as checkout needs them.
- `drizzle.config.ts` loads `.env.local` explicitly, so put `DATABASE_URL` there rather than in `.env`.

#### Tables

Defined in `src/db/schema.ts`.

`products`
- `id`: `text`, primary key
- `name`: `text`, not null
- `description`: `text`, not null
- `audience`: enum (`men`, `women`, `unisex`, `child`), not null
- `price`: `numeric(10,2)`, not null
- `original_price`: `numeric(10,2)`, nullable

`product_colors`
- `product_id`: `text`, not null, foreign key to `products.id`
- `id`: `text`, not null
- `name`: `text`, not null
- `family`: `text`, not null
- `quantity`: `integer`, not null
- `image`: `text`, not null
- `slug`: `text`, generated as `{product_id}-{id}`, unique

Relationship: one product has many colors, and each color belongs to one product. `product_colors.product_id` references `products.id` with `ON DELETE CASCADE`. The primary key of `product_colors` is (`product_id`, `id`), because a color `id` is only unique within its product.

`user`, `session`, `account` and `verification` belong to Better Auth, which finds them by export and property name, so don't rename those. `session.user_id` and `account.user_id` reference `user.id` with `ON DELETE CASCADE`.

### Authentication

- `src/lib/auth.ts` configures Better Auth on the same Neon database, and `src/app/api/auth/[...all]/route.ts` serves it. It needs `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` in `.env.local`.
- On the server, call `getCurrentUser()` from `src/lib/session.ts` inside `<Suspense>`. It returns null for guests and never redirects.
- In client components, use `authClient` from `src/lib/auth-client.ts`, then `router.refresh()` so server components see the change.
- `/account` shows the sign-in form to guests and account details to signed-in customers.

### Styling

Tailwind runs through the `@tailwindcss/turbopack` loader rule in `next.config.ts`; there is no PostCSS config. There is also no `tailwind.config` file: the design system (tokens under `@theme`, plus the `btn-*`, `chip` and `page-container` utilities) lives in `src/app/globals.css`. It is modelled on New Balance's storefront and is light-only.

Wrap every page's content in `PageTransition` (`src/components/page-transition.tsx`) so it takes part in the fade between pages. It must be in `page.tsx`, not a layout.

Each product colorway has its own URL, `/product/{product.id}-{color.id}`, and its own image, whose path under `public/` is stored in `product_colors.image`.
