/* ==========================================================
   GREEN AURA - EDIT THIS TOP SECTION TO MANAGE THE WEBSITE
   ========================================================== */

// 1. Store settings (EDIT)
const STORE = {
  currency: "৳",                  // টাকার চিহ্ন
  whatsappNumber: "8801332601118", // দেশের কোডসহ শুধু সংখ্যা
  phone: "01332601118",           // যোগাযোগ পেজে দেখানো ফোন নম্বর
  email: "",                      // EDIT: অর্ডারের ইমেইল
  contact: { instagram: "", facebook: "", address: "" }, // EDIT: ঐচ্ছিক
  deliveryNote: "ডেলিভারি চার্জ ও পেমেন্টের তথ্য অর্ডার পাওয়ার পর Green Aura জানিয়ে দেবে." // EDIT
};

// 2. Products (EDIT). নতুন পণ্য যোগ করতে একটি block কপি করে বদলান।
//    image: "images" ফোল্ডারে ছবি রেখে লিখুন "images/hair-oil.jpg". ছবি না থাকলে placeholder দেখাবে।
//    variants: সাইজ ও দাম। কমা (,) দিয়ে আরও সাইজ যোগ করা যায়।
const PRODUCTS = [
  {
    id: "hair-oil",
    name: "Green Aura Hair Oil",
    variants: [ { label: "100ml", price: 400 }, { label: "200ml", price: 800 } ],
    featured: true,
    // ছবি: প্রথম ছবিটি সবার আগে বড় করে দেখাবে (signature photo)। ছবি না থাকলে placeholder দেখাবে।
    // ছবির ফাইল index.html এর পাশেই রাখুন, নাম ছোট হাতের অক্ষরে।
    images: [
      { src: "hair-oil.jpg",    alt: "Green Aura Hair Oil সিগনেচার বোতল" },
      { src: "making.jpg",      alt: "Green Aura Hair Oil তৈরির প্রক্রিয়া" },
      { src: "ingredients.jpg", alt: "Green Aura Hair Oil এর উপাদান" },
      { src: "bottles.jpg",     alt: "সাজানো Green Aura বোতলের সারি" }
    ],
    short: "আমাদের সিগনেচার হেয়ার অয়েল।",
    // বিস্তারিত লেখা। প্রতিটি অংশ বদলানো যাবে।
    description: {
      title: "✨ প্রাকৃতিকভাবে চুলের যত্ন নিন ✨",
      subtitle: "বিশুদ্ধ হার্বাল হেয়ার অয়েলের শক্তি আবিষ্কার করুন",
      text: "সুস্থ, উজ্জ্বল চুলের শুরু সঠিক যত্নে। আমাদের ন্যাচারাল হেয়ার অয়েল তৈরি হয়েছে ঐতিহ্যবাহী ভেষজ উপাদান ও পুষ্টিকর তেলের মিশ্রণে, যা নিয়মিত স্কাল্প ও চুলের গোড়ায় ম্যাসাজ করে ব্যবহারের জন্য।",
      benefitsTitle: "🌿 কেন আমাদের হেয়ার অয়েল বেছে নেবেন?",
      benefits: [
        "✔ ঐতিহ্যবাহী ভেষজ উপাদানের মিশ্রণ",
        "✔ স্কাল্পে ম্যাসাজ করে ব্যবহারের উপযোগী",
        "✔ চুলে আনে কোমলতা ও মসৃণ অনুভূতি",
        "✔ প্রাকৃতিক উপাদানে তৈরি",
        "✔ প্রায় সব ধরনের চুলের জন্য"
      ],
      closing: "👉 প্রকৃতিকে বেছে নিন। আত্মবিশ্বাস বেছে নিন। সুস্থ চুল বেছে নিন।",
      note: "ফলাফল ব্যক্তিভেদে ভিন্ন হতে পারে।"
    },
    ingredients: ["আমলা", "শিকাকাই", "পেঁয়াজ", "অ্যালোভেরা", "ভৃঙ্গরাজ", "ইত্যাদি"],
    details: { "সাইজ": "100ml / 200ml", "চুলের ধরন": "প্রায় সব ধরনের চুলের জন্য", "তৈরি": "কোনো মেশিনের সহায়তা ছাড়া, প্রাকৃতিক উপায়ে" },
    placeholder: false             // আসল তথ্য দেওয়ার পর false করুন
  }
];

