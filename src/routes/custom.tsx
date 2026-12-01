import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/site";

export const Route = createFileRoute("/custom")({ component: Custom });

function Custom() {
  const [sent, setSent] = useState(false);

  return (
    <Shell>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2">
        <div>
          <h1 className="display text-5xl">Custom orders</h1>
          <p className="mt-3 text-muted">
            Tell us the piece, the colors, and when you need it. Palette stays close to cream, blush, and sage unless you ask otherwise.
          </p>
          <img src="/images/products/gifts/crochet-gift-collection.jpg" alt="Crochet gift set with yarn and a small daisy" className="mt-6 aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
        {sent ? (
          <p className="rounded-3xl bg-surface p-8">Saved on this device. A real inbox can be wired later — nothing was emailed.</p>
        ) : (
          <form
            className="space-y-4 rounded-3xl bg-surface p-6"
            onSubmit={(e) => {
              e.preventDefault();
              const data = Object.fromEntries(new FormData(e.currentTarget).entries());
              const prev = JSON.parse(localStorage.getItem("knots-bloom-custom") || "[]");
              localStorage.setItem("knots-bloom-custom", JSON.stringify([...prev, data]));
              setSent(true);
            }}
          >
            <Field name="name" label="Name" />
            <Field name="email" label="Email" type="email" />
            <label className="block text-sm">
              Piece
              <select name="piece" className="mt-1 h-12 w-full rounded-xl border border-line bg-bg px-3">
                <option>Flower bouquet</option>
                <option>Single stem</option>
                <option>Bag</option>
                <option>Accessory</option>
                <option>Gift set</option>
              </select>
            </label>
            <label className="block text-sm">
              Notes
              <textarea name="notes" required rows={4} className="mt-1 w-full rounded-xl border border-line bg-bg p-3" placeholder="Colors, size, date" />
            </label>
            <button type="submit" className="h-12 rounded-full bg-ink px-6 text-surface">Send the request</button>
          </form>
        )}
      </div>
    </Shell>
  );
}

function Field({ name, label, type = "text" }: { name: string; label: string; type?: string }) {
  return (
    <label className="block text-sm">
      {label}
      <input name={name} type={type} required className="mt-1 h-12 w-full rounded-xl border border-line bg-bg px-3" />
    </label>
  );
}
