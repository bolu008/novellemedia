/* KYNETIC configurator UI (classic script — works even if the Three.js CDN/WebGL fails;
   the 3D module listens for 'ky:config' events and mirrors this state). */
(function () {
  'use strict';
  var BASE = 189;
  var COLOURWAYS = [
    { name: 'Volt Strike', upper: '#c6f135', accent: '#141416', sole: '#f2f0e9', lace: '#141416', delta: 0 },
    { name: 'Crimson Rush', upper: '#d7263d', accent: '#f4f2ec', sole: '#f4f2ec', lace: '#f4f2ec', delta: 0 },
    { name: 'Cobalt Surge', upper: '#2451e6', accent: '#c6f135', sole: '#141416', lace: '#c6f135', delta: 10 },
    { name: 'Bone White', upper: '#ede6da', accent: '#d7263d', sole: '#ffffff', lace: '#141416', delta: 0 },
    { name: 'Triple Black', upper: '#1b1b20', accent: '#c6f135', sole: '#26262c', lace: '#c6f135', delta: 15 },
    { name: 'Sunset Fade', upper: '#ff7a1a', accent: '#2b1055', sole: '#f4f2ec', lace: '#f4f2ec', delta: 10 }
  ];
  var FINISHES = [
    { id: 'matte', label: 'Matte knit', delta: 0 },
    { id: 'gloss', label: 'Gloss coat', delta: 12 },
    { id: 'metallic', label: 'Metallic', delta: 28 }
  ];
  var LACES = [
    { label: 'Match colourway', hex: null, delta: 0 },
    { label: 'Volt', hex: '#c6f135', delta: 0 },
    { label: 'White', hex: '#f4f2ec', delta: 0 },
    { label: 'Black', hex: '#141416', delta: 0 },
    { label: 'Gold thread', hex: '#d4a017', delta: 6 }
  ];

  function init(root) {
    if (!root) return;
    var state = { cw: 0, finish: 0, lace: 0, size: 9, qty: 1 };
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function q(sel) { return root.querySelector(sel); }
    function qa(sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
    function price() { return BASE + COLOURWAYS[state.cw].delta + FINISHES[state.finish].delta + LACES[state.lace].delta; }
    function laceHex() { return LACES[state.lace].hex || COLOURWAYS[state.cw].lace; }

    function update() {
      var cw = COLOURWAYS[state.cw], fin = FINISHES[state.finish], lace = LACES[state.lace];
      qa('[data-cw]').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === state.cw)); });
      qa('[data-finish]').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === state.finish)); });
      qa('[data-lace]').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === state.lace)); });
      qa('[data-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.size) === state.size)); });
      var out = { cw: cw.name, finish: fin.label, lace: lace.label, size: 'US ' + state.size, qty: String(state.qty) };
      Object.keys(out).forEach(function (k) { qa('[data-out="' + k + '"]').forEach(function (el) { el.textContent = out[k]; }); });
      qa('[data-out="price"]').forEach(function (el) { el.textContent = window.KY.money(price() * state.qty); });
      qa('[data-out="unit"]').forEach(function (el) { el.textContent = window.KY.money(price()); });
      var bd = q('[data-out="breakdown"]');
      if (bd) {
        bd.innerHTML =
          '<div class="row"><span>VOLT-01 base (demo)</span><span>' + window.KY.money(BASE) + '</span></div>' +
          '<div class="row"><span>Colourway — ' + cw.name + '</span><span>' + (cw.delta ? '+' + window.KY.money(cw.delta) : 'Included') + '</span></div>' +
          '<div class="row"><span>Finish — ' + fin.label + '</span><span>' + (fin.delta ? '+' + window.KY.money(fin.delta) : 'Included') + '</span></div>' +
          '<div class="row"><span>Laces — ' + lace.label + '</span><span>' + (lace.delta ? '+' + window.KY.money(lace.delta) : 'Included') + '</span></div>' +
          '<div class="row"><span>Quantity</span><span>× ' + state.qty + '</span></div>' +
          '<div class="row total"><span>Total (demo)</span><span>' + window.KY.money(price() * state.qty) + '</span></div>';
      }
      window.KY_CURRENT_CONFIG = { cw: cw, finish: fin.id, laceHex: laceHex() };
      document.dispatchEvent(new CustomEvent('ky:config', { detail: window.KY_CURRENT_CONFIG }));
    }

    qa('[data-cw]').forEach(function (b, i) { b.addEventListener('click', function () { state.cw = i; update(); }); });
    qa('[data-finish]').forEach(function (b, i) { b.addEventListener('click', function () { state.finish = i; update(); }); });
    qa('[data-lace]').forEach(function (b, i) { b.addEventListener('click', function () { state.lace = i; update(); }); });
    qa('[data-size]').forEach(function (b) { b.addEventListener('click', function () { state.size = Number(b.dataset.size); update(); }); });
    var dec = q('[data-qty-dec]'), inc = q('[data-qty-inc]');
    if (dec) dec.addEventListener('click', function () { state.qty = Math.max(1, state.qty - 1); update(); });
    if (inc) inc.addEventListener('click', function () { state.qty = Math.min(9, state.qty + 1); update(); });

    var add = q('[data-add-config]');
    if (add) add.addEventListener('click', function () {
      var cw = COLOURWAYS[state.cw];
      window.KY.addToCart({
        key: 'volt01-custom-' + state.cw + '-' + state.finish + '-' + state.lace + '-' + state.size,
        id: 'volt-01-custom', name: 'VOLT-01 Custom — ' + cw.name, price: price(),
        size: state.size, qty: state.qty,
        img: window.KY.IMG('photo-1542291026-7eec264c27ff', 300),
        meta: '3D studio build · ' + FINISHES[state.finish].label + ' · ' + LACES[state.lace].label + ' laces'
      });
      window.KY.openDrawer();
    });

    var spin = q('[data-autorotate]');
    if (spin) {
      spin.setAttribute('aria-pressed', String(!reduced));
      if (reduced) spin.textContent = 'Auto-rotate off (reduced motion)';
      spin.addEventListener('click', function () {
        var on = spin.getAttribute('aria-pressed') !== 'true';
        spin.setAttribute('aria-pressed', String(on));
        if (window.KY_VIEWER) window.KY_VIEWER.setAutoRotate(on);
        else window.KY.toast('3D viewer unavailable — configuration still works below.');
      });
    }
    var reset = q('[data-reset-view]');
    if (reset) reset.addEventListener('click', function () {
      if (window.KY_VIEWER) window.KY_VIEWER.resetView();
      else window.KY.toast('3D viewer unavailable in this browser/session.');
    });
    var snap = q('[data-snapshot]');
    if (snap) snap.addEventListener('click', function () {
      if (!window.KY_VIEWER) { window.KY.toast('Snapshot needs the live 3D viewer.'); return; }
      var a = document.createElement('a');
      a.href = window.KY_VIEWER.snapshot();
      a.download = 'kynetic-volt01-' + COLOURWAYS[state.cw].name.toLowerCase().replace(/\s+/g, '-') + '.png';
      a.click();
      window.KY.toast('Snapshot saved (demo render).');
    });

    /* If the 3D module has not arrived shortly, explain the fallback honestly. */
    setTimeout(function () {
      if (!window.KY_VIEWER) {
        qa('[data-fallback-msg]').forEach(function (el) {
          el.textContent = 'The live 3D viewer could not load (WebGL or CDN unavailable). You can still configure colours, finish, laces and size — pricing and the bag work as normal.';
        });
      }
    }, 7000);

    update();
    return { state: state, price: price };
  }

  window.KY_CONFIG = { BASE: BASE, COLOURWAYS: COLOURWAYS, FINISHES: FINISHES, LACES: LACES, init: init };
})();
