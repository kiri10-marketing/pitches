/* Kiri10 by Simone: storefront logic.
   Everything a partner house needs to change lives in HOUSE and PRODUCTS. */

const HOUSE = {
  shop: 'https://kiri10.com',          // the real Kiri10 Shopify store that takes payment
  partner: 'simone',                   // sent with every order so it is credited to this house
  storefront: 'kiri10-by-simone',      // shows on the order in Shopify as a cart attribute
  discountCode: '',                    // optional: Simone's code, applied automatically at checkout
  currency: 'NZD'
};

/* Variant ids and prices are the live ones from kiri10.com (checked 10 December 2026). */
const PRODUCTS = [
  {
    id: 'kiriglow', no: '01', group: 'inside', img: 'kiriglow',
    name: 'KiriGlow Daily Keratin Capsules',
    line: 'The inside. Two capsules a day.',
    blurb: 'Hair is made of keratin, so the house begins here. KiriGlow is built around Functional Keratin, a 91% bio-match to human keratin that keeps its native structure, with marine collagen, OptiMSM, biotin, zinc and copper alongside.',
    details: ['Two capsules daily, with or without food', 'Functional Keratin from South Island wool', 'Nitrosamine-free and third-party tested', 'Honest timeline: three to six months or more, because hair grows in cycles'],
    variants: [
      { id: '43751973847222', label: '30 days', price: 83.00 },
      { id: '43751973879990', label: '90 days', price: 236.55, was: 249.00 },
      { id: '43751973912758', label: '180 days', price: 448.20, was: 498.00 }
    ],
    defaultVariant: 1
  },
  {
    id: 'foundation', no: '02', group: 'sets', img: 'foundation', badge: 'The signature set',
    name: 'The Foundation Set',
    official: 'Your Foundation Hair Growth Bundle (90-Day Supply)',
    line: 'Ninety days, inside and out.',
    blurb: 'Three months of KiriGlow capsules with the full-size KiriCare shampoo, conditioner and serum. The whole four-step system in one box, for the length of time a hair cycle asks for.',
    details: ['Three jars of KiriGlow (90 days)', 'KiriCare shampoo and conditioner, 250ml each', 'KiriCare serum, 30ml', 'Covered by the 180-day promise, terms apply'],
    variants: [{ id: '43370072801462', label: '90-day supply', price: 357.30, was: 397.00 }]
  },
  {
    id: 'allin', no: '03', group: 'sets', img: 'allin',
    name: 'The All In Collection',
    official: "'I'm All in' Hair Happiness Bundle (180-Day Supply)",
    line: 'One hundred and eighty days. Sorted.',
    blurb: 'Six months of KiriGlow capsules with a double supply of the KiriCare range, so nothing is rationed and no day is missed. The grandest box in the house.',
    details: ['Six jars of KiriGlow (180 days)', 'A double supply of the KiriCare haircare range', 'The full length of the 180-day promise, terms apply', 'Packed and sent by Kiri10 in New Zealand'],
    variants: [{ id: '44449485160630', label: '180-day supply', price: 555.80, was: 794.00 }]
  },
  {
    id: 'trio', no: '04', group: 'outside', img: 'trio',
    name: 'The KiriCare Trio',
    official: 'KiriCare Keratin Shampoo, Conditioner & Serum Trio',
    line: 'Cleanse, replenish, seal.',
    blurb: 'The complete outside ritual. Shampoo for a fresh scalp, conditioner for the lengths, serum to finish. Each made with the Triple-Keratin Complex: three forms of keratin, three jobs.',
    details: ['Shampoo 250ml, conditioner 250ml, serum 30ml', 'Triple-Keratin Complex in every step', 'Scented with sweet orange essential oil'],
    variants: [{ id: '43371413373110', label: 'Full size', price: 148.00 }]
  },
  {
    id: 'duo', no: '05', group: 'outside', img: 'duo',
    name: 'The Wash Duo',
    official: 'KiriCare Keratin Shampoo & Conditioner Duo',
    line: 'Shampoo and conditioner, together.',
    blurb: 'A shampoo that cleans without stripping and a conditioner that replenishes without weight. The simplest way into the house.',
    details: ['Shampoo 250ml and conditioner 250ml', 'Triple-Keratin Complex with Pro-Vitamin B5', 'Sweet orange, grapefruit and vanilla'],
    variants: [{ id: '43115648385206', label: 'Full size', price: 104.00 }]
  },
  {
    id: 'serum', no: '06', group: 'outside', img: 'serum',
    name: 'Softness & Shine Keratin Serum',
    official: 'KiriCare Softness & Shine Keratin Hair Serum',
    line: 'The finishing touch.',
    blurb: 'A lightweight, water-based serum for mid-lengths and ends. Triple-Keratin Complex with argan, jojoba, castor and grapeseed oils, Pro-Vitamin B5 and vitamin E. Softness and shine without the heaviness of an oil.',
    details: ['30ml dropper bottle', 'Two or three drops on damp or dry hair', 'Blended with sweet orange essential oil'],
    variants: [{ id: '43273360310454', label: '30ml', price: 44.00 }]
  },
  {
    id: 'shampoo', no: '07', group: 'outside', img: 'shampoo',
    name: 'Volume & Vitality Keratin Shampoo',
    official: 'KiriCare Volume & Vitality Keratin Shampoo',
    line: 'A fresh start for the scalp.',
    blurb: 'A gentle cleanse that lifts away oil and buildup without leaving the scalp feeling stripped. Triple-Keratin Complex, aloe vera and Pro-Vitamin B5, with sweet orange and grapefruit essential oils.',
    details: ['250ml', 'Lather in the hands, then massage in for three to five minutes', 'Made in New Zealand'],
    variants: [{ id: '42736668115126', label: '250ml', price: 52.00 }]
  },
  {
    id: 'conditioner', no: '08', group: 'outside', img: 'conditioner',
    name: 'Volume & Vitality Keratin Conditioner',
    official: 'KiriCare Volume & Vitality Keratin Conditioner',
    line: 'Rich, and never heavy.',
    blurb: 'For mid-lengths and ends. Triple-Keratin Complex with coconut, sweet almond and flaxseed oils and Pro-Vitamin B5, to replenish moisture and smooth frizz. Sweet orange and vanilla.',
    details: ['250ml', 'Leave for two to three minutes, then rinse', 'Made in New Zealand'],
    variants: [{ id: '42913433714870', label: '250ml', price: 52.00 }]
  }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => '$' + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const findProduct = id => PRODUCTS.find(p => p.id === id);
const findVariant = vid => { for (const p of PRODUCTS) { const v = p.variants.find(v => v.id === vid); if (v) return { p, v }; } return null; };

/* ---------- Cart ---------- */
const CART_KEY = 'k10-simone-bag-v1';
let cart = {};
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { cart = {}; }
for (const vid of Object.keys(cart)) if (!findVariant(vid) || !(cart[vid] > 0)) delete cart[vid];

const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(cart).reduce((t, [vid, q]) => t + findVariant(vid).v.price * q, 0);

function setQty(vid, qty) {
  qty = Math.max(0, Math.min(10, qty));
  if (qty === 0) delete cart[vid]; else cart[vid] = qty;
  saveCart(); renderCart();
}
function addToBag(vid, qty = 1) {
  setQty(vid, (cart[vid] || 0) + qty);
  const { p } = findVariant(vid);
  toast(p.name + ' is in the bag');
  openBag();
}

function checkoutUrl() {
  const items = Object.entries(cart).map(([vid, q]) => vid + ':' + q).join(',');
  const q = new URLSearchParams();
  q.set('attributes[storefront]', HOUSE.storefront);
  q.set('ref', HOUSE.partner);
  q.set('utm_source', HOUSE.storefront);
  q.set('utm_medium', 'partner-house');
  q.set('utm_campaign', HOUSE.partner);
  if (HOUSE.discountCode) q.set('discount', HOUSE.discountCode);
  return HOUSE.shop + '/cart/' + items + '?' + q.toString();
}

function renderCart() {
  const n = cartCount();
  $$('[data-bag-count]').forEach(el => { el.textContent = n; el.hidden = n === 0; });
  const list = $('#bag-items'), foot = $('#bag-foot'), empty = $('#bag-empty');
  const entries = Object.entries(cart);
  empty.hidden = entries.length > 0; foot.hidden = entries.length === 0;
  list.innerHTML = entries.map(([vid, q]) => {
    const { p, v } = findVariant(vid);
    return `<li class="bag-item">
      <img src="assets/img/${p.img}-sm.webp" alt="" width="84" height="105" loading="lazy">
      <div class="bag-item-body">
        <p class="bag-item-name">${esc(p.name)}</p>
        <p class="bag-item-var">${esc(v.label)}</p>
        <div class="bag-item-row">
          <div class="stepper" role="group" aria-label="Quantity of ${esc(p.name)}">
            <button type="button" data-step="-1" data-vid="${vid}" aria-label="One fewer">&minus;</button>
            <span aria-live="polite">${q}</span>
            <button type="button" data-step="1" data-vid="${vid}" aria-label="One more">+</button>
          </div>
          <span class="bag-item-price">${money(v.price * q)}</span>
        </div>
        <button type="button" class="link-btn" data-remove="${vid}">Remove</button>
      </div>
    </li>`;
  }).join('');
  $('#bag-subtotal').textContent = money(cartTotal()) + ' ' + HOUSE.currency;
}

/* ---------- Shop grid ---------- */
function priceHtml(v, from) {
  return `${from ? '<span class="from">from</span> ' : ''}<span class="price">${money(v.price)}</span>${v.was ? ` <s class="was">${money(v.was)}</s>` : ''}`;
}
function renderGrid(filter = 'all') {
  const items = PRODUCTS.filter(p => filter === 'all' || p.group === filter);
  $('#grid').innerHTML = items.map(p => {
    const v = p.variants[p.defaultVariant || 0], lowest = p.variants[0];
    return `<article class="card reveal" data-id="${p.id}">
      <button type="button" class="card-media" data-open="${p.id}" aria-label="View ${esc(p.name)}">
        <img src="assets/img/${p.img}-sm.webp" alt="${esc(p.name)} photographed on black marble with burnt orange velvet" width="900" height="1125" loading="lazy">
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
        <span class="card-no">No. ${p.no}</span>
      </button>
      <div class="card-body">
        <h3><button type="button" class="card-title" data-open="${p.id}">${esc(p.name)}</button></h3>
        <p class="card-line">${esc(p.line)}</p>
        <p class="card-price">${priceHtml(lowest, p.variants.length > 1)}</p>
        <button type="button" class="btn btn-line" ${p.variants.length > 1 ? `data-open="${p.id}">Choose supply` : `data-add="${v.id}">Add to bag`}</button>
      </div>
    </article>`;
  }).join('');
  observeReveals();
}

/* ---------- Product dialog ---------- */
const pd = $('#product-dialog');
let pdState = null;
function openProduct(id) {
  const p = findProduct(id); if (!p) return;
  pdState = { p, vi: p.defaultVariant || 0, qty: 1 };
  renderProduct();
  if (!pd.open) pd.showModal();
  history.replaceState(null, '', '#' + id);
}
function renderProduct() {
  const { p, vi, qty } = pdState, v = p.variants[vi];
  $('#pd-body').innerHTML = `
    <div class="pd-media"><img src="assets/img/${p.img}.webp" alt="${esc(p.name)}" width="1400" height="1750"></div>
    <div class="pd-info">
      <p class="eyebrow">No. ${p.no} &middot; Kiri10 by Simone</p>
      <h2 id="pd-title">${esc(p.name)}</h2>
      ${p.official ? `<p class="pd-official">Sold by Kiri10 as: ${esc(p.official)}</p>` : ''}
      <p class="pd-price">${priceHtml(v)} <span class="cur">${HOUSE.currency}</span></p>
      <p class="pd-blurb">${esc(p.blurb)}</p>
      <ul class="ticks">${p.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      ${p.variants.length > 1 ? `<fieldset class="variants"><legend>Supply</legend>${p.variants.map((x, i) =>
        `<label class="variant${i === vi ? ' is-on' : ''}"><input type="radio" name="variant" value="${i}" ${i === vi ? 'checked' : ''}><span>${esc(x.label)}</span><em>${money(x.price)}</em></label>`).join('')}</fieldset>` : ''}
      <div class="pd-buy">
        <div class="stepper" role="group" aria-label="Quantity">
          <button type="button" data-pdq="-1" aria-label="One fewer">&minus;</button>
          <span aria-live="polite">${qty}</span>
          <button type="button" data-pdq="1" aria-label="One more">+</button>
        </div>
        <button type="button" class="btn btn-gold" id="pd-add">Add to bag &middot; ${money(v.price * qty)}</button>
      </div>
      <p class="fine">Shipping is calculated at checkout. Payment is taken securely by Kiri10. Results may vary. Individual results depend on a range of factors.</p>
    </div>`;
}
function closeProduct() { if (pd.open) pd.close(); }
pd.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
pd.addEventListener('click', e => {
  if (e.target === pd) return closeProduct();
  const q = e.target.closest('[data-pdq]');
  if (q) { pdState.qty = Math.max(1, Math.min(10, pdState.qty + Number(q.dataset.pdq))); renderProduct(); return; }
  if (e.target.closest('#pd-add')) { const v = pdState.p.variants[pdState.vi]; const n = pdState.qty; closeProduct(); addToBag(v.id, n); }
});
pd.addEventListener('change', e => { if (e.target.name === 'variant') { pdState.vi = Number(e.target.value); renderProduct(); $('input[name=variant]:checked', pd)?.focus(); } });

/* ---------- Bag drawer ---------- */
const bag = $('#bag');
function openBag() { if (!bag.open) bag.showModal(); }
bag.addEventListener('click', e => {
  if (e.target === bag) return bag.close();
  const s = e.target.closest('[data-step]');
  if (s) return setQty(s.dataset.vid, (cart[s.dataset.vid] || 0) + Number(s.dataset.step));
  const r = e.target.closest('[data-remove]');
  if (r) return setQty(r.dataset.remove, 0);
});
$('#checkout').addEventListener('click', () => {
  if (!cartCount()) return;
  $('#checkout').textContent = 'Opening secure checkout';
  location.href = checkoutUrl();
});
window.addEventListener('pageshow', () => { $('#checkout').textContent = 'Secure checkout'; });

/* ---------- Global clicks ---------- */
document.addEventListener('click', e => {
  const open = e.target.closest('[data-open]');
  if (open) { e.preventDefault(); return openProduct(open.dataset.open); }
  const add = e.target.closest('[data-add]');
  if (add) return addToBag(add.dataset.add);
  if (e.target.closest('[data-bag-open]')) return openBag();
  const close = e.target.closest('[data-close]');
  if (close) return close.closest('dialog').close();
  const f = e.target.closest('[data-filter]');
  if (f) {
    $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === f));
    renderGrid(f.dataset.filter);
  }
  if (e.target.closest('[data-menu]')) document.body.classList.toggle('menu-open');
  else if (e.target.closest('.nav a')) document.body.classList.remove('menu-open');
});

/* ---------- Toast ---------- */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
}

/* ---------- Scroll reveal and header ---------- */
let io;
function observeReveals() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.reveal').forEach(el => el.classList.add('is-in')); return;
  }
  io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: 0.12 });
  $$('.reveal:not(.is-in)').forEach(el => io.observe(el));
}
const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

renderGrid(); renderCart(); observeReveals();
if (location.hash && findProduct(location.hash.slice(1))) openProduct(location.hash.slice(1));
