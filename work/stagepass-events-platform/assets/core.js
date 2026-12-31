/* STAGEPASS core logic — pure functions, testable in Node. Portfolio concept by Novelle Media; all data is demo. */
(function (root) {
  "use strict";
  var PROMOS = { STAGE10: 0.10, FIRST5: 0.05 };
  var BOOKING_FEE_RATE = 0.08, TAX_RATE = 0.05;
  function money(n) { return "£" + Number(n || 0).toFixed(2); }
  function lowestPrice(ev) { return Math.min.apply(null, ev.tiers.map(function (t) { return t.price; })); }
  function filterEvents(events, f) {
    f = f || {};
    var out = events.filter(function (ev) {
      if (f.q && (ev.title + " " + ev.artist + " " + ev.venue + " " + ev.city + " " + ev.category).toLowerCase().indexOf(f.q.toLowerCase()) === -1) return false;
      if (f.category && f.category !== "All" && ev.category !== f.category) return false;
      if (f.city && f.city !== "All" && ev.city !== f.city) return false;
      if (f.from && ev.date < f.from) return false;
      if (f.to && ev.date > f.to) return false;
      if (f.maxPrice && lowestPrice(ev) > Number(f.maxPrice)) return false;
      if (f.favsOnly && !(f.favs || []).includes(ev.id)) return false;
      return true;
    });
    if (f.sort === "price-asc") out.sort(function (a, b) { return lowestPrice(a) - lowestPrice(b); });
    else if (f.sort === "price-desc") out.sort(function (a, b) { return lowestPrice(b) - lowestPrice(a); });
    else if (f.sort === "title") out.sort(function (a, b) { return a.title.localeCompare(b.title); });
    else out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    return out;
  }
  function calcTotals(items, promoCode) {
    var subtotal = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    var rate = PROMOS[String(promoCode || "").trim().toUpperCase()] || 0;
    var discount = subtotal * rate;
    var fee = (subtotal - discount) * BOOKING_FEE_RATE;
    var tax = (subtotal - discount + fee) * TAX_RATE;
    var total = subtotal - discount + fee + tax;
    function r(n) { return Math.round(n * 100) / 100; }
    return { subtotal: r(subtotal), discount: r(discount), fee: r(fee), tax: r(tax), total: r(total), promoValid: rate > 0, ticketCount: items.reduce(function (s, i) { return s + i.qty; }, 0) };
  }
  function makeRef(prefix, seed) {
    var s = String(seed || Date.now()) + Math.random();
    var h = 0; for (var i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; }
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", out = "";
    var x = Math.abs(h) || 12345;
    for (var j = 0; j < 6; j++) { x = (x * 1103515245 + 12345) % 2147483648; out += chars[x % chars.length]; }
    return prefix + "-" + out;
  }
  function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || "").trim()); }
  function validateBuyer(b) {
    var errors = {};
    if (!b.name || b.name.trim().length < 2) errors.name = "Enter the buyer's full name.";
    if (!validEmail(b.email)) errors.email = "Enter a valid email address.";
    if (!b.phone || b.phone.replace(/[^\d]/g, "").length < 7) errors.phone = "Enter a valid phone number.";
    if (!b.ack) errors.ack = "Please acknowledge this is a demo checkout — no payment is taken.";
    return errors;
  }
  function validateEvent(ev) {
    var errors = {};
    if (!ev.title || ev.title.trim().length < 3) errors.title = "Give the event a title (3+ characters).";
    if (!ev.artist || !ev.artist.trim()) errors.artist = "Add an artist / host name.";
    if (!ev.venue || !ev.venue.trim()) errors.venue = "Add a venue.";
    if (!ev.city || !ev.city.trim()) errors.city = "Add a city.";
    if (!ev.date || isNaN(Date.parse(ev.date))) errors.date = "Pick a valid date.";
    if (!(Number(ev.price) > 0)) errors.price = "General price must be above £0.";
    if (!(Number(ev.capacity) >= 1)) errors.capacity = "Capacity must be at least 1.";
    return errors;
  }
  function validateContact(c) {
    var errors = {};
    if (!c.name || c.name.trim().length < 2) errors.name = "Enter your name.";
    if (!validEmail(c.email)) errors.email = "Enter a valid email address.";
    if (!c.message || c.message.trim().length < 10) errors.message = "Tell us a little more (10+ characters).";
    return errors;
  }
  function upsertEvent(list, ev) {
    var i = list.findIndex(function (e) { return e.id === ev.id; });
    if (i >= 0) list[i] = ev; else list.push(ev);
    return list;
  }
  function removeEvent(list, id) { return list.filter(function (e) { return e.id !== id; }); }
  var api = { PROMOS: PROMOS, money: money, lowestPrice: lowestPrice, filterEvents: filterEvents, calcTotals: calcTotals, makeRef: makeRef, validEmail: validEmail, validateBuyer: validateBuyer, validateEvent: validateEvent, validateContact: validateContact, upsertEvent: upsertEvent, removeEvent: removeEvent };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.StagepassCore = api;
})(typeof window !== "undefined" ? window : globalThis);
