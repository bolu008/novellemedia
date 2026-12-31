/* THE GLASS ORCHARD — Novelle Media portfolio concept.
   Demo only: pre-orders are saved in this browser's localStorage.
   No payment, email or backend is connected. */
(function () {
  "use strict";
  var STORAGE_KEY = "glass_orchard_preorders";
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  var EDITIONS = {
    paperback:  { label: "Paperback",        price: 18, delivery: 3.95 },
    hardback:   { label: "Hardback",         price: 32, delivery: 3.95 },
    collectors: { label: "Collector's Edition", price: 64, delivery: 0 }
  };

  function money(n) { return "$" + n.toFixed(2); }
  function loadOrders() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }
  function saveOrders(list) { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }
  function makeRef() {
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", out = "";
    for (var i = 0; i < 6; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    return "GO-" + out;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Sticky header compaction + mobile nav ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScrollHeader = function () {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();
  }
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Scroll reveals ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.14 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Signature: scroll-driven chapter page-turn ----------
     A tall scroll track with a sticky stage. Scroll progress flips
     page 1, then page 2 (rotateY around the left spine), revealing
     the chapter beneath. Skipped entirely for reduced motion, in
     which case CSS shows the chapters as a calm stacked read. */
  var chapterScroll = document.querySelector(".chapter-scroll");
  var pages = document.querySelectorAll(".chapter-page");
  var dots = document.querySelectorAll(".chapter-dots span");
  var chapterLabel = document.querySelector("[data-chapter-label]");
  if (chapterScroll && pages.length === 3 && !reducedMotion) {
    document.documentElement.classList.add("js-chapters");
    var ticking = false;
    function flipPage(page, t) {
      /* t: 0 = flat/closed, 1 = fully turned away */
      var angle = -108 * t;
      page.style.transform = "rotateY(" + angle + "deg)";
      page.style.opacity = t > 0.92 ? "0" : "1";
      page.style.pointerEvents = t > 0.5 ? "none" : "auto";
      page.setAttribute("aria-hidden", t > 0.5 ? "true" : "false");
    }
    function updateChapters() {
      ticking = false;
      var rect = chapterScroll.getBoundingClientRect();
      var track = chapterScroll.offsetHeight - window.innerHeight;
      var progress = track > 0 ? Math.min(1, Math.max(0, -rect.top / track)) : 0;
      /* First half turns page 1, second half turns page 2. */
      flipPage(pages[0], Math.min(1, progress * 2));
      flipPage(pages[1], Math.max(0, progress * 2 - 1));
      pages[2].style.transform = "none";
      var current = progress < 0.34 ? 0 : (progress < 0.78 ? 1 : 2);
      dots.forEach(function (d, i) { d.classList.toggle("active", i === current); });
      if (chapterLabel) chapterLabel.textContent = "Chapter " + ["One", "Two", "Three"][current] + " of Three";
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateChapters); }
    }, { passive: true });
    window.addEventListener("resize", updateChapters);
    updateChapters();
  } else if (dots.length) {
    dots[0].classList.add("active");
    if (chapterLabel) chapterLabel.textContent = "Chapters One to Three";
  }

  /* ---------- Edition selector + live order summary + form ---------- */
  var form = document.getElementById("preorder-form");
  if (form) {
    var qtyInput = document.getElementById("quantity");
    var nameInput = document.getElementById("full-name");
    var emailInput = document.getElementById("email");
    var consentInput = document.getElementById("consent");
    var status = document.getElementById("form-status");

    function selectedEdition() {
      var checked = form.querySelector('input[name="edition"]:checked');
      return checked ? checked.value : "";
    }
    function quantity() {
      var q = parseInt(qtyInput.value, 10);
      return isNaN(q) ? 0 : q;
    }
    function totals() {
      var ed = EDITIONS[selectedEdition()] || EDITIONS.paperback;
      var q = Math.max(0, quantity());
      var subtotal = ed.price * q;
      var delivery = q > 0 ? ed.delivery : 0;
      return { edition: ed, qty: q, subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
    }
    function renderSummary() {
      var t = totals();
      var set = function (id, text) { var el = document.getElementById(id); if (el) el.textContent = text; };
      set("summary-edition", t.edition.label + " (demo)");
      set("summary-unit", money(t.edition.price) + " demo");
      set("summary-qty", String(t.qty));
      set("summary-subtotal", money(t.subtotal));
      set("summary-delivery", t.delivery === 0 ? "Included (demo)" : money(t.delivery) + " demo");
      set("summary-total", money(t.total));
    }
    form.addEventListener("change", renderSummary);
    qtyInput.addEventListener("input", renderSummary);
    document.querySelectorAll("[data-qty-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = quantity() + parseInt(btn.getAttribute("data-qty-step"), 10);
        qtyInput.value = String(Math.min(10, Math.max(1, next || 1)));
        renderSummary();
      });
    });
    renderSummary();

    function setError(input, errorId, message) {
      var err = document.getElementById(errorId);
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (err) { err.textContent = message; err.classList.add("show"); }
        return false;
      }
      input.removeAttribute("aria-invalid");
      if (err) { err.textContent = ""; err.classList.remove("show"); }
      return true;
    }
    [nameInput, emailInput, qtyInput, consentInput].forEach(function (input) {
      input.addEventListener("input", function () {
        input.removeAttribute("aria-invalid");
        var err = document.getElementById(input.id + "-error");
        if (err) { err.textContent = ""; err.classList.remove("show"); }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      function check(valid, input) { if (!valid) { ok = false; if (!firstBad) firstBad = input; } }

      check(setError(nameInput, "full-name-error",
        nameInput.value.trim().length >= 2 ? "" : "Please enter your full name."), nameInput);
      check(setError(emailInput, "email-error",
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim())
          ? "" : "Please enter a valid email address, e.g. reader@example.com."), emailInput);
      var editionKey = selectedEdition();
      var editionError = document.getElementById("edition-error");
      if (!editionKey) {
        ok = false;
        if (editionError) { editionError.textContent = "Please choose an edition."; editionError.classList.add("show"); }
        if (!firstBad) firstBad = form.querySelector('input[name="edition"]');
      } else if (editionError) { editionError.textContent = ""; editionError.classList.remove("show"); }
      var q = quantity();
      check(setError(qtyInput, "quantity-error",
        q >= 1 && q <= 10 ? "" : "Quantity must be between 1 and 10 copies."), qtyInput);
      check(setError(consentInput, "consent-error",
        consentInput.checked ? "" : "Please tick the box so we can save this demo pre-order."), consentInput);

      if (!ok) {
        status.textContent = "Please fix the highlighted fields and try again.";
        status.className = "form-status error";
        if (firstBad) firstBad.focus();
        return;
      }
      var t = totals();
      var order = {
        ref: makeRef(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        edition: editionKey,
        editionLabel: t.edition.label,
        unitPrice: t.edition.price,
        quantity: t.qty,
        delivery: t.delivery,
        total: Math.round(t.total * 100) / 100,
        createdAt: new Date().toISOString()
      };
      var orders = loadOrders();
      orders.push(order);
      saveOrders(orders);
      window.location.href = "thank-you.html?ref=" + encodeURIComponent(order.ref);
    });
  }

  /* ---------- Thank-you page ---------- */
  var confirmBox = document.getElementById("confirmation");
  if (confirmBox) {
    var orders = loadOrders();
    var ref = new URLSearchParams(window.location.search).get("ref");
    var order = null;
    orders.forEach(function (o) { if (o.ref === ref) order = o; });
    if (!order && orders.length) order = orders[orders.length - 1];
    if (!order) {
      confirmBox.innerHTML =
        '<div class="empty-state"><span class="empty-mark" aria-hidden="true">❦</span>' +
        "<h2>No demo pre-order found</h2>" +
        "<p>This browser has no saved pre-order yet. Choose an edition on the landing page to see the confirmation flow.</p>" +
        '<p><a class="btn btn-primary" href="index.html#preorder">Go to pre-order</a></p></div>';
    } else {
      var when = new Date(order.createdAt);
      confirmBox.innerHTML =
        '<p class="eyebrow">Demo pre-order saved</p>' +
        "<h2>Thank you, " + esc(order.name.split(" ")[0]) + ".</h2>" +
        '<p class="lede">Your demo pre-order for <em>The Glass Orchard</em> is saved in this browser. ' +
        "No payment was taken and no email was sent — this is a portfolio concept.</p>" +
        '<p>Your reference code<br><span class="ref-code">' + esc(order.ref) + "</span></p>" +
        '<dl>' +
        '<div class="summary-line"><dt>Edition</dt><dd>' + esc(order.editionLabel) + " (demo)</dd></div>" +
        '<div class="summary-line"><dt>Quantity</dt><dd>' + esc(order.quantity) + "</dd></div>" +
        '<div class="summary-line"><dt>Unit price</dt><dd>' + money(Number(order.unitPrice) || 0) + " demo</dd></div>" +
        '<div class="summary-line"><dt>Demo total</dt><dd>' + money(Number(order.total) || 0) + "</dd></div>" +
        '<div class="summary-line"><dt>Saved</dt><dd>' + esc(when.toLocaleString()) + "</dd></div>" +
        "</dl>" +
        '<p style="margin-top:1.6rem;display:flex;gap:.9rem;flex-wrap:wrap">' +
        '<a class="btn btn-primary" href="dashboard.html">View demo dashboard</a>' +
        '<a class="btn btn-ghost" href="index.html">Back to the book</a></p>';
    }
  }

  /* ---------- Demo dashboard ---------- */
  var dashBody = document.getElementById("orders-body");
  if (dashBody) {
    var dashEmpty = document.getElementById("dashboard-empty");
    var dashTable = document.getElementById("dashboard-table-wrap");
    var clearBtn = document.getElementById("clear-all");
    var dashStatus = document.getElementById("dashboard-status");

    function renderDashboard() {
      var orders = loadOrders();
      var copies = orders.reduce(function (s, o) { return s + (Number(o.quantity) || 0); }, 0);
      var value = orders.reduce(function (s, o) { return s + (Number(o.total) || 0); }, 0);
      var set = function (id, text) { var el = document.getElementById(id); if (el) el.textContent = text; };
      set("stat-orders", String(orders.length));
      set("stat-copies", String(copies));
      set("stat-value", money(value));
      if (!orders.length) {
        dashEmpty.hidden = false;
        dashTable.hidden = true;
        clearBtn.disabled = true;
        dashBody.innerHTML = "";
        return;
      }
      dashEmpty.hidden = true;
      dashTable.hidden = false;
      clearBtn.disabled = false;
      dashBody.innerHTML = orders.slice().reverse().map(function (o) {
        return "<tr>" +
          "<td><strong>" + esc(o.ref) + "</strong><br><span class=\"small\">" +
            esc(new Date(o.createdAt).toLocaleString()) + "</span></td>" +
          "<td>" + esc(o.name) + "<br><span class=\"small\">" + esc(o.email) + "</span></td>" +
          "<td>" + esc(o.editionLabel) + " (demo)</td>" +
          "<td>" + esc(o.quantity) + "</td>" +
          "<td>" + money(Number(o.total) || 0) + "</td>" +
          '<td><button type="button" class="link-btn" data-delete="' + esc(o.ref) +
            '" aria-label="Delete demo pre-order ' + esc(o.ref) + '">Delete</button></td>' +
          "</tr>";
      }).join("");
    }
    dashBody.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-delete]");
      if (!btn) return;
      var ref = btn.getAttribute("data-delete");
      saveOrders(loadOrders().filter(function (o) { return o.ref !== ref; }));
      dashStatus.textContent = "Deleted demo pre-order " + ref + ".";
      renderDashboard();
    });
    clearBtn.addEventListener("click", function () {
      if (!window.confirm("Clear all demo pre-orders saved in this browser?")) return;
      localStorage.removeItem(STORAGE_KEY);
      dashStatus.textContent = "All demo pre-orders cleared from this browser.";
      renderDashboard();
    });
    renderDashboard();
  }
})();
