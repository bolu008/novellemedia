/* The Marlowe House — concept website by Novelle Media
   Vanilla JS: navigation, filters, gallery, itinerary, multi-step booking,
   enquiry forms and a localStorage-backed guest dashboard (demo data only). */
(function () {
  "use strict";

  /* ---------- Data ---------- */
  var IMG = function (id, w) {
    return "https://images.unsplash.com/" + id + "?q=80&w=" + (w || 1200) + "&auto=format&fit=crop";
  };
  var ROOMS = [
    { id: "harbour-room", name: "The Harbour Room", price: 285, guests: 2, size: 32, bed: "King bed", view: "Harbour view",
      img: "photo-1590490360182-c33d57733427", alt: "Calm hotel bedroom with a king bed and soft morning light",
      desc: "A serene room above the harbour with linen-dressed king bed, rain shower and a reading chair made for slow mornings.",
      amenities: ["King bed", "Rain shower", "Harbour view", "Nespresso", "Fast Wi-Fi", "Air conditioning"] },
    { id: "garden-terrace", name: "Garden Terrace Room", price: 340, guests: 2, size: 38, bed: "King bed", view: "Private terrace",
      img: "photo-1591088398332-8a7791972843", alt: "Bright hotel room opening onto a private terrace",
      desc: "Step straight from your room onto a private terrace wrapped in jasmine and olive trees, with breakfast served outside on request.",
      amenities: ["Private terrace", "King bed", "Soaking tub", "Breakfast on terrace", "Fast Wi-Fi", "Air conditioning"] },
    { id: "sea-view-king", name: "Sea View King", price: 420, guests: 2, size: 44, bed: "King bed", view: "Panoramic sea view",
      img: "photo-1582719478250-c89cae4dc85b", alt: "Luxury sea-view suite with floor-to-ceiling windows over the water",
      desc: "Floor-to-ceiling glass, a deep window seat and the whole bay laid out in front of you. Our most requested room for a reason.",
      amenities: ["Panoramic sea view", "Window seat", "Soaking tub", "Rain shower", "Nespresso", "Turndown service"] },
    { id: "marlowe-suite", name: "The Marlowe Suite", price: 640, guests: 3, size: 68, bed: "King + day bed", view: "Sea view balcony",
      img: "photo-1578683010236-d716f9a3f461", alt: "Elegant suite bedroom with warm lighting and a sitting area",
      desc: "A separate sitting room, marble bathroom and a wide balcony for golden-hour drinks. Space to properly exhale.",
      amenities: ["Separate sitting room", "Balcony", "Marble bathroom", "Day bed", "Champagne on arrival", "Late checkout"] },
    { id: "family-coastal", name: "Family Coastal Suite", price: 560, guests: 4, size: 74, bed: "King + twin room", view: "Garden & sea view",
      img: "photo-1566665797739-1674de7a421a", alt: "Spacious family suite with two sleeping areas",
      desc: "Two connected sleeping spaces, a family bathroom and room for everyone to spread out — children genuinely welcome.",
      amenities: ["Two sleeping spaces", "Family bathroom", "Board games", "Cot on request", "Fast Wi-Fi", "Air conditioning"] },
    { id: "penthouse", name: "The Penthouse Residence", price: 980, guests: 4, size: 118, bed: "2 king bedrooms", view: "Rooftop terrace",
      img: "photo-1618773928121-c32242e63f39", alt: "Penthouse bedroom with designer furniture and sea-facing windows",
      desc: "The entire top floor: two bedrooms, a private rooftop terrace with plunge pool and a dining room for eight.",
      amenities: ["Private rooftop terrace", "Plunge pool", "2 bedrooms", "Dining for eight", "Dedicated host", "Airport transfer included"] }
  ];
  var OFFERS = [
    { code: "LONGER", name: "Stay Longer", type: "percent", value: 15, minNights: 4,
      terms: "15% off the room rate on stays of four nights or more. Applied automatically at booking when the minimum stay is met." },
    { code: "COASTAL", name: "The Coastal Escape", type: "percent", value: 10, minNights: 2,
      terms: "10% off stays of two nights or more, with daily breakfast included for all guests." },
    { code: "MIDWEEK", name: "Midweek Retreat", type: "percent", value: 20, minNights: 2,
      terms: "20% off Sunday–Thursday stays of two nights or more. Weekends excluded; discount applies to the room rate only." },
    { code: "ROMANCE", name: "Romance at Marlowe", type: "fixed", value: 75, minNights: 1,
      terms: "$75 credit toward champagne, spa treatments or private dining during your stay. One credit per reservation." }
  ];
  var EXTRAS = [
    { id: "breakfast", name: "Daily breakfast", price: 38, unit: "per guest, per night", per: "guest-night",
      desc: "Full cooked and continental breakfast in The Salt Room, or served in your room." },
    { id: "spa", name: "Spa ritual for two", price: 180, unit: "per stay", per: "stay",
      desc: "A 60-minute couples treatment in the garden spa pavilion, booked at a time that suits you." },
    { id: "cabana", name: "Private pool cabana", price: 95, unit: "per night", per: "night",
      desc: "Your own shaded cabana by the infinity pool, reserved for the whole day with chilled towels and fruit." },
    { id: "transfer", name: "Airport transfer", price: 85, unit: "per stay", per: "stay",
      desc: "Private car from the airport to the hotel, with flight tracking and meet-and-greet." },
    { id: "champagne", name: "Champagne on arrival", price: 75, unit: "per stay", per: "stay",
      desc: "A chilled bottle waiting in your room when you arrive, with house-made petit fours." },
    { id: "late-checkout", name: "Late checkout (2pm)", price: 60, unit: "per stay", per: "stay",
      desc: "Keep the room until 2pm on departure day and enjoy one last slow morning." }
  ];
  var TAX_RATE = 0.12, RESORT_FEE = 28;
  var KEYS = { reservations: "marlowe.reservations", enquiries: "marlowe.enquiries", itinerary: "marlowe.itinerary" };

  /* ---------- Helpers ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var money0 = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
  function store(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function parseDate(v) { if (!v) return null; var p = v.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDate(v) {
    var d = parseDate(v); if (!d) return "—";
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  }
  function nightsBetween(a, b) {
    var d1 = parseDate(a), d2 = parseDate(b);
    if (!d1 || !d2) return 0;
    return Math.round((d2 - d1) / 86400000);
  }
  function todayStr(offset) {
    var d = new Date(); d.setDate(d.getDate() + (offset || 0));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3400);
  }
  function roomById(id) { return ROOMS.filter(function (r) { return r.id === id; })[0] || ROOMS[0]; }
  function offerByCode(code) { return OFFERS.filter(function (o) { return o.code === code; })[0] || null; }

  /* ---------- Header / drawer / reveal ---------- */
  var header = $(".header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var burger = $(".burger"), drawer = $(".drawer");
  if (burger && drawer) {
    burger.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      document.body.classList.toggle("nav-open", open);
      burger.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    });
    $$("a", drawer).forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.classList.remove("open"); document.body.classList.remove("nav-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }
  var year = $("#year"); if (year) year.textContent = new Date().getFullYear();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); }

  /* ---------- Home booking bar ---------- */
  var bar = $("#bookingBar");
  if (bar) {
    var ci = $("#barCheckin"), co = $("#barCheckout");
    ci.min = todayStr(0); co.min = todayStr(1);
    ci.value = todayStr(14); co.value = todayStr(17);
    ci.addEventListener("change", function () {
      co.min = todayStr(0);
      if (nightsBetween(ci.value, co.value) < 1) {
        var d = parseDate(ci.value); d.setDate(d.getDate() + 2);
        co.value = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      }
    });
    bar.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $("#barError");
      if (nightsBetween(ci.value, co.value) < 1) {
        err.textContent = "Please choose a checkout date after your check-in date.";
        err.classList.add("show"); return;
      }
      var q = new URLSearchParams({ checkin: ci.value, checkout: co.value, guests: $("#barGuests").value, rooms: $("#barRooms").value });
      window.location.href = "book.html?" + q.toString();
    });
  }

  /* ---------- Rooms page ---------- */
  var roomGrid = $("#roomGrid");
  if (roomGrid) {
    var search = $("#roomSearch"), cap = $("#roomCapacity"), sort = $("#roomSort"), note = $("#roomNote"), empty = $("#roomEmpty");
    function renderRooms() {
      var term = (search.value || "").toLowerCase();
      var minGuests = +cap.value || 0;
      var list = ROOMS.filter(function (r) {
        var hay = (r.name + " " + r.view + " " + r.amenities.join(" ")).toLowerCase();
        return hay.indexOf(term) !== -1 && r.guests >= minGuests;
      });
      if (sort.value === "low") list.sort(function (a, b) { return a.price - b.price; });
      if (sort.value === "high") list.sort(function (a, b) { return b.price - a.price; });
      if (sort.value === "size") list.sort(function (a, b) { return b.size - a.size; });
      roomGrid.innerHTML = list.map(function (r) {
        return '<article class="card reveal in">' +
          '<img class="card__img" src="' + IMG(r.img, 1000) + '" alt="' + esc(r.alt) + '" loading="lazy">' +
          '<div class="card__body"><span class="tag">' + esc(r.view) + "</span><h3>" + esc(r.name) + "</h3><p>" + esc(r.desc) + "</p>" +
          '<div class="meta"><span>Sleeps ' + r.guests + "</span><span>" + r.size + ' m²</span><span>' + esc(r.bed) + "</span></div>" +
          '<ul class="amenities">' + r.amenities.slice(0, 4).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" +
          '<div class="card__foot"><span class="price">' + money0(r.price) + ' <small>/ night</small></span>' +
          '<span><button class="btn btn--ghost btn--small" data-room-detail="' + r.id + '">Details</button> ' +
          '<a class="btn btn--brass btn--small" href="book.html?room=' + r.id + '">Reserve</a></span></div></div></article>';
      }).join("");
      note.textContent = "Showing " + list.length + " of " + ROOMS.length + " rooms & suites";
      empty.hidden = list.length > 0;
      $$("[data-room-detail]", roomGrid).forEach(function (b) {
        b.addEventListener("click", function () { openRoomModal(roomById(b.getAttribute("data-room-detail"))); });
      });
    }
    [search, cap, sort].forEach(function (el) { el.addEventListener("input", renderRooms); el.addEventListener("change", renderRooms); });
    renderRooms();
  }
  function openRoomModal(r) {
    var ov = $("#roomModal"); if (!ov) return;
    $("#roomModalImg").src = IMG(r.img, 1400);
    $("#roomModalImg").alt = r.alt;
    $("#roomModalTitle").textContent = r.name;
    $("#roomModalDesc").textContent = r.desc;
    $("#roomModalMeta").innerHTML = "<span>Sleeps " + r.guests + "</span><span>" + r.size + " m²</span><span>" + esc(r.bed) + "</span><span>" + esc(r.view) + "</span>";
    $("#roomModalAmenities").innerHTML = r.amenities.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");
    $("#roomModalPrice").innerHTML = money0(r.price) + ' <small>/ night, before taxes & fees</small>';
    $("#roomModalReserve").href = "book.html?room=" + r.id;
    ov.classList.add("open"); document.body.style.overflow = "hidden";
    $(".modal__close", ov).focus();
  }
  $$(".overlay").forEach(function (ov) {
    ov.addEventListener("click", function (e) {
      if (e.target === ov || e.target.closest("[data-close]")) {
        ov.classList.remove("open"); document.body.style.overflow = "";
      }
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") $$(".overlay.open").forEach(function (ov) { ov.classList.remove("open"); document.body.style.overflow = ""; });
  });

  /* ---------- Dining tabs + enquiry ---------- */
  var tabs = $$(".tab[data-tab]");
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t === tab)); });
        $$("[data-panel]").forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== tab.getAttribute("data-tab"); });
      });
    });
  }
  function handleEnquiry(formId, type, successMsg) {
    var form = document.getElementById(formId); if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $(".form-error", form);
      var data = { type: type, createdAt: new Date().toISOString() };
      var valid = true;
      $$("input,select,textarea", form).forEach(function (f) {
        if (f.name) data[f.name] = f.value.trim();
        if (f.required && !f.value.trim()) valid = false;
        if (f.type === "email" && f.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) valid = false;
      });
      if (!valid) {
        err.textContent = "Please complete the required fields with a valid email address.";
        err.classList.add("show"); return;
      }
      err.classList.remove("show");
      var all = store(KEYS.enquiries, []); all.unshift(data); save(KEYS.enquiries, all);
      form.reset();
      toast(successMsg);
      var done = $(".form-success", form);
      if (done) { done.hidden = false; }
    });
  }
  var diningDate = $("#dDate"); if (diningDate) diningDate.min = todayStr(0);
  handleEnquiry("diningForm", "Dining enquiry", "Thank you — your dining enquiry has been saved. See it in the guest dashboard.");
  handleEnquiry("contactForm", "Contact enquiry", "Thank you — your enquiry has been saved. See it in the guest dashboard.");

  /* ---------- Experiences + itinerary ---------- */
  var expGrid = $("#expGrid");
  if (expGrid) {
    var chips = $$(".chip[data-exp-filter]");
    function applyExpFilter(cat) {
      var shown = 0;
      $$("[data-exp-cat]", expGrid).forEach(function (card) {
        var show = cat === "all" || card.getAttribute("data-exp-cat") === cat;
        card.hidden = !show; if (show) shown++;
      });
      $("#expNote").textContent = "Showing " + shown + " experiences";
      $("#expEmpty").hidden = shown > 0;
    }
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        applyExpFilter(chip.getAttribute("data-exp-filter"));
      });
    });
    function refreshItineraryButtons() {
      var itin = store(KEYS.itinerary, []);
      $$("[data-add-itinerary]").forEach(function (b) {
        var added = itin.some(function (i) { return i.name === b.getAttribute("data-add-itinerary"); });
        b.textContent = added ? "Added to itinerary ✓" : "Add to itinerary";
        b.disabled = added;
      });
      var count = $("#itinCount");
      if (count) count.textContent = itin.length + (itin.length === 1 ? " experience" : " experiences") + " saved";
    }
    $$("[data-add-itinerary]").forEach(function (b) {
      b.addEventListener("click", function () {
        var itin = store(KEYS.itinerary, []);
        itin.push({ name: b.getAttribute("data-add-itinerary"), detail: b.getAttribute("data-exp-detail") || "", addedAt: new Date().toISOString() });
        save(KEYS.itinerary, itin); refreshItineraryButtons();
        toast("Added to your itinerary — view it in the guest dashboard.");
      });
    });
    refreshItineraryButtons();
  }

  /* ---------- Gallery + lightbox ---------- */
  var galGrid = $("#galleryGrid");
  if (galGrid) {
    var gChips = $$(".chip[data-gallery-filter]");
    var items = $$(".gallery-item", galGrid);
    gChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        gChips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        var cat = chip.getAttribute("data-gallery-filter"), shown = 0;
        items.forEach(function (it) {
          var show = cat === "all" || it.getAttribute("data-gallery-cat") === cat;
          it.hidden = !show; if (show) shown++;
        });
        $("#galleryNote").textContent = "Showing " + shown + " photographs";
      });
    });
    var lb = $("#lightbox"), lbImg = $("#lightboxImg"), lbCap = $("#lightboxCaption"), current = 0;
    function visibleItems() { return items.filter(function (i) { return !i.hidden; }); }
    function showLb(idx) {
      var vis = visibleItems(); if (!vis.length) return;
      current = (idx + vis.length) % vis.length;
      var img = $("img", vis[current]);
      lbImg.src = img.getAttribute("data-full") || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = $("figcaption", vis[current]).textContent;
    }
    items.forEach(function (it) {
      it.addEventListener("click", function () {
        showLb(visibleItems().indexOf(it));
        lb.classList.add("open"); document.body.style.overflow = "hidden";
        $(".lightbox__close", lb).focus();
      });
    });
    $("#lbPrev").addEventListener("click", function () { showLb(current - 1); });
    $("#lbNext").addEventListener("click", function () { showLb(current + 1); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "ArrowLeft") showLb(current - 1);
      if (e.key === "ArrowRight") showLb(current + 1);
    });
  }

  /* ---------- Offers ---------- */
  $$("[data-apply-offer]").forEach(function (b) {
    b.addEventListener("click", function () {
      window.location.href = "book.html?offer=" + encodeURIComponent(b.getAttribute("data-apply-offer"));
    });
  });

  /* ---------- Booking wizard ---------- */
  var wizard = $("#bookingWizard");
  if (wizard) {
    var params = new URLSearchParams(window.location.search);
    var state = {
      checkin: params.get("checkin") || todayStr(14),
      checkout: params.get("checkout") || todayStr(17),
      guests: +(params.get("guests") || 2),
      roomsCount: +(params.get("rooms") || 1),
      roomId: params.get("room") || "sea-view-king",
      offer: params.get("offer") || "",
      extras: []
    };
    if (state.offer === "COASTAL") state.extras.push("breakfast");
    var step = 1;
    var els = {
      checkin: $("#bkCheckin"), checkout: $("#bkCheckout"), guests: $("#bkGuests"), rooms: $("#bkRooms"),
      offer: $("#bkOffer"), error: $("#bkError"), roomList: $("#bkRoomList"), extrasList: $("#bkExtras")
    };
    els.checkin.min = todayStr(0); els.checkout.min = todayStr(1);
    els.checkin.value = state.checkin; els.checkout.value = state.checkout;
    els.guests.value = String(state.guests); els.rooms.value = String(state.roomsCount);
    els.offer.innerHTML = '<option value="">No offer</option>' + OFFERS.map(function (o) {
      return '<option value="' + o.code + '">' + esc(o.name) + " (" + o.code + ")</option>";
    }).join("");
    els.offer.value = state.offer;

    function totals() {
      var nights = Math.max(nightsBetween(state.checkin, state.checkout), 0);
      var room = roomById(state.roomId);
      var roomSubtotal = room.price * nights * state.roomsCount;
      var offer = offerByCode(state.offer);
      var discount = 0, offerNote = "";
      if (offer) {
        var weekdayOk = true;
        if (offer.code === "MIDWEEK" && nights > 0) {
          for (var i = 0; i < nights; i++) {
            var d = parseDate(state.checkin); d.setDate(d.getDate() + i);
            if (d.getDay() === 5 || d.getDay() === 6) { weekdayOk = false; break; }
          }
        }
        if (!weekdayOk) {
          offerNote = offer.name + " applies Sunday–Thursday nights only";
        } else if (nights >= offer.minNights) {
          discount = offer.type === "percent" ? roomSubtotal * offer.value / 100 : Math.min(offer.value, roomSubtotal);
          offerNote = offer.name + " applied";
        } else {
          offerNote = offer.name + " needs " + offer.minNights + "+ nights";
        }
      }
      var extrasTotal = 0;
      state.extras.forEach(function (id) {
        var x = EXTRAS.filter(function (e) { return e.id === id; })[0]; if (!x) return;
        var mult = x.per === "guest-night" ? state.guests * nights : x.per === "night" ? nights : 1;
        extrasTotal += x.price * mult;
      });
      var fees = RESORT_FEE * nights * state.roomsCount;
      var taxable = Math.max(roomSubtotal - discount, 0) + extrasTotal + fees;
      var tax = taxable * TAX_RATE;
      return { nights: nights, room: room, roomSubtotal: roomSubtotal, discount: discount,
               extrasTotal: extrasTotal, fees: fees, tax: tax, total: taxable + tax, offerNote: offerNote };
    }
    function renderSummary() {
      var t = totals();
      $("#sumImg").src = IMG(t.room.img, 900); $("#sumImg").alt = t.room.alt;
      $("#sumRoom").textContent = t.room.name;
      $("#sumDates").textContent = fmtDate(state.checkin) + " → " + fmtDate(state.checkout);
      $("#sumGuests").textContent = state.guests + (state.guests === 1 ? " guest" : " guests") + " · " + state.roomsCount + (state.roomsCount === 1 ? " room" : " rooms");
      $("#sumNights").textContent = t.nights + (t.nights === 1 ? " night" : " nights");
      $("#sumRoomCost").textContent = money(t.roomSubtotal);
      $("#sumDiscountRow").hidden = !(t.discount > 0);
      $("#sumDiscount").textContent = "−" + money(t.discount);
      $("#sumExtrasRow").hidden = !(t.extrasTotal > 0);
      $("#sumExtras").textContent = money(t.extrasTotal);
      $("#sumFees").textContent = money(t.fees);
      $("#sumTax").textContent = money(t.tax);
      $("#sumTotal").textContent = money(t.total);
      $("#sumOfferNote").textContent = t.offerNote;
    }
    function renderRoomOptions() {
      var nights = Math.max(nightsBetween(state.checkin, state.checkout), 1);
      els.roomList.innerHTML = ROOMS.map(function (r) {
        var tooSmall = r.guests < state.guests;
        return '<label class="room-option' + (r.id === state.roomId ? " selected" : "") + '">' +
          '<img src="' + IMG(r.img, 600) + '" alt="' + esc(r.alt) + '" loading="lazy">' +
          "<span><h3>" + esc(r.name) + "</h3><p>" + esc(r.view) + " · Sleeps " + r.guests + " · " + r.size + " m² · " + esc(r.bed) + "</p>" +
          (tooSmall ? '<p style="color:var(--danger);font-weight:600">Sleeps fewer than your party of ' + state.guests + "</p>" : "") + "</span>" +
          '<span class="price">' + money0(r.price * nights) + ' <small>for ' + nights + (nights === 1 ? " night" : " nights") + "</small></span>" +
          '<input type="radio" name="bkRoom" value="' + r.id + '"' + (r.id === state.roomId ? " checked" : "") + ' class="sr-only" aria-label="Select ' + esc(r.name) + '"></label>';
      }).join("");
      $$('input[name="bkRoom"]', els.roomList).forEach(function (radio) {
        radio.addEventListener("change", function () { state.roomId = radio.value; renderRoomOptions(); renderSummary(); });
      });
    }
    function renderExtras() {
      els.extrasList.innerHTML = EXTRAS.map(function (x) {
        var checked = state.extras.indexOf(x.id) !== -1;
        return '<label class="extra"><input type="checkbox" value="' + x.id + '"' + (checked ? " checked" : "") + ">" +
          "<span><h3 style=\"font-size:1.15rem\">" + esc(x.name) + "</h3><p>" + esc(x.desc) + "</p></span>" +
          '<span class="price">' + money0(x.price) + ' <small>' + esc(x.unit) + "</small></span></label>";
      }).join("");
      $$('input[type="checkbox"]', els.extrasList).forEach(function (cb) {
        cb.addEventListener("change", function () {
          state.extras = $$('input[type="checkbox"]:checked', els.extrasList).map(function (c) { return c.value; });
          renderSummary();
        });
      });
    }
    function syncFromInputs() {
      state.checkin = els.checkin.value; state.checkout = els.checkout.value;
      state.guests = +els.guests.value; state.roomsCount = +els.rooms.value;
      state.offer = els.offer.value;
    }
    function validateStep(n) {
      els.error.classList.remove("show");
      if (n === 1) {
        syncFromInputs();
        if (!state.checkin || !state.checkout || nightsBetween(state.checkin, state.checkout) < 1) {
          els.error.textContent = "Please choose a checkout date after your check-in date.";
          els.error.classList.add("show"); return false;
        }
        if (parseDate(state.checkin) < parseDate(todayStr(0))) {
          els.error.textContent = "Check-in cannot be in the past.";
          els.error.classList.add("show"); return false;
        }
      }
      if (n === 2 && roomById(state.roomId).guests < state.guests) {
        els.error.textContent = roomById(state.roomId).name + " sleeps " + roomById(state.roomId).guests +
          " — please choose a larger room for your party of " + state.guests + ", or add another room at step 1.";
        els.error.classList.add("show"); return false;
      }
      if (n === 4) {
        var name = $("#guestName").value.trim(), email = $("#guestEmail").value.trim();
        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          els.error.textContent = "Please add your name and a valid email address so we can confirm your stay.";
          els.error.classList.add("show"); return false;
        }
      }
      return true;
    }
    function showStep(n, scroll) {
      step = n;
      $$("[data-step-panel]").forEach(function (p) { p.hidden = +p.getAttribute("data-step-panel") !== n; });
      $$(".steps li").forEach(function (li, i) {
        li.classList.toggle("active", i + 1 === n);
        li.classList.toggle("done", i + 1 < n);
        if (i + 1 === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      $("#bkBack").hidden = n === 1 || n === 5;
      $("#bkNext").hidden = n >= 4;
      $("#bkConfirm").hidden = n !== 4;
      $("#bkNav").hidden = n === 5;
      if (n === 2) renderRoomOptions();
      if (n === 3) renderExtras();
      renderSummary();
      if (scroll !== false) wizard.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    [els.checkin, els.checkout, els.guests, els.rooms, els.offer].forEach(function (el) {
      el.addEventListener("change", function () { syncFromInputs(); renderSummary(); });
    });
    $("#bkNext").addEventListener("click", function () { if (validateStep(step)) showStep(step + 1); });
    $("#bkBack").addEventListener("click", function () { showStep(Math.max(step - 1, 1)); });
    $("#bkConfirm").addEventListener("click", function () {
      if (!validateStep(4)) return;
      var t = totals();
      var ref = "MH-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      var reservation = {
        reference: ref, status: "Confirmed", createdAt: new Date().toISOString(),
        checkin: state.checkin, checkout: state.checkout, nights: t.nights,
        guests: state.guests, roomsCount: state.roomsCount,
        roomId: state.roomId, roomName: t.room.name, offer: state.offer || null,
        extras: state.extras.slice(),
        guestName: $("#guestName").value.trim(), guestEmail: $("#guestEmail").value.trim(),
        guestPhone: $("#guestPhone").value.trim(), requests: $("#guestRequests").value.trim(),
        total: Math.round(t.total * 100) / 100
      };
      var all = store(KEYS.reservations, []); all.unshift(reservation); save(KEYS.reservations, all);
      $("#confirmRef").textContent = ref;
      $("#confirmDetail").textContent = t.room.name + " · " + fmtDate(state.checkin) + " → " + fmtDate(state.checkout) +
        " · " + t.nights + (t.nights === 1 ? " night" : " nights") + " · Total " + money(t.total) +
        ". A confirmation would be emailed to " + reservation.guestEmail + " in a live booking system.";
      showStep(5);
      toast("Reservation " + ref + " saved to your guest dashboard.");
    });
    renderSummary();
    showStep(1, false);
  }

  /* ---------- Dashboard ---------- */
  var dash = $("#dashboard");
  if (dash) {
    function renderDash() {
      var reservations = store(KEYS.reservations, []);
      var enquiries = store(KEYS.enquiries, []);
      var itinerary = store(KEYS.itinerary, []);
      $("#statReservations").textContent = reservations.filter(function (r) { return r.status !== "Cancelled"; }).length;
      $("#statEnquiries").textContent = enquiries.length;
      $("#statItinerary").textContent = itinerary.length;

      var rWrap = $("#dashReservations");
      if (!reservations.length) {
        rWrap.innerHTML = '<div class="empty"><h3>No reservations yet</h3><p>When you complete a booking on this demo site, it will appear here.</p><p style="margin-top:18px"><a class="btn btn--brass" href="book.html">Book a stay</a></p></div>';
      } else {
        rWrap.innerHTML = reservations.map(function (r, i) {
          return '<article class="record"><div><span class="status' + (r.status === "Cancelled" ? " status--cancelled" : "") + '">' + esc(r.status) + "</span>" +
            '<h3 style="margin:10px 0 6px">' + esc(r.roomName) + ' <span style="color:var(--muted);font-size:1rem">· ' + esc(r.reference) + "</span></h3>" +
            "<p>" + fmtDate(r.checkin) + " → " + fmtDate(r.checkout) + " · " + r.nights + (r.nights === 1 ? " night" : " nights") +
            " · " + r.guests + (r.guests === 1 ? " guest" : " guests") + " · " + r.roomsCount + (r.roomsCount === 1 ? " room" : " rooms") + "</p>" +
            "<p>Guest: " + esc(r.guestName) + " (" + esc(r.guestEmail) + ")" + (r.offer ? " · Offer: " + esc(r.offer) : "") +
            (r.extras && r.extras.length ? " · Extras: " + esc(r.extras.join(", ")) : "") + "</p>" +
            '<p style="font-weight:700;color:var(--ink)">Total ' + money(r.total) + "</p></div>" +
            (r.status !== "Cancelled" ? '<div><button class="btn btn--ghost btn--small" data-cancel="' + i + '">Cancel reservation</button></div>' : "") +
            "</article>";
        }).join("");
        $$("[data-cancel]", rWrap).forEach(function (b) {
          b.addEventListener("click", function () {
            var all = store(KEYS.reservations, []);
            all[+b.getAttribute("data-cancel")].status = "Cancelled";
            save(KEYS.reservations, all); renderDash();
            toast("Reservation cancelled.");
          });
        });
      }

      var eWrap = $("#dashEnquiries");
      eWrap.innerHTML = enquiries.length ? enquiries.map(function (e) {
        return '<article class="record"><div><span class="tag">' + esc(e.type) + '</span><h3 style="margin:10px 0 6px">' +
          esc(e.subject || e.occasion || "Enquiry") + "</h3><p>" + esc(e.name || "") + " · " + esc(e.email || "") +
          (e.date ? " · " + fmtDate(e.date) : "") + (e.guests ? " · " + esc(e.guests) + " guests" : "") + "</p>" +
          (e.message ? "<p>" + esc(e.message) + "</p>" : "") + "</div></article>";
      }).join("") : '<div class="empty"><h3>No enquiries yet</h3><p>Messages sent through the contact or dining forms will appear here.</p><p style="margin-top:18px"><a class="btn btn--ghost" href="contact.html">Contact the hotel</a></p></div>';

      var iWrap = $("#dashItinerary");
      iWrap.innerHTML = itinerary.length ? itinerary.map(function (it, i) {
        return '<article class="record"><div><h3>' + esc(it.name) + "</h3><p>" + esc(it.detail) + "</p></div>" +
          '<div><button class="btn btn--ghost btn--small" data-remove-itin="' + i + '">Remove</button></div></article>';
      }).join("") : '<div class="empty"><h3>Your itinerary is empty</h3><p>Add experiences you like and they will be saved here for your stay.</p><p style="margin-top:18px"><a class="btn btn--ghost" href="experiences.html">Explore experiences</a></p></div>';
      $$("[data-remove-itin]", iWrap).forEach(function (b) {
        b.addEventListener("click", function () {
          var all = store(KEYS.itinerary, []);
          all.splice(+b.getAttribute("data-remove-itin"), 1);
          save(KEYS.itinerary, all); renderDash();
        });
      });
    }
    $("#clearDemo").addEventListener("click", function () {
      [KEYS.reservations, KEYS.enquiries, KEYS.itinerary].forEach(function (k) { localStorage.removeItem(k); });
      renderDash(); toast("All demo data cleared from this browser.");
    });
    renderDash();
  }
})();
