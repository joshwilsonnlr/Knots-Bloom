import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/site";
import { money, productBySlug, products } from "@/data/catalog";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/shop/$slug")({
  component: ProductPage,
  loader: ({ params }) => {
    const product = productBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  notFoundComponent: () => (
    <Shell>
      <div className="mx-auto max-w-6xl px-5 py-20">
        <p>That piece isn’t in the catalog.</p>
        <Link to="/shop" className="mt-4 inline-block underline">Back to the shop</Link>
      </div>
    </Shell>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [i, setI] = useState(0);
  const add = useCart((s) => s.add);
  const photo = product.images[i] ?? product.images[0];
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <Shell>
      <article className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-2">
        <div>
          <img src={photo.src} alt={photo.alt} className="aspect-square w-full rounded-3xl object-cover" />
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((img, idx) => (
                <button key={img.src} type="button" onClick={() => setI(idx)} className={`overflow-hidden rounded-xl border ${idx === i ? "border-ink" : "border-transparent"}`}>
                  <img src={img.src} alt="" className="h-16 w-16 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          {product.badge && <p className="text-sm tracking-[0.16em] text-sage uppercase">{product.badge}</p>}
          <h1 className="display mt-2 text-5xl">{product.name}</h1>
          <p className="mt-3 text-xl">{money(product.price)}</p>
          <p className="mt-4 text-muted">{product.blurb}</p>
          <ul className="mt-4 space-y-1 text-sm">
            {product.details.map((d) => (
              <li key={d}>· {d}</li>
            ))}
          </ul>
          <button type="button" onClick={() => add(product.slug)} className="mt-6 h-12 rounded-full bg-ink px-8 text-surface">
            Add to bag
          </button>
          <p className="mt-4 text-sm text-muted">
            Photo is a studio stand-in (`placeholder` in the catalog). Replace the files under public/images to show the real @knotbloom58 piece.
          </p>
          {related.length > 0 && (
            <div className="mt-10">
              <p className="text-sm text-muted">More in this collection</p>
              <div className="mt-3 flex gap-3">
                {related.map((p) => (
                  <Link key={p.slug} to="/shop/$slug" params={{ slug: p.slug }} className="w-24">
                    <img src={p.images[0].src} alt={p.images[0].alt} className="aspect-square w-full rounded-xl object-cover" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </Shell>
  );
}
