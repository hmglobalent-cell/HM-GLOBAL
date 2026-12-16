/* HM GLOBAL — shop behaviour
   Products and settings live in data.js. This file only renders and wires things up. */

const $  = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function money(n) {
  return STORE.currency + Number(n).toLocaleString("en-IN");
}

function discountPct(p) {
  if (!p.old || p.old <= p.price) return 0;
  return Math.round(((p.old - p.price) / p.old) * 100);
}

/* ---------------- state ---------------- */
let activeCat = "all";
let searchTerm = "";
let sortMode = "popular";
let cart = [];
let flashProducts = [];

/* ---------------- catalogue helpers ---------------- */
function catName(id) {
  const c = CATEGORIES.find(c => c.id === id);
  return c ? c.name : id;
}
function catIcon(id) {
  const c = CATEGORIES.find(c => c.id === id);
  return c ? c.icon : "🛍️";
}
function countIn(id) {
  return PRODUCTS.filter(p => p.cat === id).length;
}

/* ---------------- cards ---------------- */
function cardHTML(p) {
  const off = discountPct(p);
  return [
    '<article class="card" data-id="' + p.id + '">',
    '  <div class="card-media" data-open="' + p.id + '" role="button" tabindex="0">',
    '    <span aria-hidden="true">' + p.icon + '</span>',
             p.badge ? '<span class="badge">' + p.badge + '</span>' : '',
             off ? '<span class="discount">-' + off + '%</span>' : '',
    '  </div>',
    '  <div class="card-body">',
    '    <h3 class="card-title" data-open="' + p.id + '">' + p.name + '</h3>',
    '    <div class="price-row">',
    '      <span class="price">' + money(p.price) + '</span>',
             p.old ? '<span class="price-old">' + money(p.old) + '</span>' : '',
    '    </div>',
    '    <div class="rating-row">',
    '      <span class="stars">★★★★★</span>',
    '      <span>' + p.rating.toFixed(1) + '</span>',
    '      <span>· ' + p.sold.toLocaleString("en-IN") + ' sold</span>',
    '    </div>',
    '    <button class="add-btn" data-add="' + p.id + '">Add to cart</button>',
    '  </div>',
    '</article>'
  ].filter(Boolean).join("\n");
}

function starString(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

/* ---------------- render: categories ---------------- */
function renderCategories() {
  const side = $("#catList");
  if (side) {
    side.innerHTML =
      '<a href="#catalog" class="all" data-cat="all">All categories</a>' +
      CATEGORIES.map(c =>
        '<a href="#catalog" data-cat="' + c.id + '"><span class="ico">' + c.icon + '</span>' + c.name + '</a>'
      ).join("");
  }

  const nav = $("#catNavInner");
  if (nav) {
    nav.innerHTML =
      '<a href="#catalog" class="active" data-cat="all">All</a>' +
      CATEGORIES.map(c => '<a href="#catalog" data-cat="' + c.id + '">' + c.name + '</a>').join("") +
      '<a href="#sell">Sell with us</a>';
  }

  const cards = $("#catCards");
  if (cards) {
    cards.innerHTML = CATEGORIES.map(c =>
      '<div class="cat-card" data-cat="' + c.id + '">' +
        '<span class="ico">' + c.icon + '</span>' +
        '<strong>' + c.name + '</strong>' +
        '<span>' + countIn(c.id) + ' products</span>' +
      '</div>'
    ).join("");
  }
}

/* ---------------- render: flash sale ---------------- */
function renderFlash() {
  const grid = $("#flashGrid");
  if (!grid) return;
  const sorted = PRODUCTS.slice().sort((a, b) => discountPct(b) - discountPct(a));
  flashProducts = sorted.filter(p => discountPct(p) > 0).slice(0, STORE.flashCount);
  grid.innerHTML = flashProducts.map(cardHTML).join("");
}

/* ---------------- render: catalogue ---------------- */
function visibleProducts() {
  let list = PRODUCTS.slice();

  if (activeCat !== "all") list = list.filter(p => p.cat === activeCat);

  if (searchTerm) {
    const q = searchTerm.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      catName(p.cat).toLowerCase().includes(q) ||
      (p.desc || "").toLowerCase().includes(q)
    );
  }

  if (sortMode === "low")    list.sort((a, b) => a.price - b.price);
  if (sortMode === "high")   list.sort((a, b) => b.price - a.price);
  if (sortMode === "rating") list.sort((a, b) => b.rating - a.rating || b.sold - a.sold);
  if (sortMode === "popular")list.sort((a, b) => b.sold - a.sold);

  return list;
}