/* ==========================================================
   SITE CODE - নিচের অংশ সাধারণত বদলাতে হবে না
   ========================================================== */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const money = n => `${STORE.currency}${Number(n).toLocaleString("en-US")}`;
let cart = [];
try { cart = JSON.parse(localStorage.getItem("ga-cart2")) || []; } catch (e) { cart = []; }
const saveCart = () => { try { localStorage.setItem("ga-cart2", JSON.stringify(cart)); } catch (e) {} };
const find = id => PRODUCTS.find(p => p.id === id);
const lines = () => cart.map(c => { const p = find(c.id); const v = p && p.variants[c.vi]; return v ? { ...c, p, v } : null; }).filter(Boolean);
const total = () => lines().reduce((t, l) => t + l.v.price * l.qty, 0);

const PH = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#dfe6d6"/><path d="M60 170c5-50 20-80 50-100-5 35-15 70-50 100z" fill="#a9b89e"/><rect x="82" y="60" width="36" height="90" rx="10" fill="#efe6d2" stroke="#1f3a2d" stroke-width="2"/><rect x="92" y="46" width="16" height="16" rx="3" fill="#1f3a2d"/></svg>');
const pics = p => p.images || [{ src: p.image, alt: p.alt }];
const tag = (pic, p, extra) => `<img class="pimg" src="${esc(pic.src || PH)}" alt="${esc(pic.alt || p.name)}" width="600" height="600" ${extra}>`;
const img = (p, eager) => tag(pics(p)[0], p, eager ? 'fetchpriority="high"' : 'loading="lazy"');
const gallery = p => {
  const ps = pics(p), many = ps.length > 1;
  return `<div class="slider-wrap"><div class="slider" id="slider" tabindex="0" aria-label="পণ্যের ছবির স্লাইডার">${ps.map((x, i) => `<div class="slide">${tag(x, p, i ? 'loading="lazy"' : 'fetchpriority="high"')}</div>`).join("")}</div>` +
    (many ? `<button type="button" class="arrow prev" data-slide="-1" aria-label="আগের ছবি">&#8249;</button><button type="button" class="arrow next" data-slide="1" aria-label="পরের ছবি">&#8250;</button>` : "") + `</div>` +
    (many ? `<div class="thumbs">${ps.map((x, i) => `<button type="button" class="thumb${i ? "" : " on"}" data-thumb="${i}" aria-label="ছবি ${i + 1} দেখুন">${tag(x, p, 'loading="lazy"')}</button>`).join("")}</div>` : "");
};
const goSlide = i => { const sl = $("#slider"); if (sl) sl.scrollTo({ left: i * sl.clientWidth, behavior: "smooth" }); };
const curSlide = () => { const sl = $("#slider"); return sl ? Math.round(sl.scrollLeft / sl.clientWidth) : 0; };
const fixImgs = () => document.querySelectorAll(".pimg").forEach(i => { i.onerror = () => { i.onerror = null; i.src = PH; }; if (i.complete && !i.naturalWidth) i.onerror(); });

function variantsHTML(p, scope) {
  return p.variants.map((v, i) => `<label class="pill"><input type="radio" name="v-${esc(p.id)}-${scope}" value="${i}" ${i === 0 ? "checked" : ""}><span>${esc(v.label)}<b>${money(v.price)}</b></span></label>`).join("");
}

