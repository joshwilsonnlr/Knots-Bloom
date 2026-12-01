import { createFileRoute } from "@tanstack/react-router";
import { ProductCard, Shell } from "@/components/site";
import { collections, products } from "@/data/catalog";

const cats = ["flowers", "bags", "accessories", "gifts"] as const;
type Cat = (typeof cats)[number];

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): { cat?: Cat } => {
    const cat = search.cat;
    return { cat: cats.includes(cat as Cat) ? (cat as Cat) : undefined };
  },
  component: Shop,
});

function Shop() {
  const { cat } = Route.useSearch();
  const list = cat ? products.filter((p) => p.category === cat) : products;
  const title = collections.find((c) => c.slug === cat)?.name ?? "The shop";

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="display text-5xl">{title}</h1>
        <p className="mt-2 max-w-lg text-muted">Every card is a crochet piece. Prices are studio samples until the real catalog is confirmed.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Filter search={{}} active={!cat} label="All" />
          {collections.map((c) => (
            <Filter key={c.slug} search={{ cat: c.slug }} active={cat === c.slug} label={c.name} />
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProductCard key={p.slug} slug={p.slug} name={p.name} price={p.price} image={p.images[0].src} alt={p.images[0].alt} badge={p.badge} />
          ))}
        </div>
      </div>
    </Shell>
  );
}

function Filter({ search, active, label }: { search: { cat?: Cat }; active: boolean; label: string }) {
  return (
    <a
      href={search.cat ? `/shop?cat=${search.cat}` : "/shop"}
      className={`inline-flex h-10 items-center rounded-full px-4 text-sm ${active ? "bg-ink text-surface" : "bg-surface text-ink border border-line"}`}
    >
      {label}
    </a>
  );
}
