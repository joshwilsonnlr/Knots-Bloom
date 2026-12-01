import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/site";
import { gallery } from "@/data/catalog";

export const Route = createFileRoute("/gallery")({ component: Gallery });

function Gallery() {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="display text-5xl">Gallery</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Instagram at @knotbloom58 is login-walled, so these frames are crochet stand-ins, not the shop’s posted photos. Drop the real exports into public/images/instagram and list them in src/data/catalog.ts.
        </p>
        <div className="mt-8 columns-2 gap-3 md:columns-3">
          {gallery.map((g) => (
            <img key={g.src} src={g.src} alt={g.alt} loading="lazy" className="mb-3 w-full break-inside-avoid rounded-2xl object-cover" />
          ))}
        </div>
      </div>
    </Shell>
  );
}