function renderCatalog() {
  const grid = $("#productGrid");
  const empty = $("#emptyState");
  const title = $("#catalogTitle");
  const count = $("#catalogCount");
  if (!grid) return;

  const list = visibleProducts();
  grid.innerHTML = list.map(cardHTML).join("");
  if (empty) empty.hidden = list.length > 0;

  if (title) {
    if (searchTerm) title.textContent = 'Results for "' + searchTerm + '"';
    else title.textContent = activeCat === "all" ? "All products" : catName(activeCat);
  }
  if (count) {
    count.textContent = list.length + (list.length === 1 ? " product" : " products") +
      (activeCat === "all" ? "" : " in " + catName(activeCat));
  }
  renderChips();
  syncNavActive();
}

function renderChips() {
  const chips = $("#chips");
  if (!chips) return;
  const all = [{ id: "all", name: "All" }].concat(CATEGORIES);
  chips.innerHTML = all.map(c =>
    '<button class="chip' + (activeCat === c.id ? " active" : "") + '" data-cat="' + c.id + '">' +
      c.name + '</button>'
  ).join("");
}

function syncNavActive() {
  $$("#catNavInner a").forEach(a => {
    a.classList.toggle("active", a.dataset.cat === activeCat);
  });
  $$("#catList a").forEach(a => {
    a.classList.toggle("active", a.dataset.cat === activeCat);
  });
}

function setCategory(id, scroll) {
  activeCat = id;
  renderCatalog();
  if (scroll) {
    const target = $("#catalog");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* ---------------- cart ---------------- */
function cartCount() {
  return cart.reduce((n, l) => n + l.qty, 0);
}
function cartSubtotal() {
  return cart.reduce((n, l) => n + l.qty * l.price, 0);
}
function shippingFor(sub) {
  if (sub === 0) return 0;
  return sub >= STORE.freeDeliveryOver ? 0 : STORE.deliveryFee;
}

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const line = cart.find(l => l.id === id);
  if (line) line.qty += 1;
  else cart.push({ id: p.id, name: p.name, price: p.price, icon: p.icon, qty: 1 });

  renderCart();
  toast(p.name + " added to cart");
  bumpBadge();
}

function bumpBadge() {
  const badge = $("#cartBadge");
  if (!badge) return;
  badge.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }],
    { duration: 320, easing: "ease-out" }
  );
}

function changeQty(id, delta) {
  const line = cart.find(l => l.id === id);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter(l => l.id !== id);
  renderCart();
}

function removeLine(id) {
  cart = cart.filter(l => l.id !== id);
  renderCart();
  toast("Removed from cart");
}

function renderCart() {
  const badge = $("#cartBadge");
  if (badge) badge.textContent = String(cartCount());

  const box = $("#cartItems");
  if (!box) return;

  if (!cart.length) {
    box.innerHTML = '<div class="cart-empty"><span class="big">🛒</span>Your cart is empty.<br>Add something you like.</div>';
  } else {
    box.innerHTML = cart.map(l =>
      '<div class="cart-line">' +
        '<div class="thumb" aria-hidden="true">' + l.icon + '</div>' +
        '<div class="info">' +
          '<div class="nm">' + l.name + '</div>' +
          '<div class="pr">' + money(l.price) + '</div>' +
          '<div class="qty">' +
            '<button data-qty="' + l.id + '" data-delta="-1" aria-label="Decrease">−</button>' +
            '<span>' + l.qty + '</span>' +
            '<button data-qty="' + l.id + '" data-delta="1" aria-label="Increase">+</button>' +
          '</div>' +
        '</div>' +
        '<button class="rm-btn" data-remove="' + l.id + '">remove</button>' +
      '</div>'
    ).join("");
  }

  const sub = cartSubtotal();
  const ship = shippingFor(sub);
  const set = (sel, val) => { const el = $(sel); if (el) el.textContent = money(val); };
  set("#cartSubtotal", sub);
  set("#cartTotal", sub + ship);

  const shipEl = $("#cartShipping");
  if (shipEl) shipEl.textContent = ship === 0 ? "Free" : money(ship);
}

