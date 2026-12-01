const catalog = await fetch(new URL("catalog.json", document.baseURI)).then((r) => r.json());
let cart = JSON.parse(localStorage.getItem("kb-cart") || "[]");
const save = () => localStorage.setItem("kb-cart", JSON.stringify(cart));
const countEl = document.querySelector("#bag-count");
const drawer = document.querySelector("#drawer");
const lines = document.querySelector("#bag-lines");

function paintCount() {
  const n = cart.reduce((s, l) => s + l.qty, 0);
  countEl.textContent = n ? String(n) : "";
}
function paintBag() {
  lines.innerHTML = cart.map((l) => {
    const p = catalog[l.slug];
    if (!p) return "";
    return `<div class="line"><img src="${p.image}" alt="" /><div><strong>${p.name}</strong><p class="muted">$${p.price} · ${l.qty}</p><button type="button" data-rm="${l.slug}">Remove</button></div></div>`;
  }).join("") || `<p class="muted">Nothing here yet.</p>`;
  lines.querySelectorAll("[data-rm]").forEach((b) => {
    b.onclick = () => {
      cart = cart.filter((l) => l.slug !== b.dataset.rm);
      save();
      paintCount();
      paintBag();
    };
  });
  drawer.hidden = false;
}
document.querySelectorAll("[data-add]").forEach((btn) => {
  btn.onclick = () => {
    const slug = btn.dataset.add;
    const line = cart.find((l) => l.slug === slug);
    if (line) line.qty += 1;
    else cart.push({ slug, qty: 1 });
    save();
    paintCount();
    paintBag();
  };
});
document.querySelector("#bag-btn").onclick = paintBag;
document.querySelector("#close-bag").onclick = () => { drawer.hidden = true; };
drawer.onclick = (e) => { if (e.target === drawer) drawer.hidden = true; };
const form = document.querySelector("#custom");
if (form) {
  form.onsubmit = (e) => {
    e.preventDefault();
    const prev = JSON.parse(localStorage.getItem("kb-custom") || "[]");
    prev.push(Object.fromEntries(new FormData(form)));
    localStorage.setItem("kb-custom", JSON.stringify(prev));
    form.outerHTML = "<p>Saved on this device. Nothing was emailed.</p>";
  };
}
paintCount();
