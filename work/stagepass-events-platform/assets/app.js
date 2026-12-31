/* STAGEPASS — Novelle Media portfolio concept. Demo data only; state persists in localStorage. */
(function () {
  "use strict";
  var C = window.StagepassCore;
  var U = function (id, w) { return "https://images.unsplash.com/" + id + "?w=" + (w || 900) + "&q=80&auto=format&fit=crop"; };
  var DEMO_EVENTS = [
    { id: "neon-harbour", title: "Neon Harbour Live", artist: "Mara Vale (demo artist)", category: "Music", city: "London", venue: "Harbour Hall (demo venue)", date: "2027-03-14", time: "19:30", img: "photo-1470229722913-7c0e2dbbafd3", blurb: "A demo headline show: synth-led pop, a full live band and a poster-wall light design.", demoSales: 412, tiers: [{ name: "General", price: 38, left: 240 }, { name: "Balcony", price: 52, left: 86 }, { name: "VIP", price: 95, left: 24 }], lineup: ["19:30 Doors (demo schedule)", "20:00 Support set — The Glass Parade (demo)", "21:00 Mara Vale headline set (demo)"] },
    { id: "bassline-district", title: "Bassline District", artist: "DJ Koda (demo artist)", category: "Club", city: "Manchester", venue: "District Warehouse (demo venue)", date: "2027-03-20", time: "22:00", img: "photo-1514525253161-7a46d19cd819", blurb: "A demo club night built around low-end pressure and a single-room, no-phones floor.", demoSales: 638, tiers: [{ name: "General", price: 24, left: 310 }, { name: "Balcony", price: 36, left: 64 }, { name: "VIP", price: 70, left: 18 }], lineup: ["22:00 Warm-up set (demo schedule)", "00:00 DJ Koda (demo)", "02:00 Closing set (demo)"] },
    { id: "paper-moon-theatre", title: "The Paper Moon", artist: "Northlight Theatre Co. (demo)", category: "Theatre", city: "Edinburgh", venue: "Assembly Rooms (demo venue)", date: "2027-04-02", time: "19:00", img: "photo-1503095396549-807759245b35", blurb: "A demo stage production about a lighthouse keeper who collects other people's dreams.", demoSales: 188, tiers: [{ name: "General", price: 29, left: 142 }, { name: "Balcony", price: 41, left: 58 }, { name: "VIP", price: 68, left: 12 }], lineup: ["19:00 Act I (demo schedule)", "20:05 Interval", "20:25 Act II (demo)"] },
    { id: "summer-static", title: "Summer Static Festival", artist: "Various demo artists", category: "Festival", city: "Bristol", venue: "Static Fields (demo venue)", date: "2027-06-18", time: "12:00", img: "photo-1533174072545-7a4b6ad7a6c3", blurb: "A one-day demo festival: three stages, food row and a sunset headline slot.", demoSales: 920, tiers: [{ name: "General", price: 64, left: 780 }, { name: "Balcony", price: 88, left: 120 }, { name: "VIP", price: 150, left: 40 }], lineup: ["12:00 Gates (demo schedule)", "15:30 Second stage highlights (demo)", "20:45 Sunset headline set (demo)"] },
    { id: "velvet-room-jazz", title: "Velvet Room Sessions", artist: "The Ada Quinn Quartet (demo)", category: "Music", city: "London", venue: "The Velvet Room (demo venue)", date: "2027-03-27", time: "20:00", img: "photo-1493225457124-a3eb161ffa5f", blurb: "A demo late-night jazz session in a candlelit basement room, two sets with an interval.", demoSales: 96, tiers: [{ name: "General", price: 32, left: 74 }, { name: "Balcony", price: 45, left: 30 }, { name: "VIP", price: 80, left: 8 }], lineup: ["20:00 First set (demo schedule)", "21:00 Interval", "21:20 Second set (demo)"] },
    { id: "frame-by-frame", title: "Frame by Frame: Film Night", artist: "Curated by Studio Reel (demo)", category: "Film", city: "Glasgow", venue: "Reel Cinema (demo venue)", date: "2027-04-09", time: "18:45", img: "photo-1524985069026-dd778a71c7b4", blurb: "A demo screening night pairing a restored classic with a live-scored short.", demoSales: 154, tiers: [{ name: "General", price: 16, left: 190 }, { name: "Balcony", price: 22, left: 70 }, { name: "VIP", price: 40, left: 16 }], lineup: ["18:45 Short film + live score (demo schedule)", "19:30 Feature screening (demo)", "21:15 Q&A (demo)"] },
    { id: "creator-summit", title: "Creator Economy Summit", artist: "Demo speaker line-up", category: "Conference", city: "London", venue: "Meridian Centre (demo venue)", date: "2027-05-06", time: "09:00", img: "photo-1540575467063-178a50c2df87", blurb: "A demo one-day conference on audience building, sponsorships and sustainable creative work.", demoSales: 355, tiers: [{ name: "General", price: 119, left: 260 }, { name: "Balcony", price: 159, left: 90 }, { name: "VIP", price: 249, left: 30 }], lineup: ["09:00 Registration (demo schedule)", "10:00 Opening keynote (demo)", "14:00 Sponsorship panel (demo)", "16:30 Closing session (demo)"] },
    { id: "midnight-frequency", title: "Midnight Frequency", artist: "Sable & June (demo artists)", category: "Club", city: "Leeds", venue: "Frequency Club (demo venue)", date: "2027-04-17", time: "23:00", img: "photo-1470225620780-dba8ba36b745", blurb: "A demo back-to-back club set running until the lights come up.", demoSales: 471, tiers: [{ name: "General", price: 21, left: 280 }, { name: "Balcony", price: 33, left: 52 }, { name: "VIP", price: 62, left: 14 }], lineup: ["23:00 Doors (demo schedule)", "00:30 Sable & June B2B (demo)", "04:00 Close (demo)"] },
    { id: "golden-hour-acoustic", title: "Golden Hour Acoustic", artist: "Elio Fern (demo artist)", category: "Music", city: "Bristol", venue: "Rooftop Garden (demo venue)", date: "2027-05-22", time: "18:30", img: "photo-1516450360452-9312f5e86fc7", blurb: "A demo stripped-back rooftop set timed to finish as the sun goes down.", demoSales: 132, tiers: [{ name: "General", price: 27, left: 96 }, { name: "Balcony", price: 39, left: 34 }, { name: "VIP", price: 74, left: 10 }], lineup: ["18:30 Support set (demo schedule)", "19:30 Elio Fern (demo)", "20:45 Sunset finale (demo)"] },
    { id: "grand-illusion", title: "The Grand Illusion Show", artist: "Viktor Hale (demo performer)", category: "Theatre", city: "Manchester", venue: "Grand Playhouse (demo venue)", date: "2027-05-29", time: "19:30", img: "photo-1429962714451-bb934ecdc4ec", blurb: "A demo evening of stage illusion, close-up magic in the foyer and one impossible finale.", demoSales: 264, tiers: [{ name: "General", price: 34, left: 220 }, { name: "Balcony", price: 48, left: 88 }, { name: "VIP", price: 89, left: 20 }], lineup: ["19:30 Part one (demo schedule)", "20:30 Interval + foyer magic (demo)", "20:50 Finale (demo)"] }
  ];
  var ARTICLES = [
    { id: "selling-out-without-hype", title: "Selling out without the hype", category: "Organiser notes", date: "2027-02-18", img: "photo-1501281668745-f7f57925c3b4", excerpt: "Why honest availability and clear pricing beat countdown timers — a demo journal piece.", body: ["This is a demo article written for the STAGEPASS portfolio concept. It is not advice from a real organiser and quotes no real sales figures.", "The argument is simple: people buy tickets when the page answers three questions fast — what is it, when is it, and what will it cost in total. Everything else is decoration.", "Clear tier pricing, honest remaining-availability labels and a checkout that shows fees before the final step all reduce drop-off far more reliably than artificial urgency."] },
    { id: "poster-first-design", title: "Poster-first: designing event pages that scan", category: "Design", date: "2027-02-25", img: "photo-1492684223066-81342ee5ff30", excerpt: "Treating every event card like a gig poster — a demo journal piece.", body: ["This is a demo article for the STAGEPASS portfolio concept.", "Gig posters solved scanning a century ago: one image, one name, one date. Event cards that borrow that discipline — consistent image ratio, one badge, one information line — let a full grid be read at a glance.", "The rest of the detail belongs on the event page, revealed when someone has already decided they are interested."] },
    { id: "the-wallet-is-the-ticket", title: "The wallet is the ticket now", category: "Product", date: "2027-03-04", img: "photo-1540039155733-5bb30b53aa14", excerpt: "What a ticket wallet has to do on the night — a demo journal piece.", body: ["This is a demo article for the STAGEPASS portfolio concept. The QR-style codes in this demo are decorative patterns, not scannable tickets.", "On the night, a ticket wallet has one job: show the right code, big, offline, in under five seconds. Transfer and cancel actions matter earlier in the week; brightness and contrast matter at the door.", "Designing for the door queue first, and the dashboard second, keeps priorities honest."] }
  ];
  function load(key, fallback) { try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function allEvents() { return DEMO_EVENTS.concat(load("sp_custom_events", [])); }
  function findEvent(id) { return allEvents().find(function (e) { return e.id === id; }); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmtDate(d) { var dt = new Date(d + "T12:00:00"); return isNaN(dt) ? d : dt.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }
  function toast(msg) { var t = document.querySelector(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); } t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3200); }
  function qrSVG(seed) {
    var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    var cells = "", n = 21, s = 100 / n;
    function rnd() { h ^= h << 13; h ^= h >> 17; h ^= h << 5; return ((h >>> 0) % 100) / 100; }
    function finder(x, y) { return '<rect x="' + x * s + '" y="' + y * s + '" width="' + 7 * s + '" height="' + 7 * s + '" fill="#111"/><rect x="' + (x + 1) * s + '" y="' + (y + 1) * s + '" width="' + 5 * s + '" height="' + 5 * s + '" fill="#fff"/><rect x="' + (x + 2) * s + '" y="' + (y + 2) * s + '" width="' + 3 * s + '" height="' + 3 * s + '" fill="#111"/>'; }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue;
      if (rnd() > 0.52) cells += '<rect x="' + (x * s).toFixed(2) + '" y="' + (y * s).toFixed(2) + '" width="' + s.toFixed(2) + '" height="' + s.toFixed(2) + '" fill="#111"/>';
    }
    return '<svg viewBox="0 0 100 100" role="img" aria-label="Decorative demo QR-style code (not scannable)"><rect width="100" height="100" fill="#fff"/>' + cells + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7) + "</svg>";
  }
  /* basket */
  function basket() { return load("sp_basket", []); }
  function setBasket(b) { save("sp_basket", b); updateBasketUI(); }
  function basketCount() { return basket().reduce(function (s, i) { return s + i.qty; }, 0); }
  function updateBasketUI() {
    document.querySelectorAll(".basket-count").forEach(function (el) { el.textContent = basketCount(); el.style.display = basketCount() ? "grid" : "none"; });
    var body = document.getElementById("drawer-body"); if (!body) return;
    var b = basket();
    if (!b.length) { body.innerHTML = '<div class="empty"><h3>Your basket is empty</h3><p style="margin:10px 0 18px">Demo tickets you add will appear here.</p><a class="btn" href="events.html">Browse demo events</a></div>'; }
    else {
      body.innerHTML = b.map(function (i, idx) {
        return '<div style="display:flex;justify-content:space-between;gap:14px;padding:14px 0;border-bottom:1px solid var(--line)"><div><strong>' + esc(i.title) + '</strong><div class="small muted">' + esc(i.tier) + ' · ' + esc(fmtDate(i.date)) + ' · demo ticket</div><div class="small">' + C.money(i.price) + ' × ' + i.qty + '</div></div><button class="icon-btn" data-remove="' + idx + '" aria-label="Remove ' + esc(i.title) + ' from basket">×</button></div>';
      }).join("");
      body.querySelectorAll("[data-remove]").forEach(function (btn) { btn.addEventListener("click", function () { var bb = basket(); bb.splice(Number(btn.dataset.remove), 1); setBasket(bb); toast("Removed from basket."); }); });
    }
    var foot = document.getElementById("drawer-foot");
    if (foot) { var t = C.calcTotals(b, ""); foot.innerHTML = b.length ? '<div class="rows"><div><span class="muted">Subtotal (demo)</span><strong>' + C.money(t.subtotal) + '</strong></div><div><span class="muted">Fees + tax shown at checkout</span><span></span></div></div><a class="btn" style="width:100%;justify-content:center;margin-top:16px" href="checkout.html">Go to demo checkout</a>' : ""; }
  }
  function openDrawer() { document.querySelector(".drawer").classList.add("open"); document.querySelector(".drawer-overlay").classList.add("open"); document.querySelector(".drawer").setAttribute("aria-hidden", "false"); }
  function closeDrawer() { document.querySelector(".drawer").classList.remove("open"); document.querySelector(".drawer-overlay").classList.remove("open"); document.querySelector(".drawer").setAttribute("aria-hidden", "true"); }
  function cardHTML(ev) {
    var favs = load("sp_favs", []), fav = favs.includes(ev.id);
    return '<article class="card"><a href="event.html?id=' + encodeURIComponent(ev.id) + '" style="text-decoration:none;color:inherit"><img class="poster" src="' + U(ev.img, 700) + '" alt="Demo poster image for ' + esc(ev.title) + '" loading="lazy"></a><div class="card-body"><span class="badge">' + esc(ev.category) + ' · demo</span><h3>' + esc(ev.title) + '</h3><p class="meta">' + esc(fmtDate(ev.date)) + ' · ' + esc(ev.time) + '<br>' + esc(ev.venue) + ', ' + esc(ev.city) + '</p><div class="price"><span>From ' + C.money(C.lowestPrice(ev)) + ' <span class="small muted">demo price</span></span><span style="display:flex;align-items:center;gap:8px"><button class="fav-btn" data-fav="' + esc(ev.id) + '" aria-pressed="' + fav + '" aria-label="Save ' + esc(ev.title) + ' to favourites">' + (fav ? "♥" : "♡") + '</button><a href="event.html?id=' + encodeURIComponent(ev.id) + '" aria-label="View ' + esc(ev.title) + '" style="text-decoration:none"><span class="arrow">→</span></a></span></div></div></article>';
  }
  function bindFavs(scope) {
    (scope || document).querySelectorAll("[data-fav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var favs = load("sp_favs", []), id = btn.dataset.fav;
        if (favs.includes(id)) { favs = favs.filter(function (f) { return f !== id; }); toast("Removed from favourites."); }
        else { favs.push(id); toast("Saved to favourites (stored in this browser)."); }
        save("sp_favs", favs);
        document.querySelectorAll('[data-fav="' + id + '"]').forEach(function (b) { var on = favs.includes(id); b.setAttribute("aria-pressed", on); b.textContent = on ? "♥" : "♡"; });
        if (document.body.dataset.page === "events" && document.getElementById("f-favs") && document.getElementById("f-favs").checked) renderEvents();
      });
    });
  }
  function revealInit() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }
  function chromeInit() {
    var header = document.querySelector("header.site");
    addEventListener("scroll", function () { header.classList.toggle("compact", scrollY > 60); }, { passive: true });
    var burger = document.querySelector(".burger"), mnav = document.querySelector(".mobile-nav");
    if (burger) burger.addEventListener("click", function () { var open = mnav.classList.toggle("open"); burger.setAttribute("aria-expanded", open); });
    document.querySelectorAll("[data-open-basket]").forEach(function (b) { b.addEventListener("click", openDrawer); });
    var ov = document.querySelector(".drawer-overlay"); if (ov) ov.addEventListener("click", closeDrawer);
    var dc = document.querySelector("[data-close-drawer]"); if (dc) dc.addEventListener("click", closeDrawer);
    addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDrawer(); document.querySelectorAll(".modal-overlay.open").forEach(function (m) { m.classList.remove("open"); }); } });
    updateBasketUI(); revealInit();
  }
  /* ---------- HOME ---------- */
  function initHome() {
    var evs = allEvents();
    var track = document.getElementById("carousel-track");
    track.innerHTML = evs.slice(0, 6).map(function (ev) {
      return '<div class="slide"><a href="event.html?id=' + ev.id + '"><img src="' + U(ev.img, 1000) + '" alt="Demo poster image for ' + esc(ev.title) + '"></a><div class="cap"><div><strong>' + esc(ev.title) + '</strong><div class="small muted">' + esc(fmtDate(ev.date)) + ' · ' + esc(ev.city) + ' · demo event</div></div><strong>From ' + C.money(C.lowestPrice(ev)) + '</strong></div></div>';
    }).join("");
    var step = function () { return Math.min(580, track.clientWidth * 0.88); };
    document.getElementById("car-prev").addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    document.getElementById("car-next").addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") track.scrollBy({ left: step(), behavior: "smooth" }); if (e.key === "ArrowLeft") track.scrollBy({ left: -step(), behavior: "smooth" }); });
    var down = false, startX = 0, startL = 0;
    track.addEventListener("pointerdown", function (e) { down = true; startX = e.clientX; startL = track.scrollLeft; track.classList.add("dragging"); });
    addEventListener("pointermove", function (e) { if (down) track.scrollLeft = startL - (e.clientX - startX); });
    addEventListener("pointerup", function () { down = false; track.classList.remove("dragging"); });
    var pinTrack = document.getElementById("pin-track");
    pinTrack.innerHTML = evs.slice(2, 8).map(function (ev) {
      return '<div class="pin-card"><a href="event.html?id=' + ev.id + '"><img src="' + U(ev.img, 800) + '" alt="Demo poster image for ' + esc(ev.title) + '" loading="lazy"></a><div class="cap"><div><strong>' + esc(ev.title) + '</strong><div class="small muted">' + esc(ev.category) + ' · ' + esc(ev.city) + ' · demo</div></div><span class="accent" style="font-weight:800">' + C.money(C.lowestPrice(ev)) + '+</span></div></div>';
    }).join("");
    var pin = document.querySelector(".pin-section");
    var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && innerWidth > 760) {
      var onScroll = function () {
        var r = pin.getBoundingClientRect(), total = pin.offsetHeight - innerHeight;
        var p = Math.min(1, Math.max(0, -r.top / total));
        var max = pinTrack.scrollWidth - innerWidth + 80;
        pinTrack.style.transform = "translateX(" + (-p * Math.max(0, max)) + "px)";
      };
      addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();
    }
    var grid = document.getElementById("home-grid");
    grid.innerHTML = evs.slice(0, 8).map(cardHTML).join(""); bindFavs(grid);
  }
  /* ---------- EVENTS ---------- */
  function renderEvents() {
    var f = { q: document.getElementById("f-q").value, category: document.getElementById("f-cat").value, city: document.getElementById("f-city").value, from: document.getElementById("f-from").value, to: document.getElementById("f-to").value, maxPrice: document.getElementById("f-price").value, sort: document.getElementById("f-sort").value, favsOnly: document.getElementById("f-favs").checked, favs: load("sp_favs", []) };
    var out = C.filterEvents(allEvents(), f);
    var grid = document.getElementById("events-grid"), empty = document.getElementById("events-empty");
    document.getElementById("events-count").textContent = out.length + " demo event" + (out.length === 1 ? "" : "s") + " found";
    grid.innerHTML = out.map(cardHTML).join(""); bindFavs(grid);
    grid.style.display = out.length ? "" : "none"; empty.style.display = out.length ? "none" : "";
  }
  function initEvents() {
    var evs = allEvents();
    var cats = ["All"].concat(Array.from(new Set(evs.map(function (e) { return e.category; }))));
    var cities = ["All"].concat(Array.from(new Set(evs.map(function (e) { return e.city; }))));
    document.getElementById("f-cat").innerHTML = cats.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
    document.getElementById("f-city").innerHTML = cities.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
    var params = new URLSearchParams(location.search);
    if (params.get("category")) document.getElementById("f-cat").value = params.get("category");
    if (params.get("city")) document.getElementById("f-city").value = params.get("city");
    ["f-q", "f-cat", "f-city", "f-from", "f-to", "f-price", "f-sort", "f-favs"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", renderEvents);
      document.getElementById(id).addEventListener("change", renderEvents);
    });
    document.getElementById("f-reset").addEventListener("click", function () {
      ["f-q", "f-from", "f-to", "f-price"].forEach(function (id) { document.getElementById(id).value = ""; });
      document.getElementById("f-cat").value = "All"; document.getElementById("f-city").value = "All";
      document.getElementById("f-sort").value = "date"; document.getElementById("f-favs").checked = false; renderEvents();
    });
    renderEvents();
  }
  /* ---------- EVENT DETAIL ---------- */
  function initEvent() {
    var id = new URLSearchParams(location.search).get("id");
    var ev = findEvent(id) || DEMO_EVENTS[0];
    document.title = ev.title + " (demo) — STAGEPASS";
    var gallery = [ev.img, "photo-1459749411175-04bf5292ceea", "photo-1524368535928-5b5e00ddc76b", "photo-1508700115892-45ecd05ae2ad"];
    document.getElementById("ev-main").src = U(gallery[0], 1200);
    document.getElementById("ev-main").alt = "Demo poster image for " + ev.title;
    document.getElementById("ev-thumbs").innerHTML = gallery.map(function (g, i) {
      return '<button type="button" data-g="' + i + '" aria-current="' + (i === 0) + '" aria-label="Show gallery image ' + (i + 1) + '"><img src="' + U(g, 300) + '" alt="Demo gallery image ' + (i + 1) + ' for ' + esc(ev.title) + '"></button>';
    }).join("");
    document.querySelectorAll("[data-g]").forEach(function (b) { b.addEventListener("click", function () {
      document.getElementById("ev-main").src = U(gallery[Number(b.dataset.g)], 1200);
      document.querySelectorAll("[data-g]").forEach(function (x) { x.setAttribute("aria-current", x === b); });
    }); });
    document.getElementById("ev-badge").textContent = ev.category + " · demo event";
    document.getElementById("ev-title").textContent = ev.title;
    document.getElementById("ev-meta").textContent = ev.artist + " · " + fmtDate(ev.date) + " · " + ev.time + " · " + ev.venue + ", " + ev.city;
    document.getElementById("ev-blurb").textContent = ev.blurb;
    document.getElementById("ev-lineup").innerHTML = (ev.lineup || []).map(function (l) { return "<li><span>" + esc(l) + "</span></li>"; }).join("");
    var favBtn = document.getElementById("ev-fav");
    favBtn.dataset.fav = ev.id;
    var fav = load("sp_favs", []).includes(ev.id);
    favBtn.setAttribute("aria-pressed", fav); favBtn.textContent = fav ? "♥ Saved" : "♡ Save to favourites";
    favBtn.addEventListener("click", function () {
      var favs = load("sp_favs", []);
      if (favs.includes(ev.id)) favs = favs.filter(function (f) { return f !== ev.id; }); else favs.push(ev.id);
      save("sp_favs", favs); var on = favs.includes(ev.id);
      favBtn.setAttribute("aria-pressed", on); favBtn.textContent = on ? "♥ Saved" : "♡ Save to favourites";
      toast(on ? "Saved to favourites." : "Removed from favourites.");
    });
    var selected = 0, qty = 2;
    var tiersEl = document.getElementById("ev-tiers");
    function renderTiers() {
      tiersEl.innerHTML = ev.tiers.map(function (t, i) {
        return '<label class="tier' + (i === selected ? " selected" : "") + '"><span style="display:flex;gap:12px;align-items:center"><input type="radio" name="tier" value="' + i + '"' + (i === selected ? " checked" : "") + '><span><strong>' + esc(t.name) + '</strong><div class="small muted">' + t.left + ' remaining (demo availability)</div></span></span><strong>' + C.money(t.price) + ' <span class="small muted">demo</span></strong></label>';
      }).join("");
      tiersEl.querySelectorAll("input").forEach(function (r) { r.addEventListener("change", function () { selected = Number(r.value); renderTiers(); }); });
      document.getElementById("ev-total").textContent = C.money(ev.tiers[selected].price * qty);
      document.getElementById("qty-val").textContent = qty;
    }
    document.getElementById("qty-minus").addEventListener("click", function () { qty = Math.max(1, qty - 1); renderTiers(); });
    document.getElementById("qty-plus").addEventListener("click", function () { qty = Math.min(10, qty + 1); renderTiers(); });
    renderTiers();
    document.getElementById("ev-add").addEventListener("click", function () {
      var t = ev.tiers[selected], b = basket();
      var existing = b.find(function (i) { return i.eventId === ev.id && i.tier === t.name; });
      if (existing) existing.qty = Math.min(10, existing.qty + qty);
      else b.push({ eventId: ev.id, title: ev.title, tier: t.name, price: t.price, qty: qty, date: ev.date, venue: ev.venue, city: ev.city });
      setBasket(b); openDrawer(); toast("Added " + qty + " demo ticket(s) to your basket.");
    });
    var rel = allEvents().filter(function (e) { return e.id !== ev.id; }).slice(0, 4);
    var rg = document.getElementById("related-grid"); rg.innerHTML = rel.map(cardHTML).join(""); bindFavs(rg);
  }
  /* ---------- CHECKOUT ---------- */
  function initCheckout() {
    var step = 1, promo = "";
    var stepsEl = document.querySelectorAll(".steps span");
    function show(n) {
      step = n;
      [1, 2, 3].forEach(function (i) { document.getElementById("step-" + i).style.display = i === n ? "" : "none"; });
      stepsEl.forEach(function (s, i) { s.className = i + 1 === n ? "active" : (i + 1 < n ? "done" : ""); });
      renderSummary();
    }
    function renderSummary() {
      var b = basket(), t = C.calcTotals(b, promo);
      var el = document.getElementById("summary");
      if (!b.length) { el.innerHTML = '<div class="empty"><h3>Basket empty</h3><p style="margin:10px 0 16px">Add demo tickets before checkout.</p><a class="btn" href="events.html">Browse demo events</a></div>'; return; }
      el.innerHTML = b.map(function (i) { return '<div style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><div><strong>' + esc(i.title) + '</strong><div class="small muted">' + esc(i.tier) + ' × ' + i.qty + ' · demo</div></div><span>' + C.money(i.price * i.qty) + "</span></div>"; }).join("")
        + '<div class="rows" style="margin-top:8px"><div><span class="muted">Subtotal</span><span>' + C.money(t.subtotal) + "</span></div>"
        + (t.discount ? '<div><span class="muted">Promo discount</span><span class="accent">−' + C.money(t.discount) + "</span></div>" : "")
        + '<div><span class="muted">Booking fee (8% demo)</span><span>' + C.money(t.fee) + '</span></div><div><span class="muted">Tax (5% demo)</span><span>' + C.money(t.tax) + '</span></div><div><strong>Total (demo — nothing is charged)</strong><strong>' + C.money(t.total) + "</strong></div></div>";
      document.getElementById("review-summary").innerHTML = el.innerHTML;
    }
    document.getElementById("promo-apply").addEventListener("click", function () {
      promo = document.getElementById("promo").value.trim().toUpperCase();
      var t = C.calcTotals(basket(), promo);
      document.getElementById("promo-msg").textContent = !promo ? "" : (t.promoValid ? "Demo promo applied: " + promo : "That demo promo code was not recognised. Try STAGE10.");
      renderSummary();
    });
    document.getElementById("to-step-2").addEventListener("click", function () { if (!basket().length) { toast("Your basket is empty."); return; } show(2); });
    document.getElementById("back-1").addEventListener("click", function () { show(1); });
    document.getElementById("to-step-3").addEventListener("click", function () {
      var buyer = { name: document.getElementById("b-name").value, email: document.getElementById("b-email").value, phone: document.getElementById("b-phone").value, ack: document.getElementById("b-ack").checked };
      var errors = C.validateBuyer(buyer);
      ["name", "email", "phone", "ack"].forEach(function (k) { document.getElementById("err-" + k).textContent = errors[k] || ""; });
      if (Object.keys(errors).length) { toast("Please fix the highlighted fields."); return; }
      document.getElementById("review-buyer").textContent = buyer.name + " · " + buyer.email + " · " + buyer.phone;
      show(3);
    });
    document.getElementById("back-2").addEventListener("click", function () { show(2); });
    document.getElementById("place-order").addEventListener("click", function () {
      var b = basket(); if (!b.length) return;
      var t = C.calcTotals(b, promo);
      var orderRef = C.makeRef("SP", Date.now());
      var tickets = [];
      b.forEach(function (i) { for (var k = 0; k < i.qty; k++) tickets.push({ ref: C.makeRef("TKT", orderRef + i.eventId + k + Math.random()), eventId: i.eventId, title: i.title, tier: i.tier, price: i.price, date: i.date, venue: i.venue, city: i.city, status: "valid" }); });
      var order = { ref: orderRef, buyer: document.getElementById("b-name").value, email: document.getElementById("b-email").value, total: t.total, placedAt: new Date().toISOString(), tickets: tickets };
      var orders = load("sp_orders", []); orders.unshift(order); save("sp_orders", orders);
      setBasket([]);
      document.getElementById("checkout-flow").style.display = "none";
      var conf = document.getElementById("confirmation"); conf.style.display = "";
      document.getElementById("conf-ref").textContent = orderRef;
      document.getElementById("conf-total").textContent = C.money(t.total) + " (demo total — no payment taken)";
      document.getElementById("conf-tickets").innerHTML = tickets.map(function (tk) {
        return '<div class="ticket"><div><span class="badge">Demo ticket</span><h3 style="margin:10px 0 6px">' + esc(tk.title) + '</h3><p class="muted small">' + esc(tk.tier) + ' · ' + esc(fmtDate(tk.date)) + '<br>' + esc(tk.venue) + ', ' + esc(tk.city) + '<br>Ticket ref: <strong style="color:var(--text)">' + tk.ref + "</strong></p></div><div><div class=\"qr\">" + qrSVG(tk.ref) + '</div><p class="small muted" style="text-align:center;margin-top:6px">Demo code — not scannable</p></div></div>';
      }).join("");
      toast("Demo order confirmed: " + orderRef);
      conf.scrollIntoView({ behavior: "smooth" });
    });
    show(1);
  }
  /* ---------- WALLET ---------- */
  function initTickets() {
    function render() {
      var orders = load("sp_orders", []);
      var el = document.getElementById("wallet"), empty = document.getElementById("wallet-empty");
      var all = [];
      orders.forEach(function (o) { o.tickets.forEach(function (t) { all.push({ order: o, ticket: t }); }); });
      empty.style.display = all.length ? "none" : "";
      document.getElementById("wallet-actions").style.display = all.length ? "" : "none";
      el.innerHTML = all.map(function (x) {
        var t = x.ticket;
        return '<div class="ticket"><div><span class="badge">' + (t.status === "valid" ? "Demo ticket · valid" : "Demo ticket · " + esc(t.status)) + '</span><h3 style="margin:10px 0 6px">' + esc(t.title) + '</h3><p class="muted small">' + esc(t.tier) + ' · ' + esc(fmtDate(t.date)) + '<br>' + esc(t.venue) + ', ' + esc(t.city) + '<br>Ticket ref: <strong style="color:var(--text)">' + t.ref + '</strong> · Order: ' + x.order.ref + (t.transferredTo ? "<br>Transferred to: " + esc(t.transferredTo) : "") + '</p><div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">' + (t.status === "valid" ? '<button class="btn ghost small" data-transfer="' + t.ref + '">Transfer</button><button class="btn ghost small" data-cancel="' + t.ref + '">Cancel ticket</button>' : "") + "</div></div><div><div class=\"qr\" style=\"" + (t.status !== "valid" ? "opacity:.3" : "") + "\">" + qrSVG(t.ref) + '</div><p class="small muted" style="text-align:center;margin-top:6px">Demo code — not scannable</p></div></div>';
      }).join("");
      el.querySelectorAll("[data-cancel]").forEach(function (btn) { btn.addEventListener("click", function () { mutate(btn.dataset.cancel, function (t) { t.status = "cancelled"; }); toast("Demo ticket cancelled."); }); });
      el.querySelectorAll("[data-transfer]").forEach(function (btn) { btn.addEventListener("click", function () {
        var ref = btn.dataset.transfer;
        document.getElementById("transfer-ref").textContent = ref;
        document.getElementById("transfer-modal").classList.add("open");
        document.getElementById("transfer-confirm").onclick = function () {
          var email = document.getElementById("transfer-email").value;
          if (!C.validEmail(email)) { document.getElementById("err-transfer").textContent = "Enter a valid email address."; return; }
          mutate(ref, function (t) { t.status = "transferred"; t.transferredTo = email; });
          document.getElementById("transfer-modal").classList.remove("open");
          toast("Demo ticket transferred to " + email + " (recorded locally only).");
        };
      }); });
    }
    function mutate(ref, fn) {
      var orders = load("sp_orders", []);
      orders.forEach(function (o) { o.tickets.forEach(function (t) { if (t.ref === ref) fn(t); }); });
      save("sp_orders", orders); render();
    }
    document.getElementById("wallet-clear").addEventListener("click", function () { save("sp_orders", []); render(); toast("Wallet cleared from this browser."); });
    document.getElementById("transfer-close").addEventListener("click", function () { document.getElementById("transfer-modal").classList.remove("open"); });
    render();
  }
  /* ---------- DASHBOARD ---------- */
  function initDashboard() {
    function render() {
      var custom = load("sp_custom_events", []), orders = load("sp_orders", []);
      var userTickets = orders.reduce(function (s, o) { return s + o.tickets.filter(function (t) { return t.status === "valid"; }).length; }, 0);
      var userRevenue = orders.reduce(function (s, o) { return s + o.total; }, 0);
      var demoSold = DEMO_EVENTS.reduce(function (s, e) { return s + e.demoSales; }, 0);
      document.getElementById("stat-events").textContent = allEvents().length;
      document.getElementById("stat-custom").textContent = custom.length;
      document.getElementById("stat-demo-sold").textContent = demoSold.toLocaleString("en-GB");
      document.getElementById("stat-user").textContent = userTickets;
      document.getElementById("stat-revenue").textContent = C.money(userRevenue);
      var chartData = allEvents().slice(0, 8).map(function (ev) {
        var mine = 0; orders.forEach(function (o) { o.tickets.forEach(function (t) { if (t.eventId === ev.id && t.status === "valid") mine++; }); });
        return { label: ev.title.split(" ")[0], value: (ev.demoSales || 0) + mine };
      });
      var max = Math.max.apply(null, chartData.map(function (d) { return d.value; }).concat([1]));
      document.getElementById("chart").innerHTML = chartData.map(function (d) {
        return '<div class="bar-col"><span style="color:var(--muted)">' + d.value + '</span><div class="bar" data-h="' + Math.round(d.value / max * 78) + '"></div><span>' + esc(d.label) + "</span></div>";
      }).join("");
      requestAnimationFrame(function () { setTimeout(function () { document.querySelectorAll(".bar").forEach(function (b) { b.style.height = b.dataset.h + "%"; }); }, 60); });
      var tbody = document.getElementById("dash-events");
      tbody.innerHTML = allEvents().map(function (ev) {
        var isCustom = custom.some(function (c) { return c.id === ev.id; });
        return "<tr><td><strong>" + esc(ev.title) + '</strong><div class="small muted">' + (isCustom ? "Your event (local)" : "Seeded demo event") + "</div></td><td>" + esc(fmtDate(ev.date)) + "</td><td>" + esc(ev.city) + "</td><td>" + C.money(C.lowestPrice(ev)) + "+</td><td>" + (ev.demoSales || 0) + ' <span class="small muted">demo</span></td><td style="white-space:nowrap">' + (isCustom ? '<a class="btn ghost small" href="create-event.html?id=' + ev.id + '">Edit</a> <button class="btn ghost small" data-del="' + ev.id + '">Delete</button>' : '<a class="btn ghost small" href="event.html?id=' + ev.id + '">View</a>') + "</td></tr>";
      }).join("");
      tbody.querySelectorAll("[data-del]").forEach(function (btn) { btn.addEventListener("click", function () {
        save("sp_custom_events", C.removeEvent(load("sp_custom_events", []), btn.dataset.del));
        toast("Event deleted from this browser."); render();
      }); });
      document.getElementById("dash-empty").style.display = custom.length ? "none" : "";
      var ordersEl = document.getElementById("dash-orders");
      ordersEl.innerHTML = orders.length ? orders.map(function (o) {
        return "<li><span><strong>" + o.ref + '</strong> <span class="muted small">' + esc(o.buyer) + " · " + o.tickets.length + " demo ticket(s)</span></span><strong>" + C.money(o.total) + "</strong></li>";
      }).join("") : '<li><span class="muted">No demo orders yet — complete a demo checkout and it will appear here.</span></li>';
    }
    render();
  }
  /* ---------- CREATE / EDIT ---------- */
  function initCreate() {
    var id = new URLSearchParams(location.search).get("id");
    var existing = id ? load("sp_custom_events", []).find(function (e) { return e.id === id; }) : null;
    if (existing) {
      document.getElementById("create-title").textContent = "Edit your event";
      document.getElementById("c-title").value = existing.title; document.getElementById("c-artist").value = existing.artist;
      document.getElementById("c-category").value = existing.category; document.getElementById("c-city").value = existing.city;
      document.getElementById("c-venue").value = existing.venue; document.getElementById("c-date").value = existing.date;
      document.getElementById("c-time").value = existing.time; document.getElementById("c-price").value = existing.tiers[0].price;
      document.getElementById("c-capacity").value = existing.tiers[0].left; document.getElementById("c-blurb").value = existing.blurb;
    }
    document.getElementById("create-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var data = { title: document.getElementById("c-title").value, artist: document.getElementById("c-artist").value, venue: document.getElementById("c-venue").value, city: document.getElementById("c-city").value, date: document.getElementById("c-date").value, price: document.getElementById("c-price").value, capacity: document.getElementById("c-capacity").value };
      var errors = C.validateEvent(data);
      ["title", "artist", "venue", "city", "date", "price", "capacity"].forEach(function (k) { document.getElementById("err-c-" + k).textContent = errors[k] || ""; });
      if (Object.keys(errors).length) { toast("Please fix the highlighted fields."); return; }
      var price = Number(data.price), cap = Number(data.capacity);
      var ev = {
        id: existing ? existing.id : "custom-" + C.makeRef("EV", data.title + Date.now()).slice(3).toLowerCase(),
        title: data.title.trim(), artist: data.artist.trim(), category: document.getElementById("c-category").value,
        city: data.city.trim(), venue: data.venue.trim(), date: data.date, time: document.getElementById("c-time").value || "19:30",
        img: existing ? existing.img : "photo-1511578314322-379afb476865",
        blurb: document.getElementById("c-blurb").value.trim() || "An organiser-created demo event, stored only in this browser.",
        demoSales: existing ? existing.demoSales : 0,
        tiers: [{ name: "General", price: price, left: cap }, { name: "Balcony", price: Math.round(price * 1.4), left: Math.max(1, Math.round(cap / 3)) }, { name: "VIP", price: Math.round(price * 2.5), left: Math.max(1, Math.round(cap / 10)) }],
        lineup: existing ? existing.lineup : ["Doors (demo schedule)", "Main event — details added by organiser (demo)"]
      };
      save("sp_custom_events", C.upsertEvent(load("sp_custom_events", []), ev));
      toast(existing ? "Event updated — see it in discovery." : "Event created — it now appears in discovery.");
      setTimeout(function () { location.href = "event.html?id=" + encodeURIComponent(ev.id); }, 700);
    });
  }
  /* ---------- VENUES / CATEGORIES ---------- */
  function initVenues() {
    var evs = allEvents();
    var cats = Array.from(new Set(evs.map(function (e) { return e.category; })));
    document.getElementById("cat-grid").innerHTML = cats.map(function (cat) {
      var list = evs.filter(function (e) { return e.category === cat; });
      return '<a class="card" href="events.html?category=' + encodeURIComponent(cat) + '"><img class="poster" src="' + U(list[0].img, 700) + '" alt="Demo image representing ' + esc(cat) + ' events" loading="lazy"><div class="card-body"><span class="badge">Demo category</span><h3>' + esc(cat) + '</h3><p class="meta">' + list.length + ' demo event' + (list.length === 1 ? "" : "s") + ' listed</p><div class="price"><span>Browse ' + esc(cat) + '</span><span class="arrow">→</span></div></div></a>';
    }).join("");
    var venues = {};
    evs.forEach(function (e) { venues[e.venue + "|" + e.city] = (venues[e.venue + "|" + e.city] || 0) + 1; });
    document.getElementById("venue-list").innerHTML = Object.keys(venues).map(function (k) {
      var parts = k.split("|");
      return '<li><span><strong>' + esc(parts[0]) + '</strong> <span class="muted small">' + esc(parts[1]) + ' · demo venue</span></span><a href="events.html?city=' + encodeURIComponent(parts[1]) + '">Events in ' + esc(parts[1]) + " →</a></li>";
    }).join("");
  }
  /* ---------- JOURNAL / ARTICLE ---------- */
  function initJournal() {
    document.getElementById("journal-grid").innerHTML = ARTICLES.map(function (a) {
      return '<a class="card" href="article.html?id=' + a.id + '"><img class="poster" src="' + U(a.img, 700) + '" alt="Demo journal image for ' + esc(a.title) + '" loading="lazy"><div class="card-body"><span class="badge">' + esc(a.category) + ' · demo</span><h3>' + esc(a.title) + '</h3><p class="meta">' + esc(fmtDate(a.date)) + " — " + esc(a.excerpt) + '</p><div class="price"><span>Read article</span><span class="arrow">→</span></div></div></a>';
    }).join("");
  }
  function initArticle() {
    var id = new URLSearchParams(location.search).get("id");
    var a = ARTICLES.find(function (x) { return x.id === id; }) || ARTICLES[0];
    document.title = a.title + " — STAGEPASS Journal (demo)";
    document.getElementById("art-img").src = U(a.img, 1200);
    document.getElementById("art-img").alt = "Demo journal image for " + a.title;
    document.getElementById("art-badge").textContent = a.category + " · demo article";
    document.getElementById("art-title").textContent = a.title;
    document.getElementById("art-meta").textContent = fmtDate(a.date) + " · STAGEPASS Journal (demo)";
    document.getElementById("art-body").innerHTML = a.body.map(function (p) { return '<p style="margin-bottom:20px;color:var(--muted);font-size:1.08rem">' + esc(p) + "</p>"; }).join("");
    document.getElementById("art-more").innerHTML = ARTICLES.filter(function (x) { return x.id !== a.id; }).map(function (x) {
      return '<a class="card" href="article.html?id=' + x.id + '"><img class="poster" src="' + U(x.img, 700) + '" alt="Demo journal image for ' + esc(x.title) + '" loading="lazy"><div class="card-body"><span class="badge">' + esc(x.category) + ' · demo</span><h3>' + esc(x.title) + '</h3><div class="price"><span>Read article</span><span class="arrow">→</span></div></div></a>';
    }).join("");
  }
  /* ---------- CONTACT / SELL ---------- */
  function bindContactForm(formId, kind) {
    var form = document.getElementById(formId); if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = { name: form.querySelector("[name=name]").value, email: form.querySelector("[name=email]").value, message: form.querySelector("[name=message]").value };
      var errors = C.validateContact(data);
      ["name", "email", "message"].forEach(function (k) { form.querySelector("[data-err=" + k + "]").textContent = errors[k] || ""; });
      if (Object.keys(errors).length) { toast("Please fix the highlighted fields."); return; }
      var msgs = load("sp_messages", []);
      msgs.unshift({ kind: kind, name: data.name, email: data.email, message: data.message, at: new Date().toISOString() });
      save("sp_messages", msgs);
      form.reset();
      toast("Saved locally — this demo form sends nothing. Reference: " + C.makeRef("MSG", Date.now()));
    });
  }
  function initSell() {
    var cap = document.getElementById("fee-cap"), price = document.getElementById("fee-price");
    function calc() {
      var gross = Number(cap.value || 0) * Number(price.value || 0);
      var fee = gross * 0.08;
      document.getElementById("fee-gross").textContent = C.money(gross);
      document.getElementById("fee-fee").textContent = C.money(fee);
      document.getElementById("fee-net").textContent = C.money(gross - fee);
    }
    cap.addEventListener("input", calc); price.addEventListener("input", calc); calc();
    bindContactForm("sell-form", "sell");
  }
  function initContact() { bindContactForm("contact-form", "contact"); }
  document.addEventListener("DOMContentLoaded", function () {
    chromeInit();
    var page = document.body.dataset.page;
    ({ home: initHome, events: initEvents, event: initEvent, checkout: initCheckout, tickets: initTickets, dashboard: initDashboard, create: initCreate, venues: initVenues, journal: initJournal, article: initArticle, sell: initSell, contact: initContact }[page] || function () {})();
    revealInit();
  });
})();
