import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = "/workspace";
const products = [
  { slug: "blush-rose-bouquet", name: "Blush Rose Bouquet", price: 68, category: "flowers", badge: "Best seller", blurb: "A gathered bunch of crochet roses in cream and dusty blush, finished with sage leaves.", details: ["Cotton yarn", "About 9 inches across", "Stem-free, sits in a vessel or box"], images: [["public/images/homepage/handmade-crochet-flower-bouquet.jpg", "Handmade crochet rose bouquet in cream and blush on linen"], ["public/images/products/flowers/blush-crochet-rose.jpg", "Close-up of a single dusty blush crochet rose"], ["public/images/collections/crochet-flowers-still-life.jpg", "Several handmade crochet flowers arranged on a warm table"]] },
  { slug: "butter-daisy-cluster", name: "Butter Daisy Cluster", price: 42, category: "flowers", badge: "New", blurb: "A low cluster of cream and butter-yellow daisies, meant for a windowsill or a gift tray.", details: ["Cotton yarn", "Five stems, wired so they hold a curve"], images: [["public/images/products/flowers/crochet-daisies.jpg", "Cluster of handmade crochet daisies on linen"], ["public/images/blog/crochet-stitch-closeup.jpg", "Close-up of cream yarn and a crochet hook forming a petal"]] },
  { slug: "single-blush-rose", name: "Single Blush Rose", price: 18, category: "flowers", blurb: "One dusty-blush rose, tight petals, sold on its own or added to a custom bunch.", details: ["Cotton yarn", "Sits on a dish or pins to a gift"], images: [["public/images/products/flowers/blush-crochet-rose.jpg", "Single handmade crochet rose in dusty blush"]] },
  { slug: "oatmeal-handbag", name: "Oatmeal Handbag", price: 96, category: "bags", badge: "Best seller", blurb: "A small structured handbag in warm oatmeal yarn, with a short strap and a soft square body.", details: ["Worsted cotton", "Strap about 10 inches"], images: [["public/images/products/bags/crochet-handbag.jpg", "Oatmeal crochet handbag on a cream surface"], ["public/images/products/bags/sage-crochet-tote.jpg", "Sage crochet tote"]] },
  { slug: "sage-market-tote", name: "Sage Market Tote", price: 84, category: "bags", badge: "New", blurb: "An upright sage tote with a firm base.", details: ["Cotton yarn", "Open top"], images: [["public/images/products/bags/sage-crochet-tote.jpg", "Sage green handmade crochet tote"]] },
  { slug: "linen-hair-set", name: "Linen Hair Set", price: 28, category: "accessories", badge: "Best seller", blurb: "A blush scrunchie and a cream headband, both in a soft stitch that shows the yarn.", details: ["Cotton yarn", "Two pieces"], images: [["public/images/products/accessories/handmade-crochet-accessories.jpg", "Blush crochet scrunchie and cream headband"]] },
  { slug: "daisy-charms", name: "Daisy Charms", price: 16, category: "accessories", badge: "New", blurb: "A pair of tiny daisy charms in cream and sage.", details: ["Sold as a pair", "About 1.5 inches"], images: [["public/images/products/accessories/crochet-daisy-charms.jpg", "Handmade crochet daisy charms"]] },
  { slug: "keepsake-gift-set", name: "Keepsake Gift Set", price: 54, category: "gifts", badge: "Best seller", blurb: "A tiny crochet daisy, a blush skein, and a cream box tied in twine.", details: ["Includes one small flower", "Tissue and twine"], images: [["public/images/products/gifts/crochet-gift-collection.jpg", "Handmade crochet gift set"]] },
];
const posts = [
  { slug: "how-a-bouquet-is-built", title: "How a bouquet is built", date: "November 12, 2026", excerpt: "Roses first, leaves last.", image: "public/images/homepage/handmade-crochet-flower-bouquet.jpg", alt: "Finished handmade crochet flower bouquet", body: ["A Knots & Bloom bouquet starts as separate flowers. Each rose is worked from the center out so the petal layers sit tight, then the leaves are added only after the flowers agree with each other.", "Color stays inside a narrow range: cream, blush, sage, and a little butter."] },
  { slug: "yarn-that-holds-a-bag", title: "Yarn that holds a bag", date: "October 28, 2026", excerpt: "Why the totes use a firmer cotton.", image: "public/images/blog/crochet-stitch-closeup.jpg", alt: "Close-up of cotton yarn and a crochet hook", body: ["Bags need a yarn that keeps its shape after it leaves the hook. The totes and the oatmeal handbag use a cotton that shows every stitch and still stands up on a table."] },
  { slug: "wrapping-a-handmade-gift", title: "Wrapping a handmade gift", date: "October 4, 2026", excerpt: "Tissue, twine, and one small flower.", image: "public/images/products/gifts/crochet-gift-collection.jpg", alt: "Crochet gift with tissue and a tiny daisy", body: ["Gifts from the studio stay quiet. Cream tissue, a thin tie, and sometimes a single daisy tucked under the knot."] },
];
const cats = [
  ["flowers", "Flowers", "public/images/collections/crochet-flowers-still-life.jpg", "Handmade crochet flowers"],
  ["bags", "Bags", "public/images/products/bags/sage-crochet-tote.jpg", "Sage handmade crochet tote"],
  ["accessories", "Accessories", "public/images/products/accessories/handmade-crochet-accessories.jpg", "Handmade crochet hair accessories"],
  ["gifts", "Gifts", "public/images/products/gifts/crochet-gift-collection.jpg", "Crochet gift collection"],
];
const nav = [
  ["", "Home"],
  ["shop/", "Shop"],
  ["about/", "About"],
  ["journal/", "Journal"],
  ["custom/", "Custom"],
  ["gallery/", "Gallery"],
];
const money = (n) => `$${n}`;
function card(p) {
  return `<a class="card" href="shop/${p.slug}/"><div class="shot"><img src="${p.images[0][0]}" alt="${p.images[0][1]}" />${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div><div class="meta"><span>${p.name}</span><span class="muted">${money(p.price)}</span></div></a>`;
}
function page(file, title, here, body) {
  const links = nav.map(([href, label]) => `<a href="${href || "./"}"${here === href ? ' class="active"' : ""}>${label}</a>`).join("");
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <base href="/Knots-Bloom/" />
  <title>${title} — Knots & Bloom</title>
  <link rel="icon" href="public/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,460&family=Outfit:wght@360;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="site.css" />
</head>
<body>
  <header class="bar">
    <a class="brand" href="./"><img src="public/images/logo/knot-and-bloom-logo.jpg" alt="Knot & Bloom logo" /><span>Knots & Bloom</span></a>
    <nav>${links}</nav>
    <button id="bag-btn" type="button">Bag <b id="bag-count"></b></button>
  </header>
  <main>${body}</main>
  <footer>
    <img src="public/images/logo/knot-and-bloom-logo.jpg" alt="" />
    <div>
      <p>Handmade crochet flowers, bags, and small gifts.</p>
      <p><a href="shop/">Shop</a> · <a href="about/">About</a> · <a href="journal/">Journal</a> · <a href="custom/">Custom</a> · <a href="gallery/">Gallery</a></p>
      <a href="https://www.instagram.com/knotbloom58/" target="_blank" rel="noreferrer">@knotbloom58</a>
    </div>
  </footer>
  <aside id="drawer" hidden>
    <div class="drawer">
      <header><h2>Your bag</h2><button type="button" id="close-bag">Close</button></header>
      <div id="bag-lines"></div>
      <p class="note">Requests stay in this browser. Payment is not connected yet.</p>
    </div>
  </aside>
  <script type="module" src="site.js"></script>
</body>
</html>`;
  const dest = join(root, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
}

page("index.html", "Handmade crochet", "", `
<section class="hero">
  <div>
    <p class="eyebrow">Handmade crochet</p>
    <h1>Flowers that stay. Bags you carry.</h1>
    <p class="muted">Knots & Bloom makes small crochet pieces — bouquets, totes, and gifts — in cream, blush, and sage.</p>
    <div class="row"><a class="btn" href="shop/">Shop the pieces</a><a class="btn ghost" href="custom/">Order something custom</a></div>
  </div>
  <img src="public/images/homepage/handmade-crochet-flower-bouquet.jpg" alt="Handmade crochet flower bouquet in cream and blush" />
</section>
<section class="cols4" style="margin-top:28px">
  ${cats.map(([slug, name, img, alt]) => `<a href="shop/${slug}/"><img src="${img}" alt="${alt}" /><div class="cap"><h2>${name}</h2></div></a>`).join("")}
</section>
<h2 style="margin-top:40px">Best sellers</h2>
<div class="grid">${products.filter((p) => p.badge === "Best seller").map(card).join("")}</div>
<section class="split" style="margin-top:40px">
  <img src="public/images/blog/crochet-stitch-closeup.jpg" alt="Close-up of a crochet hook working a cream petal" />
  <div><p class="eyebrow">The studio</p><h2>Stitch by stitch, in a quiet palette.</h2><p class="muted">Photographs are studio stand-ins until the real photos from @knotbloom58 replace them.</p><a href="about/">Read the story</a></div>
</section>
<h2>New arrivals</h2>
<div class="grid">${products.filter((p) => p.badge === "New").map(card).join("")}</div>
<section class="banner"><img src="public/images/banners/promo-flowers.jpg" alt="Handmade crochet flowers on a warm table" /><div class="cap"><h2>A bunch for someone who keeps things.</h2><a class="btn ghost" href="shop/flowers/">See the flowers</a></div></section>`);

const filters = (active) => `<div class="filters row"><a class="btn ${active ? "ghost" : ""}" href="shop/">All</a>${cats.map(([slug, name]) => `<a class="btn ${active === slug ? "" : "ghost"}" href="shop/${slug}/">${name}</a>`).join("")}</div>`;
page("shop/index.html", "Shop", "shop/", `<h1>The shop</h1><p class="muted">Every card is a crochet piece.</p>${filters("")}<div class="grid">${products.map(card).join("")}</div>`);
for (const [slug, name] of cats) {
  const list = products.filter((p) => p.category === slug);
  page(`shop/${slug}/index.html`, name, "shop/", `<h1>${name}</h1>${filters(slug)}<div class="grid">${list.map(card).join("")}</div>`);
}
for (const p of products) {
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);
  page(`shop/${p.slug}/index.html`, p.name, "shop/", `<p class="muted"><a href="shop/">Shop</a> / <a href="shop/${p.category}/">${p.category}</a></p>
  <article class="product">
    <div><img src="${p.images[0][0]}" alt="${p.images[0][1]}" />${p.images.length > 1 ? `<div class="thumbs">${p.images.map(([src]) => `<img src="${src}" alt="" />`).join("")}</div>` : ""}</div>
    <div>${p.badge ? `<p class="eyebrow">${p.badge}</p>` : ""}<h1>${p.name}</h1><p>${money(p.price)}</p><p class="muted">${p.blurb}</p><ul>${p.details.map((d) => `<li>${d}</li>`).join("")}</ul><button class="btn" type="button" data-add="${p.slug}">Add to bag</button><p class="note">Photo is a studio stand-in until the real @knotbloom58 picture is uploaded.</p>${related.length ? `<p>More in this collection</p><div class="row">${related.map((r) => `<a href="shop/${r.slug}/"><img src="${r.images[0][0]}" alt="${r.images[0][1]}" style="width:88px;height:88px;object-fit:cover;border-radius:12px" /></a>`).join("")}</div>` : ""}</div>
  </article>`);
}
page("about/index.html", "About", "about/", `<p class="eyebrow">About</p><h1>A small crochet studio called Knots & Bloom.</h1>
<div class="split"><img src="public/images/collections/crochet-flowers-still-life.jpg" alt="Handmade crochet flowers on a warm table" /><img src="public/images/blog/crochet-stitch-closeup.jpg" alt="Yarn and a crochet hook forming a petal" /></div>
<div class="split"><p class="muted">Knots & Bloom is a handmade crochet shop. The work is flowers, bags, and small accessories. This page does not invent a portrait of the maker.</p><p class="muted">The pictures are crochet still lifes. When photos from Instagram are ready, they replace the files and these pages pick them up.</p></div>`);
page("journal/index.html", "Journal", "journal/", `<h1>Journal</h1><div class="grid">${posts.map((p) => `<a href="journal/${p.slug}/"><img src="${p.image}" alt="${p.alt}" style="border-radius:18px;aspect-ratio:3/2;object-fit:cover;width:100%" /><p class="muted">${p.date}</p><h2>${p.title}</h2><p class="muted">${p.excerpt}</p></a>`).join("")}</div>`);
for (const p of posts) {
  page(`journal/${p.slug}/index.html`, p.title, "journal/", `<p class="muted"><a href="journal/">Journal</a> · ${p.date}</p><h1>${p.title}</h1><img src="${p.image}" alt="${p.alt}" style="border-radius:24px;aspect-ratio:3/2;object-fit:cover;width:100%;margin:16px 0" />${p.body.map((b) => `<p class="muted">${b}</p>`).join("")}`);
}
page("custom/index.html", "Custom orders", "custom/", `<div class="split"><div><h1>Custom orders</h1><p class="muted">Tell us the piece, the colors, and when you need it.</p><img src="public/images/products/gifts/crochet-gift-collection.jpg" alt="Crochet gift set" style="border-radius:24px;margin-top:16px" /></div>
<form id="custom"><label>Name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label><label>Piece<select name="piece"><option>Flower bouquet</option><option>Single stem</option><option>Bag</option><option>Accessory</option><option>Gift set</option></select></label><label>Notes<textarea name="notes" required rows="4"></textarea></label><button class="btn" type="submit">Send the request</button></form></div>`);
page("gallery/index.html", "Gallery", "gallery/", `<h1>Gallery</h1><p class="muted">These frames are crochet stand-ins, not the shop’s posted Instagram photos.</p><div class="masonry">${[...new Set(products.flatMap((p) => p.images.map((i) => i[0] + "|" + i[1])))].map((pair) => { const [src, alt] = pair.split("|"); return `<img src="${src}" alt="${alt}" />`; }).join("")}</div>`);

const catalog = Object.fromEntries(products.map((p) => [p.slug, { name: p.name, price: p.price, image: p.images[0][0] }]));
writeFileSync(join(root, "catalog.json"), JSON.stringify(catalog));
console.log("pages written");
