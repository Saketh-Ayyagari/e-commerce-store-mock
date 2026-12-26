import Image from "next/image";
import Link from "next/link";
import { FeaturedCarousel } from "@/components/featured-carousel";
import { PageTransition } from "@/components/page-transition";
import { getProducts } from "@/db/queries";

const CATEGORY_TILES = [
  { href: "/shop/women", label: "Women", image: "/products/drift-mauve.svg" },
  { href: "/shop/men", label: "Men", image: "/products/ridge-moss.svg" },
  { href: "/shop/kids", label: "Kids", image: "/products/tempo-jr-coral.svg" },
];

export default async function Home() {
  const products = await getProducts();

  return (
    <PageTransition>
      {/* LAYOUT - NB keeps its hero and tiles inside the centered column, with
          white margins on wide screens. */}
      <div className="page-container">
        {/* HERO - one static image, where NB uses moving media. Seasonal: swap back
            to /hero.jpg after the holidays. */}
        <section className="relative bg-topbar md:flex md:min-h-[min(70vh,44rem)] md:items-end">
          {/* On phones the image sits above the text; on wider screens it fills
              the banner behind it. */}
          <div className="relative h-80 md:absolute md:inset-0 md:h-auto">
            <Image
              src="/hero-holiday.svg"
              alt="Running shoes sitting on and inside wrapped gift boxes in light snow"
              fill
              preload
              sizes="(min-width: 1536px) 1504px, 100vw"
              className="object-cover object-[75%_50%]"
            />
            {/* Darkens the left side so the text over it stays readable. */}
            <div className="absolute inset-0 hidden bg-linear-to-r from-black/70 via-black/55 via-35% to-transparent to-60% md:block" />
          </div>
          <div className="relative p-6 text-canvas md:p-12">
            {/* FONT - campaign headlines use the serif, as on NB. */}
            <h1 className="max-w-xl font-serif text-display">Gifts that go the distance</h1>
            <p className="mt-2 mb-6 max-w-md text-base text-balance">
              Holiday picks for every runner, walker and wanderer on your list.
            </p>
            <Link href="/shop/all" className="btn btn-light">
              Shop all shoes
            </Link>
          </div>
        </section>

        {/* LAYOUT - three softly tinted tiles directly under the hero, a few pixels
            apart, with small centered serif labels below. */}
        <nav aria-label="Shop by category" className="mt-tile grid grid-cols-3 gap-tile">
          {CATEGORY_TILES.map(({ href, label, image }) => (
            <Link key={href} href={href} className="group text-center">
              <span className="block bg-linear-to-br from-tile to-mist">
                <Image
                  src={image}
                  alt=""
                  width={800}
                  height={800}
                  className="aspect-[3/2] w-full object-cover"
                />
              </span>
              <span className="mt-4 inline-block font-serif text-xl group-hover:underline">
                {label}
              </span>
            </Link>
          ))}
        </nav>

        {/* SPACING - a wide white gap before each new section. */}
        <section className="mt-section">
          {/* FONT - section headings are small, centered and semibold. */}
          <h2 className="text-center text-heading font-semibold">Featured shoes</h2>
          <FeaturedCarousel products={products} />
        </section>
      </div>
    </PageTransition>
  );
}