function renderProducts() {
  $("#productGrid").innerHTML = PRODUCTS.map(p => `
    <article class="card" data-product="${esc(p.id)}">
      <div class="card-img">${img(p)}</div>
      <div class="card-body">
        <h3>${esc(p.name)}</h3>
        ${p.placeholder ? '<span class="tag">তথ্য EDIT করুন</span>' : ""}
        <p>${esc(p.short || "")}</p>
        <div class="variants">${variantsHTML(p, "card")}</div>
        <button class="btn" data-add="${esc(p.id)}">Add to cart</button>
      </div>
    </article>`).join("");
  const f = PRODUCTS.find(p => p.featured) || PRODUCTS[0];
  if (!f) return;
  $("#heroImg").innerHTML = gallery(f);
  $("#heroVariants").innerHTML = variantsHTML(f, "hero");
  $("#heroBuy").dataset.product = f.id;
  document.querySelectorAll("#heroBuy [data-buy], #heroBuy [data-add]").forEach(b => { b.dataset[b.dataset.buy ? "buy" : "add"] = f.id; });
  const d = f.description;
  $("#featuredDesc").innerHTML = `<p class="lead-h">${esc(d.title)}</p><p class="lead-sub">${esc(d.subtitle)}</p><p>${esc(d.text)}</p><h3>${esc(d.benefitsTitle)}</h3><ul class="benefits">${d.benefits.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p><strong>${esc(d.closing)}</strong></p><p class="small">${esc(d.note)}</p>`;
  $("#ingredientList").innerHTML = f.ingredients.map(i => `<li>${esc(i)}</li>`).join("");
  $("#detailList").innerHTML = Object.entries(f.details).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
  fixImgs();
}

function renderContact() {
  const c = STORE.contact, items = [];
  if (STORE.phone) items.push(`<li>ফোন: <a href="tel:+88${esc(STORE.phone)}">${esc(STORE.phone)}</a></li>`);
  if (STORE.whatsappNumber) items.push(`<li>WhatsApp: <a href="https://wa.me/${esc(STORE.whatsappNumber)}" target="_blank" rel="noopener">মেসেজ করুন</a></li>`);
  if (STORE.email) items.push(`<li>Email: <a href="mailto:${esc(STORE.email)}">${esc(STORE.email)}</a></li>`);
  if (c.instagram) items.push(`<li>Instagram: <a href="${esc(c.instagram)}" target="_blank" rel="noopener">ফলো করুন</a></li>`);
  if (c.facebook) items.push(`<li>Facebook: <a href="${esc(c.facebook)}" target="_blank" rel="noopener">পেজ দেখুন</a></li>`);
  if (c.address) items.push(`<li>${esc(c.address)}</li>`);
  $("#contactList").innerHTML = items.join("") || "<li>EDIT: script.js এর শুরুতে STORE অংশে WhatsApp নম্বর ও email দিন।</li>";
}

function renderCart() {
  const ls = lines();
  $("#cartCount").textContent = ls.reduce((n, l) => n + l.qty, 0);
  $("#cartItems").innerHTML = ls.length ? ls.map(l => `
    <div class="citem">
      <strong>${esc(l.p.name)} (${esc(l.v.label)})</strong><span>${money(l.v.price * l.qty)}</span>
      <div class="qty"><button data-dec="${l.id}|${l.vi}" aria-label="কমান">-</button><span>${l.qty}</span><button data-inc="${l.id}|${l.vi}" aria-label="বাড়ান">+</button></div>
      <button class="link" data-rm="${l.id}|${l.vi}">Remove</button>
    </div>`).join("") : "<p style='padding:1.5rem 0'>আপনার cart খালি। শুরু করতে একটি পণ্য যোগ করুন।</p>";
  $("#cartTotal").textContent = money(total());
  $("#goCheckout").disabled = !ls.length;
  $("#summaryItems").innerHTML = ls.map(l => `<div class="line"><span>${esc(l.p.name)} ${esc(l.v.label)} x ${l.qty}</span><span>${money(l.v.price * l.qty)}</span></div>`).join("") || "<p>এখনও কিছু যোগ করা হয়নি।</p>";
  $("#summaryTotal").textContent = money(total());
  saveCart();
}

function addItem(id, scopeEl) {
  const r = scopeEl && scopeEl.querySelector("input[type=radio]:checked");
  const vi = r ? Number(r.value) : 0;
  const c = cart.find(x => x.id === id && x.vi === vi);
  c ? c.qty++ : cart.push({ id, vi, qty: 1 });
  renderCart();
}
function change(key, d) {
  const [id, vi] = key.split("|");
  const c = cart.find(x => x.id === id && x.vi === Number(vi));
  if (!c) return;
  c.qty += d;
  if (c.qty < 1) cart = cart.filter(x => x !== c);
  renderCart();
}
function openCart(open) {
  $("#drawer").classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", !open);
  $("#overlay").hidden = !open;
}
function showCheckout() {
  $("#checkout").hidden = false;
  $("#sendBox").hidden = true;
  openCart(false);
  $("#checkout").scrollIntoView();
  history.replaceState(null, "", "#checkout");
}
function orderText(d) {
  const items = lines().map(l => `- ${l.p.name} (${l.v.label}) x ${l.qty} = ${money(l.v.price * l.qty)}`).join("\n");
  return `নতুন Green Aura অর্ডার\n\n${items}\n\nমোট: ${money(total())}\n\nনাম: ${d.name}\nফোন: ${d.phone}\n${d.email ? "Email: " + d.email + "\n" : ""}ঠিকানা: ${d.address}, ${d.city}\n${d.notes ? "নোট: " + d.notes : ""}`.trim();
}

