/* KYNETIC — portfolio concept store engine. Demo data only; cart/wishlist/orders persist in localStorage. */
(function () {
  'use strict';
  var IMG = function (id, w) { return 'https://images.unsplash.com/' + id + '?w=' + (w || 900) + '&q=80&auto=format&fit=crop'; };
  var PRODUCTS = [
    { id:'volt-01', name:'VOLT-01 Kinetic Runner', cat:'Runner', colour:'Volt', price:189, img:'photo-1542291026-7eec264c27ff', tag:'New Drop', sizes:[7,8,9,10,11,12,13], blurb:'Our flagship concept racer — sculpted foam midsole, knit upper and the configurable 3D build you can spin in the studio.' },
    { id:'crimson-rush', name:'CRIMSON RUSH Court Low', cat:'Court', colour:'Red', price:165, img:'photo-1556906781-9a412961c28c', tag:'Limited', sizes:[7,8,9,10,11,12], blurb:'A low-cut court silhouette in loud crimson with a padded collar and herringbone traction story.' },
    { id:'cobalt-surge', name:'COBALT SURGE Street High', cat:'Street', colour:'Blue', price:178, img:'photo-1606107557195-0e29a4b5b4aa', tag:'', sizes:[8,9,10,11,12,13], blurb:'High-top street energy in deep cobalt, built for all-day city miles and after-dark fits.' },
    { id:'bone-court', name:'BONE COURT Classic', cat:'Court', colour:'White', price:145, img:'photo-1549298916-b41d501d3772', tag:'Bestseller', sizes:[7,8,9,10,11,12,13], blurb:'Clean bone-white leather-look court classic. Goes with everything, shouts at nothing.' },
    { id:'triple-black', name:'TRIPLE BLACK Night Runner', cat:'Runner', colour:'Black', price:199, img:'photo-1512374382149-233c42b6a83b', tag:'', sizes:[8,9,10,11,12], blurb:'Blackout knit, blackout sole, volt hit on the heel. The night-shift runner.' },
    { id:'solar-flare', name:'SOLAR FLARE Trail GTX', cat:'Trail', colour:'Yellow', price:210, img:'photo-1560769629-975ec94e6a86', tag:'New Drop', sizes:[8,9,10,11,12,13], blurb:'Trail-ready concept with lugged outsole geometry and a solar-yellow weather shell.' },
    { id:'studio-white', name:'STUDIO WHITE Minimal Low', cat:'Street', colour:'White', price:135, img:'photo-1525966222134-fcfa99b8ae77', tag:'', sizes:[7,8,9,10,11], blurb:'The minimal one. Tonal stitching, flat laces, gallery-clean profile.' },
    { id:'airborne', name:'AIRBORNE Flight Mid', cat:'Court', colour:'Red', price:220, img:'photo-1603808033192-082d6919d3e1', tag:'Limited', sizes:[9,10,11,12,13], blurb:'Mid-cut flight silhouette with an exaggerated heel unit and retro panel blocking.' },
    { id:'pulse-knit', name:'PULSE KNIT Tempo', cat:'Runner', colour:'Multi', price:172, img:'photo-1460353581641-37baddab0fa2', tag:'Bestseller', sizes:[7,8,9,10,11,12], blurb:'Colour-blocked tempo trainer with a sock-like knit collar and responsive ride.' },
    { id:'retro-wave', name:"RETRO WAVE '84 Low", cat:'Street', colour:'White', price:150, img:'photo-1552346154-21d32810aba3', tag:'', sizes:[7,8,9,10,11,12,13], blurb:'An 80s terrace profile redrawn with modern cushioning and suede-look overlays.' },
    { id:'ridge-scout', name:'RIDGE SCOUT Trail', cat:'Trail', colour:'Black', price:195, img:'photo-1608231387042-66d1773070a5', tag:'', sizes:[8,9,10,11,12,13], blurb:'Rugged trail concept with reinforced toe cap and all-terrain lug pattern.' },
    { id:'court-remix', name:'COURT VISION Remix', cat:'Court', colour:'Multi', price:158, img:'photo-1600185365483-26d7a4cc7519', tag:'New Drop', sizes:[7,8,9,10,11,12], blurb:'Heritage court DNA remixed with layered panels and a gum-look sole.' }
  ];
  var KEYS = { cart:'kynetic_cart', wish:'kynetic_wishlist', orders:'kynetic_orders' };
  function load(k, fb) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch (e) { return fb; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function money(n) { return '$' + Number(n).toFixed(2).replace(/\.00$/, ''); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]; }); }
  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0] || null; }

  /* ---------- cart ---------- */
  function getCart() { return load(KEYS.cart, []); }
  function cartCount() { return getCart().reduce(function (a, i) { return a + i.qty; }, 0); }
  function cartSubtotal() { return getCart().reduce(function (a, i) { return a + i.price * i.qty; }, 0); }
  function addToCart(item) {
    var cart = getCart();
    var found = cart.filter(function (i) { return i.key === item.key; })[0];
    if (found) found.qty += item.qty; else cart.push(item);
    save(KEYS.cart, cart); renderCounts(); renderDrawer();
    toast('Added to bag — ' + item.name + ' (demo)');
  }
  function setQty(key, qty) {
    var cart = getCart().map(function (i) { if (i.key === key) i.qty = Math.max(1, Math.min(9, qty)); return i; });
    save(KEYS.cart, cart); renderCounts(); renderDrawer();
    document.dispatchEvent(new CustomEvent('kynetic:cart'));
  }
  function removeItem(key) {
    save(KEYS.cart, getCart().filter(function (i) { return i.key !== key; }));
    renderCounts(); renderDrawer();
    document.dispatchEvent(new CustomEvent('kynetic:cart'));
  }
  function clearCart() { save(KEYS.cart, []); renderCounts(); renderDrawer(); }

  /* ---------- wishlist ---------- */
  function getWish() { return load(KEYS.wish, []); }
  function inWish(id) { return getWish().indexOf(id) > -1; }
  function toggleWish(id) {
    var w = getWish(), i = w.indexOf(id);
    if (i > -1) { w.splice(i, 1); toast('Removed from wishlist'); } else { w.push(id); toast('Saved to wishlist'); }
    save(KEYS.wish, w); renderCounts();
    document.querySelectorAll('[data-wish="' + id + '"]').forEach(function (b) { b.setAttribute('aria-pressed', String(inWish(id))); });
    document.dispatchEvent(new CustomEvent('kynetic:wish'));
    return inWish(id);
  }

  /* ---------- header / drawer / toast ---------- */
  function renderCounts() {
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = cartCount(); el.style.display = cartCount() ? '' : 'none'; });
    document.querySelectorAll('[data-wish-count]').forEach(function (el) { el.textContent = getWish().length; el.style.display = getWish().length ? '' : 'none'; });
  }
  var toastTimer;
  function toast(msg) {
    var t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }
  function renderDrawer() {
    var box = document.getElementById('drawer-items'); if (!box) return;
    var cart = getCart();
    if (!cart.length) {
      box.innerHTML = '<div class="empty"><span class="big">Bag is empty</span><p>Spin the VOLT-01 in 3D and build your pair.</p><p style="margin-top:1rem"><a class="btn sm" href="studio.html"><span>Open 3D Studio</span></a></p></div>';
    } else {
      box.innerHTML = cart.map(function (i) {
        return '<div class="cart-item"><img src="' + esc(i.img) + '" alt="' + esc(i.name) + '">'
          + '<div><h4>' + esc(i.name) + '</h4><p class="meta">' + esc(i.meta || '') + (i.size ? ' · US ' + esc(i.size) : '') + '</p>'
          + '<div class="row"><span class="mini-qty"><button type="button" data-dec="' + esc(i.key) + '" aria-label="Decrease quantity">−</button><output>' + i.qty + '</output><button type="button" data-inc="' + esc(i.key) + '" aria-label="Increase quantity">+</button></span>'
          + '<strong>' + money(i.price * i.qty) + '</strong></div>'
          + '<button type="button" class="remove-btn" data-remove="' + esc(i.key) + '">Remove</button></div></div>';
      }).join('');
    }
    var sub = document.getElementById('drawer-subtotal'); if (sub) sub.textContent = money(cartSubtotal());
    var note = document.getElementById('drawer-note');
    if (note) note.textContent = cart.length ? (cartSubtotal() >= 150 ? 'Demo free standard shipping unlocked.' : 'Add ' + money(150 - cartSubtotal()) + ' more for demo free standard shipping.') : 'Demo store — no real payment is taken.';
    box.querySelectorAll('[data-inc]').forEach(function (b) { b.onclick = function () { var it = getCart().filter(function (x) { return x.key === b.dataset.inc; })[0]; if (it) setQty(it.key, it.qty + 1); }; });
    box.querySelectorAll('[data-dec]').forEach(function (b) { b.onclick = function () { var it = getCart().filter(function (x) { return x.key === b.dataset.dec; })[0]; if (it) setQty(it.key, it.qty - 1); }; });
    box.querySelectorAll('[data-remove]').forEach(function (b) { b.onclick = function () { removeItem(b.dataset.remove); }; });
  }
  function openDrawer() {
    var d = document.getElementById('cart-drawer'), o = document.getElementById('overlay');
    if (d) { d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); }
    if (o) o.classList.add('open');
    var c = document.getElementById('drawer-close'); if (c) c.focus();
  }
  function closeDrawer() {
    var d = document.getElementById('cart-drawer'), o = document.getElementById('overlay');
    if (d) { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); }
    if (o) o.classList.remove('open');
  }

  /* ---------- product card ---------- */
  function cardHTML(p) {
    return '<article class="pcard reveal in">'
      + '<div class="ph">' + (p.tag ? '<span class="tag">' + esc(p.tag) + '</span>' : '')
      + '<button type="button" class="wish" data-wish="' + p.id + '" aria-pressed="' + inWish(p.id) + '" aria-label="Save ' + esc(p.name) + ' to wishlist">♥</button>'
      + '<a href="product.html?id=' + p.id + '"><img src="' + IMG(p.img, 800) + '" alt="' + esc(p.name) + ' sneaker (stock photo)" loading="lazy"></a></div>'
      + '<div class="pb"><p class="cat">' + esc(p.cat) + ' · ' + esc(p.colour) + '</p>'
      + '<h3><a href="product.html?id=' + p.id + '">' + esc(p.name) + '</a></h3>'
      + '<div class="row"><span class="price-tag">' + money(p.price) + ' <small>DEMO</small></span>'
      + '<button type="button" class="add-btn" data-quick-add="' + p.id + '">Add +</button></div></div></article>';
  }
  function bindCards(scope) {
    (scope || document).querySelectorAll('[data-wish]').forEach(function (b) {
      if (b.dataset.bound) return; b.dataset.bound = '1';
      b.addEventListener('click', function () { toggleWish(b.dataset.wish); });
    });
    (scope || document).querySelectorAll('[data-quick-add]').forEach(function (b) {
      if (b.dataset.bound) return; b.dataset.bound = '1';
      b.addEventListener('click', function () {
        var p = byId(b.dataset.quickAdd); if (!p) return;
        addToCart({ key: p.id + '-9', id: p.id, name: p.name, price: p.price, size: 9, qty: 1, img: IMG(p.img, 300), meta: p.cat + ' · ' + p.colour + ' · quick add US 9' });
        openDrawer();
      });
    });
  }

  /* ---------- validation helpers ---------- */
  function validateField(input) {
    var wrap = input.closest('.field'); if (!wrap) return true;
    var ok = true, v = (input.value || '').trim();
    if (input.required && !v) ok = false;
    if (ok && input.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) ok = false;
    if (ok && input.dataset.min && v.length < Number(input.dataset.min)) ok = false;
    if (ok && input.pattern && v && !(new RegExp('^(?:' + input.pattern + ')$')).test(v)) ok = false;
    wrap.classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  function validateForm(form) {
    var ok = true, first = null;
    form.querySelectorAll('input,select,textarea').forEach(function (i) {
      if (!validateField(i)) { ok = false; if (!first) first = i; }
    });
    if (first) first.focus();
    return ok;
  }

  /* ---------- init chrome ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    renderCounts(); renderDrawer(); bindCards(document);
    var header = document.querySelector('header.site');
    if (header) {
      var onScroll = function () { header.classList.toggle('compact', window.scrollY > 60); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    document.querySelectorAll('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openDrawer); });
    var dc = document.getElementById('drawer-close'); if (dc) dc.addEventListener('click', closeDrawer);
    var ov = document.getElementById('overlay'); if (ov) ov.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrawer(); closeMobile(); } });
    var burger = document.getElementById('burger'), mnav = document.getElementById('mobile-nav');
    function closeMobile() { if (mnav) mnav.classList.remove('open'); if (burger) burger.setAttribute('aria-expanded', 'false'); }
    if (burger && mnav) burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(open));
    });
    if (mnav) mnav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMobile); });
    /* reveal */
    var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 }) : null;
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
    /* newsletter + demo forms */
    document.querySelectorAll('[data-newsletter]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = f.querySelector('input[type="email"]');
        if (!input || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) { toast('Enter a valid email to join the drop list (demo).'); if (input) input.focus(); return; }
        f.reset(); toast('You are on the demo drop list. No email was sent.');
      });
    });
    var yr = document.getElementById('year'); if (yr) yr.textContent = new Date().getFullYear();
  });

  window.KY = {
    PRODUCTS: PRODUCTS, IMG: IMG, money: money, esc: esc, byId: byId,
    getCart: getCart, cartSubtotal: cartSubtotal, cartCount: cartCount,
    addToCart: addToCart, setQty: setQty, removeItem: removeItem, clearCart: clearCart,
    getWish: getWish, inWish: inWish, toggleWish: toggleWish,
    load: load, save: save, KEYS: KEYS,
    cardHTML: cardHTML, bindCards: bindCards, toast: toast,
    openDrawer: openDrawer, closeDrawer: closeDrawer,
    validateForm: validateForm, validateField: validateField, renderCounts: renderCounts
  };
})();
