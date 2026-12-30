/* LearnLoop — Novelle Media portfolio concept.
   Demo only: all state lives in the visitor's browser (localStorage).
   A production LMS would wire this to a real backend, payments and
   video hosting. No real payment is processed anywhere in this concept. */
(function (global) {
  "use strict";
  var DATA = (typeof module !== "undefined" && module.exports)
    ? require("./data.js")
    : global.LL_DATA;
  var COURSES = DATA.COURSES, QUIZZES = DATA.QUIZZES, ARTICLES = DATA.ARTICLES, PLANS = DATA.PLANS;

  /* ---------------- pure logic (unit-tested in Node) ---------------- */
  function courseById(id) {
    for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i];
    return null;
  }
  function articleById(id) {
    for (var i = 0; i < ARTICLES.length; i++) if (ARTICLES[i].id === id) return ARTICLES[i];
    return null;
  }
  function lessonCount(course) {
    return course.modules.reduce(function (n, m) { return n + m.lessons.length; }, 0);
  }
  function flatLessons(course) {
    var out = [];
    course.modules.forEach(function (m, mi) {
      m.lessons.forEach(function (title, li) {
        out.push({ module: m.title, moduleIndex: mi, title: title, index: out.length });
      });
    });
    return out;
  }
  function durationBucket(hours) {
    if (hours < 6) return "short";
    if (hours <= 9) return "medium";
    return "long";
  }
  function filterCourses(list, f) {
    f = f || {};
    var q = (f.query || "").trim().toLowerCase();
    var out = list.filter(function (c) {
      if (q && (c.title + " " + c.category + " " + c.blurb + " " + c.instructor.name).toLowerCase().indexOf(q) === -1) return false;
      if (f.category && f.category !== "all" && c.category !== f.category) return false;
      if (f.level && f.level !== "all" && c.level !== f.level) return false;
      if (f.duration && f.duration !== "all" && durationBucket(c.hours) !== f.duration) return false;
      return true;
    });
    var sort = f.sort || "featured";
    if (sort === "price-asc") out.sort(function (a, b) { return a.price - b.price; });
    else if (sort === "price-desc") out.sort(function (a, b) { return b.price - a.price; });
    else if (sort === "duration-asc") out.sort(function (a, b) { return a.hours - b.hours; });
    else if (sort === "duration-desc") out.sort(function (a, b) { return b.hours - a.hours; });
    else if (sort === "title") out.sort(function (a, b) { return a.title.localeCompare(b.title); });
    return out;
  }
  var PROMOS = { LOOP20: 0.20, WELCOME10: 0.10 };
  var TAX_RATE = 0.075; /* demo tax */
  function round2(n) { return Math.round(n * 100) / 100; }
  function cartTotals(items, promoCode) {
    var subtotal = round2(items.reduce(function (s, i) { return s + i.price; }, 0));
    var rate = PROMOS[(promoCode || "").trim().toUpperCase()] || 0;
    var discount = round2(subtotal * rate);
    var tax = round2((subtotal - discount) * TAX_RATE);
    var total = round2(subtotal - discount + tax);
    return { subtotal: subtotal, discount: discount, tax: tax, total: total, promoRate: rate };
  }
  function progressPct(doneCount, total) {
    if (!total) return 0;
    return Math.min(100, Math.round((doneCount / total) * 100));
  }
  function quizResult(questions, answers) {
    var correct = 0;
    questions.forEach(function (q, i) { if (answers[i] === q.answer) correct++; });
    var pct = questions.length ? Math.round((correct / questions.length) * 100) : 0;
    return { correct: correct, total: questions.length, pct: pct, passed: pct >= 70 };
  }
  function certificateEligible(pct, bestQuizPct) {
    return pct >= 100 && typeof bestQuizPct === "number" && bestQuizPct >= 70;
  }
  function makeRef(rand) {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", out = "LL-";
    var r = rand || Math.random;
    for (var i = 0; i < 6; i++) out += chars.charAt(Math.floor(r() * chars.length));
    return out;
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((v || "").trim()); }
  function validateDetails(d) {
    var errors = {};
    if (!d.name || d.name.trim().length < 2) errors.name = "Please enter your full name.";
    if (!validEmail(d.email)) errors.email = "Please enter a valid email address.";
    if (!d.country) errors.country = "Please choose a country.";
    return errors;
  }
  function validatePayment(p) {
    var errors = {};
    var digits = (p.card || "").replace(/\D/g, "");
    if (digits.length < 15 || digits.length > 16) errors.card = "Enter the 16-digit demo card number.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test((p.expiry || "").trim())) errors.expiry = "Use MM/YY format.";
    else {
      var parts = p.expiry.split("/"), now = new Date();
      var exp = new Date(2000 + parseInt(parts[1], 10), parseInt(parts[0], 10), 0);
      if (exp < now) errors.expiry = "That expiry date has passed.";
    }
    if (!/^\d{3,4}$/.test((p.cvc || "").trim())) errors.cvc = "Enter the 3-digit code.";
    return errors;
  }
  function streakFromActivity(dates, today) {
    /* dates: array of yyyy-mm-dd strings; counts consecutive days ending today/yesterday */
    if (!dates || !dates.length) return 0;
    var set = {};
    dates.forEach(function (d) { set[d] = true; });
    var cursor = new Date(today || new Date());
    function key(dt) { return dt.toISOString().slice(0, 10); }
    if (!set[key(cursor)]) cursor.setDate(cursor.getDate() - 1);
    var streak = 0;
    while (set[key(cursor)]) { streak++; cursor.setDate(cursor.getDate() - 1); }
    return streak;
  }
  function money(n) { return "$" + Number(n).toFixed(2).replace(/\.00$/, ""); }

  var Logic = {
    courseById: courseById, articleById: articleById, lessonCount: lessonCount,
    flatLessons: flatLessons, durationBucket: durationBucket, filterCourses: filterCourses,
    cartTotals: cartTotals, progressPct: progressPct, quizResult: quizResult,
    certificateEligible: certificateEligible, makeRef: makeRef, validEmail: validEmail,
    validateDetails: validateDetails, validatePayment: validatePayment,
    streakFromActivity: streakFromActivity, money: money, PROMOS: PROMOS, TAX_RATE: TAX_RATE
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = Logic; return; }

  /* ---------------- browser layer ---------------- */
  var LS = {
    get: function (k, fallback) {
      try { var v = localStorage.getItem("learnloop_" + k); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set: function (k, v) { try { localStorage.setItem("learnloop_" + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem("learnloop_" + k); } catch (e) {} }
  };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function qs(name) { return new URLSearchParams(location.search).get(name); }
  function enrolments() { return LS.get("enrolments", []); }
  function isEnrolled(id) { return enrolments().some(function (e) { return e.courseId === id; }); }
  function cart() { return LS.get("cart", []); }
  function progressFor(id) { return LS.get("progress", {})[id] || []; }
  function touchActivity() {
    var today = new Date().toISOString().slice(0, 10);
    var act = LS.get("activity", []);
    if (act.indexOf(today) === -1) { act.push(today); LS.set("activity", act); }
  }

  var toastTimer;
  function toast(msg) {
    var t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3400);
  }

  /* cart drawer */
  function cartItemsDetailed() {
    return cart().map(function (item) {
      if (item.type === "plan") {
        var plan = PLANS.filter(function (p) { return p.id === item.planId; })[0];
        return { key: "plan:" + item.planId + ":" + item.billing, type: "plan", planId: item.planId, billing: item.billing,
          title: plan.name + " plan (" + item.billing + ")", price: item.billing === "yearly" ? plan.yearly : plan.monthly,
          img: DATA.U("photo-1522202176988-66273c2fd55f", 300), imgAlt: "Learners collaborating around a laptop" };
      }
      var c = courseById(item.courseId);
      return { key: "course:" + c.id, type: "course", courseId: c.id, title: c.title, price: c.price, img: c.img, imgAlt: c.imgAlt };
    });
  }
  function updateCartBadge() {
    var n = cart().length;
    document.querySelectorAll(".cart-count").forEach(function (el) {
      el.textContent = n; el.style.display = n ? "grid" : "none";
    });
  }
  function renderDrawer() {
    var body = document.querySelector(".drawer-body");
    if (!body) return;
    var items = cartItemsDetailed();
    if (!items.length) {
      body.innerHTML = '<div class="empty-state" style="margin-top:1.6rem"><span class="big" aria-hidden="true">🎒</span><h3>Your basket is empty</h3><p>Add a demo course and it will appear here, ready for the demo checkout.</p><a class="btn btn-primary btn-sm" href="courses.html">Browse courses</a></div>';
    } else {
      body.innerHTML = items.map(function (i) {
        return '<div class="cart-line"><img src="' + i.img + '" alt="' + esc(i.imgAlt) + '"><div style="flex:1"><h4>' + esc(i.title) + '</h4>' +
          '<span class="demo-tag">Demo price</span> <strong>' + money(i.price) + '</strong><br>' +
          '<button class="remove" data-remove="' + esc(i.key) + '">Remove</button></div></div>';
      }).join("");
      body.querySelectorAll("[data-remove]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-remove");
          LS.set("cart", cart().filter(function (item) {
            var k = item.type === "plan" ? "plan:" + item.planId + ":" + item.billing : "course:" + item.courseId;
            return k !== key;
          }));
          updateCartBadge(); renderDrawer(); toast("Removed from basket.");
          if (document.body.dataset.page === "checkout") renderCheckout();
        });
      });
    }
    var totals = cartTotals(items, LS.get("promo", ""));
    var foot = document.querySelector(".drawer-foot");
    if (foot) foot.innerHTML =
      '<div class="totals" style="margin:0"><div class="row"><span>Subtotal (demo)</span><span>' + money(totals.subtotal) + '</span></div>' +
      '<div class="row grand"><span>Total incl. demo tax</span><span>' + money(totals.total) + '</span></div></div>' +
      '<a class="btn btn-primary" href="checkout.html" ' + (items.length ? "" : 'aria-disabled="true" style="opacity:.5;pointer-events:none"') + '>Go to demo checkout <span class="arr">→</span></a>' +
      '<p style="font-size:.85rem;color:var(--muted);text-align:center">Demo only — no real payment is taken.</p>';
  }
  function openDrawer(open) {
    document.querySelector(".drawer").classList.toggle("open", open);
    document.querySelector(".drawer-scrim").classList.toggle("open", open);
    document.querySelector(".cart-btn").setAttribute("aria-expanded", open ? "true" : "false");
    if (open) renderDrawer();
  }
  function addToCart(item) {
    var items = cart();
    var exists = items.some(function (i) { return JSON.stringify(i) === JSON.stringify(item); });
    if (exists) { toast("Already in your basket."); openDrawer(true); return; }
    if (item.type === "course" && isEnrolled(item.courseId)) { toast("You are already enrolled in this demo course."); return; }
    items.push(item); LS.set("cart", items); updateCartBadge();
    toast("Added to basket 🎉"); openDrawer(true);
  }

  /* shared chrome behaviour */
  function initChrome() {
    document.body.classList.add("page-enter");
    var burger = document.querySelector(".burger");
    var mobile = document.querySelector(".mobile-nav");
    if (burger && mobile) burger.addEventListener("click", function () {
      var open = mobile.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.textContent = open ? "✕" : "☰";
    });
    var cartBtn = document.querySelector(".cart-btn");
    if (cartBtn) cartBtn.addEventListener("click", function () { openDrawer(true); });
    var scrim = document.querySelector(".drawer-scrim");
    if (scrim) scrim.addEventListener("click", function () { openDrawer(false); });
    document.querySelectorAll("[data-close-drawer]").forEach(function (b) {
      b.addEventListener("click", function () { openDrawer(false); });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") openDrawer(false); });
    /* gentle page-leave transition on internal links */
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) document.querySelectorAll('a[href$=".html"], a[href*=".html?"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || a.target === "_blank") return;
        e.preventDefault();
        document.body.classList.add("page-leave");
        setTimeout(function () { location.href = a.href; }, 240);
      });
    });
    /* scroll reveals */
    var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 }) : null;
    document.querySelectorAll(".reveal").forEach(function (el) {
      if (io && !reduced) io.observe(el); else el.classList.add("in");
    });
    /* animated counters */
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (reduced || !io) { el.textContent = target; return; }
      var cio = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        cio.disconnect();
        var start = performance.now();
        (function tick(now) {
          var p = Math.min(1, (now - start) / 1400);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        })(start);
      }, { threshold: 0.4 });
      cio.observe(el);
    });
    /* magnetic buttons */
    if (!reduced && window.matchMedia("(pointer:fine)").matches) {
      document.querySelectorAll(".btn-primary,.btn-mint").forEach(function (btn) {
        btn.addEventListener("mousemove", function (e) {
          var r = btn.getBoundingClientRect();
          btn.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.14) + "px," + ((e.clientY - r.top - r.height / 2) * 0.28 - 3) + "px) scale(1.02)";
        });
        btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
      });
    }
    updateCartBadge();
  }

  function courseCard(c, i) {
    var enrolled = isEnrolled(c.id);
    return '<article class="course-card reveal' + (i % 3 === 1 ? " reveal-d1" : i % 3 === 2 ? " reveal-d2" : "") + '">' +
      '<div class="thumb"><img src="' + c.img + '" alt="' + esc(c.imgAlt) + '" loading="lazy">' +
      '<span class="chip">' + esc(c.category) + '</span><span class="chip chip-level">' + esc(c.level) + '</span></div>' +
      '<div class="course-body"><h3><a href="course.html?id=' + c.id + '">' + esc(c.title) + '</a></h3>' +
      '<p style="color:var(--muted)">' + esc(c.blurb) + '</p>' +
      '<div class="course-meta"><span>◷ ' + c.hours + ' hrs</span><span>▸ ' + lessonCount(c) + ' lessons</span><span>✎ Quiz included</span></div>' +
      '<div class="course-foot"><div class="price">' + money(c.price) + '<small>Demo price</small></div>' +
      (enrolled
        ? '<a class="btn btn-mint btn-sm" href="lesson.html?course=' + c.id + '">Continue →</a>'
        : '<button class="btn btn-primary btn-sm" data-add="' + c.id + '">Add to basket</button>') +
      '</div></div></article>';
  }
  function bindAddButtons(root) {
    (root || document).querySelectorAll("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function () { addToCart({ type: "course", courseId: btn.getAttribute("data-add") }); });
    });
    /* re-observe reveals injected after init */
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    (root || document).querySelectorAll(".reveal:not(.in)").forEach(function (el) {
      if (reduced || !("IntersectionObserver" in window)) { el.classList.add("in"); return; }
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { el.classList.add("in"); io.disconnect(); }
      }, { threshold: 0.08 });
      io.observe(el);
    });
  }

  /* ---------------- home ---------------- */
  function initHome() {
    var featured = [COURSES[0], COURSES[1], COURSES[3], COURSES[5]];
    var track = document.querySelector(".car-track");
    if (track) {
      track.innerHTML = featured.map(function (c) {
        return '<div class="car-slide"><img src="' + c.img.replace("w=900", "w=1400") + '" alt="' + esc(c.imgAlt) + '">' +
          '<div class="car-caption"><span class="chip" style="position:static">' + esc(c.category) + ' · ' + esc(c.level) + ' · demo course</span>' +
          '<h3>' + esc(c.title) + '</h3><p>' + esc(c.blurb) + '</p>' +
          '<a class="btn btn-mint btn-sm" href="course.html?id=' + c.id + '">View course <span class="arr">→</span></a></div></div>';
      }).join("");
      initCarousel();
    }
    var grid = document.getElementById("home-courses");
    if (grid) { grid.innerHTML = COURSES.slice(0, 3).map(courseCard).join(""); bindAddButtons(grid); }
    var totalLessons = COURSES.reduce(function (n, c) { return n + lessonCount(c); }, 0);
    var setStat = function (id, v) { var el = document.getElementById(id); if (el) el.setAttribute("data-count", v); };
    setStat("stat-courses", COURSES.length);
    setStat("stat-lessons", totalLessons);
    setStat("stat-cats", 5);
  }
  function initCarousel() {
    var track = document.querySelector(".car-track");
    var slides = track.children.length, idx = 0, timer;
    var dotsWrap = document.querySelector(".car-dots");
    dotsWrap.innerHTML = "";
    for (var i = 0; i < slides; i++) {
      var d = document.createElement("button");
      d.setAttribute("aria-label", "Go to featured course " + (i + 1));
      (function (n) { d.addEventListener("click", function () { go(n); restart(); }); })(i);
      dotsWrap.appendChild(d);
    }
    function go(n) {
      idx = (n + slides) % slides;
      track.style.transform = "translateX(-" + idx * 100 + "%)";
      Array.prototype.forEach.call(dotsWrap.children, function (d, i) {
        d.setAttribute("aria-current", i === idx ? "true" : "false");
      });
    }
    function restart() {
      clearInterval(timer);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        timer = setInterval(function () { go(idx + 1); }, 6000);
    }
    document.querySelector(".car-prev").addEventListener("click", function () { go(idx - 1); restart(); });
    document.querySelector(".car-next").addEventListener("click", function () { go(idx + 1); restart(); });
    var viewport = document.querySelector(".car-viewport");
    viewport.setAttribute("tabindex", "0");
    viewport.setAttribute("aria-label", "Featured courses carousel. Use left and right arrow keys.");
    viewport.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(idx - 1); restart(); }
      if (e.key === "ArrowRight") { go(idx + 1); restart(); }
    });
    var startX = null;
    viewport.addEventListener("pointerdown", function (e) { startX = e.clientX; });
    viewport.addEventListener("pointerup", function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 45) { go(idx + (dx < 0 ? 1 : -1)); restart(); }
      startX = null;
    });
    go(0); restart();
  }

  /* ---------------- catalogue ---------------- */
  function initCourses() {
    var grid = document.getElementById("catalogue-grid");
    var line = document.getElementById("results-line");
    var fields = { query: "f-query", category: "f-category", level: "f-level", duration: "f-duration", sort: "f-sort" };
    var preset = qs("category");
    if (preset) document.getElementById("f-category").value = preset;
    function render() {
      var f = {};
      Object.keys(fields).forEach(function (k) { f[k] = document.getElementById(fields[k]).value; });
      var results = filterCourses(COURSES, f);
      line.textContent = results.length + (results.length === 1 ? " demo course" : " demo courses") + " found";
      grid.innerHTML = results.length ? results.map(courseCard).join("")
        : '<div class="empty-state" style="grid-column:1/-1"><span class="big" aria-hidden="true">🔍</span><h3>No demo courses match</h3><p>Try a different search term, or clear the filters to see the full catalogue.</p><button class="btn btn-primary btn-sm" id="clear-filters">Clear all filters</button></div>';
      bindAddButtons(grid);
      var clear = document.getElementById("clear-filters");
      if (clear) clear.addEventListener("click", function () {
        document.getElementById("f-query").value = "";
        ["f-category", "f-level", "f-duration"].forEach(function (id) { document.getElementById(id).value = "all"; });
        document.getElementById("f-sort").value = "featured";
        render();
      });
    }
    Object.keys(fields).forEach(function (k) {
      document.getElementById(fields[k]).addEventListener("input", render);
      document.getElementById(fields[k]).addEventListener("change", render);
    });
    render();
  }

  /* ---------------- course detail ---------------- */
  function initCourse() {
    var c = courseById(qs("id")) || COURSES[0];
    document.title = c.title + " — LearnLoop (portfolio concept)";
    var set = function (id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; };
    set("detail-hero", '<img src="' + c.img.replace("w=900", "w=1600") + '" alt="' + esc(c.imgAlt) + '">' +
      '<div class="overlay"><div><span class="chip" style="position:static">' + esc(c.category) + '</span> ' +
      '<span class="chip chip-level" style="position:static">' + esc(c.level) + '</span> <span class="demo-tag">Demo course</span></div>' +
      '<h1>' + esc(c.title) + '</h1><p style="max-width:60ch;opacity:.92">' + esc(c.blurb) + '</p>' +
      '<div class="course-meta" style="color:#e9e2ff;margin-top:1rem"><span>◷ ' + c.hours + ' hours</span><span>▸ ' + lessonCount(c) + ' lessons</span><span>✎ End-of-course quiz</span><span>🎓 Demo certificate</span></div></div>');
    set("outcomes", c.outcomes.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join(""));
    set("curriculum", c.modules.map(function (m, mi) {
      return '<div class="accordion"><button class="acc-head" aria-expanded="' + (mi === 0) + '">' +
        '<span>Module ' + (mi + 1) + ": " + esc(m.title) + '</span><span class="chev" aria-hidden="true">▾</span></button>' +
        '<div class="acc-body"><ul>' + m.lessons.map(function (l, li) {
          return "<li><span>▸ " + esc(l) + "</span><span>Lesson " + (mi * 3 + li + 1) + "</span></li>";
        }).join("") + "</ul></div></div>";
    }).join(""));
    document.querySelectorAll(".acc-head").forEach(function (head) {
      var body = head.nextElementSibling;
      function sync() { body.style.maxHeight = head.getAttribute("aria-expanded") === "true" ? body.scrollHeight + "px" : "0px"; }
      head.addEventListener("click", function () {
        head.setAttribute("aria-expanded", head.getAttribute("aria-expanded") === "true" ? "false" : "true");
        sync();
      });
      sync();
    });
    set("instructor-block", '<img src="' + c.instructor.img + '" alt="Portrait of ' + esc(c.instructor.name) + ', fictional demo instructor">' +
      '<div><h3>' + esc(c.instructor.name) + ' <span class="demo-tag">Demo</span></h3>' +
      '<p style="color:var(--violet);font-weight:700">' + esc(c.instructor.role) + '</p>' +
      '<p style="color:var(--muted)">' + esc(c.instructor.bio) + '</p></div>');
    var enrolled = isEnrolled(c.id);
    var done = progressFor(c.id).length, pct = progressPct(done, lessonCount(c));
    set("buy-card",
      '<div class="price" style="font-size:2.4rem">' + money(c.price) + '<small>Demo price · one-time</small></div>' +
      (enrolled
        ? '<p class="enrolled-badge" style="margin:1rem 0">✓ You are enrolled (demo) · ' + pct + '% complete</p>' +
          '<a class="btn btn-mint" style="width:100%" href="lesson.html?course=' + c.id + '">Continue learning <span class="arr">→</span></a>' +
          '<a class="btn btn-ghost" style="width:100%;margin-top:.7rem" href="quiz.html?course=' + c.id + '">Take the course quiz</a>'
        : '<button class="btn btn-primary" style="width:100%;margin-top:1rem" data-add="' + c.id + '">Add to basket</button>' +
          '<button class="btn btn-mint" style="width:100%;margin-top:.7rem" id="enrol-now">Enrol now (demo)</button>') +
      '<ul class="includes"><li>' + lessonCount(c) + ' on-demand demo lessons</li><li>Progress tracking in your browser</li>' +
      '<li>End-of-course quiz with feedback</li><li>Demo certificate at 100% + quiz pass</li><li>Works on phone, tablet and desktop</li></ul>' +
      '<p class="demo-note">Portfolio concept: enrolment is simulated and saved only in this browser (localStorage). No payment is taken.</p>');
    bindAddButtons(document.getElementById("buy-card"));
    var enrolNow = document.getElementById("enrol-now");
    if (enrolNow) enrolNow.addEventListener("click", function () {
      var items = cart();
      if (!items.some(function (i) { return i.type === "course" && i.courseId === c.id; })) {
        items.push({ type: "course", courseId: c.id }); LS.set("cart", items);
      }
      location.href = "checkout.html";
    });
    var related = COURSES.filter(function (x) { return x.id !== c.id && x.category === c.category; })
      .concat(COURSES.filter(function (x) { return x.id !== c.id && x.category !== c.category; })).slice(0, 3);
    var rel = document.getElementById("related-grid");
    if (rel) { rel.innerHTML = related.map(courseCard).join(""); bindAddButtons(rel); }
  }

  /* ---------------- checkout ---------------- */
  var checkoutStep = 1, lastOrder = null;
  function renderCheckout() {
    var wrap = document.getElementById("checkout-main");
    if (!wrap) return;
    var items = cartItemsDetailed();
    var summary = document.getElementById("order-summary");
    if (lastOrder) {
      wrap.innerHTML = '<div class="panel confirm-box"><div class="tick" aria-hidden="true">✓</div>' +
        '<h2>Demo enrolment confirmed 🎉</h2>' +
        '<p style="color:var(--muted);max-width:52ch;margin:0 auto">Thanks, ' + esc(lastOrder.name) + '. This is a portfolio-concept checkout — ' +
        'no payment was taken and nothing was sent anywhere. Your demo enrolment is saved in this browser.</p>' +
        '<div class="ref-code" aria-label="Confirmation reference">' + esc(lastOrder.ref) + '</div>' +
        '<p style="color:var(--muted)">Demo total: <strong>' + money(lastOrder.total) + '</strong> · ' + lastOrder.count + ' item(s)</p>' +
        '<div style="display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap;margin-top:1.8rem">' +
        '<a class="btn btn-primary" href="dashboard.html">Go to my dashboard <span class="arr">→</span></a>' +
        '<a class="btn btn-ghost" href="courses.html">Browse more courses</a></div></div>';
      if (summary) summary.style.display = "none";
      document.querySelector(".steps-bar").style.display = "none";
      return;
    }
    if (!items.length) {
      wrap.innerHTML = '<div class="empty-state"><span class="big" aria-hidden="true">🎒</span><h3>Nothing to check out yet</h3>' +
        '<p>Your basket is empty. Add a demo course or choose a plan, then come back here.</p>' +
        '<a class="btn btn-primary" href="courses.html">Browse demo courses</a></div>';
      if (summary) summary.style.display = "none";
      document.querySelector(".steps-bar").style.display = "none";
      return;
    }
    if (summary) {
      summary.style.display = "";
      var promo = LS.get("promo", "");
      var t = cartTotals(items, promo);
      summary.innerHTML = '<h2>Order summary <span class="demo-tag">Demo</span></h2>' +
        items.map(function (i) {
          return '<div class="cart-line"><img src="' + i.img + '" alt="' + esc(i.imgAlt) + '"><div style="flex:1"><h4>' + esc(i.title) + '</h4>' +
            '<strong>' + money(i.price) + '</strong> <button class="remove" data-remove="' + esc(i.key) + '">Remove</button></div></div>';
        }).join("") +
        '<div class="promo-row"><label class="sr-only" for="promo-input" style="position:absolute;left:-9999px">Promo code</label>' +
        '<input id="promo-input" placeholder="Promo code (try LOOP20)" value="' + esc(promo) + '">' +
        '<button class="btn btn-ghost btn-sm" id="promo-apply" type="button">Apply</button></div>' +
        '<p id="promo-msg" style="font-size:.9rem;margin-top:.5rem;font-weight:700"></p>' +
        '<div class="totals"><div class="row"><span>Subtotal</span><span>' + money(t.subtotal) + '</span></div>' +
        (t.discount ? '<div class="row" style="color:var(--ok)"><span>Promo discount</span><span>−' + money(t.discount) + '</span></div>' : "") +
        '<div class="row"><span>Demo tax (7.5%)</span><span>' + money(t.tax) + '</span></div>' +
        '<div class="row grand"><span>Total (demo)</span><span>' + money(t.total) + '</span></div></div>' +
        '<p class="demo-note" style="margin-top:1.2rem">Simulated checkout for a portfolio concept. No real payment, card charge or account is created.</p>';
      summary.querySelectorAll("[data-remove]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-remove");
          LS.set("cart", cart().filter(function (item) {
            var k = item.type === "plan" ? "plan:" + item.planId + ":" + item.billing : "course:" + item.courseId;
            return k !== key;
          }));
          updateCartBadge(); renderCheckout();
        });
      });
      document.getElementById("promo-apply").addEventListener("click", function () {
        var code = document.getElementById("promo-input").value.trim().toUpperCase();
        var msg = document.getElementById("promo-msg");
        if (PROMOS[code]) { LS.set("promo", code); renderCheckout(); toast("Promo applied: " + code); }
        else { msg.textContent = "That code is not recognised in this demo. Try LOOP20."; msg.style.color = "var(--danger)"; }
      });
    }
    document.querySelectorAll(".step-pill").forEach(function (pill, i) {
      pill.classList.toggle("active", i + 1 === checkoutStep);
      pill.classList.toggle("done", i + 1 < checkoutStep);
    });
    var saved = LS.get("checkout_draft", {});
    if (checkoutStep === 1) {
      wrap.innerHTML = '<div class="panel"><h2>1 · Your details</h2><form id="step-form" novalidate><div class="form-grid">' +
        field("name", "Full name", "text", saved.name || "", "e.g. Alex Morgan") +
        field("email", "Email address", "email", saved.email || "", "you@example.com") +
        '<div class="field"><label for="f-country">Country</label><select id="f-country" name="country">' +
        '<option value="">Choose a country…</option>' +
        ["Nigeria", "United Kingdom", "United States", "Canada", "Ghana", "Kenya", "South Africa", "Other"].map(function (ct) {
          return '<option' + (saved.country === ct ? " selected" : "") + '>' + ct + "</option>";
        }).join("") + '</select><span class="err" data-err="country"></span></div>' +
        field("goal", "Learning goal (optional)", "text", saved.goal || "", "e.g. Switch into product design") +
        '</div><div style="margin-top:1.6rem;display:flex;justify-content:flex-end"><button class="btn btn-primary" type="submit">Continue to payment <span class="arr">→</span></button></div></form></div>';
      document.getElementById("step-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var d = { name: val("f-name"), email: val("f-email"), country: val("f-country"), goal: val("f-goal") };
        var errors = validateDetails(d);
        showErrors(errors);
        if (Object.keys(errors).length) return;
        LS.set("checkout_draft", d); checkoutStep = 2; renderCheckout();
      });
    } else if (checkoutStep === 2) {
      wrap.innerHTML = '<div class="panel"><h2>2 · Demo payment</h2>' +
        '<p class="demo-note" style="margin-bottom:1.4rem">This is a simulated payment step. Use any 16-digit number (e.g. 4242 4242 4242 4242) — nothing is charged or transmitted.</p>' +
        '<form id="step-form" novalidate><div class="form-grid">' +
        field("card", "Card number (demo)", "text", "", "4242 4242 4242 4242", "full") +
        field("expiry", "Expiry (MM/YY)", "text", "", "12/28") +
        field("cvc", "CVC", "text", "", "123") +
        '</div><div style="margin-top:1.6rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap">' +
        '<button class="btn btn-ghost" type="button" id="back-btn">← Back</button>' +
        '<button class="btn btn-primary" type="submit">Review order <span class="arr">→</span></button></div></form></div>';
      var cardInput = document.getElementById("f-card");
      cardInput.addEventListener("input", function () {
        var digits = cardInput.value.replace(/\D/g, "").slice(0, 16);
        cardInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
      });
      document.getElementById("back-btn").addEventListener("click", function () { checkoutStep = 1; renderCheckout(); });
      document.getElementById("step-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var p = { card: val("f-card"), expiry: val("f-expiry"), cvc: val("f-cvc") };
        var errors = validatePayment(p);
        showErrors(errors);
        if (Object.keys(errors).length) return;
        checkoutStep = 3; renderCheckout();
      });
    } else {
      var draft = LS.get("checkout_draft", {});
      var totals = cartTotals(items, LS.get("promo", ""));
      wrap.innerHTML = '<div class="panel"><h2>3 · Review &amp; confirm</h2>' +
        '<p style="color:var(--muted);margin-bottom:1.2rem">Enrolling <strong>' + esc(draft.name || "") + '</strong> (' + esc(draft.email || "") + ') in:</p>' +
        '<ul class="includes">' + items.map(function (i) { return "<li>" + esc(i.title) + " — " + money(i.price) + " (demo)</li>"; }).join("") + "</ul>" +
        '<div class="totals"><div class="row"><span>Subtotal</span><span>' + money(totals.subtotal) + '</span></div>' +
        (totals.discount ? '<div class="row" style="color:var(--ok)"><span>Promo discount</span><span>−' + money(totals.discount) + '</span></div>' : "") +
        '<div class="row"><span>Demo tax (7.5%)</span><span>' + money(totals.tax) + '</span></div>' +
        '<div class="row grand"><span>Total (demo)</span><span>' + money(totals.total) + '</span></div></div>' +
        '<label style="display:flex;gap:.7rem;align-items:flex-start;margin:1.4rem 0;font-weight:600">' +
        '<input type="checkbox" id="agree" style="width:22px;height:22px;margin-top:.15rem"> I understand this is a portfolio-concept demo: no payment is taken and my enrolment is stored only in this browser.</label>' +
        '<p class="err" id="agree-err" style="color:var(--danger);font-weight:700;display:none;margin-bottom:1rem">Please tick the box to confirm you understand this is a demo.</p>' +
        '<div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap">' +
        '<button class="btn btn-ghost" type="button" id="back-btn">← Back</button>' +
        '<button class="btn btn-mint" type="button" id="confirm-btn">Confirm demo enrolment ✓</button></div></div>';
      document.getElementById("back-btn").addEventListener("click", function () { checkoutStep = 2; renderCheckout(); });
      document.getElementById("confirm-btn").addEventListener("click", function () {
        if (!document.getElementById("agree").checked) {
          document.getElementById("agree-err").style.display = "block"; return;
        }
        var ref = makeRef();
        var enrol = enrolments();
        items.forEach(function (i) {
          if (i.type === "course" && !enrol.some(function (e) { return e.courseId === i.courseId; }))
            enrol.push({ courseId: i.courseId, ref: ref, enrolledAt: new Date().toISOString().slice(0, 10) });
          if (i.type === "plan") LS.set("plan", { planId: i.planId, billing: i.billing, ref: ref });
        });
        LS.set("enrolments", enrol);
        var orders = LS.get("orders", []);
        orders.push({ ref: ref, total: totals.total, count: items.length, date: new Date().toISOString().slice(0, 10) });
        LS.set("orders", orders);
        lastOrder = { ref: ref, total: totals.total, count: items.length, name: (draft.name || "").split(" ")[0] };
        LS.set("cart", []); LS.del("promo"); updateCartBadge(); touchActivity();
        renderCheckout();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    function field(name, label, type, value, placeholder, cls) {
      return '<div class="field ' + (cls || "") + '"><label for="f-' + name + '">' + label + '</label>' +
        '<input id="f-' + name + '" name="' + name + '" type="' + type + '" value="' + esc(value) + '" placeholder="' + esc(placeholder) + '" autocomplete="off">' +
        '<span class="err" data-err="' + name + '"></span></div>';
    }
    function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
    function showErrors(errors) {
      document.querySelectorAll(".field").forEach(function (f) { f.classList.remove("invalid"); });
      Object.keys(errors).forEach(function (k) {
        var errEl = document.querySelector('[data-err="' + k + '"]');
        if (errEl) { errEl.textContent = errors[k]; errEl.closest(".field").classList.add("invalid"); }
      });
      var first = document.querySelector(".field.invalid input, .field.invalid select");
      if (first) first.focus();
    }
  }
  function initCheckout() { checkoutStep = 1; lastOrder = null; renderCheckout(); }

  /* ---------------- lesson player ---------------- */
  function initLesson() {
    var c = courseById(qs("course")) || COURSES[0];
    var lessons = flatLessons(c);
    var current = Math.min(Math.max(parseInt(qs("lesson") || "0", 10) || 0, 0), lessons.length - 1);
    document.title = c.title + " — Lesson player · LearnLoop (concept)";
    var head = document.getElementById("player-head");
    head.innerHTML = '<span class="eyebrow">Lesson player · demo</span><h1 style="font-size:clamp(1.8rem,4vw,2.7rem);margin:.8rem 0 .4rem">' + esc(c.title) + '</h1>' +
      (isEnrolled(c.id) ? '<p style="color:var(--muted)">You are enrolled in this demo course. Progress is saved in this browser.</p>'
        : '<p class="demo-note">Preview mode: you are not enrolled yet, but this concept lets you try the player. <a href="course.html?id=' + c.id + '">Enrol (demo)</a> to save it to your dashboard.</p>');

    function render() {
      var done = progressFor(c.id);
      var pct = progressPct(done.length, lessons.length);
      var lesson = lessons[current];
      var isDone = done.indexOf(current) !== -1;
      document.getElementById("lesson-sidebar").innerHTML =
        '<div class="panel" style="padding:1.4rem"><div style="display:flex;gap:1.1rem;align-items:center;margin-bottom:1.2rem">' +
        ringSVG(pct, 84) + '<div><strong style="font-family:var(--display);font-size:1.15rem">Course progress</strong>' +
        '<p style="color:var(--muted)">' + done.length + ' of ' + lessons.length + ' lessons complete</p></div></div>' +
        '<div class="progress-track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Course progress"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<ol class="lesson-list" style="margin-top:1.3rem">' + lessons.map(function (l, i) {
          var d = done.indexOf(i) !== -1;
          return '<li><button class="' + (i === current ? "current " : "") + (d ? "done" : "") + '" data-lesson="' + i + '" aria-current="' + (i === current) + '">' +
            '<span class="dot" aria-hidden="true">' + (d ? "✓" : i + 1) + '</span><span>' + esc(l.title) + '<small>' + esc(l.module) + '</small></span></button></li>';
        }).join("") + "</ol></div>";
      document.querySelectorAll("[data-lesson]").forEach(function (b) {
        b.addEventListener("click", function () { current = parseInt(b.getAttribute("data-lesson"), 10); render(); });
      });
      var notes = LS.get("notes", {});
      document.getElementById("lesson-main").innerHTML =
        '<div class="video-stage"><img src="' + c.img.replace("w=900", "w=1400") + '" alt="' + esc(c.imgAlt) + '">' +
        '<button class="play-btn" id="play-btn" aria-label="Play demo lesson video">▶</button>' +
        '<div class="shade"><span class="demo-tag">Demo lesson · no real video in concept</span>' +
        '<h2 style="font-size:clamp(1.4rem,3vw,2rem);margin-top:.5rem">Lesson ' + (current + 1) + ": " + esc(lesson.title) + '</h2>' +
        '<p style="opacity:.9">' + esc(lesson.module) + ' · ' + esc(c.instructor.name) + ' (demo instructor)</p></div></div>' +
        '<div class="panel" style="margin-top:1.6rem"><h2>About this lesson</h2>' +
        '<p style="color:var(--muted)">In a production LMS this space holds the streamed video, transcript, captions and downloadable resources. ' +
        'In this portfolio concept, use the controls below to experience the learning loop: mark the lesson complete and watch your progress ring, dashboard and certificate eligibility update.</p>' +
        '<div style="display:flex;gap:.8rem;flex-wrap:wrap;margin-top:1.4rem">' +
        '<button class="btn ' + (isDone ? "btn-ghost" : "btn-mint") + '" id="toggle-done" aria-pressed="' + isDone + '">' + (isDone ? "↩ Mark as not complete" : "✓ Mark lesson complete") + '</button>' +
        '<a class="btn btn-ghost" href="quiz.html?course=' + c.id + '">Course quiz</a></div>' +
        '<div class="field" style="margin-top:1.6rem"><label for="lesson-notes">My notes for this lesson (saved in this browser)</label>' +
        '<textarea id="lesson-notes" rows="3" placeholder="Write what you learned, in your own words…">' + esc(notes[c.id + ":" + current] || "") + '</textarea></div>' +
        '<div style="display:flex;justify-content:space-between;gap:1rem;margin-top:1.8rem;flex-wrap:wrap">' +
        '<button class="btn btn-ghost" id="prev-btn" ' + (current === 0 ? "disabled" : "") + '>← Previous lesson</button>' +
        (current < lessons.length - 1
          ? '<button class="btn btn-primary" id="next-btn">Next lesson <span class="arr">→</span></button>'
          : '<a class="btn btn-primary" href="quiz.html?course=' + c.id + '">Finish: take the quiz <span class="arr">→</span></a>') +
        "</div></div>";
      document.getElementById("play-btn").addEventListener("click", function () {
        toast("Demo concept: a production LMS would stream the lesson video here.");
      });
      document.getElementById("toggle-done").addEventListener("click", function () {
        var all = LS.get("progress", {});
        var arr = all[c.id] || [];
        if (arr.indexOf(current) === -1) { arr.push(current); toast("Lesson complete — nice work 🎉"); }
        else arr = arr.filter(function (i) { return i !== current; });
        all[c.id] = arr; LS.set("progress", all); touchActivity(); render();
      });
      var prev = document.getElementById("prev-btn"), next = document.getElementById("next-btn");
      if (prev) prev.addEventListener("click", function () { if (current > 0) { current--; render(); } });
      if (next) next.addEventListener("click", function () { if (current < lessons.length - 1) { current++; render(); } });
      document.getElementById("lesson-notes").addEventListener("input", function (e) {
        var n = LS.get("notes", {}); n[c.id + ":" + current] = e.target.value; LS.set("notes", n);
      });
    }
    render();
  }
  function ringSVG(pct, size) {
    var r = 52, circ = 2 * Math.PI * r;
    var offset = circ * (1 - pct / 100);
    return '<div class="ring-wrap" style="width:' + size + 'px;height:' + size + 'px" role="img" aria-label="' + pct + '% complete">' +
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 120 120">' +
      '<defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6d28d9"/><stop offset="100%" stop-color="#14c79a"/></linearGradient></defs>' +
      '<circle class="ring-bg" cx="60" cy="60" r="' + r + '"></circle>' +
      '<circle class="ring-fg" cx="60" cy="60" r="' + r + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"></circle></svg>' +
      '<span class="ring-label" style="font-size:' + (size > 100 ? "1.35rem" : "1.05rem") + '">' + pct + '%</span></div>';
  }

  /* ---------------- quiz ---------------- */
  function initQuiz() {
    var c = courseById(qs("course")) || COURSES[0];
    var questions = QUIZZES[c.category] || QUIZZES.Design;
    document.title = "Quiz: " + c.title + " — LearnLoop (concept)";
    var idx = 0, answers = [], locked = false;
    var wrap = document.getElementById("quiz-main");
    function best() { return LS.get("quiz", {})[c.id]; }
    function renderIntro() {
      var b = best();
      wrap.innerHTML = '<div class="panel quiz-card" style="text-align:center"><span class="eyebrow">Course quiz · demo</span>' +
        '<h1 style="font-size:clamp(1.7rem,4vw,2.5rem);margin:1rem 0 .6rem">' + esc(c.title) + '</h1>' +
        '<p style="color:var(--muted);max-width:52ch;margin:0 auto 1.4rem">' + questions.length + ' questions with instant feedback. Score 70% or more to pass. ' +
        'Passing plus 100% lesson completion earns your demo certificate.</p>' +
        (typeof b === "number" ? '<p class="enrolled-badge" style="margin-bottom:1.4rem">Your best score so far: ' + b + '%</p><br>' : "") +
        '<button class="btn btn-primary" id="start-quiz">Start quiz <span class="arr">→</span></button>' +
        '<p style="margin-top:1.2rem"><a href="lesson.html?course=' + c.id + '">← Back to lessons</a></p></div>';
      document.getElementById("start-quiz").addEventListener("click", function () { idx = 0; answers = []; renderQ(); });
    }
    function renderQ() {
      locked = false;
      var q = questions[idx];
      var pct = Math.round((idx / questions.length) * 100);
      wrap.innerHTML = '<div class="panel quiz-card">' +
        '<div style="display:flex;justify-content:space-between;font-weight:800;color:var(--muted)"><span>Question ' + (idx + 1) + ' of ' + questions.length + '</span><span>' + esc(c.category) + ' · demo quiz</span></div>' +
        '<div class="progress-track" style="margin:1rem 0" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Quiz progress"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<h2 class="quiz-q">' + esc(q.q) + '</h2><div class="quiz-opts" role="group" aria-label="Answer options">' +
        q.options.map(function (opt, i) {
          return '<button class="quiz-opt" data-opt="' + i + '"><span class="key">' + "ABCD"[i] + "</span>" + esc(opt) + "</button>";
        }).join("") + '</div><div class="quiz-feedback" id="quiz-feedback" role="status"></div>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:1.6rem"><button class="btn btn-primary" id="quiz-next" disabled>' +
        (idx === questions.length - 1 ? "See my result" : "Next question") + ' <span class="arr">→</span></button></div></div>';
      wrap.querySelectorAll(".quiz-opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          locked = true;
          var choice = parseInt(btn.getAttribute("data-opt"), 10);
          answers[idx] = choice;
          var correct = choice === q.answer;
          wrap.querySelectorAll(".quiz-opt").forEach(function (b, i) {
            b.disabled = true;
            if (i === q.answer) b.classList.add("correct");
            else if (i === choice) b.classList.add("wrong");
          });
          var fb = document.getElementById("quiz-feedback");
          fb.className = "quiz-feedback show " + (correct ? "good" : "bad");
          fb.textContent = (correct ? "✓ Correct! " : "✕ Not quite. ") + q.why;
          document.getElementById("quiz-next").disabled = false;
          document.getElementById("quiz-next").focus();
        });
      });
      document.getElementById("quiz-next").addEventListener("click", function () {
        if (idx < questions.length - 1) { idx++; renderQ(); } else renderResult();
      });
    }
    function renderResult() {
      var r = quizResult(questions, answers);
      var scores = LS.get("quiz", {});
      if (typeof scores[c.id] !== "number" || r.pct > scores[c.id]) scores[c.id] = r.pct;
      LS.set("quiz", scores); touchActivity();
      var lessonPct = progressPct(progressFor(c.id).length, lessonCount(c));
      var cert = certificateEligible(lessonPct, scores[c.id]);
      wrap.innerHTML = '<div class="panel quiz-card" style="text-align:center">' +
        '<div style="display:flex;justify-content:center;margin-bottom:1.2rem">' + ringSVG(r.pct, 140) + "</div>" +
        '<h2 style="font-size:2rem">' + (r.passed ? "You passed 🎉" : "Keep going — nearly there") + "</h2>" +
        '<p style="color:var(--muted);margin:.8rem auto 1.4rem;max-width:50ch">You scored <strong>' + r.correct + " of " + r.total + " (" + r.pct + '%)</strong>. ' +
        (r.passed ? "That clears the 70% pass mark." : "The pass mark is 70% — review the lessons and retake whenever you are ready.") +
        " Best score saved: " + scores[c.id] + "%.</p>" +
        (cert ? '<p class="enrolled-badge" style="margin-bottom:1.4rem">🎓 Demo certificate unlocked — see it on your dashboard.</p><br>'
          : '<p style="color:var(--muted);margin-bottom:1.4rem">Demo certificate needs 100% lessons (you are at ' + lessonPct + '%) plus a quiz pass.</p>') +
        '<div style="display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap">' +
        '<button class="btn btn-ghost" id="retake">↻ Retake quiz</button>' +
        '<a class="btn btn-primary" href="dashboard.html">My dashboard <span class="arr">→</span></a>' +
        '<a class="btn btn-mint" href="lesson.html?course=' + c.id + '">Back to lessons</a></div></div>';
      document.getElementById("retake").addEventListener("click", function () { idx = 0; answers = []; renderQ(); });
    }
    renderIntro();
  }

  /* ---------------- dashboard ---------------- */
  function initDashboard() {
    var enrol = enrolments();
    var activity = LS.get("activity", []);
    var streak = streakFromActivity(activity);
    var plan = LS.get("plan", null);
    var head = document.getElementById("dash-head");
    var totalDone = 0, totalLessons = 0;
    enrol.forEach(function (e) {
      var c = courseById(e.courseId); if (!c) return;
      totalDone += progressFor(c.id).length; totalLessons += lessonCount(c);
    });
    var overall = progressPct(totalDone, totalLessons);
    var days = ["M", "T", "W", "T", "F", "S", "S"];
    var todayIdx = (new Date().getDay() + 6) % 7;
    head.innerHTML = ringSVG(overall, 128) +
      '<div style="flex:1;min-width:260px"><span class="eyebrow">Student dashboard · demo</span>' +
      '<h1 style="font-size:clamp(1.9rem,4vw,2.8rem);margin:.7rem 0 .4rem">Your learning loop</h1>' +
      '<p style="color:var(--muted)">' + (enrol.length
        ? enrol.length + " demo course(s) enrolled · " + totalDone + " of " + totalLessons + " lessons complete" +
          (plan ? " · " + esc((PLANS.filter(function (p) { return p.id === plan.planId; })[0] || {}).name || "") + " plan (demo)" : "")
        : "No demo enrolments yet — enrol in a course and your progress will live here.") + "</p>" +
      '<div style="margin-top:1.1rem"><strong>🔥 ' + streak + '-day streak</strong> <span style="color:var(--muted)">(derived from activity saved in this browser — demo)</span>' +
      '<div class="streak-days" aria-label="Activity this week">' + days.map(function (d, i) {
        var on = i <= todayIdx && activity.length > 0 && (todayIdx - i) < streak;
        return '<span class="' + (on ? "on" : "") + '" style="animation-delay:' + i * 0.07 + 's">' + d + "</span>";
      }).join("") + "</div></div></div>";

    var list = document.getElementById("dash-courses");
    if (!enrol.length) {
      list.innerHTML = '<div class="empty-state"><span class="big" aria-hidden="true">🌱</span><h3>Nothing enrolled yet</h3>' +
        '<p>This dashboard starts honestly empty — no fake enrolments are seeded. Enrol in a demo course (free, simulated) and it will appear here with live progress.</p>' +
        '<a class="btn btn-primary" href="courses.html">Browse demo courses <span class="arr">→</span></a></div>';
    } else {
      list.innerHTML = enrol.map(function (e) {
        var c = courseById(e.courseId); if (!c) return "";
        var done = progressFor(c.id).length, pct = progressPct(done, lessonCount(c));
        var bestQuiz = LS.get("quiz", {})[c.id];
        return '<article class="dash-course"><img src="' + c.img + '" alt="' + esc(c.imgAlt) + '">' +
          '<div class="grow"><span class="chip" style="position:static">' + esc(c.category) + '</span> <span class="demo-tag">Demo enrolment · ' + esc(e.ref) + '</span>' +
          '<h3 style="font-size:1.3rem;margin:.5rem 0">' + esc(c.title) + '</h3>' +
          '<p style="color:var(--muted)">' + done + " of " + lessonCount(c) + " lessons complete" +
          (typeof bestQuiz === "number" ? " · best quiz score " + bestQuiz + "%" : " · quiz not taken yet") + "</p>" +
          '<div class="progress-track" style="margin:.8rem 0" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progress in ' + esc(c.title) + '"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<div style="display:flex;gap:.7rem;flex-wrap:wrap"><a class="btn btn-primary btn-sm" href="lesson.html?course=' + c.id + '">' + (pct === 100 ? "Review lessons" : "Continue learning") + ' <span class="arr">→</span></a>' +
          '<a class="btn btn-ghost btn-sm" href="quiz.html?course=' + c.id + '">Course quiz</a></div></div>' +
          ringSVG(pct, 96) + "</article>";
      }).join("");
    }

    var certs = enrol.filter(function (e) {
      var c = courseById(e.courseId); if (!c) return false;
      return certificateEligible(progressPct(progressFor(c.id).length, lessonCount(c)), LS.get("quiz", {})[c.id]);
    });
    var certWrap = document.getElementById("dash-certs");
    certWrap.innerHTML = certs.length ? certs.map(function (e) {
      var c = courseById(e.courseId);
      return '<article class="cert"><span class="seal" aria-hidden="true">🏅</span>' +
        '<p style="letter-spacing:.14em;text-transform:uppercase;font-size:.75rem;font-weight:800;opacity:.85;margin-top:1rem">Demo certificate of completion</p>' +
        "<h3>" + esc(c.title) + "</h3>" +
        '<p style="opacity:.9">Awarded in this browser for completing all ' + lessonCount(c) + " lessons and passing the course quiz (best score " +
        LS.get("quiz", {})[c.id] + "%). Reference " + esc(e.ref) + ".</p>" +
        '<p style="opacity:.75;font-size:.88rem;margin-top:.8rem">Portfolio concept — not an accredited credential. A production LMS would issue a verifiable certificate.</p></article>';
    }).join("")
      : '<div class="empty-state"><span class="big" aria-hidden="true">🎓</span><h3>No certificates yet</h3>' +
        '<p>Finish 100% of a course\'s lessons and pass its quiz (70%+) and your demo certificate will appear here.</p></div>';

    var orders = LS.get("orders", []);
    var ordersWrap = document.getElementById("dash-orders");
    if (ordersWrap) ordersWrap.innerHTML = orders.length
      ? orders.slice().reverse().map(function (o) {
          return '<div class="cart-line"><div style="flex:1"><h4>' + esc(o.ref) + '</h4><span style="color:var(--muted)">' + esc(o.date) + " · " + o.count + ' item(s) · demo order</span></div><strong>' + money(o.total) + "</strong></div>";
        }).join("")
      : '<p style="color:var(--muted)">No demo orders yet. Completed demo checkouts will be listed here.</p>';

    var reset = document.getElementById("reset-progress");
    if (reset) reset.addEventListener("click", function () {
      ["enrolments", "progress", "quiz", "activity", "orders", "plan", "notes", "cart", "promo", "checkout_draft"].forEach(function (k) { LS.del(k); });
      updateCartBadge(); toast("All demo progress cleared from this browser.");
      setTimeout(function () { location.reload(); }, 700);
    });
  }

  /* ---------------- instructor insights ---------------- */
  function initInstructor() {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function setupCanvas(id) {
      var cv = document.getElementById(id); if (!cv) return null;
      var dpr = window.devicePixelRatio || 1;
      var w = cv.clientWidth || 520, h = 240;
      cv.width = w * dpr; cv.height = h * dpr;
      var ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
      return { ctx: ctx, w: w, h: h };
    }
    function animate(draw) {
      if (reduced) { draw(1); return; }
      var start = performance.now();
      (function frame(now) {
        var p = Math.min(1, (now - start) / 1300);
        draw(1 - Math.pow(1 - p, 3));
        if (p < 1) requestAnimationFrame(frame);
      })(start);
    }
    /* bar chart: demo enrolments per month */
    var bar = setupCanvas("chart-enrolments");
    if (bar) {
      var data = [42, 58, 51, 74, 89, 103, 97, 126];
      var labels = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      animate(function (p) {
        var ctx = bar.ctx; ctx.clearRect(0, 0, bar.w, bar.h);
        var max = 140, bw = (bar.w - 40) / data.length;
        data.forEach(function (v, i) {
          var bh = (v / max) * (bar.h - 50) * p;
          var x = 20 + i * bw + 6, y = bar.h - 30 - bh;
          var grad = ctx.createLinearGradient(0, y, 0, bar.h - 30);
          grad.addColorStop(0, "#8b5cf6"); grad.addColorStop(1, "#14c79a");
          ctx.fillStyle = grad;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(x, y, bw - 14, bh, [8, 8, 0, 0]); else ctx.rect(x, y, bw - 14, bh);
          ctx.fill();
          ctx.fillStyle = "#655b7a"; ctx.font = "700 12px 'Plus Jakarta Sans',sans-serif"; ctx.textAlign = "center";
          ctx.fillText(labels[i], x + (bw - 14) / 2, bar.h - 10);
          if (p > 0.85) { ctx.fillStyle = "#3b1470"; ctx.fillText(String(v), x + (bw - 14) / 2, y - 8); }
        });
      });
    }
    /* line chart: demo completion rate */
    var line = setupCanvas("chart-completion");
    if (line) {
      var pts = [38, 44, 41, 52, 58, 55, 63, 68];
      animate(function (p) {
        var ctx = line.ctx; ctx.clearRect(0, 0, line.w, line.h);
        ctx.strokeStyle = "#e9e2f5"; ctx.lineWidth = 1;
        for (var g = 0; g < 4; g++) {
          var gy = 24 + g * ((line.h - 60) / 3);
          ctx.beginPath(); ctx.moveTo(34, gy); ctx.lineTo(line.w - 14, gy); ctx.stroke();
        }
        var stepX = (line.w - 60) / (pts.length - 1);
        var coords = pts.map(function (v, i) {
          return [40 + i * stepX, line.h - 36 - (v / 80) * (line.h - 70)];
        });
        var upto = Math.max(2, Math.ceil(coords.length * p));
        ctx.beginPath();
        coords.slice(0, upto).forEach(function (pt, i) { i ? ctx.lineTo(pt[0], pt[1]) : ctx.moveTo(pt[0], pt[1]); });
        ctx.strokeStyle = "#6d28d9"; ctx.lineWidth = 3.5; ctx.lineJoin = "round"; ctx.stroke();
        ctx.lineTo(coords[upto - 1][0], line.h - 36); ctx.lineTo(coords[0][0], line.h - 36); ctx.closePath();
        ctx.fillStyle = "rgba(20,199,154,.18)"; ctx.fill();
        coords.slice(0, upto).forEach(function (pt) {
          ctx.beginPath(); ctx.arc(pt[0], pt[1], 5, 0, Math.PI * 2);
          ctx.fillStyle = "#14c79a"; ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
        });
        ctx.fillStyle = "#655b7a"; ctx.font = "700 12px 'Plus Jakarta Sans',sans-serif"; ctx.textAlign = "left";
        ctx.fillText("68% latest (demo)", 40, 18);
      });
    }
    /* donut: demo revenue mix */
    var donut = setupCanvas("chart-revenue");
    if (donut) {
      var slices = [
        { label: "Courses", value: 54, color: "#6d28d9" },
        { label: "Plus plans", value: 31, color: "#14c79a" },
        { label: "Teams", value: 15, color: "#ffd166" }
      ];
      animate(function (p) {
        var ctx = donut.ctx; ctx.clearRect(0, 0, donut.w, donut.h);
        var cx = donut.w / 2 - 60, cy = donut.h / 2, r = 82;
        var startA = -Math.PI / 2;
        slices.forEach(function (s) {
          var sweep = (s.value / 100) * Math.PI * 2 * p;
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, r, startA, startA + sweep); ctx.closePath();
          ctx.fillStyle = s.color; ctx.fill();
          startA += (s.value / 100) * Math.PI * 2;
        });
        ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
        ctx.fillStyle = "#3b1470"; ctx.font = "800 15px Outfit,sans-serif"; ctx.textAlign = "center";
        ctx.fillText("Demo", cx, cy - 2); ctx.fillText("revenue", cx, cy + 17);
        slices.forEach(function (s, i) {
          var ly = cy - 42 + i * 42;
          ctx.fillStyle = s.color;
          ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(cx + 112, ly - 12, 18, 18, 5); else ctx.rect(cx + 112, ly - 12, 18, 18); ctx.fill();
          ctx.fillStyle = "#1e1233"; ctx.font = "700 14px 'Plus Jakarta Sans',sans-serif"; ctx.textAlign = "left";
          ctx.fillText(s.label + " · " + s.value + "%", cx + 140, ly + 3);
        });
      });
    }
  }

  /* ---------------- journal / article ---------------- */
  function articleCard(a, i) {
    return '<article class="article-card reveal' + (i % 3 === 1 ? " reveal-d1" : i % 3 === 2 ? " reveal-d2" : "") + '">' +
      '<div class="thumb"><img src="' + a.img + '" alt="' + esc(a.imgAlt) + '" loading="lazy"></div>' +
      '<div class="article-body"><div><span class="chip" style="position:static">' + esc(a.category) + '</span> <span class="demo-tag">' + esc(a.date) + '</span></div>' +
      '<h3><a href="article.html?id=' + a.id + '">' + esc(a.title) + '</a></h3>' +
      '<p style="color:var(--muted)">' + esc(a.excerpt) + '</p>' +
      '<div class="course-foot"><span style="color:var(--muted);font-weight:700">◷ ' + a.readMins + ' min read</span>' +
      '<a class="btn btn-ghost btn-sm" href="article.html?id=' + a.id + '">Read <span class="arr">→</span></a></div></div></article>';
  }
  function initJournal() {
    var grid = document.getElementById("journal-grid");
    grid.innerHTML = ARTICLES.map(articleCard).join("");
    bindAddButtons(grid);
    var filter = document.getElementById("journal-filter");
    if (filter) filter.addEventListener("change", function () {
      var v = filter.value;
      var list = v === "all" ? ARTICLES : ARTICLES.filter(function (a) { return a.category === v; });
      grid.innerHTML = list.length ? list.map(articleCard).join("")
        : '<div class="empty-state" style="grid-column:1/-1"><span class="big" aria-hidden="true">📰</span><h3>No articles in this topic yet</h3><p>Try another topic.</p></div>';
      bindAddButtons(grid);
    });
  }
  function initArticle() {
    var a = articleById(qs("id")) || ARTICLES[0];
    document.title = a.title + " — LearnLoop Journal (concept)";
    document.getElementById("article-main").innerHTML =
      '<div style="text-align:center;max-width:820px;margin:0 auto 2.2rem"><span class="chip" style="position:static">' + esc(a.category) + '</span> <span class="demo-tag">' + esc(a.date) + '</span>' +
      '<h1 style="font-size:clamp(2rem,5vw,3.4rem);margin:1rem 0">' + esc(a.title) + '</h1>' +
      '<p class="lede" style="margin-inline:auto">' + esc(a.excerpt) + '</p>' +
      '<p style="color:var(--muted);font-weight:700;margin-top:1rem">◷ ' + a.readMins + ' min read · LearnLoop Journal (demo editorial)</p></div>' +
      '<div class="article-hero"><img src="' + a.img.replace("w=900", "w=1600") + '" alt="' + esc(a.imgAlt) + '"></div>' +
      '<div class="prose" style="margin-top:2.6rem">' + a.body.map(function (block) {
        if (block[0] === "h") return "<h2>" + esc(block[1]) + "</h2>";
        if (block[0] === "q") return "<blockquote>" + esc(block[1]) + "</blockquote>";
        return "<p>" + esc(block[1]) + "</p>";
      }).join("") + "</div>";
    var more = ARTICLES.filter(function (x) { return x.id !== a.id; }).slice(0, 3);
    var grid = document.getElementById("more-articles");
    grid.innerHTML = more.map(articleCard).join("");
    bindAddButtons(grid);
  }

  /* ---------------- pricing ---------------- */
  function initPricing() {
    var yearly = false;
    var grid = document.getElementById("plans-grid");
    function render() {
      grid.innerHTML = PLANS.map(function (p, i) {
        var amount = yearly ? p.yearly : p.monthly;
        return '<article class="plan-card' + (p.featured ? " featured" : "") + ' reveal in">' +
          (p.featured ? '<span class="pop-tag">Most popular (demo)</span>' : "") +
          "<h3 style=\"font-size:1.4rem\">" + esc(p.name) + ' <span class="demo-tag">Demo</span></h3>' +
          '<p style="opacity:.8;font-weight:600">' + esc(p.tagline) + "</p>" +
          '<p style="margin-top:1.2rem"><span class="amount">' + money(amount) + "</span> " +
          (amount === 0 ? "forever" : yearly ? "/ year" : "/ month") + "</p>" +
          "<ul>" + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
          '<button class="btn ' + (p.featured ? "btn-mint" : "btn-primary") + '" style="width:100%" data-plan="' + p.id + '">' +
          (amount === 0 ? "Start free (demo)" : "Choose " + esc(p.name) + " (demo)") + "</button></article>";
      }).join("");
      grid.querySelectorAll("[data-plan]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var planId = btn.getAttribute("data-plan");
          if (planId === "starter") {
            LS.set("plan", { planId: "starter", billing: yearly ? "yearly" : "monthly", ref: makeRef() });
            toast("Starter plan activated (demo) — see your dashboard.");
            setTimeout(function () { location.href = "dashboard.html"; }, 800);
            return;
          }
          addToCart({ type: "plan", planId: planId, billing: yearly ? "yearly" : "monthly" });
        });
      });
    }
    var toggle = document.getElementById("billing-toggle");
    toggle.addEventListener("click", function () {
      yearly = !yearly;
      toggle.setAttribute("aria-checked", yearly ? "true" : "false");
      document.getElementById("label-monthly").style.opacity = yearly ? ".5" : "1";
      document.getElementById("label-yearly").style.opacity = yearly ? "1" : ".5";
      render();
    });
    render();
  }

  /* ---------------- contact ---------------- */
  function initContact() {
    var form = document.getElementById("contact-form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("c-name").value.trim();
      var email = document.getElementById("c-email").value.trim();
      var topic = document.getElementById("c-topic").value;
      var message = document.getElementById("c-message").value.trim();
      var errors = {};
      if (name.length < 2) errors.name = "Please enter your name.";
      if (!validEmail(email)) errors.email = "Please enter a valid email address.";
      if (!topic) errors.topic = "Please choose a topic.";
      if (message.length < 10) errors.message = "Please write at least 10 characters.";
      form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("invalid"); });
      Object.keys(errors).forEach(function (k) {
        var errEl = form.querySelector('[data-err="' + k + '"]');
        if (errEl) { errEl.textContent = errors[k]; errEl.closest(".field").classList.add("invalid"); }
      });
      if (Object.keys(errors).length) { form.querySelector(".field.invalid input,.field.invalid select,.field.invalid textarea").focus(); return; }
      var ref = makeRef().replace("LL-", "LL-MSG-");
      var messages = LS.get("messages", []);
      messages.push({ ref: ref, name: name, email: email, topic: topic, message: message, date: new Date().toISOString().slice(0, 10) });
      LS.set("messages", messages);
      document.getElementById("contact-wrap").innerHTML =
        '<div class="panel confirm-box"><div class="tick" aria-hidden="true">✓</div><h2>Message saved (demo)</h2>' +
        '<p style="color:var(--muted);max-width:50ch;margin:0 auto">Thanks, ' + esc(name.split(" ")[0]) + '. In this portfolio concept your message is stored only in this browser — ' +
        'a production site would deliver it to the team inbox or CRM.</p><div class="ref-code">' + esc(ref) + "</div>" +
        '<div><a class="btn btn-primary" href="courses.html">Back to courses <span class="arr">→</span></a></div></div>';
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- boot ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.dataset.page;
    if (page === "home") initHome();
    if (page === "courses") initCourses();
    if (page === "course") initCourse();
    if (page === "checkout") initCheckout();
    if (page === "lesson") initLesson();
    if (page === "quiz") initQuiz();
    if (page === "dashboard") initDashboard();
    if (page === "instructor") initInstructor();
    if (page === "journal") initJournal();
    if (page === "article") initArticle();
    if (page === "pricing") initPricing();
    if (page === "contact") initContact();
    initChrome();
  });
})(typeof window !== "undefined" ? window : globalThis);