/* ---------------- drawer + modal ---------------- */
function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  $("#drawerOverlay").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  $("#drawerOverlay").hidden = true;
  document.body.style.overflow = "";
}

function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const off = discountPct(p);
  const body = $("#modalBody");

  body.innerHTML =
    '<div class="modal-media" aria-hidden="true">' + p.icon + '</div>' +
    '<div>' +
      '<h2>' + p.name + '</h2>' +
      '<div class="m-meta">' +
        '<span class="stars">' + starString(p.rating) + '</span>' +
        '<span>' + p.rating.toFixed(1) + ' rating</span>' +
        '<span>' + p.sold.toLocaleString("en-IN") + ' sold</span>' +
      '</div>' +
      '<div class="m-price">' + money(p.price) +
        (p.old ? '<span class="m-old">' + money(p.old) + '</span>' : '') +
        (off ? ' <span style="font-size:.85rem;color:#d3232a;font-weight:700">-' + off + '%</span>' : '') +
      '</div>' +
      '<p class="m-desc">' + (p.desc || "") + '</p>' +
      '<p class="m-desc" style="color:#767676;font-size:.85rem">Category: ' + catName(p.cat) + '</p>' +
      '<div class="m-actions">' +
        '<button class="btn btn-primary" data-add="' + p.id + '">Add to cart</button>' +
        '<button class="btn btn-ghost" data-buy="' + p.id + '">Buy now</button>' +
      '</div>' +
    '</div>';

  $("#modalOverlay").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProduct() {
  $("#modalOverlay").hidden = true;
  document.body.style.overflow = "";
}

/* ---------------- toast ---------------- */
let toastTimer = null;
function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1900);
}

/* ---------------- checkout ---------------- */
function checkout() {
  if (!cart.length) { toast("Your cart is empty"); return; }

  const sub = cartSubtotal();
  const ship = shippingFor(sub);
  const lines = cart.map(l => "• " + l.name + " ×" + l.qty + " = " + money(l.price * l.qty)).join("\n");
  const text =
    "New order — HM GLOBAL\n" +
    lines + "\n" +
    "Subtotal: " + money(sub) + "\n" +
    "Delivery: " + (ship === 0 ? "Free" : money(ship)) + "\n" +
    "Total: " + money(sub + ship);

  window.open("https://wa.me/" + STORE.whatsapp + "?text=" + encodeURIComponent(text), "_blank");
  toast("Opening WhatsApp with your order…");
}

/* ---------------- banner carousel ---------------- */
let slideIndex = 0;
let slideTimer = null;

function showSlide(i) {
  const slides = $$(".banner-slide");
  const dots = $$("#bannerDots button");
  if (!slides.length) return;
  slideIndex = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle("active", n === slideIndex));
  dots.forEach((d, n) => d.classList.toggle("active", n === slideIndex));
}

function initBanner() {
  const slides = $$(".banner-slide");
  const dots = $("#bannerDots");
  if (!slides.length || !dots) return;

  dots.innerHTML = slides.map((_, i) =>
    '<button data-slide="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>'
  ).join("");
  showSlide(0);

  const restart = () => {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => showSlide(slideIndex + 1), 5200);
  };
  restart();

  dots.addEventListener("click", e => {
    const btn = e.target.closest("button[data-slide]");
    if (!btn) return;
    showSlide(Number(btn.dataset.slide));
    restart();
  });
}

