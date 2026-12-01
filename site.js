const catalog = await fetch(new URL("catalog.json", document.baseURI)).then((response) => {
  if (!response.ok) throw new Error("Could not load the product catalog.");
  return response.json();
});

const CART_KEY = "kb-cart";
const CURRENCY_KEY = "kb-currency";
const currencyByRegion = {
  US: "USD", GB: "GBP", IE: "EUR", FR: "EUR", DE: "EUR", ES: "EUR", IT: "EUR", NL: "EUR", BE: "EUR", PT: "EUR", AT: "EUR", FI: "EUR", GR: "EUR",
  CA: "CAD", AU: "AUD", NZ: "NZD", IN: "INR", JP: "JPY", CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", BR: "BRL", MX: "MXN", SG: "SGD",
};
const supportedCurrencies = ["USD", "EUR", "GBP", "CAD", "AUD", "NZD", "INR", "JPY", "CHF", "SEK", "NOK", "DKK", "PLN", "BRL", "MXN", "SGD"];
let currency = localStorage.getItem(CURRENCY_KEY) || getLocaleCurrency();
let exchangeRate = 1;
let cart = readCart();
const countEl = document.querySelector("#bag-count");
const drawer = document.querySelector("#drawer");
const lines = document.querySelector("#bag-lines");

function getLocaleCurrency() {
  try {
    const region = new Intl.Locale(navigator.language).region;
    return currencyByRegion[region] || "USD";
  } catch {
    return "USD";
  }
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((line) => catalog[line.slug] && Number.isInteger(line.qty) && line.qty > 0) : [];
  } catch {
    return [];
  }
}

const save = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));
const formatMoney = (amount) => new Intl.NumberFormat(navigator.language || "en-US", {
  style: "currency", currency, maximumFractionDigits: ["JPY"].includes(currency) ? 0 : 2,
}).format(amount * exchangeRate);

async function loadExchangeRate() {
  if (currency === "USD") return;
  try {
    const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=USD&symbols=${encodeURIComponent(currency)}`, { signal: AbortSignal.timeout(3500) });
    if (!response.ok) throw new Error("Exchange rate unavailable");
    const data = await response.json();
    if (!Number.isFinite(data.rates?.[currency])) throw new Error("Exchange rate unavailable");
    exchangeRate = data.rates[currency];
  } catch {
    currency = "USD";
    exchangeRate = 1;
    localStorage.setItem(CURRENCY_KEY, currency);
    const selector = document.querySelector("#currency-select");
    if (selector) selector.value = currency;
  }
  renderAllPrices();
  paintBag();
}

function renderAllPrices() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (/\$\s?\d+(?:\.\d{1,2})?/.test(node.nodeValue || "") && !node.parentElement?.closest("script,style,[data-price-rendered]")) textNodes.push(node);
  }
  for (const node of textNodes) {
    node.parentElement?.setAttribute("data-price-rendered", "true");
    node.nodeValue = node.nodeValue.replace(/\$\s?(\d+(?:\.\d{1,2})?)/g, (_, value) => formatMoney(Number(value)));
  }
  document.querySelectorAll("[data-base-price]").forEach((el) => { el.textContent = formatMoney(Number(el.dataset.basePrice)); });
}

function paintCount() {
  if (!countEl) return;
  const quantity = cart.reduce((sum, line) => sum + line.qty, 0);
  countEl.textContent = quantity ? String(quantity) : "";
  const bagButton = document.querySelector("#bag-btn");
  if (bagButton) bagButton.setAttribute("aria-label", `Open bag${quantity ? `, ${quantity} ${quantity === 1 ? "item" : "items"}` : ""}`);
}

function paintBag() {
  if (!lines || !drawer) return;
  const validLines = cart.map((line) => ({ ...line, product: catalog[line.slug] })).filter((line) => line.product);
  lines.replaceChildren();
  if (!validLines.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "Your bag is empty. Find a handmade piece in the shop.";
    lines.append(empty);
  }
  for (const line of validLines) {
    const row = document.createElement("div");
    row.className = "line";
    const image = document.createElement("img");
    image.src = line.product.image;
    image.alt = "";
    const detail = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = line.product.name;
    const price = document.createElement("p");
    price.className = "muted";
    price.textContent = `${formatMoney(line.product.price)} · Qty ${line.qty}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${line.product.name} from bag`);
    remove.addEventListener("click", () => {
      cart = cart.filter((item) => item.slug !== line.slug);
      save(); paintCount(); paintBag();
    });
    detail.append(name, price, remove);
    row.append(image, detail);
    lines.append(row);
  }
  const total = validLines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const subtotal = document.querySelector("#bag-subtotal");
  if (subtotal) subtotal.textContent = formatMoney(total);
  const checkout = document.querySelector("#checkout-link");
  if (checkout) checkout.setAttribute("aria-disabled", validLines.length ? "false" : "true");
}

function openBag() {
  if (!drawer) return;
  drawer.hidden = false;
  drawer.classList.add("is-open");
  paintBag();
}
function closeBag() {
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.hidden = true;
}

document.querySelectorAll("[data-add]").forEach((button) => {
  button.addEventListener("click", () => {
    const slug = button.dataset.add;
    if (!catalog[slug]) return;
    const existing = cart.find((line) => line.slug === slug);
    if (existing) existing.qty += 1;
    else cart.push({ slug, qty: 1 });
    save(); paintCount(); paintBag(); openBag();
    const original = button.textContent;
    button.textContent = "Added to bag ✓";
    window.setTimeout(() => { if (button.isConnected) button.textContent = original; }, 1300);
  });
});

document.querySelector("#bag-btn")?.addEventListener("click", openBag);
document.querySelector("#close-bag")?.addEventListener("click", closeBag);
drawer?.addEventListener("click", (event) => { if (event.target === drawer) closeBag(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeBag(); });

// Give every page the same helpful, accessible footer and a country-aware currency choice.
const footer = document.querySelector("footer");
if (footer) {
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand"><img src="public/images/logo/knot-and-bloom-logo.jpg" alt="Knots & Bloom handmade crochet logo" /><div><a class="footer-name" href="./">Knots & Bloom</a><p>Handmade crochet flowers, thoughtfully crafted bags, and keepsake gifts made to bring a little joy to everyday moments.</p></div></div>
      <div><h2>Explore</h2><a href="shop/">Shop all</a><a href="shop/flowers/">Crochet flowers</a><a href="shop/bags/">Crochet bags</a><a href="custom/">Custom orders</a></div>
      <div><h2>Our studio</h2><a href="about/">About Knots & Bloom</a><a href="journal/">Stories & care tips</a><a href="gallery/">Gallery</a><a href="https://www.instagram.com/knotbloom58/" target="_blank" rel="noreferrer">Instagram @knotbloom58</a></div>
      <div class="footer-note"><h2>Helpful details</h2><p>Every crochet piece is handmade, so small variations are part of its character. Product details and dimensions are listed on each item page.</p><label for="currency-select">Display currency</label><select id="currency-select" aria-label="Choose display currency">${supportedCurrencies.map((code) => `<option value="${code}">${code}</option>`).join("")}</select><p class="note">Currency is an estimate based on your browser region and current exchange rates. Your payment provider may use a different rate.</p></div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Knots & Bloom</span><span>Made slowly, with care.</span></div>`;
  const selector = footer.querySelector("#currency-select");
  selector.value = supportedCurrencies.includes(currency) ? currency : "USD";
  selector.addEventListener("change", async () => {
    currency = selector.value;
    localStorage.setItem(CURRENCY_KEY, currency);
    exchangeRate = 1;
    await loadExchangeRate();
  });
}

// Add an SEO description and social metadata to older hand-authored static pages.
if (!document.querySelector('meta[name="description"]')) {
  const description = document.createElement("meta");
  description.name = "description";
  description.content = "Discover handmade crochet flowers, bags, accessories, and thoughtful gifts from Knots & Bloom. Explore the collection and request a custom piece.";
  document.head.append(description);
}
if (!document.querySelector('meta[property="og:title"]')) {
  const socialTitle = document.createElement("meta");
  socialTitle.setAttribute("property", "og:title");
  socialTitle.content = document.title;
  document.head.append(socialTitle);
  const socialDescription = document.createElement("meta");
  socialDescription.setAttribute("property", "og:description");
  socialDescription.content = document.querySelector('meta[name="description"]')?.content || "Handmade crochet flowers, bags, and gifts from Knots & Bloom.";
  document.head.append(socialDescription);
  const socialType = document.createElement("meta");
  socialType.setAttribute("property", "og:type");
  socialType.content = "website";
  document.head.append(socialType);
}

const customForm = document.querySelector("#custom");
if (customForm) customForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const requests = JSON.parse(localStorage.getItem("kb-custom") || "[]");
  requests.push(Object.fromEntries(new FormData(customForm)));
  localStorage.setItem("kb-custom", JSON.stringify(requests));
  customForm.outerHTML = '<p class="form-success" role="status">Your request has been saved on this device. It has not been sent to the studio yet.</p>';
});

