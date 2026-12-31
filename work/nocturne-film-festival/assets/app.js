/* NOCTURNE app — portfolio concept. All state persists in localStorage only. */
(function () {
  "use strict";
  var D = window.NOCTURNE_DATA, L = window.NOCTURNE_LOGIC;
  var K = { screenings: "nocturne_screenings_v1", programme: "nocturne_my_programme_v1",
    watch: "nocturne_watchlist_v1", submissions: "nocturne_submissions_v1",
    messages: "nocturne_messages_v1", newsletter: "nocturne_newsletter_v1" };
  function read(key, fallback) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } }
  function write(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function getScreenings() { var s = read(K.screenings, null); return Array.isArray(s) && s.length ? s : D.SCREENINGS.slice(); }
  function dayLabel(id) { var d = D.DAYS.filter(function (x) { return x.id === id; })[0]; return d ? d.label + " · " + d.date : id; }
  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }
  function myProgramme() { return read(K.programme, []); }
  function watchlist() { return read(K.watch, []); }
  function refreshBadge() {
    $$("[data-prog-count]").forEach(function (el) { el.textContent = myProgramme().length; });
  }
  function refreshAddButtons() {
    var mine = myProgramme();
    $$("[data-add-screening]").forEach(function (b) {
      var on = mine.indexOf(b.getAttribute("data-add-screening")) !== -1;
      b.textContent = on ? "✓ In my programme — remove" : "+ Add to my programme";
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("ghost", on);
    });
    var w = watchlist();
    $$("[data-watch]").forEach(function (b) {
      var on = w.indexOf(b.getAttribute("data-watch")) !== -1;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "★" : "☆";
      b.setAttribute("aria-label", (on ? "Remove from" : "Save to") + " watchlist");
    });
    refreshBadge();
  }
  function posterCard(f) {
    return '<article class="poster"><div class="ph"><span class="tag amber sec">' + esc(f.section) + '</span>' +
      '<button type="button" class="watch" data-watch="' + f.id + '" aria-pressed="false" aria-label="Save to watchlist">☆</button>' +
      '<a href="film.html?id=' + f.id + '"><img src="' + f.img + '" alt="Demo poster artwork for the fictional film ' + esc(f.title) + '" loading="lazy"></a>' +
      '<span class="rt">' + f.runtime + ' min</span></div><div class="pb"><h3><a href="film.html?id=' + f.id + '">' + esc(f.title) + '</a></h3>' +
      '<p class="dir">Dir. ' + esc(f.director) + ' · ' + esc(f.country) + ' · ' + f.year + '</p>' +
      '<span class="tag">' + esc(f.genre) + '</span> <a class="tag amber" href="film.html?id=' + f.id + '">View film →</a></div></article>';
  }
  function screeningRow(s, opts) {
    opts = opts || {};
    var f = L.filmById(D.FILMS, s.filmId); if (!f) return "";
    var end = L.screeningEnd(s, D.FILMS);
    return '<div class="srow' + (opts.conflict ? " conflict" : "") + '">' +
      '<div class="time">' + L.formatTime(s.start) + '<small>ends ' + L.formatTime(end) + '</small></div>' +
      '<div><h3><a href="film.html?id=' + f.id + '">' + esc(f.title) + '</a></h3>' +
      '<p class="where">' + esc(dayLabel(s.day)) + ' · ' + esc(s.venue) + ' · ' + f.runtime + ' min · ' + esc(f.genre) + (s.note ? ' · ' + esc(s.note) : "") + '</p>' +
      (opts.conflict ? '<p class="where" style="color:#f0a08f">⚠ Overlaps another screening in your programme.</p>' : "") + '</div>' +
      '<span class="tag">' + esc(f.section) + '</span>' +
      '<span class="act"><button type="button" class="btn small" data-add-screening="' + s.id + '" aria-pressed="false">+ Add to my programme</button></span></div>';
  }

  /* ---------- shared chrome ---------- */
  function initChrome() {
    var header = $("header.site");
    function onScroll() { if (header) header.classList.toggle("compact", window.scrollY > 60); }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    var burger = $("#burger"), drawer = $("#drawer"), scrim = $("#scrim");
    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle("open", open); scrim.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      if (open) { var c = $(".close", drawer); if (c) c.focus(); }
    }
    if (burger) burger.addEventListener("click", function () { setDrawer(true); });
    if (scrim) scrim.addEventListener("click", function () { setDrawer(false); });
    $$("#drawer a, #drawer .close").forEach(function (el) { el.addEventListener("click", function () { setDrawer(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setDrawer(false); });

    var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 }) : null;
    $$(".reveal").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });

    $$(".faq-item > button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.parentElement, ans = $(".ans", item), open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        ans.style.maxHeight = open ? ans.scrollHeight + "px" : "0px";
      });
    });

    document.addEventListener("click", function (e) {
      var add = e.target.closest ? e.target.closest("[data-add-screening]") : null;
      if (add) {
        var id = add.getAttribute("data-add-screening");
        var next = L.toggleId(myProgramme(), id);
        write(K.programme, next);
        var scr = getScreenings().filter(function (s) { return s.id === id; })[0];
        var film = scr ? L.filmById(D.FILMS, scr.filmId) : null;
        toast(next.indexOf(id) !== -1 ? ("Added “" + (film ? film.title : "screening") + "” to your programme (saved in this browser).") : "Removed from your programme.");
        refreshAddButtons();
        if (document.body.dataset.page === "my-programme") renderMyProgramme();
        return;
      }
      var watch = e.target.closest ? e.target.closest("[data-watch]") : null;
      if (watch) {
        var wid = watch.getAttribute("data-watch");
        var wnext = L.toggleId(watchlist(), wid);
        write(K.watch, wnext);
        toast(wnext.indexOf(wid) !== -1 ? "Saved to your watchlist (this browser only)." : "Removed from your watchlist.");
        refreshAddButtons();
      }
    });

    $$("form.js-newsletter").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = $("input[type=email]", form), msg = $(".form-msg", form);
        var email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = "Please enter a valid email address."; input.focus(); return; }
        var list = read(K.newsletter, []);
        if (list.indexOf(email) === -1) list.push(email);
        write(K.newsletter, list);
        msg.textContent = "You're on the demo list — saved only in this browser, nothing was sent.";
        form.reset(); toast("Newsletter demo signup saved locally.");
      });
    });
    refreshAddButtons();
  }

  /* ---------- home ---------- */
  function initHome() {
    var words = ["discovery.", "first films.", "late screenings.", "new voices.", "the dark."];
    var rot = $("#rotator-word"), i = 0;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rot && !reduced) setInterval(function () { i = (i + 1) % words.length; rot.textContent = words[i]; }, 2600);
    var tc = $("#timecode");
    if (tc) {
      var t0 = Date.now();
      setInterval(function () {
        var s = Math.floor((Date.now() - t0) / 1000);
        var hh = String(Math.floor(s / 3600)).padStart(2, "0"), mm = String(Math.floor(s / 60) % 60).padStart(2, "0"),
            ss = String(s % 60).padStart(2, "0"), ff = String(Math.floor((Date.now() % 1000) / 40)).padStart(2, "0");
        tc.innerHTML = '<span class="rec">●</span> TC ' + hh + ":" + mm + ":" + ss + ":" + ff;
      }, 120);
    }
    var strip = $("#film-strip");
    if (strip) {
      strip.innerHTML = D.FILMS.slice(0, 10).map(posterCard).join("");
      var prev = $("#strip-prev"), next = $("#strip-next");
      if (prev) prev.addEventListener("click", function () { strip.scrollBy({ left: -560, behavior: reduced ? "auto" : "smooth" }); });
      if (next) next.addEventListener("click", function () { strip.scrollBy({ left: 560, behavior: reduced ? "auto" : "smooth" }); });
    }
    var hl = $("#home-schedule");
    if (hl) hl.innerHTML = L.sortScreenings(getScreenings(), D.DAYS).slice(0, 5).map(function (s) { return screeningRow(s); }).join("");
    var jury = $("#home-jury");
    if (jury) jury.innerHTML = D.JURY.slice(0, 4).map(function (j) {
      return '<a class="person" href="jury.html"><img src="' + j.img + '" alt="Demo portrait for fictional juror ' + esc(j.name) + '" loading="lazy"><div class="pb"><span class="role">' + esc(j.focus) + '</span><h3>' + esc(j.name) + '</h3><p class="where" style="color:var(--muted)">' + esc(j.role) + '</p></div></a>';
    }).join("");
    var journal = $("#home-journal");
    if (journal) journal.innerHTML = D.ARTICLES.slice(0, 3).map(articleCard).join("");
    refreshAddButtons();
  }
  function articleCard(a) {
    return '<article class="card"><img src="' + a.img + '" alt="Demo journal image for: ' + esc(a.title) + '" loading="lazy"><div class="cb">' +
      '<span class="tag amber">' + esc(a.kicker) + '</span><h3>' + esc(a.title) + '</h3><p>' + esc(a.excerpt) + '</p>' +
      '<a class="btn small ghost" href="journal.html?article=' + a.id + '">Read article →</a></div></article>';
  }

  /* ---------- catalogue ---------- */
  function initFilms() {
    var params = new URLSearchParams(location.search);
    var els = { search: $("#f-search"), genre: $("#f-genre"), country: $("#f-country"), section: $("#f-section"), runtime: $("#f-runtime"), sort: $("#f-sort") };
    function fill(sel, values, allLabel) {
      sel.innerHTML = '<option value="all">' + allLabel + "</option>" + values.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("");
    }
    function uniq(key) { return D.FILMS.map(function (f) { return f[key]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(); }
    fill(els.genre, uniq("genre"), "All genres"); fill(els.country, uniq("country"), "All countries"); fill(els.section, uniq("section"), "All strands");
    ["genre", "country", "section"].forEach(function (k) { if (params.get(k)) els[k].value = params.get(k); });
    if (params.get("q")) els.search.value = params.get("q");
    function render() {
      var q = { search: els.search.value, genre: els.genre.value, country: els.country.value, section: els.section.value, runtime: els.runtime.value };
      var list = L.sortFilms(L.filterFilms(D.FILMS, q), els.sort.value);
      $("#film-grid").innerHTML = list.map(posterCard).join("");
      $("#film-empty").hidden = list.length > 0;
      $("#film-grid").hidden = list.length === 0;
      $("#results-line").textContent = "Showing " + list.length + " of " + D.FILMS.length + " demo films";
      refreshAddButtons();
    }
    Object.keys(els).forEach(function (k) { els[k].addEventListener("input", render); els[k].addEventListener("change", render); });
    $("#f-clear").addEventListener("click", function () {
      els.search.value = ""; els.genre.value = els.country.value = els.section.value = els.runtime.value = "all"; els.sort.value = "title"; render(); toast("Filters cleared.");
    });
    render();
  }

  /* ---------- film detail + demo trailer player ---------- */
  function initFilm() {
    var id = new URLSearchParams(location.search).get("id");
    var f = L.filmById(D.FILMS, id) || D.FILMS[0];
    document.title = f.title + " — NOCTURNE (demo film)";
    $("#film-kicker").textContent = f.section + " · " + f.genre + " · Demo film";
    $("#film-title").textContent = f.title;
    $("#film-logline").textContent = f.logline;
    $("#film-synopsis").innerHTML = "<p>" + esc(f.synopsis) + "</p><p><em>“" + esc(f.title) + "” is a fictional film invented for this portfolio concept. The director, screening times and programme notes are demo content; no real film or footage is shown.</em></p>";
    $("#film-meta").innerHTML =
      "<dt>Director</dt><dd>" + esc(f.director) + " (fictional)</dd><dt>Country</dt><dd>" + esc(f.country) + "</dd>" +
      "<dt>Year</dt><dd>" + f.year + "</dd><dt>Runtime</dt><dd>" + f.runtime + " minutes</dd>" +
      "<dt>Language</dt><dd>" + esc(f.language) + "</dd><dt>Strand</dt><dd>" + esc(f.section) + "</dd>" +
      "<dt>Themes</dt><dd>" + f.themes.map(esc).join(" · ") + "</dd>";
    var img = $("#player-img"); img.src = f.img; img.alt = "Demo trailer poster frame for the fictional film " + f.title;
    var mine = getScreenings().filter(function (s) { return s.filmId === f.id; });
    $("#film-screenings").innerHTML = mine.length
      ? L.sortScreenings(mine, D.DAYS).map(function (s) { return screeningRow(s); }).join("")
      : '<div class="empty"><h3>No demo screenings scheduled</h3><p>An organiser can add one from the organiser dashboard, and it will appear here.</p></div>';
    var related = D.FILMS.filter(function (x) { return x.id !== f.id && (x.section === f.section || x.genre === f.genre); }).slice(0, 4);
    $("#related-films").innerHTML = related.map(posterCard).join("");
    var saveBtn = $("#film-watch"); saveBtn.setAttribute("data-watch", f.id);

    /* Simulated trailer player: no footage, progress is a timer over poster art. */
    var DURATION = 90, pos = 0, playing = false, timer = null, muted = false;
    var player = $("#player"), big = $("#big-play"), playBtn = $("#ctl-play"), seek = $("#seek"),
        tc = $("#player-tc"), muteBtn = $("#ctl-mute"), fsBtn = $("#ctl-fs");
    seek.max = DURATION;
    function fmt(s) { return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0"); }
    function paint() {
      seek.value = pos; tc.textContent = fmt(pos) + " / " + fmt(DURATION) + (muted ? " · muted (simulated)" : "");
      big.textContent = playing ? "❚❚" : "▶";
      big.setAttribute("aria-label", playing ? "Pause demo trailer" : "Play demo trailer");
      playBtn.textContent = playing ? "❚❚ Pause" : "▶ Play";
      player.classList.toggle("playing", playing);
    }
    function setPlaying(on) {
      playing = on;
      clearInterval(timer);
      if (playing) timer = setInterval(function () {
        pos += 0.25;
        if (pos >= DURATION) { pos = DURATION; setPlaying(false); toast("Demo trailer ended — no real footage was played."); }
        paint();
      }, 250);
      paint();
    }
    big.addEventListener("click", function () { if (pos >= DURATION) pos = 0; setPlaying(!playing); });
    playBtn.addEventListener("click", function () { if (pos >= DURATION) pos = 0; setPlaying(!playing); });
    seek.addEventListener("input", function () { pos = Number(seek.value); paint(); });
    muteBtn.addEventListener("click", function () { muted = !muted; muteBtn.textContent = muted ? "🔇 Unmute" : "🔊 Mute"; paint(); });
    fsBtn.addEventListener("click", function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (player.requestFullscreen) player.requestFullscreen().catch(function () { toast("Fullscreen is not available in this browser."); });
    });
    paint(); refreshAddButtons();
  }

  /* ---------- programme (schedule) ---------- */
  function initProgramme() {
    var day = "all", venue = "all";
    var tabs = $("#day-tabs");
    tabs.innerHTML = [{ id: "all", label: "All days" }].concat(D.DAYS).map(function (d) {
      return '<button type="button" role="tab" data-day="' + d.id + '" aria-selected="' + (d.id === "all") + '">' + esc(d.label) + (d.date ? " · " + esc(d.date) : "") + "</button>";
    }).join("");
    var venueSel = $("#venue-filter");
    venueSel.innerHTML = '<option value="all">All venues</option>' + D.VENUES.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("");
    function render() {
      var list = L.sortScreenings(getScreenings().filter(function (s) {
        return (day === "all" || s.day === day) && (venue === "all" || s.venue === venue);
      }), D.DAYS);
      var html = "", lastDay = "";
      list.forEach(function (s) {
        if (s.day !== lastDay) { lastDay = s.day; html += '<h3 style="margin:2rem 0 .4rem;font-size:1.6rem">' + esc(dayLabel(s.day)) + "</h3>"; }
        html += screeningRow(s);
      });
      $("#programme-list").innerHTML = html;
      $("#programme-empty").hidden = list.length > 0;
      $("#programme-count").textContent = list.length + " demo screening" + (list.length === 1 ? "" : "s") + " shown · discovery only — no tickets are sold on this concept site";
      refreshAddButtons();
    }
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-day]"); if (!b) return;
      day = b.getAttribute("data-day");
      $$("[data-day]", tabs).forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      render();
    });
    venueSel.addEventListener("change", function () { venue = venueSel.value; render(); });
    render();
  }

  /* ---------- my programme builder ---------- */
  function renderMyProgramme() {
    var all = getScreenings(), ids = myProgramme();
    var chosen = L.sortScreenings(all.filter(function (s) { return ids.indexOf(s.id) !== -1; }), D.DAYS);
    var pairs = L.findConflicts(chosen, D.FILMS);
    var conflictIds = {};
    pairs.forEach(function (p) { conflictIds[p[0]] = true; conflictIds[p[1]] = true; });
    var warn = $("#conflict-warning");
    if (pairs.length) {
      warn.hidden = false;
      warn.innerHTML = "<strong>⚠ Schedule conflict:</strong> " + pairs.length + " overlapping pair" + (pairs.length === 1 ? "" : "s") +
        " in your programme. The overlapping screenings are highlighted below — remove one of each pair to fix your day.";
    } else warn.hidden = true;
    $("#my-list").innerHTML = chosen.map(function (s) { return screeningRow(s, { conflict: !!conflictIds[s.id] }); }).join("");
    $("#my-empty").hidden = chosen.length > 0;
    $("#my-tools").hidden = chosen.length === 0;
    $("#my-stats").innerHTML =
      '<div class="stat"><b>' + chosen.length + '</b><span>Screenings chosen</span></div>' +
      '<div class="stat"><b>' + L.totalRuntime(chosen, D.FILMS) + ' min</b><span>Total film time</span></div>' +
      '<div class="stat"><b>' + pairs.length + '</b><span>Conflicts to resolve</span></div>' +
      '<div class="stat"><b>' + watchlist().length + '</b><span>Films on watchlist</span></div>';
    var suggestions = L.sortScreenings(all.filter(function (s) { return ids.indexOf(s.id) === -1; }), D.DAYS).slice(0, 4);
    $("#my-suggestions").innerHTML = suggestions.map(function (s) { return screeningRow(s); }).join("");
    refreshAddButtons();
  }
  function initMyProgramme() {
    renderMyProgramme();
    $("#clear-programme").addEventListener("click", function () {
      write(K.programme, []); renderMyProgramme(); toast("Your programme was cleared from this browser.");
    });
    $("#print-programme").addEventListener("click", function () { window.print(); });
  }

  /* ---------- jury ---------- */
  function initJury() {
    var grid = $("#jury-grid"), dlg = $("#jury-dialog");
    grid.innerHTML = D.JURY.map(function (j, i) {
      return '<button type="button" class="person" data-juror="' + i + '"><img src="' + j.img + '" alt="Demo portrait for fictional juror ' + esc(j.name) + '" loading="lazy">' +
        '<div class="pb"><span class="role">' + esc(j.focus) + '</span><h3>' + esc(j.name) + '</h3><p style="color:var(--muted)">' + esc(j.role) + '</p>' +
        '<span class="tag amber" style="margin-top:.7rem">Read bio →</span></div></button>';
    }).join("");
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-juror]"); if (!b) return;
      var j = D.JURY[Number(b.getAttribute("data-juror"))];
      $("#dlg-img").src = j.img; $("#dlg-img").alt = "Demo portrait for fictional juror " + j.name;
      $("#dlg-name").textContent = j.name;
      $("#dlg-role").textContent = j.role + " · Focus: " + j.focus;
      $("#dlg-bio").textContent = j.bio;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    });
    $("#dlg-close").addEventListener("click", function () { dlg.close(); });
  }

  /* ---------- awards ---------- */
  function initAwards() {
    var picks = ["salt-and-static", "paper-boats", "neon-harvest", "moth-and-moon", "field-notes-on-rain", "grandmas-mixtape"];
    $("#demo-shortlist").innerHTML = picks.map(function (id) { return posterCard(L.filmById(D.FILMS, id)); }).join("");
    refreshAddButtons();
  }

  /* ---------- submission flow ---------- */
  function initSubmit() {
    var step = 0, form = $("#submit-form");
    var panels = $$("[data-step-panel]", form), indicators = $$(".progress-steps .ps");
    function collect() {
      var d = {};
      $$("input,select,textarea", form).forEach(function (el) {
        if (!el.name) return;
        d[el.name] = el.type === "checkbox" ? el.checked : el.value;
      });
      return d;
    }
    function showErrors(errors, fields) {
      fields.forEach(function (name) {
        var wrap = $('[data-field="' + name + '"]', form);
        if (!wrap) return;
        wrap.classList.toggle("invalid", !!errors[name]);
        var err = $(".err", wrap); if (err) err.textContent = errors[name] || "";
      });
    }
    function paintSummary() {
      var d = collect();
      var rows = [["Film", d.title], ["Strand", d.section], ["Genre", d.genre],
        ["Runtime", d.runtime ? d.runtime + " min" : ""], ["Year / country", [d.year, d.country].filter(Boolean).join(" · ")],
        ["Director", d.director], ["Contact email", d.email], ["Screener", d.screener], ["Logline", d.logline]];
      $("#summary-body").innerHTML = rows.map(function (r) {
        return "<dt>" + r[0] + "</dt><dd>" + (r[1] ? esc(r[1]) : '<span style="color:var(--muted)">Not added yet</span>') + "</dd>";
      }).join("");
      $("#review-body").innerHTML = $("#summary-body").innerHTML;
    }
    function goto(n) {
      step = Math.max(0, Math.min(3, n));
      panels.forEach(function (p, i) { p.hidden = i !== step; });
      indicators.forEach(function (el, i) {
        el.classList.toggle("on", i === step); el.classList.toggle("done", i < step);
      });
      $("#step-back").disabled = step === 0;
      $("#step-next").hidden = step === 3;
      $("#step-submit").hidden = step !== 3;
      paintSummary();
      var legend = $("legend", panels[step]); if (legend) legend.setAttribute("tabindex", "-1"), legend.focus({ preventScroll: true });
    }
    form.addEventListener("input", paintSummary);
    form.addEventListener("change", paintSummary);
    $("#step-next").addEventListener("click", function () {
      var errors = L.validateSubmission(collect()), fields = L.stepFields(step);
      showErrors(errors, fields);
      var bad = fields.filter(function (f) { return errors[f]; });
      if (bad.length) { toast("Please fix the highlighted fields to continue."); var el = form.elements[bad[0]]; if (el) el.focus(); return; }
      goto(step + 1);
    });
    $("#step-back").addEventListener("click", function () { goto(step - 1); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = collect(), errors = L.validateSubmission(d);
      showErrors(errors, L.stepFields(0).concat(L.stepFields(1), L.stepFields(2)));
      if (Object.keys(errors).length) { toast("Some fields still need attention — check the highlighted steps."); goto(0); return; }
      var ref = L.makeReference("NOC-2027-DEMO");
      var subs = read(K.submissions, []);
      subs.unshift({ ref: ref, status: "Submitted (demo)", submittedAt: new Date().toISOString(), data: d });
      write(K.submissions, subs);
      form.hidden = true; $("#submit-success").hidden = false;
      $("#success-ref").textContent = ref;
      $("#success-title").textContent = d.title;
      toast("Demo submission saved in this browser.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    goto(0);
  }

  /* ---------- filmmaker dashboard ---------- */
  function initFilmmaker() {
    function render() {
      var subs = read(K.submissions, []);
      var active = subs.filter(function (s) { return s.status.indexOf("Withdrawn") === -1; }).length;
      $("#dash-stats").innerHTML =
        '<div class="stat"><b>' + subs.length + '</b><span>Demo submissions</span></div>' +
        '<div class="stat"><b>' + active + '</b><span>Active</span></div>' +
        '<div class="stat"><b>' + (subs.length - active) + '</b><span>Withdrawn</span></div>' +
        '<div class="stat"><b>' + myProgramme().length + '</b><span>Screenings in my programme</span></div>';
      $("#dash-empty").hidden = subs.length > 0;
      $("#dash-clear-wrap").hidden = subs.length === 0;
      $("#dash-list").innerHTML = subs.map(function (s, i) {
        var d = s.data, withdrawn = s.status.indexOf("Withdrawn") !== -1;
        return '<article class="record"><div class="head"><div><span class="pill' + (withdrawn ? " red" : "") + '">' + esc(s.status) + '</span> ' +
          '<span class="tag">' + esc(s.ref) + '</span><h3 style="margin-top:.5rem">' + esc(d.title) + '</h3>' +
          '<p style="color:var(--muted)">' + esc(d.section) + ' · ' + esc(d.genre) + ' · ' + esc(d.runtime) + ' min · ' + esc(d.country) + ' (' + esc(d.year) + ')</p></div>' +
          '<p class="where" style="color:var(--muted);font-family:var(--mono);font-size:.75rem">Saved ' + esc(new Date(s.submittedAt).toLocaleString()) + '<br>in this browser only</p></div>' +
          '<p style="color:#d8cbb0;margin-top:.8rem">' + esc(d.logline) + '</p>' +
          '<dl class="kv" style="margin-top:1rem"><dt>Director</dt><dd>' + esc(d.director) + '</dd><dt>Contact</dt><dd>' + esc(d.email) + '</dd><dt>Screener</dt><dd>' + esc(d.screener) + '</dd></dl>' +
          '<div class="actions">' + (withdrawn ? "" : '<button type="button" class="btn small danger" data-withdraw="' + i + '">Withdraw submission</button>') +
          '<button type="button" class="btn small ghost" data-delete-sub="' + i + '">Delete record</button></div></article>';
      }).join("");
    }
    $("#dash-list").addEventListener("click", function (e) {
      var subs = read(K.submissions, []);
      var w = e.target.closest("[data-withdraw]"), del = e.target.closest("[data-delete-sub]");
      if (w) { subs[Number(w.getAttribute("data-withdraw"))].status = "Withdrawn (demo)"; write(K.submissions, subs); render(); toast("Submission withdrawn (demo record updated)."); }
      if (del) { subs.splice(Number(del.getAttribute("data-delete-sub")), 1); write(K.submissions, subs); render(); toast("Submission record deleted from this browser."); }
    });
    $("#dash-clear").addEventListener("click", function () { write(K.submissions, []); render(); toast("All demo submissions cleared."); });
    render();
  }

  /* ---------- organiser dashboard (screenings CRUD) ---------- */
  function initOrganiser() {
    var editingId = null;
    var filmSel = $("#o-film"), daySel = $("#o-day"), venueSel = $("#o-venue");
    filmSel.innerHTML = D.FILMS.map(function (f) { return '<option value="' + f.id + '">' + esc(f.title) + " (" + f.runtime + " min)</option>"; }).join("");
    daySel.innerHTML = D.DAYS.map(function (d) { return '<option value="' + d.id + '">' + esc(d.label + " · " + d.date) + "</option>"; }).join("");
    venueSel.innerHTML = D.VENUES.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("");
    function render() {
      var list = L.sortScreenings(getScreenings(), D.DAYS);
      var q = ($("#o-search").value || "").toLowerCase();
      var shown = list.filter(function (s) {
        var f = L.filmById(D.FILMS, s.filmId);
        return !q || (f && f.title.toLowerCase().indexOf(q) !== -1) || s.venue.toLowerCase().indexOf(q) !== -1;
      });
      $("#org-stats").innerHTML =
        '<div class="stat"><b>' + list.length + '</b><span>Demo screenings scheduled</span></div>' +
        '<div class="stat"><b>' + D.FILMS.length + '</b><span>Films in catalogue</span></div>' +
        '<div class="stat"><b>' + D.VENUES.length + '</b><span>Venues</span></div>' +
        '<div class="stat"><b>' + (read(K.screenings, null) ? "Edited" : "Demo seed") + '</b><span>Schedule source</span></div>';
      $("#org-empty").hidden = shown.length > 0;
      $("#org-rows").innerHTML = shown.map(function (s) {
        var f = L.filmById(D.FILMS, s.filmId);
        return "<tr><td><strong>" + esc(f ? f.title : s.filmId) + "</strong><br><span style='color:var(--muted)'>" + esc(s.note || "") + "</span></td>" +
          "<td>" + esc(dayLabel(s.day)) + "</td><td>" + L.formatTime(s.start) + "–" + L.formatTime(L.screeningEnd(s, D.FILMS)) + "</td><td>" + esc(s.venue) + "</td>" +
          '<td><button type="button" class="btn small ghost" data-edit="' + s.id + '">Edit</button> ' +
          '<button type="button" class="btn small danger" data-remove="' + s.id + '">Remove</button></td></tr>';
      }).join("");
    }
    function resetForm() {
      editingId = null; $("#org-form").reset();
      $("#org-form-title").textContent = "Add a screening";
      $("#org-save").textContent = "Add screening";
      $("#org-cancel").hidden = true;
      $("#org-warning").hidden = true;
    }
    $("#org-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var candidate = { id: editingId || ("s-" + Date.now().toString(36)), filmId: filmSel.value, day: daySel.value,
        start: L.parseTime($("#o-time").value), venue: venueSel.value, note: $("#o-note").value.trim() || "Demo screening" };
      var errors = L.validateScreening(candidate, D.FILMS);
      var warn = $("#org-warning");
      if (Object.keys(errors).length) {
        warn.hidden = false; warn.textContent = Object.keys(errors).map(function (k) { return errors[k]; }).join(" ");
        return;
      }
      var list = getScreenings();
      var clashes = L.venueClash(candidate, list, D.FILMS, editingId);
      if (clashes.length && !$("#org-form")._forceNext) {
        warn.hidden = false;
        warn.innerHTML = "<strong>⚠ Venue clash:</strong> " + esc(candidate.venue) + " already has “" +
          esc((L.filmById(D.FILMS, clashes[0].filmId) || {}).title || "another film") + "” overlapping this time. " +
          'Press save again to schedule anyway (demo), or pick another time/venue.';
        $("#org-form")._forceNext = true;
        return;
      }
      if (editingId) list = list.map(function (s) { return s.id === editingId ? candidate : s; });
      else list.push(candidate);
      $("#org-form")._forceNext = false;
      write(K.screenings, list);
      toast(editingId ? "Screening updated — programme pages now show the change." : "Screening added to the demo programme.");
      resetForm(); render();
    });
    $("#org-form").addEventListener("input", function () { this._forceNext = false; });
    $("#org-rows").addEventListener("click", function (e) {
      var ed = e.target.closest("[data-edit]"), rm = e.target.closest("[data-remove]");
      var list = getScreenings();
      if (ed) {
        var s = list.filter(function (x) { return x.id === ed.getAttribute("data-edit"); })[0];
        if (!s) return;
        editingId = s.id; filmSel.value = s.filmId; daySel.value = s.day; venueSel.value = s.venue;
        $("#o-time").value = L.formatTime(s.start); $("#o-note").value = s.note || "";
        $("#org-form-title").textContent = "Edit screening";
        $("#org-save").textContent = "Save changes";
        $("#org-cancel").hidden = false;
        $("#org-form").scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (rm) {
        write(K.screenings, list.filter(function (x) { return x.id !== rm.getAttribute("data-remove"); }));
        write(K.programme, myProgramme().filter(function (id) { return id !== rm.getAttribute("data-remove"); }));
        render(); refreshBadge(); toast("Screening removed from the demo programme.");
      }
    });
    $("#org-cancel").addEventListener("click", resetForm);
    $("#o-search").addEventListener("input", render);
    $("#org-reset").addEventListener("click", function () {
      localStorage.removeItem(K.screenings); resetForm(); render();
      toast("Schedule reset to the original demo programme.");
    });
    render();
  }

  /* ---------- journal ---------- */
  function initJournal() {
    var id = new URLSearchParams(location.search).get("article");
    var a = D.ARTICLES.filter(function (x) { return x.id === id; })[0] || D.ARTICLES[0];
    document.title = a.title + " — NOCTURNE Journal (demo)";
    $("#article-kicker").textContent = a.kicker + " · " + a.read;
    $("#article-title").textContent = a.title;
    $("#article-excerpt").textContent = a.excerpt;
    var img = $("#article-img"); img.src = a.img; img.alt = "Demo journal image for: " + a.title;
    $("#article-body").innerHTML = a.body.map(function (p, i) {
      return (i === 1 ? '<blockquote class="pull">Discovery is being placed, gently and on purpose, in front of something you did not know to want.</blockquote>' : "") + "<p>" + esc(p) + "</p>";
    }).join("");
    $("#more-articles").innerHTML = D.ARTICLES.filter(function (x) { return x.id !== a.id; }).map(articleCard).join("");
    var bar = $("#reading-progress");
    window.addEventListener("scroll", function () {
      var h = document.documentElement;
      var pct = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100;
      bar.style.width = pct + "%";
    }, { passive: true });
  }

  /* ---------- contact ---------- */
  function initContact() {
    var form = $("#contact-form");
    function renderSaved() {
      var msgs = read(K.messages, []);
      $("#saved-wrap").hidden = msgs.length === 0;
      $("#saved-list").innerHTML = msgs.map(function (m, i) {
        return '<article class="record"><div class="head"><h3>' + esc(m.topic) + '</h3><span class="tag">' + esc(m.ref) + '</span></div>' +
          '<p style="color:var(--muted)">' + esc(m.name) + " · " + esc(m.email) + " · " + esc(new Date(m.at).toLocaleString()) + "</p>" +
          '<p style="margin-top:.6rem;color:#d8cbb0">' + esc(m.message) + '</p>' +
          '<div class="actions"><button type="button" class="btn small ghost" data-del-msg="' + i + '">Delete</button></div></article>';
      }).join("");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = { name: $("#c-name").value, email: $("#c-email").value, topic: $("#c-topic").value, message: $("#c-message").value };
      var errors = L.validateContact(d);
      ["name", "email", "topic", "message"].forEach(function (name) {
        var wrap = $('[data-field="' + name + '"]', form);
        wrap.classList.toggle("invalid", !!errors[name]);
        $(".err", wrap).textContent = errors[name] || "";
      });
      if (Object.keys(errors).length) { toast("Please fix the highlighted fields."); return; }
      var ref = L.makeReference("NOC-MSG-DEMO");
      var msgs = read(K.messages, []);
      msgs.unshift({ ref: ref, at: new Date().toISOString(), name: d.name.trim(), email: d.email.trim(), topic: d.topic, message: d.message.trim() });
      write(K.messages, msgs);
      form.reset(); renderSaved();
      $("#contact-success").hidden = false;
      $("#contact-success").innerHTML = "<strong>Demo message saved.</strong> Reference <strong>" + ref + "</strong>. Nothing was emailed — in production this form would route to the festival inbox/CRM.";
      toast("Demo message saved in this browser.");
    });
    $("#saved-list").addEventListener("click", function (e) {
      var b = e.target.closest("[data-del-msg]"); if (!b) return;
      var msgs = read(K.messages, []); msgs.splice(Number(b.getAttribute("data-del-msg")), 1);
      write(K.messages, msgs); renderSaved(); toast("Saved demo message deleted.");
    });
    renderSaved();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initChrome();
    var page = document.body.dataset.page;
    ({ "home": initHome, "films": initFilms, "film": initFilm, "programme": initProgramme,
       "my-programme": initMyProgramme, "jury": initJury, "awards": initAwards, "submit": initSubmit,
       "filmmaker": initFilmmaker, "organiser": initOrganiser, "journal": initJournal,
       "contact": initContact }[page] || function () {})();
    refreshAddButtons();
  });
})();
