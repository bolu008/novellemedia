/* LUMIÈRE Dental Studio — application logic (vanilla JS).
   Demo data (bookings/enquiries) is stored in localStorage only. */
(function () {
  "use strict";
  var D = window.LUMIERE;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return "$" + n.toLocaleString("en-US"); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var store = {
    get: function (key) { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; } },
    set: function (key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  };
  var BOOKINGS_KEY = "lumiere_bookings", ENQUIRIES_KEY = "lumiere_enquiries";

  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 3600);
  }

  /* ---------- Header / nav / reveal / FAQ ---------- */
  function initChrome() {
    var toggle = $(".nav-toggle"), drawer = $(".mobile-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        var open = drawer.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
    var page = (location.pathname.split("/").pop() || "index.html");
    $$(".main-nav a, .mobile-drawer a").forEach(function (a) {
      if (a.getAttribute("href") === page) a.setAttribute("aria-current", "page");
    });
    var year = $("#year"); if (year) year.textContent = new Date().getFullYear();
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
      }, { threshold: 0.12 });
      $$(".reveal").forEach(function (el) { io.observe(el); });
    } else { $$(".reveal").forEach(function (el) { el.classList.add("visible"); }); }
    $$(".faq-item").forEach(function (item) {
      var q = $(".faq-q", item);
      q.addEventListener("click", function () {
        var open = item.classList.toggle("open");
        q.setAttribute("aria-expanded", String(open));
      });
    });
  }

  /* ---------- Shared card builders ---------- */
  function treatmentCard(t) {
    return '<article class="card reveal visible">' +
      '<img src="' + t.image + '" alt="' + esc(t.alt) + '" loading="lazy">' +
      '<div class="card-body"><span class="tag">' + esc(t.category) + "</span>" +
      "<h3>" + esc(t.name) + "</h3><p>" + esc(t.blurb) + "</p>" +
      '<div class="meta-row"><span class="price">' + money(t.price) + " <small>" + esc(t.unit) + '</small></span>' +
      '<span class="duration">◷ ' + t.duration + " min</span></div>" +
      '<div class="meta-row"><button class="btn btn--ghost btn--sm" data-treatment-details="' + t.id + '">Details</button>' +
      '<a class="btn btn--gold btn--sm" href="book.html?treatment=' + t.id + '">Book</a></div>' +
      "</div></article>";
  }
  function doctorCard(d) {
    return '<article class="card doctor-card reveal visible">' +
      '<img src="' + d.image + '" alt="' + esc(d.alt) + '" loading="lazy">' +
      '<div class="card-body"><p class="role">' + esc(d.role) + "</p><h3>" + esc(d.name) + "</h3>" +
      "<p>" + esc(d.focus) + "</p>" +
      '<div class="meta-row"><span class="tag tag--gold">' + esc(d.specialty) + "</span>" +
      '<a class="link-arrow" href="book.html?doctor=' + d.id + '">Book with ' + esc(d.name.split(" ")[1]) + " →</a></div>" +
      "</div></article>";
  }
  function galleryItem(g, i) {
    return '<button class="gallery-item" data-gallery-index="' + i + '" aria-label="View larger: ' + esc(g.title) + '">' +
      '<img src="' + g.image + '" alt="' + esc(g.alt) + '" loading="lazy">' +
      "<figcaption>" + esc(g.title) + "<span>" + esc(g.note) + "</span></figcaption></button>";
  }

  /* ---------- Modal helpers ---------- */
  function openModal(html) {
    var backdrop = $("#modalBackdrop"), modal = $("#modalBox");
    if (!backdrop || !modal) return;
    modal.innerHTML = '<button class="modal-close" data-close-modal aria-label="Close dialog">✕</button>' + html;
    backdrop.classList.add("open");
    var close = $("[data-close-modal]", modal);
    close.focus();
    close.addEventListener("click", closeModal);
    backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closeModal(); });
    document.addEventListener("keydown", escClose);
  }
  function escClose(e) { if (e.key === "Escape") closeModal(); }
  function closeModal() {
    var backdrop = $("#modalBackdrop");
    if (backdrop) backdrop.classList.remove("open");
    document.removeEventListener("keydown", escClose);
  }
  function bindTreatmentDetails(scope) {
    $$("[data-treatment-details]", scope).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var t = D.treatments.filter(function (x) { return x.id === btn.getAttribute("data-treatment-details"); })[0];
        if (!t) return;
        openModal('<img src="' + t.image + '" alt="' + esc(t.alt) + '">' +
          '<span class="tag">' + esc(t.category) + "</span><h2>" + esc(t.name) + "</h2>" +
          "<p>" + esc(t.details) + "</p>" +
          '<div class="meta-row"><span class="price">' + money(t.price) + " <small>" + esc(t.unit) + '</small></span>' +
          '<span class="duration">◷ ' + t.duration + " minutes</span></div>" +
          '<p style="margin-top:1.4rem"><a class="btn btn--gold" href="book.html?treatment=' + t.id + '">Book this treatment</a></p>');
      });
    });
  }

  /* ---------- Home previews ---------- */
  function initHome() {
    var tWrap = $("#homeTreatments"), dWrap = $("#homeDoctors"), gWrap = $("#homeGallery"), pWrap = $("#homePricing");
    if (tWrap) { tWrap.innerHTML = D.treatments.slice(0, 3).map(treatmentCard).join(""); bindTreatmentDetails(tWrap); }
    if (dWrap) dWrap.innerHTML = D.doctors.slice(0, 3).map(doctorCard).join("");
    if (gWrap) { gWrap.innerHTML = D.gallery.slice(0, 4).map(galleryItem).join(""); bindGallery(gWrap, D.gallery.slice(0, 4)); }
    if (pWrap) pWrap.innerHTML = D.plans.map(planCard).join("");
  }
  function planCard(p) {
    return '<article class="card plan-card reveal visible' + (p.featured ? " featured" : "") + '">' +
      (p.featured ? '<span class="plan-badge">Most loved</span>' : "") +
      "<h3>" + esc(p.name) + "</h3><p>" + esc(p.blurb) + "</p>" +
      '<p class="plan-price">' + money(p.monthly) + "<small> / month</small></p>" +
      '<ul class="check-list">' + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      '<a class="btn ' + (p.featured ? "btn--gold" : "btn--ghost") + '" href="pricing.html">See plan details</a></article>';
  }

  /* ---------- Treatments page ---------- */
  function initTreatments() {
    var wrap = $("#treatmentGrid"); if (!wrap) return;
    var search = $("#treatmentSearch"), chips = $$("[data-category]"), count = $("#treatmentCount");
    var activeCat = "All";
    function render() {
      var q = (search.value || "").toLowerCase().trim();
      var list = D.treatments.filter(function (t) {
        return (activeCat === "All" || t.category === activeCat) &&
          (!q || (t.name + " " + t.blurb + " " + t.category).toLowerCase().indexOf(q) !== -1);
      });
      wrap.innerHTML = list.length ? list.map(treatmentCard).join("")
        : '<div class="empty-state" style="grid-column:1/-1"><h3>No treatments match</h3><p>Try a different search or category.</p></div>';
      if (count) count.textContent = "Showing " + list.length + " of " + D.treatments.length + " treatments";
      bindTreatmentDetails(wrap);
    }
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeCat = chip.getAttribute("data-category");
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        render();
      });
    });
    search.addEventListener("input", render);
    render();
  }

  /* ---------- Gallery ---------- */
  function bindGallery(wrap, items) {
    $$("[data-gallery-index]", wrap).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var g = items[Number(btn.getAttribute("data-gallery-index"))];
        openModal('<div class="lightbox"><img src="' + g.image.replace("w=800", "w=1400") + '" alt="' + esc(g.alt) + '"></div>' +
          '<span class="tag tag--gold">' + esc(g.category) + "</span><h2>" + esc(g.title) + "</h2><p>" + esc(g.note) +
          ". Concept imagery for portfolio demonstration — individual results vary and are discussed at consultation.</p>");
      });
    });
  }
  function initGallery() {
    var wrap = $("#galleryGrid"); if (!wrap) return;
    var chips = $$("[data-gallery-category]");
    function render(cat) {
      var items = cat === "All" ? D.gallery : D.gallery.filter(function (g) { return g.category === cat; });
      wrap.innerHTML = items.map(galleryItem).join("");
      bindGallery(wrap, items);
    }
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        render(chip.getAttribute("data-gallery-category"));
      });
    });
    render("All");
  }

  /* ---------- Doctors ---------- */
  function initDoctors() {
    var wrap = $("#doctorGrid"); if (!wrap) return;
    var chips = $$("[data-specialty]");
    function render(spec) {
      var list = spec === "All" ? D.doctors : D.doctors.filter(function (d) { return d.specialty === spec; });
      wrap.innerHTML = list.map(function (d) {
        return '<article class="card doctor-card reveal visible"><img src="' + d.image + '" alt="' + esc(d.alt) + '" loading="lazy">' +
          '<div class="card-body"><p class="role">' + esc(d.role) + "</p><h3>" + esc(d.name) + "</h3>" +
          "<p><strong>Focus:</strong> " + esc(d.focus) + "</p><p>" + esc(d.bio) + "</p>" +
          '<div class="meta-row"><span class="tag tag--gold">' + esc(d.specialty) + "</span>" +
          '<a class="btn btn--gold btn--sm" href="book.html?doctor=' + d.id + '">Book</a></div></div></article>';
      }).join("");
    }
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        render(chip.getAttribute("data-specialty"));
      });
    });
    render("All");
  }

  /* ---------- Pricing + estimator ---------- */
  function initPricing() {
    var table = $("#priceTableBody");
    if (table) {
      table.innerHTML = D.treatments.map(function (t) {
        return "<tr><td><strong>" + esc(t.name) + '</strong><br><span class="duration">' + esc(t.category) + " · " + t.duration + ' min</span></td>' +
          "<td>" + esc(t.unit) + "</td><td><strong>" + money(t.price) + "</strong></td></tr>";
      }).join("");
    }
    var plans = $("#planGrid");
    if (plans) plans.innerHTML = D.plans.map(planCard).join("");
    var select = $("#estimatorTreatment"), qty = $("#estimatorQty"), member = $("#estimatorMember"),
        total = $("#estimatorTotal"), note = $("#estimatorNote");
    if (!select) return;
    select.innerHTML = D.treatments.map(function (t) {
      return '<option value="' + t.id + '">' + esc(t.name) + " — " + money(t.price) + " (" + esc(t.unit) + ")</option>";
    }).join("");
    function calc() {
      var t = D.treatments.filter(function (x) { return x.id === select.value; })[0];
      var n = Math.max(1, Math.min(12, Number(qty.value) || 1));
      var subtotal = t.price * n;
      var isMember = member.type === "checkbox" ? member.checked : member.value === "yes";
      var discount = isMember ? Math.round(subtotal * 0.15) : 0;
      total.textContent = money(subtotal - discount);
      note.textContent = money(t.price) + " × " + n + (discount ? " − 15% Signature Smile member saving (" + money(discount) + ")" : "") +
        ". Concept estimate only — your confirmed price is agreed in writing before treatment.";
    }
    [select, qty, member].forEach(function (el) { el.addEventListener("input", calc); el.addEventListener("change", calc); });
    calc();
  }

  /* ---------- Booking ---------- */
  function initBooking() {
    var root = $("#bookingApp"); if (!root) return;
    var params = new URLSearchParams(location.search);
    var state = { step: 1, treatment: params.get("treatment") || "", doctor: params.get("doctor") || "",
                  date: "", time: "", name: "", email: "", phone: "", notes: "" };
    var panels = $$(".step-panel", root), stepItems = $$(".steps li", root);
    var summary = $("#bookingSummary");

    function treatment() { return D.treatments.filter(function (t) { return t.id === state.treatment; })[0]; }
    function doctor() { return D.doctors.filter(function (d) { return d.id === state.doctor; })[0]; }
    function fmtDate(v) {
      if (!v) return "Not chosen";
      return new Date(v + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    }
    function renderSummary() {
      var t = treatment(), d = doctor();
      summary.innerHTML = "<h3>Your appointment</h3><dl>" +
        "<dt>Treatment</dt><dd>" + esc(t ? t.name : "Not chosen") + "</dd>" +
        "<dt>Doctor</dt><dd>" + esc(d ? d.name : "Not chosen") + "</dd>" +
        "<dt>Date</dt><dd>" + esc(fmtDate(state.date)) + "</dd>" +
        "<dt>Time</dt><dd>" + esc(state.time || "Not chosen") + "</dd>" +
        "<dt>Guide price</dt><dd>" + (t ? money(t.price) + " (" + esc(t.unit) + ")" : "—") + "</dd></dl>" +
        '<p class="form-note" style="color:#A9C6BB">Concept booking demo. Your appointment is saved only in this browser.</p>';
    }
    function showStep(n) {
      state.step = n;
      panels.forEach(function (p) { p.classList.toggle("active", Number(p.getAttribute("data-step")) === n); });
      stepItems.forEach(function (li, i) {
        li.className = i + 1 === n ? "active" : (i + 1 < n ? "done" : "");
      });
      renderSummary();
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function optionGrid(el, items, selected, labelFn, subFn, onPick) {
      el.innerHTML = items.map(function (item) {
        return '<button type="button" class="option-card" data-id="' + item.id + '" aria-pressed="' + String(item.id === selected) + '">' +
          "<strong>" + esc(labelFn(item)) + "</strong><span>" + esc(subFn(item)) + "</span></button>";
      }).join("");
      $$(".option-card", el).forEach(function (btn) {
        btn.addEventListener("click", function () {
          $$(".option-card", el).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
          onPick(btn.getAttribute("data-id"));
        });
      });
    }
    optionGrid($("#treatmentOptions"), D.treatments, state.treatment,
      function (t) { return t.name; },
      function (t) { return money(t.price) + " · " + t.duration + " min · " + t.category; },
      function (id) { state.treatment = id; renderSummary(); });
    optionGrid($("#doctorOptions"), D.doctors, state.doctor,
      function (d) { return d.name; },
      function (d) { return d.role + " · " + d.specialty; },
      function (id) { state.doctor = id; renderSummary(); });

    var dateInput = $("#bookingDate");
    var today = new Date(); today.setDate(today.getDate() + 1);
    dateInput.min = today.toISOString().slice(0, 10);
    var max = new Date(); max.setDate(max.getDate() + 60);
    dateInput.max = max.toISOString().slice(0, 10);
    function renderSlots() {
      var wrap = $("#timeSlots");
      if (!state.date) { wrap.innerHTML = '<p class="form-note">Choose a date to see available times.</p>'; return; }
      var day = new Date(state.date + "T12:00:00").getDay();
      if (day === 0) { wrap.innerHTML = '<p class="form-note">The studio is closed on Sundays. Please choose another day.</p>'; state.time = ""; return; }
      var slots = ["09:00", "09:45", "10:30", "11:15", "12:00", "13:30", "14:15", "15:00", "15:45", "16:30", "17:15", "18:00"];
      wrap.innerHTML = slots.map(function (s, i) {
        var seed = state.date.split("").reduce(function (a, c) { return a + c.charCodeAt(0); }, 0) + i * 7;
        var taken = seed % 4 === 0;
        return '<button type="button" class="slot" data-time="' + s + '" aria-pressed="' + String(state.time === s) + '"' +
          (taken ? " disabled" : "") + ">" + s + "</button>";
      }).join("");
      $$(".slot", wrap).forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.time = btn.getAttribute("data-time");
          $$(".slot", wrap).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
          renderSummary();
        });
      });
    }
    dateInput.addEventListener("change", function () { state.date = dateInput.value; state.time = ""; renderSlots(); renderSummary(); });
    renderSlots();

    function fieldValid(id, ok) {
      var f = $("#" + id).closest(".field");
      f.classList.toggle("invalid", !ok);
      return ok;
    }
    function validateDetails() {
      state.name = $("#patientName").value.trim();
      state.email = $("#patientEmail").value.trim();
      state.phone = $("#patientPhone").value.trim();
      state.notes = $("#patientNotes").value.trim();
      var ok = true;
      ok = fieldValid("patientName", state.name.length >= 2) && ok;
      ok = fieldValid("patientEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) && ok;
      ok = fieldValid("patientPhone", state.phone.replace(/\D/g, "").length >= 7) && ok;
      return ok;
    }
    function renderReview() {
      var t = treatment(), d = doctor();
      $("#reviewBox").innerHTML = "<dl>" +
        "<dt>Treatment</dt><dd>" + esc(t.name) + " — " + money(t.price) + " (" + esc(t.unit) + ")</dd>" +
        "<dt>Doctor</dt><dd>" + esc(d.name) + ", " + esc(d.role) + "</dd>" +
        "<dt>When</dt><dd>" + esc(fmtDate(state.date)) + " at " + esc(state.time) + "</dd>" +
        "<dt>Patient</dt><dd>" + esc(state.name) + "</dd>" +
        "<dt>Email</dt><dd>" + esc(state.email) + "</dd>" +
        "<dt>Phone</dt><dd>" + esc(state.phone) + "</dd>" +
        (state.notes ? "<dt>Notes</dt><dd>" + esc(state.notes) + "</dd>" : "") + "</dl>";
    }
    $$("[data-next]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var n = state.step;
        if (n === 1 && !state.treatment) return toast("Please choose a treatment first.");
        if (n === 2 && !state.doctor) return toast("Please choose a doctor first.");
        if (n === 3 && (!state.date || !state.time)) return toast("Please choose a date and an available time.");
        if (n === 4) { if (!validateDetails()) return toast("Please complete the highlighted fields."); renderReview(); }
        showStep(n + 1);
      });
    });
    $$("[data-back]", root).forEach(function (btn) {
      btn.addEventListener("click", function () { showStep(state.step - 1); });
    });
    $("#confirmBooking").addEventListener("click", function () {
      var ref = "LDS-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      var bookings = store.get(BOOKINGS_KEY);
      bookings.unshift({ reference: ref, treatment: treatment().name, doctor: doctor().name,
        date: state.date, time: state.time, name: state.name, email: state.email,
        phone: state.phone, notes: state.notes, status: "Confirmed", createdAt: new Date().toISOString() });
      store.set(BOOKINGS_KEY, bookings);
      $("#confirmationBox").innerHTML =
        '<div class="success-panel"><div class="tick" aria-hidden="true">✓</div>' +
        "<h2>Appointment requested</h2><p>Thank you, " + esc(state.name.split(" ")[0]) + ". Your concept booking reference is <strong>" + ref + "</strong>.</p>" +
        "<p>" + esc(treatment().name) + " with " + esc(doctor().name) + " on " + esc(fmtDate(state.date)) + " at " + esc(state.time) + ".</p>" +
        '<p class="form-note">Demo only: this booking is stored in your browser and can be managed on the dashboard.</p>' +
        '<p style="margin-top:1.4rem"><a class="btn btn--teal" href="dashboard.html">View my dashboard</a> ' +
        '<a class="btn btn--ghost" href="index.html">Back to home</a></p></div>';
      showStep(6);
      toast("Booking saved — reference " + ref);
    });
    showStep(1);
  }

  /* ---------- Contact ---------- */
  function initContact() {
    var form = $("#enquiryForm"); if (!form) return;
    var params = new URLSearchParams(location.search);
    var subject = $("#enquirySubject");
    if (params.get("subject") && subject) subject.value = params.get("subject");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#enquiryName").value.trim(), email = $("#enquiryEmail").value.trim(),
          message = $("#enquiryMessage").value.trim(), ok = true;
      [["enquiryName", name.length >= 2], ["enquiryEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)],
       ["enquiryMessage", message.length >= 10]].forEach(function (pair) {
        var valid = pair[1];
        $("#" + pair[0]).closest(".field").classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) return toast("Please complete the highlighted fields.");
      var enquiries = store.get(ENQUIRIES_KEY);
      enquiries.unshift({ name: name, email: email, phone: $("#enquiryPhone").value.trim(),
        subject: subject.value, message: message, createdAt: new Date().toISOString() });
      store.set(ENQUIRIES_KEY, enquiries);
      form.hidden = true;
      $("#enquirySuccess").hidden = false;
      toast("Enquiry saved. We'll be in touch soon.");
    });
  }

  /* ---------- Dashboard ---------- */
  function initDashboard() {
    var root = $("#dashboardApp"); if (!root) return;
    function render() {
      var bookings = store.get(BOOKINGS_KEY), enquiries = store.get(ENQUIRIES_KEY);
      var upcoming = bookings.filter(function (b) { return b.status === "Confirmed"; }).length;
      $("#dashStats").innerHTML =
        '<div class="dash-stat"><b>' + bookings.length + "</b><span>Total bookings</span></div>" +
        '<div class="dash-stat"><b>' + upcoming + "</b><span>Confirmed appointments</span></div>" +
        '<div class="dash-stat"><b>' + enquiries.length + "</b><span>Enquiries received</span></div>";
      $("#bookingList").innerHTML = bookings.length ? bookings.map(function (b, i) {
        return '<article class="record"><div><h3>' + esc(b.treatment) + ' <span class="status' +
          (b.status === "Cancelled" ? " status--cancelled" : "") + '">' + esc(b.status) + "</span></h3>" +
          "<p>" + esc(b.doctor) + " · " + esc(b.date) + " at " + esc(b.time) + " · Ref " + esc(b.reference) + "</p>" +
          "<p>" + esc(b.name) + " · " + esc(b.email) + " · " + esc(b.phone) + "</p></div>" +
          (b.status === "Confirmed" ? '<button class="btn btn--ghost btn--sm" data-cancel="' + i + '">Cancel booking</button>' : "") +
          "</article>";
      }).join("")
        : '<div class="empty-state"><h3>No bookings yet</h3><p>When you complete the booking flow, your appointment will appear here — stored only in this browser.</p>' +
          '<p><a class="btn btn--gold" href="book.html">Book an appointment</a></p></div>';
      $("#enquiryList").innerHTML = enquiries.length ? enquiries.map(function (q) {
        return '<article class="record"><div><h3>' + esc(q.subject) + "</h3><p>" + esc(q.message) + "</p>" +
          "<p>" + esc(q.name) + " · " + esc(q.email) + " · " + esc(new Date(q.createdAt).toLocaleString()) + "</p></div></article>";
      }).join("")
        : '<div class="empty-state"><h3>No enquiries yet</h3><p>Messages sent through the contact form will be listed here.</p>' +
          '<p><a class="btn btn--ghost" href="contact.html">Send an enquiry</a></p></div>';
      $$("[data-cancel]", root).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var list = store.get(BOOKINGS_KEY);
          list[Number(btn.getAttribute("data-cancel"))].status = "Cancelled";
          store.set(BOOKINGS_KEY, list);
          render(); toast("Booking cancelled.");
        });
      });
    }
    $("#clearDemoData").addEventListener("click", function () {
      store.set(BOOKINGS_KEY, []); store.set(ENQUIRIES_KEY, []);
      render(); toast("Demo data cleared from this browser.");
    });
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initChrome(); initHome(); initTreatments(); initGallery();
    initDoctors(); initPricing(); initBooking(); initContact(); initDashboard();
  });
})();
