import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { money, productBySlug } from "@/data/catalog";
import { useCart } from "@/lib/cart";

const links = [
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/journal", label: "Journal" },
  { to: "/custom", label: "Custom" },
  { to: "/gallery", label: "Gallery" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const setCart = useCart((s) => s.setOpen);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-3" aria-label="Knots & Bloom home">
          <img
            src="/images/logo/knot-and-bloom-logo.jpg"
            alt="Knot & Bloom crochet art logo"
            className="h-14 w-14 rounded-full object-cover"
          />
          <span className="display hidden text-2xl text-ink sm:inline">Knots & Bloom</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm tracking-wide text-muted md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-ink" activeProps={{ className: "text-ink" }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open bag"
            onClick={() => setCart(true)}
            className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-sand"
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-blush px-1 text-[10px] text-surface">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-line px-5 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="py-3 text-ink" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
      <CartDrawer />
    </header>
  );
}

function CartDrawer() {
  const { lines, open, setOpen, setQty, remove } = useCart();
  const detailed = lines
    .map((l) => ({ ...l, product: productBySlug(l.slug) }))
    .filter((l) => l.product);
  const total = detailed.reduce((n, l) => n + l.product!.price * l.qty, 0);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Close bag" className="absolute inset-0 bg-ink/30" onClick={() => setOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-surface shadow-xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="display text-2xl">Your bag</p>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid h-11 w-11 place-items-center">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-auto px-5 py-4">
          {detailed.length === 0 && <p className="text-muted">Nothing here yet. The shop is full of flowers.</p>}
          <ul className="space-y-4">
            {detailed.map((l) => (
              <li key={l.slug} className="flex gap-3">
                <img src={l.product!.images[0].src} alt="" className="h-20 w-20 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate">{l.product!.name}</p>
                  <p className="text-sm text-muted">{money(l.product!.price)}</p>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <button type="button" className="h-8 w-8 rounded-full border border-line" onClick={() => setQty(l.slug, l.qty - 1)} aria-label="Decrease">
                      −
                    </button>
                    <span>{l.qty}</span>
                    <button type="button" className="h-8 w-8 rounded-full border border-line" onClick={() => setQty(l.slug, l.qty + 1)} aria-label="Increase">
                      +
                    </button>
                    <button type="button" className="ml-auto text-muted underline" onClick={() => remove(l.slug)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-line px-5 py-4">
          <div className="mb-3 flex justify-between">
            <span>Subtotal</span>
            <span>{money(total)}</span>
          </div>
          <p className="mb-3 text-sm text-muted">Checkout is a preview. Orders are noted locally in this browser.</p>
          <button
            type="button"
            disabled={detailed.length === 0}
            onClick={() => {
              useCart.setState({ lines: [], open: false });
              alert("Request saved in this browser. Connect a shop later to take payment.");
            }}
            className="h-12 w-full rounded-full bg-ink text-surface disabled:opacity-40"
          >
            Place a request
          </button>
        </div>
      </aside>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-sand">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <img
            src="/images/logo/knot-and-bloom-logo.jpg"
            alt="Knot & Bloom crochet art logo"
            className="h-28 w-28 rounded-full object-cover"
          />
          <p className="mt-2 max-w-xs text-sm text-muted">Handmade crochet flowers, bags, and small gifts. Studio photography on this site is a stand-in until Instagram photos from @knotbloom58 are uploaded.</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 tracking-wide text-muted">Visit</p>
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="hover:text-blush-deep">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="text-sm text-muted">
          <p className="mb-2 tracking-wide">Instagram</p>
          <a className="text-ink underline" href="https://www.instagram.com/knotbloom58/" target="_blank" rel="noreferrer">
            @knotbloom58
          </a>
          <p className="mt-4">Photos live in <span className="text-ink">public/images</span> and are wired from <span className="text-ink">src/data/catalog.ts</span>. Swap a file, keep the path, and the page updates.</p>
        </div>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

export function ProductCard({
  slug,
  name,
  price,
  image,
  alt,
  badge,
}: {
  slug: string;
  name: string;
  price: number;
  image: string;
  alt: string;
  badge?: string;
}) {
  return (
    <Link to="/shop/$slug" params={{ slug }} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-sand">
        <img src={image} alt={alt} loading="lazy" className="aspect-square w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
        {badge && <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 text-xs tracking-wide">{badge}</span>}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p>{name}</p>
        <p className="text-sm text-muted">{money(price)}</p>
      </div>
    </Link>
  );
}
