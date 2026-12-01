export type Product = {
  slug: string;
  name: string;
  price: number;
  category: "flowers" | "bags" | "accessories" | "gifts";
  badge?: "Best seller" | "New";
  blurb: string;
  details: string[];
  images: { src: string; alt: string }[];
  /** Studio stand-in until the owner drops the matching Instagram photo in. */
  placeholder: true;
};

export const products: Product[] = [
  {
    slug: "blush-rose-bouquet",
    name: "Blush Rose Bouquet",
    price: 68,
    category: "flowers",
    badge: "Best seller",
    blurb: "A gathered bunch of crochet roses in cream and dusty blush, finished with sage leaves.",
    details: ["Cotton yarn", "About 9 inches across", "Stem-free, sits in a vessel or box"],
    images: [
      { src: "/images/homepage/handmade-crochet-flower-bouquet.jpg", alt: "Handmade crochet rose bouquet in cream and blush on linen" },
      { src: "/images/products/flowers/blush-crochet-rose.jpg", alt: "Close-up of a single dusty blush crochet rose" },
      { src: "/images/collections/crochet-flowers-still-life.jpg", alt: "Several handmade crochet flowers arranged on a warm table" },
    ],
    placeholder: true,
  },
  {
    slug: "butter-daisy-cluster",
    name: "Butter Daisy Cluster",
    price: 42,
    category: "flowers",
    badge: "New",
    blurb: "A low cluster of cream and butter-yellow daisies, meant for a windowsill or a gift tray.",
    details: ["Cotton yarn", "Five stems, wired so they hold a curve", "Palette: cream, butter, sage"],
    images: [
      { src: "/images/products/flowers/crochet-daisies.jpg", alt: "Cluster of handmade crochet daisies on linen" },
      { src: "/images/blog/crochet-stitch-closeup.jpg", alt: "Close-up of cream yarn and a crochet hook forming a petal" },
    ],
    placeholder: true,
  },
  {
    slug: "single-blush-rose",
    name: "Single Blush Rose",
    price: 18,
    category: "flowers",
    blurb: "One dusty-blush rose, tight petals, sold on its own or added to a custom bunch.",
    details: ["Cotton yarn", "Sits on a dish or pins to a gift"],
    images: [
      { src: "/images/products/flowers/blush-crochet-rose.jpg", alt: "Single handmade crochet rose in dusty blush" },
      { src: "/images/blog/crochet-stitch-closeup.jpg", alt: "Crochet stitch texture in cream cotton yarn" },
    ],
    placeholder: true,
  },
  {
    slug: "oatmeal-handbag",
    name: "Oatmeal Handbag",
    price: 96,
    category: "bags",
    badge: "Best seller",
    blurb: "A small structured handbag in warm oatmeal yarn, with a short strap and a soft square body.",
    details: ["Worsted cotton", "Lined feel from a dense stitch", "Strap about 10 inches"],
    images: [
      { src: "/images/products/bags/crochet-handbag.jpg", alt: "Oatmeal crochet handbag on a cream marble surface" },
      { src: "/images/products/bags/sage-crochet-tote.jpg", alt: "Sage crochet tote shown as a related shape" },
    ],
    placeholder: true,
  },
  {
    slug: "sage-market-tote",
    name: "Sage Market Tote",
    price: 84,
    category: "bags",
    badge: "New",
    blurb: "An upright sage tote with a firm base, made to carry a book, a market bunch, or nothing at all.",
    details: ["Cotton yarn", "Open top", "Sits on its own"],
    images: [
      { src: "/images/products/bags/sage-crochet-tote.jpg", alt: "Sage green handmade crochet tote against a cream wall" },
      { src: "/images/products/bags/crochet-handbag.jpg", alt: "Small oatmeal crochet handbag" },
    ],
    placeholder: true,
  },
  {
    slug: "linen-hair-set",
    name: "Linen Hair Set",
    price: 28,
    category: "accessories",
    badge: "Best seller",
    blurb: "A blush scrunchie and a cream headband, both in a soft stitch that shows the yarn.",
    details: ["Cotton yarn", "Two pieces", "Gentle elastic"],
    images: [
      { src: "/images/products/accessories/handmade-crochet-accessories.jpg", alt: "Blush crochet scrunchie and cream headband on linen" },
      { src: "/images/products/accessories/crochet-daisy-charms.jpg", alt: "Tiny crochet daisy charms" },
    ],
    placeholder: true,
  },
  {
    slug: "daisy-charms",
    name: "Daisy Charms",
    price: 16,
    category: "accessories",
    badge: "New",
    blurb: "A pair of tiny daisy charms in cream and sage, sized for a bag, a key, or a gift tag.",
    details: ["Cotton yarn", "Sold as a pair", "About 1.5 inches"],
    images: [
      { src: "/images/products/accessories/crochet-daisy-charms.jpg", alt: "Handmade crochet daisy keychain charms on beige linen" },
    ],
    placeholder: true,
  },
  {
    slug: "keepsake-gift-set",
    name: "Keepsake Gift Set",
    price: 54,
    category: "gifts",
    badge: "Best seller",
    blurb: "A tiny crochet daisy, a blush skein, and a cream box tied in twine — ready to hand over.",
    details: ["Includes one small flower", "Tissue and twine", "Note card left blank"],
    images: [
      { src: "/images/products/gifts/crochet-gift-collection.jpg", alt: "Handmade crochet gift set with yarn, daisy, and a cream box" },
      { src: "/images/homepage/handmade-crochet-flower-bouquet.jpg", alt: "Crochet flower bouquet styled as a gift" },
    ],
    placeholder: true,
  },
];

