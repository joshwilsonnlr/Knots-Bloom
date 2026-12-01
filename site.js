const products = [
  { slug: "blush-rose-bouquet", name: "Blush Rose Bouquet", price: 68, category: "flowers", badge: "Best seller", blurb: "A gathered bunch of crochet roses in cream and dusty blush, finished with sage leaves.", details: ["Cotton yarn", "About 9 inches across", "Stem-free, sits in a vessel or box"], images: [["public/images/homepage/handmade-crochet-flower-bouquet.jpg", "Handmade crochet rose bouquet in cream and blush on linen"], ["public/images/products/flowers/blush-crochet-rose.jpg", "Close-up of a single dusty blush crochet rose"]] },
  { slug: "butter-daisy-cluster", name: "Butter Daisy Cluster", price: 42, category: "flowers", badge: "New", blurb: "A low cluster of cream and butter-yellow daisies, meant for a windowsill or a gift tray.", details: ["Cotton yarn", "Five stems"], images: [["public/images/products/flowers/crochet-daisies.jpg", "Cluster of handmade crochet daisies on linen"]] },
  { slug: "single-blush-rose", name: "Single Blush Rose", price: 18, category: "flowers", blurb: "One dusty-blush rose, tight petals, sold on its own or added to a custom bunch.", details: ["Cotton yarn"], images: [["public/images/products/flowers/blush-crochet-rose.jpg", "Single handmade crochet rose"]] },
  { slug: "oatmeal-handbag", name: "Oatmeal Handbag", price: 96, category: "bags", badge: "Best seller", blurb: "A small structured handbag in warm oatmeal yarn, with a short strap.", details: ["Worsted cotton", "Strap about 10 inches"], images: [["public/images/products/bags/crochet-handbag.jpg", "Oatmeal crochet handbag"]] },
  { slug: "sage-market-tote", name: "Sage Market Tote", price: 84, category: "bags", badge: "New", blurb: "An upright sage tote with a firm base.", details: ["Cotton yarn", "Open top"], images: [["public/images/products/bags/sage-crochet-tote.jpg", "Sage green handmade crochet tote"]] },
  { slug: "linen-hair-set", name: "Linen Hair Set", price: 28, category: "accessories", badge: "Best seller", blurb: "A blush scrunchie and a cream headband.", details: ["Cotton yarn", "Two pieces"], images: [["public/images/products/accessories/handmade-crochet-accessories.jpg", "Blush crochet scrunchie and cream headband"]] },
  { slug: "daisy-charms", name: "Daisy Charms", price: 16, category: "accessories", badge: "New", blurb: "A pair of tiny daisy charms in cream and sage.", details: ["Sold as a pair"], images: [["public/images/products/accessories/crochet-daisy-charms.jpg", "Handmade crochet daisy charms"]] },
  { slug: "keepsake-gift-set", name: "Keepsake Gift Set", price: 54, category: "gifts", badge: "Best seller", blurb: "A tiny crochet daisy, a blush skein, and a cream box tied in twine.", details: ["Includes one small flower", "Tissue and twine"], images: [["public/images/products/gifts/crochet-gift-collection.jpg", "Handmade crochet gift set"]] },
];
const posts = [
  { slug: "how-a-bouquet-is-built", title: "How a bouquet is built", date: "November 12, 2026", excerpt: "Roses first, leaves last.", image: "public/images/homepage/handmade-crochet-flower-bouquet.jpg", body: "A Knots & Bloom bouquet starts as separate flowers. Each rose is worked from the center out, then the leaves go on only after the flowers agree with each other." },
  { slug: "yarn-that-holds-a-bag", title: "Yarn that holds a bag", date: "October 28, 2026", excerpt: "Why the totes use a firmer cotton.", image: "public/images/blog/crochet-stitch-closeup.jpg", body: "Bags need a yarn that keeps its shape. The totes and the oatmeal handbag use a cotton that shows every stitch and still stands up on a table." },
  { slug: "wrapping-a-handmade-gift", title: "Wrapping a handmade gift", date: "October 4, 2026", excerpt: "Tissue, twine, and one small flower.", image: "public/images/products/gifts/crochet-gift-collection.jpg", body: "Gifts from the studio stay quiet. Cream tissue, a thin tie, and sometimes a single daisy tucked under the knot." },
];
const money = (n) => `$${n}`;
const app = document.querySelector("#app");
const nav = document.querySelector("#nav");
const links = [["#/", "Home"], ["#/shop", "Shop"], ["#/about", "About"], ["#/journal", "Journal"], ["#/custom", "Custom"], ["#/gallery", "Gallery"]];
let cart = JSON.parse(localStorage.getItem("kb-cart") || "[]");
const save = () => localStorage.setItem("kb-cart", JSON.stringify(cart));
const count = () => cart.reduce((n, l) => n + l.qty, 0);
function paintNav(path) {
  nav.innerHTML = links.map(([href, label]) => `<a href="${href}" class="${path === href.slice(1) || (href === "#/" && path === "/") ? "active" : ""}">${label}</a>`).join("");
  const c = count();
  document.querySelector("#bag-count").textContent = c ? String(c) : "";
}
function card(p) {
  return `<a class="card" href="#/shop/${p.slug}"><div class="shot"><img src="${p.images[0][0]}" alt="${p.images[0][1]}" />${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div><div class="meta"><span>${p.name}</span><span class="muted">${money(p.price)}</span></div></a>`;
}
function home() {
  const best = products.filter((p) => p.badge === "Best seller");
  const fresh = products.filter((p) => p.badge === "New");
  return `<section class="hero"><div><p class="eyebrow">Handmade crochet</p><h1>Flowers that stay. Bags you carry.</h1><p class="muted">Knots & Bloom makes small crochet pieces — bouquets, totes, and gifts — in cream, blush, and sage.</p><div class="row"><a class="btn" href="#/shop">Shop the pieces</a><a class="btn ghost" href="#/custom">Order something custom</a></div></div><img src="public/images/homepage/handmade-crochet-flower-bouquet.jpg" alt="Handmade crochet flower bouquet" /></section>
  <section class="cols4" style="margin-top:28px">
    <a href="#/shop/flowers"><img src="public/images/collections/crochet-flowers-still-life.jpg" alt="Crochet flowers" /><div class="cap"><h2>Flowers</h2></div></a>
    <a href="#/shop/bags"><img src="public/images/products/bags/sage-crochet-tote.jpg" alt="Sage tote" /><div class="cap"><h2>Bags</h2></div></a>
    <a href="#/shop/accessories"><img src="public/images/products/accessories/handmade-crochet-accessories.jpg" alt="Accessories" /><div class="cap"><h2>Accessories</h2></div></a>
    <a href="#/shop/gifts"><img src="public/images/products/gifts/crochet-gift-collection.jpg" alt="Gifts" /><div class="cap"><h2>Gifts</h2></div></a>
  </section>
  <h2 style="margin-top:40px">Best sellers</h2><div class="grid">${best.map(card).join("")}</div>
  <section class="split" style="margin-top:40px"><img src="public/images/blog/crochet-stitch-closeup.jpg" alt="Crochet stitch close-up" /><div><p class="eyebrow">The studio</p><h2>Stitch by stitch, in a quiet palette.</h2><p class="muted">Photographs are studio stand-ins until the real photos from @knotbloom58 replace them.</p></div></section>
  <h2>New arrivals</h2><div class="grid">${fresh.map(card).join("")}</div>
  <section class="banner"><img src="public/images/banners/promo-flowers.jpg" alt="Crochet flowers on a warm table" /><div class="cap"><h2>A bunch for someone who keeps things.</h2><a class="btn ghost" href="#/shop/flowers">See the flowers</a></div></section>`;
}
function shop(cat) {
  const list = cat ? products.filter((p) => p.category === cat) : products;
  const filters = ["", "flowers", "bags", "accessories", "gifts"].map((c) => `<button type="button" data-cat="${c}" class="${c === (cat || "") ? "on" : ""}">${c || "All"}</button>`).join("");
  return `<h1>${cat ? cat[0].toUpperCase() + cat.slice(1) : "The shop"}</h1><div class="filters row">${filters}</div><div class="grid">${list.map(card).join("")}</div>`;
}
function product(slug) {
  const p = products.find((x) => x.slug === slug);
  if (!p) return `<p>That piece isn’t in the catalog. <a href="#/shop">Back to the shop</a></p>`;
  return `<article class="product"><div><img class="main" id="main" src="${p.images[0][0]}" alt="${p.images[0][1]}" /><div class="thumbs">${p.images.map((img, i) => `<button type="button" data-i="${i}"><img src="${img[0]}" alt="" /></button>`).join("")}</div></div><div>${p.badge ? `<p class="eyebrow">${p.badge}</p>` : ""}<h1>${p.name}</h1><p>${money(p.price)}</p><p class="muted">${p.blurb}</p><ul>${p.details.map((d) => `<li>${d}</li>`).join("")}</ul><button class="btn" id="add" type="button">Add to bag</button></div></article>`;
}
function journal() {
  return `<h1>Journal</h1><div class="grid">${posts.map((p) => `<a href="#/journal/${p.slug}"><img src="${p.image}" alt="" style="border-radius:18px;aspect-ratio:3/2;object-fit:cover;width:100%" /><p class="muted">${p.date}</p><h2>${p.title}</h2><p class="muted">${p.excerpt}</p></a>`).join("")}</div>`;
}
function post(slug) {
  const p = posts.find((x) => x.slug === slug);
  if (!p) return `<p>That note isn’t here.</p>`;
  return `<p class="muted">${p.date}</p><h1>${p.title}</h1><img src="${p.image}" alt="" style="border-radius:24px;aspect-ratio:3/2;object-fit:cover;width:100%;margin:16px 0" /><p class="muted">${p.body}</p>`;
}
const routes = {
  "/": home,
  "/about": () => `<p class="eyebrow">About</p><h1>A small crochet studio called Knots & Bloom.</h1><div class="split"><img src="public/images/collections/crochet-flowers-still-life.jpg" alt="Crochet flowers" /><img src="public/images/blog/crochet-stitch-closeup.jpg" alt="Yarn and hook" /></div><p class="muted">This page does not invent a portrait of the maker. The pictures are crochet still lifes. When photos from Instagram are ready, they replace the files in public/images.</p>`,
  "/custom": () => `<div class="split"><div><h1>Custom orders</h1><p class="muted">Tell us the piece, the colors, and when you need it.</p><img src="public/images/products/gifts/crochet-gift-collection.jpg" alt="Gift set" style="border-radius:24px;margin-top:16px" /></div><form id="custom"><label>Name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label><label>Piece<select name="piece"><option>Flower bouquet</option><option>Bag</option><option>Accessory</option><option>Gift set</option></select></label><label>Notes<textarea name="notes" required rows="4"></textarea></label><button class="btn" type="submit">Send the request</button></form></div>`,
  "/gallery": () => `<h1>Gallery</h1><p class="muted">These frames are crochet stand-ins, not the shop’s posted Instagram photos.</p><div class="masonry">${products.flatMap((p) => p.images).map(([src, alt]) => `<img src="${src}" alt="${alt}" />`).join("")}</div>`,
};
function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const [path, extra] = hash.split("/").filter(Boolean).length ? ["/" + hash.split("/").filter(Boolean)[0], hash.split("/").filter(Boolean).slice(1).join("/")] : ["/", ""];
  paintNav(path === "/" && !extra ? "/" : path);
  if (path === "/") app.innerHTML = home();
  else if (path === "/shop") app.innerHTML = extra && !["flowers", "bags", "accessories", "gifts"].includes(extra) ? product(extra) : shop(["flowers", "bags", "accessories", "gifts"].includes(extra) ? extra : "");
  else if (path === "/journal" && extra) app.innerHTML = post(extra);
  else app.innerHTML = (routes[path] || (() => "<p>Page not found.</p>"))();
  app.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => { location.hash = b.dataset.cat ? "#/shop/" + b.dataset.cat : "#/shop"; }));
  const add = document.querySelector("#add");
  if (add) add.onclick = () => { const slug = extra; const line = cart.find((l) => l.slug === slug); if (line) line.qty++; else cart.push({ slug, qty: 1 }); save(); openBag(); };
  const form = document.querySelector("#custom");
  if (form) form.onsubmit = (e) => { e.preventDefault(); const prev = JSON.parse(localStorage.getItem("kb-custom") || "[]"); prev.push(Object.fromEntries(new FormData(form))); localStorage.setItem("kb-custom", JSON.stringify(prev)); form.outerHTML = "<p>Saved on this device. Nothing was emailed.</p>"; };
}
function openBag() {
  paintNav(location.hash.replace(/^#/, "") || "/");
  const box = document.querySelector("#bag-lines");
  box.innerHTML = cart.map((l) => {
    const p = products.find((x) => x.slug === l.slug);
    if (!p) return "";
    return `<div class="line"><img src="${p.images[0][0]}" alt="" /><div><strong>${p.name}</strong><p class="muted">${money(p.price)} · ${l.qty}</p><button type="button" data-rm="${l.slug}">Remove</button></div></div>`;
  }).join("") || "<p class='muted'>Nothing here yet.</p>";
  document.querySelector("#drawer").hidden = false;
  box.querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => { cart = cart.filter((l) => l.slug !== b.dataset.rm); save(); openBag(); });
}
document.querySelector("#bag-btn").onclick = openBag;
document.querySelector("#close-bag").onclick = () => { document.querySelector("#drawer").hidden = true; };
document.querySelector("#drawer").onclick = (e) => { if (e.target.id === "drawer") e.currentTarget.hidden = true; };
window.addEventListener("hashchange", render);
render();
