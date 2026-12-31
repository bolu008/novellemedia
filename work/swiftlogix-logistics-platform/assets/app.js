/* SWIFTLOGIX shared data + logic. Demo concept: all data is illustrative,
   user bookings persist only in this browser's localStorage. */
(function (root) {
  "use strict";

  /* ---------- demo network: cities with map coords (x,y in 640x400 space) ---------- */
  var CITIES = [
    { id: "lagos",    name: "Lagos",    country: "Nigeria",      lat: 6.52,  lng: 3.37,   x: 300, y: 238, hub: "LOS Gateway" },
    { id: "abuja",    name: "Abuja",    country: "Nigeria",      lat: 9.06,  lng: 7.49,   x: 316, y: 222, hub: "ABV Sort Centre" },
    { id: "accra",    name: "Accra",    country: "Ghana",        lat: 5.60,  lng: -0.19,  x: 284, y: 244, hub: "ACC Gateway" },
    { id: "nairobi",  name: "Nairobi",  country: "Kenya",        lat: -1.29, lng: 36.82,  x: 392, y: 282, hub: "NBO Hub" },
    { id: "johannesburg", name: "Johannesburg", country: "South Africa", lat: -26.20, lng: 28.05, x: 366, y: 356, hub: "JNB Hub" },
    { id: "cairo",    name: "Cairo",    country: "Egypt",        lat: 30.04, lng: 31.24,  x: 378, y: 128, hub: "CAI Gateway" },
    { id: "london",   name: "London",   country: "United Kingdom", lat: 51.51, lng: -0.13, x: 288, y: 62,  hub: "LHR Gateway" },
    { id: "rotterdam", name: "Rotterdam", country: "Netherlands", lat: 51.92, lng: 4.48,   x: 306, y: 56,  hub: "RTM Port Hub" },
    { id: "dubai",    name: "Dubai",    country: "UAE",          lat: 25.20, lng: 55.27,  x: 448, y: 146, hub: "DXB Hub" },
    { id: "singapore", name: "Singapore", country: "Singapore",   lat: 1.35,  lng: 103.82, x: 560, y: 268, hub: "SIN Hub" },
    { id: "newyork",  name: "New York", country: "United States", lat: 40.71, lng: -74.01, x: 92,  y: 104, hub: "JFK Gateway" },
    { id: "toronto",  name: "Toronto",  country: "Canada",       lat: 43.65, lng: -79.38, x: 74,   y: 88,  hub: "YYZ Gateway" }
  ];
  function cityById(id) { for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) return CITIES[i]; return null; }
  function haversineKm(a, b) {
    var R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLng = (b.lng - a.lng) * Math.PI / 180;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(2 * R * Math.asin(Math.sqrt(s)));
  }

  /* ---------- services & pricing (demo rates) ---------- */
  var SERVICES = {
    standard: { id: "standard", name: "Standard", mult: 1,    days: [5, 8], blurb: "Road & sea consolidation for non-urgent freight." },
    express:  { id: "express",  name: "Express",  mult: 1.65, days: [2, 4], blurb: "Priority linehaul with daily departures." },
    priority: { id: "priority", name: "Priority", mult: 2.4,  days: [1, 2], blurb: "Next-flight-out handling, dedicated courier leg." }
  };
  var RATE = { base: 18, perKg: 2.9, per1000Km: 6.5, fuelPct: 0.12, insurancePct: 0.02, insuranceMin: 4, volumetricDivisor: 5000 };

  function quote(input) {
    var o = cityById(input.origin), d = cityById(input.destination);
    if (!o || !d) return { error: "Choose an origin and a destination." };
    if (o.id === d.id) return { error: "Origin and destination must differ." };
    var weight = Number(input.weightKg), L = Number(input.lengthCm), W = Number(input.widthCm), H = Number(input.heightCm);
    if (!(weight > 0) || weight > 2000) return { error: "Weight must be between 0.1 and 2,000 kg." };
    if (!(L > 0 && W > 0 && H > 0)) return { error: "Enter all three parcel dimensions in cm." };
    var svc = SERVICES[input.service] || SERVICES.standard;
    var distanceKm = haversineKm(o, d);
    var volumetricKg = (L * W * H) / RATE.volumetricDivisor;
    var chargeableKg = Math.max(weight, volumetricKg);
    var base = RATE.base;
    var weightCharge = chargeableKg * RATE.perKg;
    var distanceCharge = (distanceKm / 1000) * RATE.per1000Km * Math.max(1, chargeableKg / 10);
    var subtotal = (base + weightCharge + distanceCharge) * svc.mult;
    var fuel = subtotal * RATE.fuelPct;
    var insurance = 0;
    if (input.insurance) {
      var declared = Math.max(0, Number(input.declaredValue) || 0);
      insurance = Math.max(RATE.insuranceMin, declared * RATE.insurancePct);
    }
    var total = subtotal + fuel + insurance;
    var r2 = function (n) { return Math.round(n * 100) / 100; };
    return {
      origin: o, destination: d, distanceKm: distanceKm,
      volumetricKg: r2(volumetricKg), chargeableKg: r2(chargeableKg),
      service: svc, base: r2(base), weightCharge: r2(weightCharge),
      distanceCharge: r2(distanceCharge), serviceUplift: r2(subtotal - (base + weightCharge + distanceCharge)),
      fuel: r2(fuel), insurance: r2(insurance), total: r2(total),
      etaDays: svc.days
    };
  }

  /* ---------- status workflow ---------- */
  var STATUSES = [
    { id: "label",     name: "Label created",    note: "Shipment registered and label issued." },
    { id: "pickup",    name: "Picked up",        note: "Collected from sender and scanned at origin." },
    { id: "transit",   name: "In transit",       note: "Moving through the Swiftlogix network." },
    { id: "out",       name: "Out for delivery", note: "With the local courier for final delivery." },
    { id: "delivered", name: "Delivered",        note: "Delivered and signed for." }
  ];
  function advanceStatus(idx) { return Math.min(STATUSES.length - 1, Math.max(0, idx) + 1); }
  function regressStatus(idx) { return Math.max(0, Math.min(STATUSES.length - 1, idx) - 1); }
  function statusProgress(idx) { return Math.round((idx / (STATUSES.length - 1)) * 100); }

  /* ---------- demo shipments (illustrative) ---------- */
  var DEMO_SHIPMENTS = [
    { code: "SL-8K2P4QX7", demo: true, origin: "lagos", destination: "london", service: "express", weightKg: 12.5, pieces: 2, status: 2, receiver: "A. Okafor (demo)", sender: "Demo sender", contents: "Textiles (demo)", eta: "In 2 days (demo)", created: "Demo record" },
    { code: "SL-3M7T9WAB", demo: true, origin: "rotterdam", destination: "lagos", service: "standard", weightKg: 240, pieces: 6, status: 2, receiver: "Demo receiver", sender: "Demo sender", contents: "Machinery parts (demo)", eta: "In 6 days (demo)", created: "Demo record" },
    { code: "SL-9QX4K2ZD", demo: true, origin: "dubai", destination: "nairobi", service: "priority", weightKg: 3.2, pieces: 1, status: 3, receiver: "Demo receiver", sender: "Demo sender", contents: "Documents (demo)", eta: "Today (demo)", created: "Demo record" },
    { code: "SL-5RD8N6FH", demo: true, origin: "newyork", destination: "accra", service: "express", weightKg: 8.9, pieces: 3, status: 4, receiver: "Demo receiver", sender: "Demo sender", contents: "Electronics (demo)", eta: "Delivered (demo)", created: "Demo record" },
    { code: "SL-7VB3C9MK", demo: true, origin: "singapore", destination: "johannesburg", service: "standard", weightKg: 64, pieces: 4, status: 1, receiver: "Demo receiver", sender: "Demo sender", contents: "Retail stock (demo)", eta: "In 7 days (demo)", created: "Demo record" }
  ];

  /* ---------- storage ---------- */
  var LS_SHIP = "swiftlogix_shipments_v1", LS_DEMO = "swiftlogix_demo_status_v1", LS_MSG = "swiftlogix_messages_v1";
  function readLS(key, fallback) {
    try { var v = root.localStorage && root.localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function writeLS(key, val) { try { root.localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function userShipments() { var v = readLS(LS_SHIP, []); return Array.isArray(v) ? v : []; }
  function saveUserShipments(list) { writeLS(LS_SHIP, list); }
  function demoOverrides() { var v = readLS(LS_DEMO, {}); return v && typeof v === "object" ? v : {}; }
  function allShipments() {
    var over = demoOverrides();
    var demos = DEMO_SHIPMENTS.map(function (s) {
      var c = {}; for (var k in s) c[k] = s[k];
      if (typeof over[s.code] === "number") c.status = over[s.code];
      return c;
    });
    return userShipments().concat(demos);
  }
  function normalizeCode(code) { return String(code || "").trim().toUpperCase().replace(/\s+/g, ""); }
  function isValidCodeFormat(code) { return /^SL-[A-Z0-9]{8}$/.test(normalizeCode(code)); }
  function findShipment(code, list) {
    var c = normalizeCode(code), pool = list || allShipments();
    for (var i = 0; i < pool.length; i++) if (normalizeCode(pool[i].code) === c) return pool[i];
    return null;
  }
  var CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  function generateCode(rng) {
    var rand = rng || Math.random, out = "SL-";
    for (var i = 0; i < 8; i++) out += CODE_CHARS[Math.floor(rand() * CODE_CHARS.length) % CODE_CHARS.length];
    return out;
  }

  /* ---------- validation ---------- */
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || "").trim()); }
  function validPhone(v) { var d = String(v || "").replace(/[^\d]/g, ""); return d.length >= 7 && d.length <= 15; }
  function validName(v) { return String(v || "").trim().length >= 2; }
  function validAddress(v) { return String(v || "").trim().length >= 8; }

  /* ---------- catalogue content (demo) ---------- */
  var SERVICE_CARDS = [
    { cat: "express", name: "Express Parcel", img: "photo-1566576721346-d4a3b4eaeb55", alt: "Courier loading parcels into a delivery van", line: "Door-to-door parcels with live scan events.", meta: "2–4 days · demo" },
    { cat: "express", name: "Priority Courier", img: "photo-1580674285054-bed31e145f59", alt: "Courier handing a parcel to a recipient", line: "Next-flight-out for time-critical shipments.", meta: "1–2 days · demo" },
    { cat: "freight", name: "Air Freight", img: "photo-1436491865332-7a61a109cc05", alt: "Aircraft wing above clouds at sunset", line: "Consolidated air cargo on scheduled lanes.", meta: "Airport-to-airport · demo" },
    { cat: "freight", name: "Ocean Freight", img: "photo-1494412574643-ff11b0a5c1c3", alt: "Aerial view of stacked shipping containers", line: "FCL and LCL container shipping, port to door.", meta: "FCL / LCL · demo" },
    { cat: "freight", name: "Road Freight", img: "photo-1519003722824-194d4455a60c", alt: "Truck driving on a highway at night", line: "Regional linehaul and last-mile distribution.", meta: "Regional lanes · demo" },
    { cat: "warehousing", name: "Warehousing & Fulfilment", img: "photo-1553413077-190dd305871c", alt: "Tall warehouse shelving with stored goods", line: "Storage, pick-and-pack and returns handling.", meta: "Demo facility data" },
    { cat: "warehousing", name: "Cross-Dock & Sortation", img: "photo-1578575437130-527eed3abbec", alt: "Forklift moving pallets inside a warehouse", line: "High-throughput sortation for regional flows.", meta: "Demo facility data" },
    { cat: "value", name: "Customs Brokerage", img: "photo-1454165804606-c3d57bc86b40", alt: "Documents and laptop on a desk", line: "Documentation and clearance support per lane.", meta: "Per-lane · demo" },
    { cat: "value", name: "Cargo Insurance", img: "photo-1450101499163-c8848c66ca85", alt: "Pen signing an insurance document", line: "Declared-value cover arranged at booking.", meta: "2% of value · demo" }
  ];
  var HUBS = [
    { city: "lagos", region: "africa", type: "Gateway hub", capacity: "Demo capacity band: high", focus: "West Africa inbound sortation and last-mile dispatch." },
    { city: "accra", region: "africa", type: "Gateway", capacity: "Demo capacity band: medium", focus: "Ghana distribution and regional cross-dock." },
    { city: "nairobi", region: "africa", type: "Regional hub", capacity: "Demo capacity band: high", focus: "East Africa air gateway and fulfilment." },
    { city: "johannesburg", region: "africa", type: "Regional hub", capacity: "Demo capacity band: high", focus: "Southern Africa linehaul and warehousing." },
    { city: "cairo", region: "africa", type: "Gateway", capacity: "Demo capacity band: medium", focus: "North Africa gateway and customs handling." },
    { city: "london", region: "europe", type: "Gateway hub", capacity: "Demo capacity band: high", focus: "UK inbound gateway and EU feeder lanes." },
    { city: "rotterdam", region: "europe", type: "Port hub", capacity: "Demo capacity band: high", focus: "Ocean freight consolidation and deconsolidation." },
    { city: "dubai", region: "asia", type: "Regional hub", capacity: "Demo capacity band: high", focus: "Middle East transshipment and air cargo." },
    { city: "singapore", region: "asia", type: "Regional hub", capacity: "Demo capacity band: high", focus: "Southeast Asia consolidation point." },
    { city: "newyork", region: "americas", type: "Gateway hub", capacity: "Demo capacity band: high", focus: "US East Coast gateway and returns processing." },
    { city: "toronto", region: "americas", type: "Gateway", capacity: "Demo capacity band: medium", focus: "Canada distribution and cross-border lanes." },
    { city: "abuja", region: "africa", type: "Sort centre", capacity: "Demo capacity band: medium", focus: "Central Nigeria sortation and dispatch." }
  ];
  var ARTICLES = [
    { id: "volumetric-weight", cat: "Guides", title: "Volumetric weight, explained simply", line: "Why a light but bulky parcel can cost more than a heavy compact one.", img: "photo-1586528116311-ad8dd3c8310d", alt: "Warehouse worker scanning parcels on a conveyor", mins: 4,
      body: ["Carriers price space as well as mass. A parcel that fills a cargo hold but weighs almost nothing still displaces other freight, so the industry charges on whichever is greater: actual weight or volumetric weight.", "The common air-freight formula divides length × width × height (in centimetres) by 5,000. A 60 × 40 × 40 cm box therefore bills as 19.2 kg even if it only weighs 8 kg on the scale.", "## How to keep the bill down", "Right-size your packaging, remove void fill where protection allows, and flat-pack anything that can travel flat. In the Swiftlogix quote calculator you can watch the chargeable weight update live as you change dimensions — try shrinking one side by 10 cm and see the estimate move.", "This article is illustrative portfolio content; always confirm the divisor and rounding rules with your carrier before shipping commercially."] },
    { id: "customs-ready", cat: "Operations", title: "Making a shipment customs-ready", line: "The five data points that prevent most clearance delays.", img: "photo-1605745341112-85968b19335b", alt: "Shipping containers stacked at a port terminal", mins: 5,
      body: ["Most clearance delays are data problems, not inspection problems. A complete commercial invoice, an accurate goods description, correct HS codes, declared value with currency, and the receiver's tax ID where required will clear the majority of shipments without a query.", "Vague descriptions such as “parts” or “gift” invite holds. Describe what the item is, what it is made of, and what it is for.", "## Build it into booking", "A well-designed booking flow asks for these fields up front and validates them before a label exists. That is the pattern demonstrated in this concept's multi-step booking: route, parcel, parties, then service — with a live summary the whole way.", "Regulations vary by lane and change often; treat this as a design demonstration, not customs advice."] },
    { id: "last-mile-visibility", cat: "Insights", title: "Why last-mile visibility matters", line: "Scan events turn “where is it?” into a self-serve answer.", img: "photo-1566576721346-d4a3b4eaeb55", alt: "Courier loading parcels into a delivery van", mins: 3,
      body: ["The final leg is where recipients feel uncertainty most. A small set of honest scan events — picked up, in transit, out for delivery, delivered — answers the majority of tracking questions without a support ticket.", "The key word is honest: an event should mean a physical scan happened, not that a timer elapsed. Interfaces should show the last confirmed event and an ETA range, not false precision.", "## What this concept shows", "The tracking page in this portfolio concept renders that event timeline with route progress and a clearly labelled demo ETA, so the pattern can be evaluated end to end.", "Illustrative content for a portfolio concept; no operational claims are made."] },
    { id: "consolidation-economics", cat: "Insights", title: "The quiet economics of consolidation", line: "How grouping small shipments changes the cost curve.", img: "photo-1553413077-190dd305871c", alt: "Tall warehouse shelving with stored goods", mins: 6,
      body: ["Consolidation trades time for cost: many small shipments share one container, one airway bill and one customs entry, so fixed costs are spread across every kilo on board.", "The trade-off is dwell time. Freight waits for the consolidation to fill or for the scheduled departure, which is why standard services quote wider delivery windows than express.", "## Choosing a service level", "If the goods are replenishment stock, standard consolidation usually wins. If a production line is waiting, express or priority earns its premium. The quote calculator in this concept lets you compare the three levels side by side on the same parcel.", "Demo rates are illustrative only and are not a real quote."] },
    { id: "packaging-that-survives", cat: "Guides", title: "Packaging that survives the network", line: "Drop, stack, vibrate: designing for the journey, not the shelf.", img: "photo-1587293852726-70cdb56c2866", alt: "Orange shipping containers in a yard", mins: 4,
      body: ["Parcels in a sortation network are dropped, stacked under heavier freight, and vibrated for hours. Packaging should be tested against that journey: cushioning on all six sides, a box rated for the contents' weight, and no movement inside when shaken.", "Labels belong on the largest flat face, away from seams and tape, with a duplicate address inside the box for the rare case where the outer label is destroyed.", "## A quick checklist", "Double-wall carton for anything over 10 kg; 5 cm of cushioning around fragile items; H-taping on every seam; and a contents note that matches the customs description.", "General guidance for a portfolio concept — follow your carrier's packaging standards for live freight."] },
    { id: "reading-a-rate-card", cat: "Guides", title: "Reading a freight rate card", line: "Base, per-kilo, distance and fuel: where the total comes from.", img: "photo-1559297434-fae8a1916a79", alt: "Cargo containers and cranes at a harbour", mins: 5,
      body: ["A transparent rate has four moving parts: a base handling fee, a per-kilo charge on chargeable weight, a distance component, and a fuel surcharge that moves with energy prices. Service level then multiplies the subtotal.", "When a quote is itemised this way, shippers can see exactly which lever to pull — smaller box, slower service, or a nearer hub — instead of negotiating blind.", "## Itemised by default", "The calculator in this concept shows every line, including the service uplift and insurance, and labels the result as a demo estimate rather than a binding quote.", "All rates shown in this concept are illustrative demo figures."] }
  ];

  var api = {
    CITIES: CITIES, cityById: cityById, haversineKm: haversineKm, SERVICES: SERVICES, RATE: RATE,
    quote: quote, STATUSES: STATUSES, advanceStatus: advanceStatus, regressStatus: regressStatus,
    statusProgress: statusProgress, DEMO_SHIPMENTS: DEMO_SHIPMENTS, userShipments: userShipments,
    saveUserShipments: saveUserShipments, demoOverrides: demoOverrides, allShipments: allShipments,
    normalizeCode: normalizeCode, isValidCodeFormat: isValidCodeFormat, findShipment: findShipment,
    generateCode: generateCode, validEmail: validEmail, validPhone: validPhone, validName: validName,
    validAddress: validAddress, SERVICE_CARDS: SERVICE_CARDS, HUBS: HUBS, ARTICLES: ARTICLES,
    readLS: readLS, writeLS: writeLS, LS_MSG: LS_MSG, LS_DEMO: LS_DEMO
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SL = api;

  /* ---------- browser chrome (skipped under Node) ---------- */
  if (typeof document === "undefined") return;
  document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector("header.site");
    if (header) {
      var onScroll = function () { header.classList.toggle("compact", window.scrollY > 40); };
      window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    }
    var burger = document.querySelector(".burger"), drawer = document.querySelector(".drawer");
    if (burger && drawer) {
      var close = function () { drawer.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
      burger.addEventListener("click", function () {
        var open = drawer.classList.toggle("open");
        burger.setAttribute("aria-expanded", String(open));
        if (open) { var f = drawer.querySelector("a,button"); if (f) f.focus(); }
      });
      drawer.querySelector(".scrim").addEventListener("click", close);
      drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    }
    var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 }) : null;
    document.querySelectorAll(".reveal").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
    var y = document.querySelector("[data-year]"); if (y) y.textContent = new Date().getFullYear();
  });
  root.slToast = function (msg) {
    var t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3400);
  };
  root.slMoney = function (n) { return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  root.slEsc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
})(typeof window !== "undefined" ? window : globalThis);