export const collections = [
  {
    slug: "flowers",
    name: "Flowers",
    line: "Bouquets and single stems that last.",
    image: "/images/collections/crochet-flowers-still-life.jpg",
    alt: "Handmade crochet flowers in blush, cream, and sage",
  },
  {
    slug: "bags",
    name: "Bags",
    line: "Small handbags and market totes.",
    image: "/images/products/bags/sage-crochet-tote.jpg",
    alt: "Sage handmade crochet tote",
  },
  {
    slug: "accessories",
    name: "Accessories",
    line: "Hair pieces and tiny charms.",
    image: "/images/products/accessories/handmade-crochet-accessories.jpg",
    alt: "Handmade crochet hair accessories",
  },
  {
    slug: "gifts",
    name: "Gifts",
    line: "Wrapped and ready to give.",
    image: "/images/products/gifts/crochet-gift-collection.jpg",
    alt: "Crochet gift collection with yarn and a small box",
  },
] as const;

export function money(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

export function productBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  alt: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "how-a-bouquet-is-built",
    title: "How a bouquet is built",
    date: "November 12, 2026",
    excerpt: "Roses first, leaves last. A short look at the order a handmade bunch actually takes.",
    image: "/images/homepage/handmade-crochet-flower-bouquet.jpg",
    alt: "Finished handmade crochet flower bouquet",
    body: [
      "A Knots & Bloom bouquet starts as separate flowers. Each rose is worked from the center out so the petal layers sit tight, then the leaves are added only after the flowers agree with each other.",
      "Color stays inside a narrow range: cream, blush, sage, and a little butter. That is what keeps a bunch looking like one piece instead of a sample card.",
      "When your own product photos are ready, this article image swaps in the catalog file — nothing else on the page has to change.",
    ],
  },
  {
    slug: "yarn-that-holds-a-bag",
    title: "Yarn that holds a bag",
    date: "October 28, 2026",
    excerpt: "Why the totes use a firmer cotton, and what that does to the stitch.",
    image: "/images/blog/crochet-stitch-closeup.jpg",
    alt: "Close-up of cotton yarn and a crochet hook",
    body: [
      "Bags need a yarn that keeps its shape after it leaves the hook. A soft acrylic slumps. The totes and the oatmeal handbag use a cotton that shows every stitch and still stands up on a table.",
      "The close-up on this page is the texture we design around: visible loops, warm light, no busy backdrop.",
    ],
  },
  {
    slug: "wrapping-a-handmade-gift",
    title: "Wrapping a handmade gift",
    date: "October 4, 2026",
    excerpt: "Tissue, twine, and one small flower. That is the whole wrapping.",
    image: "/images/products/gifts/crochet-gift-collection.jpg",
    alt: "Crochet gift with tissue, twine, yarn, and a tiny daisy",
    body: [
      "Gifts from the studio stay quiet. Cream tissue, a thin tie, and sometimes a single daisy tucked under the knot. The piece should still be the thing you notice.",
      "Custom orders can follow the same wrap, or leave the piece unwrapped if it is going straight into a vase.",
    ],
  },
];

export const gallery = [
  { src: "/images/homepage/handmade-crochet-flower-bouquet.jpg", alt: "Crochet rose bouquet stand-in" },
  { src: "/images/collections/crochet-flowers-still-life.jpg", alt: "Crochet flowers still life stand-in" },
  { src: "/images/products/bags/crochet-handbag.jpg", alt: "Oatmeal crochet handbag stand-in" },
  { src: "/images/products/bags/sage-crochet-tote.jpg", alt: "Sage crochet tote stand-in" },
  { src: "/images/products/accessories/handmade-crochet-accessories.jpg", alt: "Crochet hair accessories stand-in" },
  { src: "/images/products/flowers/crochet-daisies.jpg", alt: "Crochet daisies stand-in" },
  { src: "/images/products/gifts/crochet-gift-collection.jpg", alt: "Crochet gift set stand-in" },
  { src: "/images/products/accessories/crochet-daisy-charms.jpg", alt: "Crochet daisy charms stand-in" },
  { src: "/images/products/flowers/blush-crochet-rose.jpg", alt: "Blush crochet rose stand-in" },
];
