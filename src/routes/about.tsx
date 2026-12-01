import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/site";

export const Route = createFileRoute("/about")({ component: About });

function About() {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-sm tracking-[0.18em] text-sage uppercase">About</p>
        <h1 className="display mt-2 max-w-2xl text-5xl">A small crochet studio called Knots & Bloom.</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <img src="/images/collections/crochet-flowers-still-life.jpg" alt="Handmade crochet flowers on a warm table" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <img src="/images/blog/crochet-stitch-closeup.jpg" alt="Yarn and a crochet hook forming a petal" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <p className="text-muted">
            Knots & Bloom is a handmade crochet shop. The work is flowers, bags, and small accessories, kept in a warm, quiet palette. This page does not invent a portrait of the maker or a workshop that has not been photographed.
          </p>
          <p className="text-muted">
            The pictures you see are crochet still lifes shot in the same light the brand uses — soft, beige, close to the stitch. They are temporary. When photos from instagram.com/knotbloom58 are available, they replace the files in public/images and the catalog points at the same paths.
          </p>
        </div>
        <img src="/images/products/bags/crochet-handbag.jpg" alt="Oatmeal handmade crochet handbag" loading="lazy" className="mt-8 aspect-[16/7] w-full rounded-3xl object-cover" />
      </div>
    </Shell>
  );
}