/* ---------------- countdown (resets daily) ---------------- */
function initCountdown() {
  const h = $("#cdH"), m = $("#cdM"), s = $("#cdS");
  if (!h || !m || !s) return;

  const tick = () => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    let diff = Math.max(0, Math.floor((end - now) / 1000));
    const hh = Math.floor(diff / 3600); diff -= hh * 3600;
    const mm = Math.floor(diff / 60);
    const ss = diff - mm * 60;
    const pad = n => String(n).padStart(2, "0");
    h.textContent = pad(hh); m.textContent = pad(mm); s.textContent = pad(ss);
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------------- global click handling ---------------- */
function initEvents() {
  document.addEventListener("click", e => {
    const t = e.target;

    const addBtn = t.closest("[data-add]");
    if (addBtn) {
      const id = addBtn.dataset.add;
      addToCart(id);
      addBtn.classList.add("added");
      const label = addBtn.textContent;
      addBtn.textContent = "✓ Added";
      setTimeout(() => { addBtn.classList.remove("added"); addBtn.textContent = label; }, 1200);
      return;
    }

    const buyBtn = t.closest("[data-buy]");
    if (buyBtn) {
      addToCart(buyBtn.dataset.buy);
      closeProduct();
      openCart();
      return;
    }

    const openEl = t.closest("[data-open]");
    if (openEl) { openProduct(openEl.dataset.open); return; }

    const catEl = t.closest("[data-cat]");
    if (catEl) {
      e.preventDefault();
      setCategory(catEl.dataset.cat, true);
      const nav = $("#catNavInner");
      if (nav) nav.classList.remove("open");
      return;
    }

    const goto = t.closest("[data-goto]");
    if (goto) { setCategory(goto.dataset.goto, true); return; }

    const qtyBtn = t.closest("[data-qty]");
    if (qtyBtn) { changeQty(qtyBtn.dataset.qty, Number(qtyBtn.dataset.delta)); return; }

    const rmBtn = t.closest("[data-remove]");
    if (rmBtn) { removeLine(rmBtn.dataset.remove); return; }

    if (t.closest("#cartBtn")) { openCart(); return; }
    if (t.closest("#cartClose") || t.closest("#drawerOverlay")) { closeCart(); return; }
    if (t.closest("#modalClose") || t.closest("#modalOverlay")) { closeProduct(); return; }
    if (t.closest("#checkoutBtn")) { checkout(); return; }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeCart(); closeProduct(); }
  });

  /* search */
  const input = $("#searchInput");
  const runSearch = () => {
    searchTerm = input ? input.value.trim() : "";
    activeCat = "all";
    renderCatalog();
    const target = $("#catalog");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const btn = $("#searchBtn");
  if (btn) btn.addEventListener("click", runSearch);
  if (input) {
    input.addEventListener("keydown", e => { if (e.key === "Enter") runSearch(); });
    input.addEventListener("input", () => {
      if (input.value.trim() === "" && searchTerm !== "") {
        searchTerm = "";
        renderCatalog();
      }
    });
  }

  /* sort */
  const sortSel = $("#sortSelect");
  if (sortSel) {
    sortSel.addEventListener("change", () => {
      sortMode = sortSel.value;
      renderCatalog();
    });
  }

  /* mobile menu */
  const burger = $("#burger");
  const nav = $("#catNavInner");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
  }

  /* contact form */
  const form = $("#contactForm");
  const note = $("#formNote");
  if (form && note) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();
      let ok = true;

      [form.name, form.phone, form.message].forEach(f => f.classList.remove("invalid"));
      if (name.length < 2) { form.name.classList.add("invalid"); ok = false; }
      if (!/^[0-9+\-\s()]{6,20}$/.test(phone)) { form.phone.classList.add("invalid"); ok = false; }
      if (message.length < 5) { form.message.classList.add("invalid"); ok = false; }

      if (!ok) {
        note.className = "form-note err";
        note.textContent = "Please check the highlighted fields.";
        return;
      }

      const text = "Message from " + name + " (" + phone + "): " + message;
      window.open("https://wa.me/" + STORE.whatsapp + "?text=" + encodeURIComponent(text), "_blank");
      note.className = "form-note ok";
      note.textContent = "Thanks, " + name + " — opening WhatsApp so you can send it.";
      form.reset();
    });
  }
}

/* ---------------- boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderFlash();
  renderCatalog();
  renderCart();
  initBanner();
  initCountdown();
  initEvents();

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
});