const checkoutForm = document.querySelector("#checkout-form");
function paintCheckout() {
  const checkoutLines = document.querySelector("#checkout-lines");
  const checkoutTotal = document.querySelector("#checkout-total");
  if (!checkoutLines || !checkoutTotal) return;
  checkoutLines.replaceChildren();
  let total = 0;
  for (const line of cart) {
    const product = catalog[line.slug];
    if (!product) continue;
    total += product.price * line.qty;
    const row = document.createElement("div");
    row.className = "checkout-line";
    const title = document.createElement("span");
    title.textContent = `${product.name} × ${line.qty}`;
    const amount = document.createElement("strong");
    amount.textContent = formatMoney(product.price * line.qty);
    row.append(title, amount);
    checkoutLines.append(row);
  }
  checkoutTotal.textContent = formatMoney(total);
  const empty = document.querySelector("#checkout-empty");
  if (empty) empty.hidden = cart.length > 0;
  if (checkoutForm) checkoutForm.hidden = cart.length === 0;
}
if (checkoutForm) {
  paintCheckout();
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!cart.length || !checkoutForm.reportValidity()) return;
    const request = {
      items: cart.map((line) => ({ ...line, name: catalog[line.slug].name, unitPriceUSD: catalog[line.slug].price })),
      contact: Object.fromEntries(new FormData(checkoutForm)),
      currency,
      createdAt: new Date().toISOString(),
    };
    const previous = JSON.parse(localStorage.getItem("kb-order-requests") || "[]");
    previous.push(request);
    localStorage.setItem("kb-order-requests", JSON.stringify(previous));
    cart = [];
    save(); paintCount();
    checkoutForm.hidden = true;
    const confirmation = document.querySelector("#checkout-confirmation");
    if (confirmation) confirmation.hidden = false;
    const empty = document.querySelector("#checkout-empty");
    if (empty) empty.hidden = true;
  });
}

paintCount();
paintBag();
renderAllPrices();
loadExchangeRate();
