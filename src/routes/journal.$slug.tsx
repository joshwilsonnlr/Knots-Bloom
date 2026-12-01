import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Shell } from "@/components/site";
import { posts } from "@/data/catalog";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  component: PostPage,
  notFoundComponent: () => (
    <Shell>
      <div className="px-5 py-20">That note isn’t here. <Link to="/journal" className="underline">Journal</Link></div>
    </Shell>
  ),
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-5 py-12">
        <p className="text-sm text-muted">{post.date}</p>
        <h1 className="display mt-2 text-5xl">{post.title}</h1>
        <img src={post.image} alt={post.alt} className="mt-6 aspect-[3/2] w-full rounded-3xl object-cover" />
        <div className="mt-6 space-y-4 text-muted">
          {post.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </article>
    </Shell>
  );
}
