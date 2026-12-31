/* ASTRAEUM UI layer — header clock/moon, reveals, starfield, page initialisers */
(function () {
  "use strict";
  var A = window.ASTRA;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]; }); }
  function param(name) { return new URLSearchParams(location.search).get(name); }

  var toastTimer;
  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3400);
  }
  window.ASTRA_TOAST = toast;

  /* ---------- common chrome ---------- */
  function initCommon() {
    var clock = $("#utc-clock");
    function tick() {
      var d = new Date();
      if (clock) clock.textContent = A.pad(d.getUTCHours()) + ":" + A.pad(d.getUTCMinutes()) + ":" + A.pad(d.getUTCSeconds()) + " UTC";
    }
    tick(); setInterval(tick, 1000);

    var mp = A.moonPhase(new Date());
    var moonName = $("#moon-name"), moonIllum = $("#moon-illum"), moonDot = $("#moon-dot i");
    if (moonName) moonName.textContent = mp.name;
    if (moonIllum) moonIllum.textContent = mp.illumination + "% lit";
    if (moonDot) {
      var w = Math.max(8, mp.illumination);
      moonDot.style.width = w + "%";
      moonDot.style.left = mp.waxing ? "auto" : "0";
      moonDot.style.right = mp.waxing ? "0" : "auto";
    }
    $$("[data-moon-name]").forEach(function (el) { el.textContent = mp.name; });
    $$("[data-moon-illum]").forEach(function (el) { el.textContent = mp.illumination + "%"; });

    var header = $("header.site");
    function onScroll() { if (header) header.classList.toggle("compact", window.scrollY > 60); }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    var burger = $(".burger"), mnav = $(".mobile-nav");
    if (burger && mnav) burger.addEventListener("click", function () {
      var open = mnav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.textContent = open ? "✕" : "☰";
    });

    if ("IntersectionObserver" in window && !reduced) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { threshold: 0.12 });
      $$(".reveal").forEach(function (el) { io.observe(el); });
    } else $$(".reveal").forEach(function (el) { el.classList.add("in"); });

    $$("form[data-newsletter]").forEach(function (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var input = form.querySelector("input[type=email]"), msg = form.parentElement.querySelector(".form-msg");
        var email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          msg.textContent = "Please enter a valid email address."; msg.className = "form-msg bad"; input.classList.add("invalid"); return;
        }
        var list = A.storeGet(A.KEYS.news, []);
        if (list.indexOf(email) === -1) list.push(email);
        A.storeSet(A.KEYS.news, list);
        msg.textContent = "Welcome aboard — demo subscription saved in this browser only. Reference " + A.makeRef("NEWS") + ".";
        msg.className = "form-msg ok"; input.classList.remove("invalid"); form.reset();
      });
    });

    $$("[data-save-kind]").forEach(function (btn) { bindSaveBtn(btn); });
  }

  function bindSaveBtn(btn) {
    var kind = btn.getAttribute("data-save-kind"), id = btn.getAttribute("data-save-id");
    function paint() {
      var on = A.isSaved(kind, id);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "★ Saved to my observations" : "☆ Save to my observations";
    }
    paint();
    btn.addEventListener("click", function () {
      A.toggleSaved({ kind: kind, id: id, title: btn.getAttribute("data-save-title"), href: btn.getAttribute("data-save-href"), note: btn.getAttribute("data-save-note") || "" });
      paint();
      toast(A.isSaved(kind, id) ? "Saved — find it under My Observations." : "Removed from your saved observations.");
    });
  }

  /* ---------- starfield canvas ---------- */
  function starfield(canvas) {
    if (!canvas || reduced) return;
    var ctx = canvas.getContext("2d"), stars = [], W, H, raf;
    function size() {
      W = canvas.width = canvas.offsetWidth * devicePixelRatio;
      H = canvas.height = canvas.offsetHeight * devicePixelRatio;
      stars = [];
      var n = Math.min(260, Math.floor(W * H / 9000));
      for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .3, p: Math.random() * Math.PI * 2, s: .008 + Math.random() * .02, gold: Math.random() < .18 });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      stars.forEach(function (st) {
        st.p += st.s;
        var a = .35 + .65 * Math.abs(Math.sin(st.p));
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r * devicePixelRatio, 0, 7);
        ctx.fillStyle = st.gold ? "rgba(240,210,154," + a + ")" : "rgba(220,230,255," + a + ")";
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    }
    size(); draw();
    window.addEventListener("resize", function () { cancelAnimationFrame(raf); size(); draw(); });
  }

  /* ---------- home ---------- */
  function eventRowHTML(e) {
    var d = new Date(e.date + "T12:00:00");
    return '<a class="event-row" href="event.html?id=' + encodeURIComponent(e.id) + '">' +
      '<span class="date"><span class="d">' + d.getDate() + '</span><br><span class="m">' + d.toLocaleDateString("en-GB", { month: "short" }) + "</span></span>" +
      "<span><h3>" + esc(e.title) + '</h3><span class="sub">' + esc(e.time) + " · " + esc(e.venue) + (e.demo ? " · demo listing" : " · added by you") + "</span></span>" +
      '<span class="pill ' + (A.TYPE_CLASS[e.type] || "") + '">' + esc(e.type) + "</span>" +
      '<span class="arrow-link">Details <span class="arr">→</span></span></a>';
  }

  function initHome() {
    starfield($("#starfield"));
    var upcoming = A.filterEvents(A.getEvents(), { upcomingOnly: true }).slice(0, 5);
    var rows = $("#home-events");
    if (rows) rows.innerHTML = upcoming.length ? upcoming.map(eventRowHTML).join("") :
      '<div class="empty"><span class="glyph">✦</span><h3>No upcoming demo events</h3><p>Add one from the astronomer dashboard and it will appear here.</p></div>';

    /* tonight strip (demo conditions, real moon maths) */
    var mp = A.moonPhase(new Date());
    var seeing = ["II — very steady", "III — steady", "III — steady", "IV — restless"][new Date().getDate() % 4];
    setText("#tonight-moon", mp.name); setText("#tonight-illum", mp.illumination + "% illuminated · age " + mp.age.toFixed(1) + " days");
    setText("#tonight-seeing", seeing);

    /* scroll-driven constellation drawing */
    var svg = $("#home-constel"), picker = $("#constel-picker"), info = $("#constel-info");
    function drawConstellation(c) {
      if (!svg) return;
      var pts = c.points.map(function (p) { return p[0] + "," + p[1]; }).join(" ");
      var lines = c.lines.map(function (l) {
        var a = c.points[l[0]], b = c.points[l[1]];
        return '<line class="cline" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>';
      }).join("");
      var stars = c.points.map(function (p) {
        return '<circle class="halo" cx="' + p[0] + '" cy="' + p[1] + '" r="16"/><circle class="cstar" cx="' + p[0] + '" cy="' + p[1] + '" r="4.5"/>';
      }).join("");
      svg.innerHTML = lines + stars + '<text class="clabel" x="500" y="60" text-anchor="middle">' + esc(c.name.toUpperCase()) + "</text>";
      svg.setAttribute("aria-label", "Stylised line drawing of the constellation " + c.name);
      var lineEls = $$(".cline", svg);
      function setProgress(p) {
        lineEls.forEach(function (ln, i) {
          var len = ln.getTotalLength ? ln.getTotalLength() : 300;
          ln.style.strokeDasharray = len;
          var local = Math.max(0, Math.min(1, p * lineEls.length - i));
          ln.style.strokeDashoffset = len * (1 - local);
        });
      }
      if (reduced) { setProgress(1); return; }
      setProgress(0);
      function onScroll() {
        var r = svg.getBoundingClientRect();
        var p = (window.innerHeight * 0.92 - r.top) / (r.height * 0.95);
        setProgress(Math.max(0, Math.min(1, p)));
      }
      window.removeEventListener("scroll", svg._handler || function () {});
      svg._handler = onScroll;
      window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
      void pts;
    }
    function showConstellation(c) {
      drawConstellation(c);
      if (info) info.innerHTML = "<h3>" + esc(c.name) + '</h3><p class="small" style="margin:.4rem 0 .8rem">' + esc(c.latin) + " · Best seen: " + esc(c.best) + "</p><p class=\"small\">" + esc(c.blurb) + '</p><p style="margin-top:1.1rem"><a class="arrow-link" href="star-map.html">Open the interactive star map <span class="arr">→</span></a></p>';
      $$("#constel-picker .chip-btn").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-id") === c.id ? "true" : "false"); });
    }
    if (picker) {
      picker.innerHTML = A.CONSTELLATIONS.map(function (c) {
        return '<button type="button" class="chip-btn" data-id="' + c.id + '" aria-pressed="false">' + esc(c.name) + "</button>";
      }).join("");
      picker.addEventListener("click", function (ev) {
        var b = ev.target.closest(".chip-btn"); if (!b) return;
        showConstellation(A.CONSTELLATIONS.filter(function (c) { return c.id === b.getAttribute("data-id"); })[0]);
      });
      showConstellation(A.CONSTELLATIONS[0]);
    }

    /* orbit planet selector */
    var map = $("#orbit-map"), readout = $("#planet-readout");
    if (map && readout) {
      A.PLANETS.forEach(function (p, i) {
        var orb = document.createElement("div");
        orb.className = "orb";
        var size = 14 + i * 11;
        orb.style.width = size + "%"; orb.style.height = (size * 1.25) + "%";
        if (!reduced) orb.style.animation = "spin " + (34 + i * 16) + "s linear infinite";
        orb.innerHTML = '<button type="button" data-id="' + p.id + '" aria-pressed="false" aria-label="Show ' + p.name + '" style="background:' + p.color + ";color:" + p.color + '"></button>';
        map.appendChild(orb);
      });
      function showPlanet(p) {
        $$("#orbit-map button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-id") === p.id ? "true" : "false"); });
        readout.innerHTML =
          '<span class="demo-tag">Demo dataset</span><h3 style="font-size:2.3rem;margin-top:.8rem">' + esc(p.name) + '</h3><p class="small">' + esc(p.epithet) + "</p>" +
          '<div class="spec-grid">' +
          spec("Distance from Sun", p.distance) + spec("Diameter", p.diameter) + spec("Moons", p.moons) + spec("Year length", p.year) +
          "</div><p class=\"small\">" + esc(p.blurb) + '</p><p style="margin-top:1.2rem"><a class="arrow-link" href="planet.html?id=' + p.id + '">Explore ' + esc(p.name) + ' <span class="arr">→</span></a></p>';
      }
      map.addEventListener("click", function (ev) {
        var b = ev.target.closest("button[data-id]"); if (!b) return;
        showPlanet(A.PLANETS.filter(function (p) { return p.id === b.getAttribute("data-id"); })[0]);
      });
      showPlanet(A.PLANETS[4]);
    }
    function spec(k, v) { return '<div class="spec"><div class="k">' + k + '</div><div class="v">' + esc(v) + "</div></div>"; }
  }
  function setText(sel, txt) { var el = $(sel); if (el) el.textContent = txt; }

  /* ---------- star map ---------- */
  function initStarMap() {
    var svg = $("#starmap"), panel = $("#constel-panel");
    var showLabels = $("#toggle-labels"), showGrid = $("#toggle-grid"), showLines = $("#toggle-lines");
    var search = $("#constel-search");
    var active = A.CONSTELLATIONS[0];

    function render() {
      var grid = "";
      if (showGrid.checked) {
        for (var x = 100; x < 1000; x += 100) grid += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="640"/>';
        for (var y = 80; y < 640; y += 80) grid += '<line x1="0" y1="' + y + '" x2="1000" y2="' + y + '"/>';
      }
      var bg = "";
      var seed = 42;
      function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
      for (var i = 0; i < 170; i++) bg += '<circle cx="' + (rnd() * 1000).toFixed(0) + '" cy="' + (rnd() * 640).toFixed(0) + '" r="' + (rnd() * 1.3 + .4).toFixed(1) + '" fill="rgba(220,230,255,' + (0.25 + rnd() * 0.6).toFixed(2) + ')"/>';
      var q = (search.value || "").toLowerCase();
      var groups = A.CONSTELLATIONS.filter(function (c) { return !q || c.name.toLowerCase().indexOf(q) !== -1; }).map(function (c) {
        var lines = showLines.checked ? '<g class="sm-lines">' + c.lines.map(function (l) {
          var a = c.points[l[0]], b = c.points[l[1]];
          return '<polyline points="' + a[0] + "," + a[1] + " " + b[0] + "," + b[1] + '"/>';
        }).join("") + "</g>" : "";
        var stars = c.points.map(function (p) {
          return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="rgba(220,180,110,.13)"/><circle class="sm-star" cx="' + p[0] + '" cy="' + p[1] + '" r="4"/>';
        }).join("");
        var cx = c.points.reduce(function (s, p) { return s + p[0]; }, 0) / c.points.length;
        var cy = Math.min.apply(null, c.points.map(function (p) { return p[1]; })) - 26;
        var label = showLabels.checked ? '<text class="sm-label" x="' + cx + '" y="' + cy + '" text-anchor="middle">' + esc(c.name) + "</text>" : "";
        return '<g class="sm-group' + (active.id === c.id ? " active" : "") + '" data-id="' + c.id + '" tabindex="0" role="button" aria-label="Select constellation ' + esc(c.name) + '">' + lines + stars + label + "</g>";
      }).join("");
      svg.innerHTML = bg + '<g class="sm-grid">' + grid + "</g>" + groups;
      $$(".sm-group", svg).forEach(function (g) {
        function pick() { select(A.CONSTELLATIONS.filter(function (c) { return c.id === g.getAttribute("data-id"); })[0]); }
        g.addEventListener("click", pick);
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); } });
      });
    }
    function select(c) {
      active = c; render();
      panel.innerHTML =
        '<span class="demo-tag">Stylised demo chart</span><h3 style="margin-top:.9rem">' + esc(c.name) + "</h3>" +
        '<p class="small">' + esc(c.latin) + "</p><p style=\"margin-top:.9rem;color:var(--ink2)\">" + esc(c.blurb) + "</p>" +
        '<dl class="kv"><div><dt>Best seen</dt><dd>' + esc(c.best) + "</dd></div>" +
        "<div><dt>Brightest star</dt><dd>" + esc(c.brightest) + "</dd></div>" +
        "<div><dt>Chart stars</dt><dd>" + c.stars + "</dd></div>" +
        "<div><dt>Hemisphere</dt><dd>" + esc(c.hemisphere) + "</dd></div></dl>" +
        '<p class="small"><em class="it">' + esc(c.lore) + "</em></p>" +
        '<p style="margin-top:1.4rem;display:flex;gap:.8rem;flex-wrap:wrap"><button type="button" class="save-btn" data-save-kind="constellation" data-save-id="' + c.id + '" data-save-title="' + esc(c.name) + ' constellation" data-save-href="star-map.html" data-save-note="' + esc(c.best) + '"></button>' +
        '<a class="btn btn-ghost btn-sm" href="planner.html?target=' + encodeURIComponent(c.name) + '">Plan to observe it</a></p>';
      bindSaveBtn(panel.querySelector(".save-btn"));
    }
    [showLabels, showGrid, showLines].forEach(function (t) { t.addEventListener("change", render); });
    search.addEventListener("input", render);
    select(active);
  }

  /* ---------- calendar ---------- */
  function initCalendar() {
    var cursor = new Date(); cursor.setDate(1);
    var typeFilter = "All", query = "";
    var chips = $("#type-chips");
    chips.innerHTML = ["All"].concat(A.EVENT_TYPES).map(function (t) {
      return '<button type="button" class="chip-btn" data-type="' + esc(t) + '" aria-pressed="' + (t === "All") + '">' + esc(t) + "</button>";
    }).join("");
    chips.addEventListener("click", function (ev) {
      var b = ev.target.closest(".chip-btn"); if (!b) return;
      typeFilter = b.getAttribute("data-type");
      $$(".chip-btn", chips).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      render();
    });
    $("#cal-search").addEventListener("input", function (ev) { query = ev.target.value; render(); });
    $("#cal-prev").addEventListener("click", function () { cursor.setMonth(cursor.getMonth() - 1); render(); });
    $("#cal-next").addEventListener("click", function () { cursor.setMonth(cursor.getMonth() + 1); render(); });
    $("#cal-today").addEventListener("click", function () { cursor = new Date(); cursor.setDate(1); render(); });

    function render() {
      var y = cursor.getFullYear(), m = cursor.getMonth();
      $("#cal-title").textContent = cursor.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
      var monthKey = y + "-" + A.pad(m + 1);
      var events = A.filterEvents(A.getEvents(), { type: typeFilter, query: query });
      var byDate = {};
      events.forEach(function (e) { (byDate[e.date] = byDate[e.date] || []).push(e); });
      var first = new Date(y, m, 1);
      var startOffset = (first.getDay() + 6) % 7; /* Monday first */
      var daysInMonth = new Date(y, m + 1, 0).getDate();
      var todayIso = A.isoDate(new Date());
      var html = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(function (d) { return '<div class="cal-dow">' + d + "</div>"; }).join("");
      for (var i = 0; i < startOffset; i++) {
        var pd = new Date(y, m, i - startOffset + 1);
        html += '<div class="cal-cell dim"><span class="dn">' + pd.getDate() + "</span></div>";
      }
      for (var d = 1; d <= daysInMonth; d++) {
        var iso = y + "-" + A.pad(m + 1) + "-" + A.pad(d);
        var evs = (byDate[iso] || []).map(function (e) {
          return '<a class="cal-ev ' + (A.TYPE_CLASS[e.type] || "") + '" href="event.html?id=' + encodeURIComponent(e.id) + '">' + esc(e.time) + " " + esc(e.title) + "</a>";
        }).join("");
        html += '<div class="cal-cell' + (iso === todayIso ? " today" : "") + '"><span class="dn">' + d + "</span>" + evs + "</div>";
      }
      var tail = (7 - ((startOffset + daysInMonth) % 7)) % 7;
      for (var t = 1; t <= tail; t++) html += '<div class="cal-cell dim"><span class="dn">' + t + "</span></div>";
      $("#cal-grid").innerHTML = html;

      var monthEvents = A.filterEvents(events, { month: monthKey });
      $("#cal-list").innerHTML = monthEvents.length ? monthEvents.map(eventRowHTML).join("") :
        '<div class="empty"><span class="glyph">✦</span><h3>Nothing scheduled this month</h3><p>Try another month or filter — or add an event from the <a class="arrow-link" href="dashboard.html">astronomer dashboard</a>.</p></div>';
      setText("#cal-count", monthEvents.length + " event" + (monthEvents.length === 1 ? "" : "s") + " shown · demo listings plus anything you add");
    }
    render();
  }

  /* ---------- event detail ---------- */
  function initEvent() {
    var id = param("id");
    var e = A.getEvents().filter(function (x) { return x.id === id; })[0];
    var box = $("#event-detail");
    if (!e) {
      box.innerHTML = '<div class="empty"><span class="glyph">✦</span><h3>Event not found</h3><p>It may have been deleted from the dashboard. <a class="arrow-link" href="calendar.html">Back to the sky calendar →</a></p></div>';
      return;
    }
    document.title = e.title + " — Astraeum Observatory (concept)";
    var mp = A.moonPhase(new Date(e.date + "T21:00:00"));
    box.innerHTML =
      '<div class="detail-layout"><div><span class="pill ' + (A.TYPE_CLASS[e.type] || "") + '">' + esc(e.type) + "</span>" +
      '<h1 style="margin:1.1rem 0 1rem">' + esc(e.title) + '</h1><p class="lede">' + esc(e.desc || "Details to be confirmed by the observatory team.") + "</p>" +
      '<p style="margin-top:1.4rem;color:var(--ink2)">Doors open thirty minutes before the start time. Red torches are provided for outdoor sessions so your night vision survives the walk to the terrace. Outdoor events are weather-dependent; the planetarium programme runs in all weathers.</p>' +
      '<p style="margin-top:1rem;color:var(--ink2)">This is a ' + (e.demo ? "demo listing seeded for the portfolio concept" : "listing you added from the dashboard") + " — no tickets are sold and no booking is made.</p></div>" +
      '<aside class="info-panel"><span class="demo-tag">' + (e.demo ? "Demo listing" : "Your listing") + '</span><dl class="kv">' +
      "<div><dt>Date</dt><dd>" + A.fmtDate(e.date) + "</dd></div>" +
      "<div><dt>Starts</dt><dd>" + esc(e.time) + "</dd></div>" +
      "<div><dt>Venue</dt><dd>" + esc(e.venue) + "</dd></div>" +
      "<div><dt>Moon that night</dt><dd>" + mp.name + " · " + mp.illumination + "%</dd></div></dl>" +
      '<p style="display:flex;gap:.8rem;flex-wrap:wrap"><button type="button" class="save-btn" data-save-kind="event" data-save-id="' + e.id + '" data-save-title="' + esc(e.title) + '" data-save-href="event.html?id=' + encodeURIComponent(e.id) + '" data-save-note="' + A.fmtDate(e.date) + " · " + esc(e.time) + '"></button>' +
      '<a class="btn btn-gold btn-sm" href="planner.html?target=' + encodeURIComponent(e.title) + '">Plan around it</a></p>' +
      '<p class="small" style="margin-top:1.1rem">Saved items live only in this browser (localStorage).</p></aside></div>';
    bindSaveBtn(box.querySelector(".save-btn"));
  }

  /* ---------- planets ---------- */
  function planetCard(p) {
    return '<article class="card reveal in"><div class="thumb"><img src="' + p.img + '" alt="Artistic space imagery representing ' + esc(p.name) + ' (stock photo)" loading="lazy"><span class="badge">' + esc(p.epithet) + '</span></div>' +
      '<div class="body"><span class="meta">Demo data · ' + esc(p.distance) + " from the Sun</span><h3>" + esc(p.name) + "</h3><p>" + esc(p.blurb) + "</p>" +
      '<div class="foot"><a class="arrow-link" href="planet.html?id=' + p.id + '">Explore <span class="arr">→</span></a>' +
      '<button type="button" class="save-btn" data-save-kind="planet" data-save-id="' + p.id + '" data-save-title="' + esc(p.name) + '" data-save-href="planet.html?id=' + p.id + '" data-save-note="' + esc(p.epithet) + '"></button></div></div></article>';
  }
  function initPlanets() {
    var grid = $("#planet-grid"), search = $("#planet-search"), sort = $("#planet-sort");
    function render() {
      var q = (search.value || "").toLowerCase();
      var list = A.PLANETS.filter(function (p) { return !q || (p.name + " " + p.epithet).toLowerCase().indexOf(q) !== -1; });
      if (sort.value === "name") list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      if (sort.value === "moons") list = list.slice().sort(function (a, b) { return parseInt(b.moons) - parseInt(a.moons); });
      grid.innerHTML = list.length ? list.map(planetCard).join("") :
        '<div class="empty" style="grid-column:1/-1"><span class="glyph">✦</span><h3>No planet matches “' + esc(search.value) + '”</h3><p>Try “Mars”, “giant” or clear the search.</p></div>';
      $$(".save-btn", grid).forEach(bindSaveBtn);
    }
    search.addEventListener("input", render); sort.addEventListener("change", render); render();
  }
  function initPlanet() {
    var p = A.PLANETS.filter(function (x) { return x.id === param("id"); })[0] || A.PLANETS[4];
    document.title = p.name + " — Astraeum Planet Explorer (concept)";
    var others = A.PLANETS.filter(function (x) { return x.id !== p.id; }).slice(0, 3);
    $("#planet-detail").innerHTML =
      '<div class="hero-band" style="margin-top:0"><img src="' + p.img + '" alt="Artistic space imagery representing ' + esc(p.name) + ' (stock photo)"><span class="cap">Stock imagery · demo dataset</span></div>' +
      '<div class="detail-layout" style="margin-top:2.6rem"><div><span class="demo-tag">Demo data — approximate figures</span>' +
      '<h1 style="margin:1rem 0 .4rem">' + esc(p.name) + '</h1><p class="lede"><em class="it">' + esc(p.epithet) + "</em> — " + esc(p.blurb) + "</p>" +
      '<h3 style="margin:2.2rem 0 1rem">Three things worth knowing</h3><ul class="tick-list">' +
      p.facts.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      '<p style="margin-top:2rem;display:flex;gap:.9rem;flex-wrap:wrap"><a class="btn btn-gold" href="planner.html?target=' + encodeURIComponent(p.name) + '">Plan an observation</a>' +
      '<button type="button" class="save-btn" data-save-kind="planet" data-save-id="' + p.id + '" data-save-title="' + esc(p.name) + '" data-save-href="planet.html?id=' + p.id + '" data-save-note="' + esc(p.epithet) + '"></button></p></div>' +
      '<aside class="info-panel"><h3 style="font-size:1.5rem">At a glance</h3><dl class="kv">' +
      "<div><dt>Distance from Sun</dt><dd>" + p.distance + "</dd></div>" +
      "<div><dt>Diameter</dt><dd>" + p.diameter + "</dd></div>" +
      "<div><dt>Moons</dt><dd>" + p.moons + "</dd></div>" +
      "<div><dt>Day length</dt><dd>" + p.day + "</dd></div>" +
      "<div><dt>Year length</dt><dd>" + p.year + "</dd></div>" +
      "<div><dt>Mean temperature</dt><dd>" + p.temp + "</dd></div>" +
      "<div><dt>Gravity</dt><dd>" + p.gravity + "</dd></div></dl>" +
      '<p class="small">Figures are rounded public-domain approximations shown as a labelled demo dataset for this concept.</p></aside></div>' +
      '<h2 style="margin:3.6rem 0 1.6rem">Continue the <em class="it">voyage</em></h2><div class="grid3">' + others.map(planetCard).join("") + "</div>";
    $$(".save-btn", $("#planet-detail")).forEach(bindSaveBtn);
  }

  /* ---------- planner ---------- */
  function initPlanner() {
    var step = 1, total = 4;
    var data = { accessories: [] };
    var targetSel = $("#f-target");
    var targets = A.CONSTELLATIONS.map(function (c) { return c.name + " (constellation)"; })
      .concat(A.PLANETS.map(function (p) { return p.name + " (planet)"; }))
      .concat(["The Moon", "Milky Way core", "A meteor shower radiant", "Open star clusters", "Galaxies & nebulae"]);
    var preset = param("target");
    if (preset && targets.indexOf(preset) === -1) targets.unshift(preset);
    targetSel.innerHTML = '<option value="">Choose a target…</option>' + targets.map(function (t) {
      return '<option' + (t === preset ? " selected" : "") + ">" + esc(t) + "</option>";
    }).join("");
    var dateInput = $("#f-date");
    dateInput.min = A.isoDate(new Date());
    dateInput.value = A.isoDate(A.addDays(new Date(), 3));

    function collect() {
      data.date = dateInput.value;
      data.startTime = $("#f-time").value;
      data.location = $("#f-location").value.trim();
      data.sky = $("#f-sky").value;
      data.target = targetSel.value;
      data.objective = $("#f-objective").value;
      data.experience = $("#f-experience").value;
      data.seeing = $("#f-seeing").value;
      data.cloud = $("#f-cloud").value;
      data.name = $("#f-name").value;
      data.email = $("#f-email").value.trim();
      data.agree = $("#f-agree").checked;
      data.accessories = $$("input[name=accessory]:checked").map(function (c) { return c.value; });
      return data;
    }
    function summary() {
      collect();
      var mp = data.date ? A.moonPhase(new Date(data.date + "T21:00:00")) : null;
      var rows = [
        ["Date", data.date ? A.fmtDate(data.date) : "—"],
        ["Start", data.startTime || "—"],
        ["Location", data.location || "—"],
        ["Sky", data.sky || "—"],
        ["Target", data.target || "—"],
        ["Objective", data.objective || "—"],
        ["Telescope", data.telescope || "—"],
        ["Experience", data.experience || "—"],
        ["Expected seeing", data.seeing + " / 5"],
        ["Cloud cover guess", data.cloud + "%"],
        ["Moon that night", mp ? mp.name + " · " + mp.illumination + "% lit" : "—"]
      ];
      $("#plan-summary").innerHTML = rows.map(function (r) {
        return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>";
      }).join("");
      var score = Math.max(5, Math.min(98, Math.round(
        (data.seeing * 12) + (100 - data.cloud) * 0.35 - (mp ? mp.illumination * 0.18 : 0) +
        (data.sky && data.sky.indexOf("Dark") === 0 ? 14 : data.sky && data.sky.indexOf("Suburban") === 0 ? 6 : 0)
      )));
      setText("#plan-score", score + " / 100");
      var bar = $("#score-bar"); if (bar) bar.style.width = score + "%";
      data.score = score;
    }
    function showStep(n) {
      step = n;
      $$(".step-panel").forEach(function (p) { p.classList.toggle("active", +p.getAttribute("data-step") === n); });
      $$(".progress .seg").forEach(function (s, i) { s.classList.toggle("done", i < n); });
      setText("#step-label", "Step " + n + " of " + total + " — " + ["When & where", "Target", "Equipment", "Conditions & confirm"][n - 1]);
      $("#btn-back").style.visibility = n === 1 ? "hidden" : "visible";
      $("#btn-next").textContent = n === total ? "Confirm observation plan ✦" : "Continue →";
      summary();
      var heading = $('.step-panel[data-step="' + n + '"] h3');
      if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
    }
    function showErrors(errors) {
      $$(".err").forEach(function (e) { e.classList.remove("show"); e.textContent = ""; });
      $$("input,select,textarea").forEach(function (i) { i.classList.remove("invalid"); });
      Object.keys(errors).forEach(function (k) {
        var errEl = $("#err-" + k), field = $("#f-" + k);
        if (errEl) { errEl.textContent = errors[k]; errEl.classList.add("show"); }
        if (field) field.classList.add("invalid");
      });
      return Object.keys(errors).length === 0;
    }
    $$(".choice[data-telescope]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        data.telescope = btn.getAttribute("data-telescope");
        $$(".choice[data-telescope]").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        summary();
      });
    });
    $("#planner-form").addEventListener("input", summary);
    $("#planner-form").addEventListener("change", summary);
    $("#btn-back").addEventListener("click", function () { if (step > 1) showStep(step - 1); });
    $("#btn-next").addEventListener("click", function () {
      collect();
      var errors = A.validatePlannerStep(step, data);
      if (!showErrors(errors)) { toast("A few details need attention before continuing."); return; }
      if (step < total) { showStep(step + 1); return; }
      var plan = A.addPlan(Object.assign({}, data, { agree: undefined }));
      $("#planner-wrap").innerHTML =
        '<div class="confirm-box"><span class="big-check" aria-hidden="true">✦</span>' +
        '<h2 style="margin-top:1.4rem">Your night is <em class="it">planned</em></h2>' +
        '<p class="ref">' + plan.ref + "</p>" +
        '<p class="lede" style="margin:0 auto">' + esc(plan.target) + " · " + A.fmtDate(plan.date) + " at " + esc(plan.startTime) + " · " + esc(plan.location) + "</p>" +
        '<p class="small" style="margin-top:1rem">Demo confirmation — this plan is saved only in your browser (localStorage). No booking, email or payment has been made. Conditions score: ' + plan.score + "/100.</p>" +
        '<p style="margin-top:1.8rem;display:flex;gap:.9rem;justify-content:center;flex-wrap:wrap"><a class="btn btn-gold" href="saved.html">View my observations</a>' +
        '<a class="btn btn-ghost" href="planner.html">Plan another night</a></p></div>';
      toast("Observation plan " + plan.ref + " saved in this browser.");
    });
    showStep(1);
  }

  /* ---------- saved ---------- */
  function initSaved() {
    function render() {
      var plans = A.getPlans(), saved = A.getSaved();
      var planBox = $("#saved-plans"), savedBox = $("#saved-items");
      planBox.innerHTML = plans.length ? plans.map(function (p) {
        return '<article class="card"><div class="body"><span class="meta">' + esc(p.ref) + " · " + esc(p.status) + "</span><h3>" + esc(p.target) + "</h3>" +
          "<p>" + A.fmtDate(p.date) + " at " + esc(p.startTime) + " · " + esc(p.location) + "<br>" + esc(p.telescope || "") + " · conditions score " + (p.score || "—") + "/100</p>" +
          '<div class="foot">' + (p.status === "Planned"
            ? '<button type="button" class="mini-btn" data-cancel="' + p.id + '">Cancel plan</button>'
            : '<span class="pill rose">Cancelled</span>') +
          '<button type="button" class="mini-btn danger" data-delete-plan="' + p.id + '">Delete</button></div></div></article>';
      }).join("") : '<div class="empty" style="grid-column:1/-1"><span class="glyph">☾</span><h3>No observation plans yet</h3><p>Use the planner to build your first night under the stars.</p><p style="margin-top:1.2rem"><a class="btn btn-gold btn-sm" href="planner.html">Open the planner</a></p></div>';

      savedBox.innerHTML = saved.length ? saved.map(function (s) {
        return '<article class="card"><div class="body"><span class="meta">' + esc(s.kind) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.note || "Saved for a future clear night.") + "</p>" +
          '<div class="foot"><a class="arrow-link" href="' + esc(s.href) + '">Open <span class="arr">→</span></a>' +
          '<button type="button" class="mini-btn danger" data-remove="' + esc(s.kind) + "|" + esc(s.id) + '">Remove</button></div></div></article>';
      }).join("") : '<div class="empty" style="grid-column:1/-1"><span class="glyph">☆</span><h3>Nothing saved yet</h3><p>Tap “Save to my observations” on any planet, constellation or event and it will wait for you here.</p></div>';

      $$("[data-cancel]").forEach(function (b) { b.addEventListener("click", function () { A.cancelPlan(b.getAttribute("data-cancel")); render(); toast("Plan cancelled — it stays listed so you can see the record."); }); });
      $$("[data-delete-plan]").forEach(function (b) { b.addEventListener("click", function () { A.deletePlan(b.getAttribute("data-delete-plan")); render(); toast("Plan deleted from this browser."); }); });
      $$("[data-remove]").forEach(function (b) { b.addEventListener("click", function () {
        var parts = b.getAttribute("data-remove").split("|");
        A.toggleSaved({ kind: parts[0], id: parts[1] }); render(); toast("Removed from saved observations.");
      }); });
    }
    $("#clear-saved").addEventListener("click", function () { A.clearSaved(); render(); toast("Saved observations cleared from this browser."); });
    render();
  }

  /* ---------- journal & article ---------- */
  function articleCard(a) {
    return '<article class="card"><div class="thumb"><img src="' + a.img + '" alt="Space photography illustrating: ' + esc(a.title) + '" loading="lazy"><span class="badge">' + esc(a.kicker) + '</span></div>' +
      '<div class="body"><span class="meta">' + esc(a.date) + " · " + a.minutes + ' min read</span><h3>' + esc(a.title) + "</h3><p>" + esc(a.excerpt) + "</p>" +
      '<div class="foot"><a class="arrow-link" href="article.html?id=' + a.id + '">Read article <span class="arr">→</span></a></div></div></article>';
  }
  function initJournal() {
    var grid = $("#journal-grid"), search = $("#journal-search");
    function render() {
      var q = (search.value || "").toLowerCase();
      var list = A.ARTICLES.filter(function (a) { return !q || (a.title + " " + a.kicker + " " + a.excerpt).toLowerCase().indexOf(q) !== -1; });
      grid.innerHTML = list.length ? list.map(articleCard).join("") :
        '<div class="empty" style="grid-column:1/-1"><span class="glyph">✦</span><h3>No articles match</h3><p>Try “moon”, “telescope” or clear the search.</p></div>';
    }
    search.addEventListener("input", render); render();
  }
  function initArticle() {
    var a = A.ARTICLES.filter(function (x) { return x.id === param("id"); })[0] || A.ARTICLES[0];
    document.title = a.title + " — Astraeum Journal (concept)";
    var more = A.ARTICLES.filter(function (x) { return x.id !== a.id; }).slice(0, 3);
    $("#article-detail").innerHTML =
      '<span class="demo-tag">Demo article</span><h1 style="margin:1.1rem 0 .8rem">' + esc(a.title) + "</h1>" +
      '<p class="mono" style="color:var(--cyan)">' + esc(a.kicker) + " · " + a.minutes + " min read · Astraeum Journal</p>" +
      '<div class="hero-band"><img src="' + a.img + '" alt="Space photography illustrating: ' + esc(a.title) + '"><span class="cap">Stock imagery via Unsplash</span></div>' +
      '<div class="article-body" style="margin-top:2.6rem">' + a.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      '<h2 style="margin:3.4rem 0 1.6rem">Keep <em class="it">reading</em></h2><div class="grid3">' + more.map(articleCard).join("") + "</div>";
  }

  /* ---------- dashboard ---------- */
  function initDashboard() {
    var editingId = null;
    var typeSel = $("#ev-type");
    typeSel.innerHTML = A.EVENT_TYPES.map(function (t) { return "<option>" + esc(t) + "</option>"; }).join("");

    function stats() {
      setText("#stat-events", A.getEvents().length);
      setText("#stat-upcoming", A.filterEvents(A.getEvents(), { upcomingOnly: true }).length);
      setText("#stat-plans", A.getPlans().filter(function (p) { return p.status === "Planned"; }).length);
      setText("#stat-saved", A.getSaved().length);
    }
    function renderEvents() {
      var q = ($("#dash-search").value || "").toLowerCase();
      var list = A.getEvents().filter(function (e) { return !q || (e.title + e.type + e.venue).toLowerCase().indexOf(q) !== -1; });
      $("#dash-events").innerHTML = list.length ? list.map(function (e) {
        return "<tr><td><strong style=\"color:#fff\">" + esc(e.title) + '</strong><br><span class="small">' + (e.demo ? "Demo listing" : "Added by you") + "</span></td>" +
          "<td>" + A.fmtDate(e.date) + "<br>" + esc(e.time) + "</td><td>" + esc(e.type) + "</td><td>" + esc(e.venue) + "</td>" +
          '<td style="white-space:nowrap"><a class="mini-btn" href="event.html?id=' + encodeURIComponent(e.id) + '">View</a> ' +
          '<button type="button" class="mini-btn" data-edit="' + e.id + '">Edit</button> ' +
          '<button type="button" class="mini-btn danger" data-del="' + e.id + '">Delete</button></td></tr>';
      }).join("") : '<tr><td colspan="5"><div class="empty"><span class="glyph">✦</span><h3>No events found</h3><p>Add your first event with the form, or reset the demo data below.</p></div></td></tr>';
      $$("[data-edit]").forEach(function (b) { b.addEventListener("click", function () { startEdit(b.getAttribute("data-edit")); }); });
      $$("[data-del]").forEach(function (b) { b.addEventListener("click", function () {
        A.deleteEvent(b.getAttribute("data-del")); renderAll(); toast("Event deleted — the calendar updates immediately.");
      }); });
    }
    function renderPlans() {
      var plans = A.getPlans();
      $("#dash-plans").innerHTML = plans.length ? plans.map(function (p) {
        return "<tr><td><strong style=\"color:#fff\">" + esc(p.target) + '</strong><br><span class="small">' + esc(p.ref) + " · " + esc(p.name || "") + "</span></td>" +
          "<td>" + A.fmtDate(p.date) + " " + esc(p.startTime) + "</td><td>" + esc(p.status) + "</td>" +
          '<td>' + (p.status === "Planned" ? '<button type="button" class="mini-btn" data-dcancel="' + p.id + '">Cancel</button>' : "—") + "</td></tr>";
      }).join("") : '<tr><td colspan="4"><div class="empty"><span class="glyph">☾</span><h3>No observation plans yet</h3><p>Plans made in the planner will be read back here.</p></div></td></tr>';
      $$("[data-dcancel]").forEach(function (b) { b.addEventListener("click", function () { A.cancelPlan(b.getAttribute("data-dcancel")); renderAll(); toast("Plan cancelled."); }); });
    }
    function renderAll() { stats(); renderEvents(); renderPlans(); }
    function startEdit(id) {
      var e = A.getEvents().filter(function (x) { return x.id === id; })[0]; if (!e) return;
      editingId = id;
      $("#ev-title").value = e.title; $("#ev-date").value = e.date; $("#ev-time").value = e.time;
      typeSel.value = e.type; $("#ev-venue").value = e.venue; $("#ev-desc").value = e.desc || "";
      setText("#ev-form-title", "Edit event"); $("#ev-submit").textContent = "Save changes";
      $("#ev-cancel-edit").style.display = "inline-flex";
      $("#ev-title").focus();
    }
    function resetForm() {
      editingId = null; $("#event-form").reset();
      setText("#ev-form-title", "Add a sky event"); $("#ev-submit").textContent = "Add event to calendar";
      $("#ev-cancel-edit").style.display = "none";
    }
    $("#ev-cancel-edit").addEventListener("click", resetForm);
    $("#event-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var data = { title: $("#ev-title").value.trim(), date: $("#ev-date").value, time: $("#ev-time").value,
        type: typeSel.value, venue: $("#ev-venue").value.trim(), desc: $("#ev-desc").value.trim() };
      var errors = A.validateEventForm(data);
      var msg = $("#ev-msg");
      if (Object.keys(errors).length) {
        msg.textContent = Object.keys(errors).map(function (k) { return errors[k]; }).join(" ");
        msg.className = "form-msg bad"; return;
      }
      if (editingId) { A.updateEvent(editingId, data); toast("Event updated — check the calendar to see it flow through."); }
      else { A.addEvent(data); toast("Event added — it now appears on the sky calendar."); }
      msg.textContent = ""; resetForm(); renderAll();
    });
    $("#dash-search").addEventListener("input", renderEvents);
    $("#reset-demo").addEventListener("click", function () { A.resetDemo(); resetForm(); renderAll(); toast("Demo data reset: events re-seeded, plans and saved items cleared."); });
    $("#clear-all").addEventListener("click", function () {
      A.storeSet(A.KEYS.events, []); A.storeSet(A.KEYS.plans, []); A.clearSaved(); renderAll();
      toast("Everything cleared from this browser. Use “Reset demo data” to re-seed.");
    });
    renderAll();
  }

  /* ---------- contact ---------- */
  function initContact() {
    var form = $("#contact-form"); if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = $("#c-name").value.trim(), email = $("#c-email").value.trim(),
          topic = $("#c-topic").value, message = $("#c-message").value.trim();
      var errors = [];
      if (name.length < 2) errors.push("Add your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Enter a valid email.");
      if (!topic) errors.push("Choose a topic.");
      if (message.length < 10) errors.push("Message needs at least 10 characters.");
      var msg = $("#contact-msg");
      if (errors.length) { msg.textContent = errors.join(" "); msg.className = "form-msg bad"; return; }
      var ref = A.makeRef("MSG");
      var list = A.storeGet(A.KEYS.msgs, []);
      list.unshift({ ref: ref, name: name, email: email, topic: topic, message: message, date: A.isoDate(new Date()) });
      A.storeSet(A.KEYS.msgs, list);
      msg.innerHTML = "Thank you, " + esc(name) + " — demo message saved in this browser only (nothing was sent). Reference <strong>" + ref + "</strong>.";
      msg.className = "form-msg ok"; form.reset();
      toast("Demo message " + ref + " saved locally.");
    });
  }

  window.ASTRA_UI = { initCommon: initCommon, initHome: initHome, initStarMap: initStarMap, initCalendar: initCalendar,
    initEvent: initEvent, initPlanets: initPlanets, initPlanet: initPlanet, initPlanner: initPlanner,
    initSaved: initSaved, initJournal: initJournal, initArticle: initArticle, initDashboard: initDashboard, initContact: initContact };
  document.addEventListener("DOMContentLoaded", initCommon);
})();
