import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = { slug: string; qty: number };

type CartState = {
  lines: CartLine[];
  open: boolean;
  add: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  setOpen: (open: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      add: (slug) =>
        set((s) => {
          const found = s.lines.find((l) => l.slug === slug);
          const lines = found
            ? s.lines.map((l) => (l.slug === slug ? { ...l, qty: l.qty + 1 } : l))
            : [...s.lines, { slug, qty: 1 }];
          return { lines, open: true };
        }),
      setQty: (slug, qty) =>
        set((s) => ({
          lines: qty < 1 ? s.lines.filter((l) => l.slug !== slug) : s.lines.map((l) => (l.slug === slug ? { ...l, qty } : l)),
        })),
      remove: (slug) => set((s) => ({ lines: s.lines.filter((l) => l.slug !== slug) })),
      setOpen: (open) => set({ open }),
    }),
    { name: "knots-bloom-cart", partialize: (s) => ({ lines: s.lines }) },
  ),
);
