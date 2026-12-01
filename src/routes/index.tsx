import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, ProductCard } from "@/components/site";
import { collections, products } from "@/data/catalog";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const best = products.filter((p) => p.badge === "Best seller");
  const fresh = products.filter((p) => p.badge === "New");

  return (
    <Shell>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2 md:py-16">
        <div>
          <p className="text-sm tracking-[0.18em] text-sage uppercase">Handmade crochet</p>
          <h1 className="display mt-3 text-5xl text-ink md:text-6xl">Flowers that stay. Bags you carry.</h1>
          <p className="mt-4 max-w-md text-muted">
            Knots & Bloom makes small crochet pieces — bouquets, totes, and gifts — in cream, blush, and sage.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/shop" className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-surface">
              Shop the pieces
            </Link>
            <Link to="/custom" className="inline-flex h-12 items-center rounded-full border border-line bg-surface px-6">
              Order something custom
            </Link>
          </div>
        </div>
        <img
          src="/images/homepage/handmade-crochet-flower-bouquet.jpg"
          alt="Handmade crochet flower bouquet in cream and blush"
          className="aspect-[3/2] w-full rounded-3xl object-cover"
        />
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((c) => (
            <Link key={c.slug} to="/shop" search={{ cat: c.slug }} className="group relative overflow-hidden rounded-2xl">
              <img src={c.image} alt={c.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
              <div className="absolute bottom-0 p-4 text-surface">
                <p className="display text-2xl">{c.name}</p>
                <p className="text-sm text-surface/90">{c.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="display text-4xl">Best sellers</h2>
          <Link to="/shop" className="text-sm text-muted underline">All pieces</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {best.map((p) => (
            <ProductCard key={p.slug} slug={p.slug} name={p.name} price={p.price} image={p.images[0].src} alt={p.images[0].alt} badge={p.badge} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-2">
        <img src="/images/blog/crochet-stitch-closeup.jpg" alt="Close-up of a crochet hook working a cream petal" loading="lazy" className="aspect-[3/2] w-full rounded-3xl object-cover" />
        <div>
          <p className="text-sm tracking-[0.18em] text-sage uppercase">The studio</p>
          <h2 className="display mt-2 text-4xl">Stitch by stitch, in a quiet palette.</h2>
          <p className="mt-3 text-muted">
            Every piece is crocheted by hand. The photographs on this site are studio stand-ins in the brand’s light — cream, blush, sage — until the real photos from @knotbloom58 are dropped into the image folders.
          </p>
          <Link to="/about" className="mt-4 inline-block text-sm underline">Read the story</Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="display mb-6 text-4xl">New arrivals</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {fresh.map((p) => (
            <ProductCard key={p.slug} slug={p.slug} name={p.name} price={p.price} image={p.images[0].src} alt={p.images[0].alt} badge={p.badge} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-4">
        <div className="relative overflow-hidden rounded-3xl">
          <img src="/images/banners/promo-flowers.jpg" alt="Handmade crochet flowers arranged on a warm table" className="h-72 w-full object-cover md:h-96" />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/60 to-ink/10 p-8 text-surface">
            <h2 className="display text-4xl">A bunch for someone who keeps things.</h2>
            <Link to="/shop" search={{ cat: "flowers" }} className="mt-4 inline-flex h-11 w-fit items-center rounded-full bg-surface px-5 text-ink">
              See the flowers
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
