import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site";
import { posts } from "@/data/catalog";

export const Route = createFileRoute("/journal")({ component: Journal });

function Journal() {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="display text-5xl">Journal</h1>
        <p className="mt-2 text-muted">Notes on flowers, yarn, and wrapping — each with a crochet photograph.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} to="/journal/$slug" params={{ slug: post.slug }} className="group">
              <img src={post.image} alt={post.alt} loading="lazy" className="aspect-[3/2] w-full rounded-2xl object-cover transition duration-300 group-hover:scale-[1.02]" />
              <p className="mt-3 text-xs tracking-wide text-muted">{post.date}</p>
              <h2 className="display mt-1 text-2xl">{post.title}</h2>
              <p className="mt-1 text-sm text-muted">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}