document.addEventListener("click", e => {
  const t = e.target.closest("button, a");
  if (!t) return;
  const scope = t.closest("[data-product]");
  if (t.dataset.thumb) goSlide(Number(t.dataset.thumb));
  else if (t.dataset.slide) { const n = document.querySelectorAll(".slide").length; goSlide((curSlide() + Number(t.dataset.slide) + n) % n); }
  else if (t.dataset.add) { addItem(t.dataset.add, scope); openCart(true); }
  else if (t.dataset.buy) { addItem(t.dataset.buy, scope); showCheckout(); }
  else if (t.dataset.inc) change(t.dataset.inc, 1);
  else if (t.dataset.dec) change(t.dataset.dec, -1);
  else if (t.dataset.rm) change(t.dataset.rm, -999);
  else if (t.id === "cartBtn") openCart(true);
  else if (t.id === "closeCart") openCart(false);
  else if (t.id === "goCheckout") showCheckout();
  else if (t.id === "menuBtn") { const o = $("#nav").classList.toggle("open"); t.setAttribute("aria-expanded", o); }
  else if (t.closest("nav")) $("#nav").classList.remove("open");
});
$("#overlay").addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });

$("#orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const err = $("#formError");
  if (!lines().length) { err.textContent = "আপনার cart খালি। আগে একটি পণ্য যোগ করুন।"; return; }
  if (!d.name.trim() || !d.phone.trim() || !d.address.trim() || !d.city.trim()) { err.textContent = "নাম, ফোন নম্বর, ঠিকানা ও শহর পূরণ করুন।"; return; }
  if (!/^[+\d][\d\s-]{6,}$/.test(d.phone.trim())) { err.textContent = "সঠিক ফোন নম্বর দিন (শুধু ইংরেজি সংখ্যা)।"; return; }
  err.textContent = "";
  const text = orderText(d), wa = $("#waSend"), mail = $("#mailSend");
  wa.hidden = !STORE.whatsappNumber; mail.hidden = !STORE.email;
  if (STORE.whatsappNumber) wa.href = `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(text)}`;
  if (STORE.email) mail.href = `mailto:${STORE.email}?subject=${encodeURIComponent("নতুন Green Aura অর্ডার")}&body=${encodeURIComponent(text)}`;
  $("#sendNote").textContent = (STORE.whatsappNumber || STORE.email ? "" : "দোকানের মালিক এখনও WhatsApp নম্বর বা email যোগ করেননি। 'অর্ডার কপি করুন' চেপে লেখাটি বিক্রেতাকে পাঠান। ") + STORE.deliveryNote;
  $("#sendBox").hidden = false;
  $("#copyOrder").onclick = () => navigator.clipboard ? navigator.clipboard.writeText(text).then(() => $("#sendNote").textContent = "অর্ডারের লেখা কপি হয়েছে।") : prompt("অর্ডারটি কপি করুন:", text);
  $("#sendBox").scrollIntoView({ block: "center" });
});

const sl = $("#slider");
if (sl) {
  sl.addEventListener("scroll", () => document.querySelectorAll(".thumb").forEach((b, i) => b.classList.toggle("on", i === curSlide())), { passive: true });
  sl.addEventListener("keydown", e => { if (e.key === "ArrowRight") goSlide(curSlide() + 1); if (e.key === "ArrowLeft") goSlide(curSlide() - 1); });
}
$("#year").textContent = new Date().getFullYear();
renderProducts(); renderContact(); renderCart();
if (location.hash === "#checkout" && cart.length) $("#checkout").hidden = false;
