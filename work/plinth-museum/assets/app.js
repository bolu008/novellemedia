/* PLINTH app — demo persistence in localStorage only. */
(function () {
  "use strict";
  var P = window.PLINTH;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(msg) { var t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); } t.textContent = msg; t.classList.add("show"); setTimeout(function () { t.classList.remove("show"); }, 2800); }

  /* merged catalogue: seed + curator CRUD overrides */
  function exhibitions() { return load("plinth_exhibitions", null) || JSON.parse(JSON.stringify(P.EXHIBITIONS)); }
  function artworks() { return load("plinth_artworks", null) || JSON.parse(JSON.stringify(P.ARTWORKS)); }
  function savedList() { return load("plinth_saved", []); }
  function refreshCount() { $$("[data-saved-count]").forEach(function (el) { el.textContent = savedList().length; }); }

  /* header */
  var header = $("header");
  addEventListener("scroll", function () { if (header) header.classList.toggle("compact", scrollY > 60); }, { passive: true });
  var burger = $(".burger"), nav = $("nav.main");
  if (burger && nav) burger.addEventListener("click", function () { var open = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", open); });

  /* reveal */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .12 }) : null;
  function observe(scope) { $$(".reveal", scope).forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); }); }

  function exCard(e) {
    var saved = savedList().indexOf(e.id) > -1;
    return '<article class="card reveal"><div class="ph"><img src="' + esc(e.img) + '" alt="Demo exhibition image for ' + esc(e.title) + '" loading="lazy"></div><div class="bd">' +
      '<div><span class="tag ' + (e.status === "Now showing" ? "open" : "") + '">' + esc(e.status) + '</span> <span class="tag demo">Demo</span></div>' +
      "<h3>" + esc(e.title) + '</h3><p class="meta">' + esc(e.room) + " · " + esc(e.era) + " · " + esc(e.medium) + "</p><p>" + esc(e.blurb) + '</p><p class="meta">' + esc(e.dates) + " · " + e.works + " demo works</p>" +
      '<div class="foot"><a class="btn small" href="exhibition.html?id=' + encodeURIComponent(e.id) + '">Enter exhibition</a>' +
      '<button class="save-btn" data-save="' + esc(e.id) + '" aria-pressed="' + saved + '">' + (saved ? "✓ On your visit list" : "+ Save to visit") + "</button></div></div></article>";
  }
  function awCard(a) {
    var saved = savedList().indexOf(a.id) > -1;
    return '<article class="card reveal"><div class="ph"><img src="' + esc(a.img) + '" alt="Demo artwork image: ' + esc(a.title) + '" loading="lazy"></div><div class="bd">' +
      '<div><span class="tag demo">Demo artwork</span> <span class="tag">' + esc(a.room) + "</span></div><h3>" + esc(a.title) + '</h3><p class="meta">' + esc(a.artist) + " · " + esc(a.year) + "</p><p>" + esc(a.note) + "</p>" +
      '<div class="foot"><a class="btn small" href="artwork.html?id=' + encodeURIComponent(a.id) + '">View &amp; zoom</a>' +
      '<button class="save-btn" data-save="' + esc(a.id) + '" aria-pressed="' + saved + '">' + (saved ? "✓ On your visit list" : "+ Save to visit") + "</button></div></div></article>";
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-save]"); if (!b) return;
    var list = P.toggleSaved(savedList(), b.getAttribute("data-save"));
    save("plinth_saved", list); refreshCount();
    var on = list.indexOf(b.getAttribute("data-save")) > -1;
    b.setAttribute("aria-pressed", on); b.textContent = on ? "✓ On your visit list" : "+ Save to visit";
    toast(on ? "Saved to your visit list (demo, this browser only)." : "Removed from your visit list.");
    if (document.body.dataset.page === "visit-list") renderVisitList();
  });

  /* lightbox */
  function openLightbox(src, cap) {
    var lb = $(".lightbox");
    if (!lb) {
      lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Artwork zoom viewer");
      lb.innerHTML = '<img alt=""><p class="cap"></p><div class="lb-btns"><button data-lb="zoom">Toggle zoom</button><button data-lb="close">Close ✕</button></div>';
      document.body.appendChild(lb);
      lb.addEventListener("click", function (e) {
        if (e.target === lb || e.target.dataset.lb === "close") { lb.classList.remove("open", "zoomed"); }
        if (e.target.dataset.lb === "zoom" || e.target.tagName === "IMG") lb.classList.toggle("zoomed");
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open", "zoomed"); });
    }
    $("img", lb).src = src; $("img", lb).alt = cap; $(".cap", lb).textContent = cap + " — demo image, click to zoom";
    lb.classList.add("open"); $("[data-lb=close]", lb).focus();
  }
  $$("[data-zoom]").forEach(function (img) { img.addEventListener("click", function () { openLightbox(img.src, img.alt); }); });

  var page = document.body.dataset.page;

  if (page === "home") {
    var now = exhibitions().filter(function (e) { return e.status === "Now showing"; }).slice(0, 3);
    $("#now-showing").innerHTML = now.map(exCard).join("");
    $("#home-works").innerHTML = artworks().slice(0, 3).map(awCard).join("");
  }

  if (page === "exhibitions") {
    var render = function () {
      var list = P.filterExhibitions(exhibitions(), $("#q").value, $("#era").value, $("#medium").value, $("#status").value, $("#sort").value);
      $("#results").innerHTML = list.length ? list.map(exCard).join("") :
        '<div class="empty" style="grid-column:1/-1"><h3>No exhibitions match</h3><p>Try widening the era, medium or status filters.</p><button class="btn small" id="reset-f">Reset filters</button></div>';
      $("#count").textContent = list.length + " demo exhibition" + (list.length === 1 ? "" : "s") + " shown";
      var r = $("#reset-f"); if (r) r.addEventListener("click", function () { $("#q").value = ""; ["era", "medium", "status"].forEach(function (i) { $("#" + i).value = "All"; }); render(); });
      observe($("#results"));
    };
    ["q", "era", "medium", "status", "sort"].forEach(function (i) { $("#" + i).addEventListener("input", render); });
    render();
  }

  if (page === "exhibition") {
    var id = new URLSearchParams(location.search).get("id") || "ex-light";
    var ex = exhibitions().find(function (e) { return e.id === id; }) || exhibitions()[0];
    document.title = ex.title + " — PLINTH (demo)";
    $("#ex-title").textContent = ex.title; $("#ex-blurb").textContent = ex.blurb;
    var img = $("#ex-img"); img.src = ex.img; img.alt = "Demo exhibition image for " + ex.title;
    img.addEventListener("click", function () { openLightbox(img.src, ex.title + " — demo exhibition"); });
    $("#ex-spec").innerHTML = [["Room", ex.room], ["Era", ex.era], ["Medium", ex.medium], ["Status", ex.status], ["Dates", ex.dates], ["Curator", ex.curator], ["Works", ex.works + " demo works"]].map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
    var sb = $("#ex-save"); var on = savedList().indexOf(ex.id) > -1;
    sb.setAttribute("data-save", ex.id); sb.setAttribute("aria-pressed", on); sb.textContent = on ? "✓ On your visit list" : "+ Save to visit";
    var works = artworks().filter(function (a) { return a.ex === ex.id; });
    $("#ex-works").innerHTML = works.length ? works.map(awCard).join("") : '<div class="empty" style="grid-column:1/-1"><h3>Works list coming with the hang</h3><p>This demo exhibition has no linked demo artworks yet — browse the full collection instead.</p><a class="btn small" href="collection.html">Search the collection</a></div>';
  }

  if (page === "artwork") {
    var aid = new URLSearchParams(location.search).get("id") || "aw-01";
    var aw = artworks().find(function (a) { return a.id === aid; }) || artworks()[0];
    document.title = aw.title + " — PLINTH (demo)";
    $("#aw-title").textContent = aw.title; $("#aw-note").textContent = aw.note;
    var aimg = $("#aw-img"); aimg.src = aw.img; aimg.alt = "Demo artwork: " + aw.title + " by " + aw.artist;
    aimg.addEventListener("click", function () { openLightbox(aimg.src, aw.title + " — " + aw.artist); });
    $("#zoom-btn").addEventListener("click", function () { openLightbox(aimg.src, aw.title + " — " + aw.artist); });
    var parent = exhibitions().find(function (e) { return e.id === aw.ex; });
    $("#aw-spec").innerHTML = [["Artist", aw.artist], ["Year", aw.year], ["Medium", aw.medium], ["Era", aw.era], ["Location", aw.room], ["Exhibition", parent ? parent.title : "—"]].map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
    if (parent) { var link = $("#aw-ex-link"); link.href = "exhibition.html?id=" + encodeURIComponent(parent.id); link.textContent = "See it in “" + parent.title + "”"; }
    var asb = $("#aw-save"); var aon = savedList().indexOf(aw.id) > -1;
    asb.setAttribute("data-save", aw.id); asb.setAttribute("aria-pressed", aon); asb.textContent = aon ? "✓ On your visit list" : "+ Save to visit";
    $("#aw-related").innerHTML = artworks().filter(function (a) { return a.id !== aw.id && (a.medium === aw.medium || a.era === aw.era); }).slice(0, 3).map(awCard).join("");
  }

  if (page === "tour") {
    var step = Math.min(load("plinth_tour_step", 0), P.ROOMS.length - 1);
    var dots = $("#room-dots");
    dots.innerHTML = P.ROOMS.map(function (r, i) { return '<button data-room="' + i + '" aria-label="Go to Room ' + r.no + '">' + r.no + "</button>"; }).join("");
    function show(i) {
      step = Math.max(0, Math.min(i, P.ROOMS.length - 1)); save("plinth_tour_step", step);
      var r = P.ROOMS[step];
      $("#tour-img").src = r.img; $("#tour-img").alt = "Demo image of Room " + r.no + " — " + r.name;
      $("#tour-room").textContent = "Room " + r.no + " of " + P.ROOMS.length;
      $("#tour-name").textContent = r.name; $("#tour-text").textContent = r.text; $("#tour-focus").textContent = r.focus;
      $("#tour-bar").style.width = ((step + 1) / P.ROOMS.length * 100) + "%";
      $("#tour-bar-wrap").setAttribute("aria-valuenow", step + 1);
      $$("button", dots).forEach(function (b, j) { b.setAttribute("aria-current", j === step ? "true" : "false"); });
      $("#tour-prev").disabled = step === 0;
      $("#tour-next").textContent = step === P.ROOMS.length - 1 ? "Finish — plan your visit →" : "Next room →";
    }
    dots.addEventListener("click", function (e) { if (e.target.dataset.room) show(+e.target.dataset.room); });
    $("#tour-prev").addEventListener("click", function () { show(step - 1); });
    $("#tour-next").addEventListener("click", function () { if (step === P.ROOMS.length - 1) location.href = "planner.html"; else show(step + 1); });
    $("#tour-restart").addEventListener("click", function () { show(0); toast("Tour restarted from Room I."); });
    show(step);
  }

  if (page === "collection") {
    var renderC = function () {
      var list = P.searchArtworks(artworks(), $("#q").value, $("#medium").value, $("#era").value);
      $("#results").innerHTML = list.length ? list.map(awCard).join("") :
        '<div class="empty" style="grid-column:1/-1"><h3>Nothing in the stores matches</h3><p>Try an artist surname, a room, or clear the filters.</p></div>';
      $("#count").textContent = list.length + " demo artwork" + (list.length === 1 ? "" : "s") + " shown";
      observe($("#results"));
    };
    ["q", "medium", "era"].forEach(function (i) { $("#" + i).addEventListener("input", renderC); });
    renderC();
  }

  function renderVisitList() {
    var ids = savedList(), exs = exhibitions(), aws = artworks();
    var items = ids.map(function (id) {
      var e = exs.find(function (x) { return x.id === id; }); if (e) return { kind: "Exhibition", title: e.title, sub: e.room + " · " + e.status, href: "exhibition.html?id=" + id, img: e.img, id: id };
      var a = aws.find(function (x) { return x.id === id; }); if (a) return { kind: "Artwork", title: a.title, sub: a.artist + " · " + a.room, href: "artwork.html?id=" + id, img: a.img, id: id };
      return null;
    }).filter(Boolean);
    var box = $("#visit-items"); if (!box) return;
    box.innerHTML = items.length ? items.map(function (it) {
      return '<article class="card"><div class="ph"><img src="' + esc(it.img) + '" alt="Demo image for ' + esc(it.title) + '"></div><div class="bd"><span class="tag demo">Demo ' + it.kind.toLowerCase() + "</span><h3>" + esc(it.title) + '</h3><p class="meta">' + esc(it.sub) + '</p><div class="foot"><a class="btn small" href="' + it.href + '">Open</a><button class="save-btn" data-save="' + esc(it.id) + '" aria-pressed="true">Remove</button></div></div></article>';
    }).join("") : '<div class="empty" style="grid-column:1/-1"><h3>Your visit list is empty</h3><p>Save exhibitions and artworks as you browse and they will wait for you here — in this browser only.</p><a class="btn small" href="exhibitions.html">Browse exhibitions</a></div>';
    $("#visit-count").textContent = items.length + " saved demo item" + (items.length === 1 ? "" : "s");
    var clear = $("#clear-list"); if (clear) clear.style.display = items.length ? "" : "none";
  }
  if (page === "visit-list") {
    renderVisitList();
    $("#clear-list").addEventListener("click", function () { save("plinth_saved", []); refreshCount(); renderVisitList(); toast("Visit list cleared."); });
  }

  if (page === "planner") {
    var plan = load("plinth_visit_draft", { date: "", slot: "", adults: 2, concessions: 0, guided: false, audio: false, name: "", email: "", interests: [] });
    var slots = ["10:00", "11:30", "13:00", "14:30", "16:00"];
    $("#slots").innerHTML = slots.map(function (s) { return '<button type="button" class="chip" data-slot="' + s + '" aria-pressed="' + (plan.slot === s) + '">' + s + "</button>"; }).join("");
    var interests = ["Painting", "Sculpture", "Photography", "Works on paper", "Installation"];
    $("#interests").innerHTML = interests.map(function (s) { return '<button type="button" class="chip" data-interest="' + s + '" aria-pressed="' + (plan.interests.indexOf(s) > -1) + '">' + s + "</button>"; }).join("");
    ["date", "name", "email"].forEach(function (f) { $("#" + f).value = plan[f] || ""; });
    $("#adults").value = plan.adults; $("#concessions").value = plan.concessions;
    $("#guided").checked = !!plan.guided; $("#audio").checked = !!plan.audio;
    function sync() {
      plan.date = $("#date").value; plan.name = $("#name").value; plan.email = $("#email").value;
      plan.adults = Math.max(0, +$("#adults").value || 0); plan.concessions = Math.max(0, +$("#concessions").value || 0);
      plan.guided = $("#guided").checked; plan.audio = $("#audio").checked;
      save("plinth_visit_draft", plan);
      var people = plan.adults + plan.concessions;
      $("#sum-date").textContent = plan.date || "Not chosen";
      $("#sum-slot").textContent = plan.slot || "Not chosen";
      $("#sum-party").textContent = people + " visitor" + (people === 1 ? "" : "s") + " (" + plan.adults + " adult, " + plan.concessions + " concession)";
      $("#sum-extras").textContent = [plan.guided ? "Guided tour" : null, plan.audio ? "Audio guide" : null].filter(Boolean).join(" + ") || "None";
      $("#sum-interests").textContent = plan.interests.join(", ") || "Open to everything";
      $("#sum-total").textContent = "£" + P.plannerTotal(plan) + " (demo total)";
    }
    $("#slots").addEventListener("click", function (e) { var b = e.target.closest("[data-slot]"); if (!b) return; plan.slot = b.dataset.slot; $$("[data-slot]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); sync(); });
    $("#interests").addEventListener("click", function (e) { var b = e.target.closest("[data-interest]"); if (!b) return; var v = b.dataset.interest, i = plan.interests.indexOf(v); if (i > -1) plan.interests.splice(i, 1); else plan.interests.push(v); b.setAttribute("aria-pressed", i === -1); sync(); });
    ["date", "name", "email", "adults", "concessions", "guided", "audio"].forEach(function (f) { $("#" + f).addEventListener("input", sync); });
    $("#planner-form").addEventListener("submit", function (e) {
      e.preventDefault(); sync();
      var errs = P.validatePlanner(plan);
      ["date", "slot", "party", "name", "email"].forEach(function (f) { var el = $("#err-" + f); if (el) el.textContent = errs[f] || ""; });
      if (Object.keys(errs).length) { toast("Please fix the highlighted fields."); return; }
      var booking = Object.assign({}, plan, { ref: P.makeRef(plan.email + plan.date + plan.slot), total: P.plannerTotal(plan), savedCount: savedList().length, madeAt: new Date().toISOString() });
      save("plinth_visit", booking);
      $("#confirm").hidden = false;
      $("#confirm-ref").textContent = booking.ref;
      $("#confirm-text").textContent = "Demo booking for " + booking.name + " — " + booking.date + " at " + booking.slot + ", " + (booking.adults + booking.concessions) + " visitor(s), demo total £" + booking.total + ". Nothing was charged and no real reservation exists; this lives only in your browser. The curator dashboard reads it back.";
      $("#confirm").scrollIntoView({ behavior: "smooth" });
      toast("Demo visit confirmed: " + booking.ref);
    });
    sync();
  }

  if (page === "dashboard") {
    var tab = "exhibitions";
    function kpis() {
      $("#kpi-ex").textContent = exhibitions().length; $("#kpi-aw").textContent = artworks().length;
      $("#kpi-saved").textContent = savedList().length;
      $("#kpi-visit").textContent = load("plinth_visit", null) ? "1" : "0";
    }
    function rows() {
      var list = tab === "exhibitions" ? exhibitions() : artworks();
      $("#dash-rows").innerHTML = list.length ? list.map(function (x) {
        return "<tr><td><b>" + esc(x.title) + "</b><br><span class='meta'>" + esc(x.id) + "</span></td><td>" + esc(x.room) + "</td><td>" + esc(x.medium) + "</td><td>" + esc(tab === "exhibitions" ? x.status : x.artist) + '</td><td style="white-space:nowrap"><button class="save-btn" data-edit="' + esc(x.id) + '">Edit</button> <button class="save-btn" data-del="' + esc(x.id) + '">Delete</button></td></tr>';
      }).join("") : '<tr><td colspan="5"><div class="empty"><h3>Nothing here yet</h3><p>Add a demo ' + (tab === "exhibitions" ? "exhibition" : "artwork") + " with the form, or reset to the demo catalogue.</p></div></td></tr>";
      $("#col-status").textContent = tab === "exhibitions" ? "Status" : "Artist (demo)";
    }
    function visitPanel() {
      var v = load("plinth_visit", null), box = $("#visit-panel");
      box.innerHTML = v ? "<h3>Latest demo visit</h3><p><b>" + esc(v.ref) + "</b> — " + esc(v.name) + ", " + esc(v.date) + " at " + esc(v.slot) + ", " + (v.adults + v.concessions) + " visitor(s), demo total £" + v.total + '.</p><button class="save-btn" id="cancel-visit">Cancel this demo visit</button>'
        : '<h3>Latest demo visit</h3><p>No demo visit booked yet. <a href="planner.html">Plan one</a> and it will be read back here.</p>';
      var c = $("#cancel-visit"); if (c) c.addEventListener("click", function () { localStorage.removeItem("plinth_visit"); visitPanel(); kpis(); toast("Demo visit cancelled."); });
    }
    $$(".tabs button").forEach(function (b) { b.addEventListener("click", function () { tab = b.dataset.tab; $$(".tabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b); }); $("#form-title").textContent = "Add demo " + (tab === "exhibitions" ? "exhibition" : "artwork"); rows(); }); });
    $("#dash-rows").addEventListener("click", function (e) {
      var list = tab === "exhibitions" ? exhibitions() : artworks();
      var key = tab === "exhibitions" ? "plinth_exhibitions" : "plinth_artworks";
      if (e.target.dataset.del) { P.crud(list, "delete", { id: e.target.dataset.del }); save(key, list); rows(); kpis(); toast("Deleted (demo, this browser only)."); }
      if (e.target.dataset.edit) {
        var x = list.find(function (i) { return i.id === e.target.dataset.edit; }); if (!x) return;
        $("#f-id").value = x.id; $("#f-title").value = x.title; $("#f-room").value = x.room; $("#f-medium").value = x.medium;
        $("#f-extra").value = tab === "exhibitions" ? x.status : x.artist;
        $("#form-title").textContent = "Edit demo " + (tab === "exhibitions" ? "exhibition" : "artwork");
        $("#crud-form").scrollIntoView({ behavior: "smooth" });
      }
    });
    $("#crud-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var title = $("#f-title").value.trim();
      if (title.length < 3) { $("#err-title").textContent = "Give it a title of at least 3 characters."; return; }
      $("#err-title").textContent = "";
      var isEx = tab === "exhibitions", list = isEx ? exhibitions() : artworks(), id = $("#f-id").value;
      var base = id ? list.find(function (x) { return x.id === id; }) : null;
      var item = Object.assign({}, base || (isEx ?
        { era: "Contemporary", dates: "Demo dates · TBC", curator: "Demo curator — you (fictional)", img: P.EXHIBITIONS[0].img, blurb: "Added in the curator dashboard (demo).", works: 0 } :
        { year: "Demo · 2026", era: "Contemporary", ex: "ex-light", img: P.ARTWORKS[0].img, note: "Added in the curator dashboard (demo)." }),
        { id: id || (isEx ? "ex-" : "aw-") + Date.now().toString(36), title: title, room: $("#f-room").value, medium: $("#f-medium").value });
      if (isEx) item.status = $("#f-extra").value || "Now showing"; else item.artist = $("#f-extra").value || "Demo artist (fictional)";
      P.crud(list, id ? "edit" : "add", item);
      save(isEx ? "plinth_exhibitions" : "plinth_artworks", list);
      e.target.reset(); $("#f-id").value = ""; rows(); kpis();
      toast((id ? "Updated" : "Added") + " — persisted in this browser (demo).");
    });
    $("#reset-catalogue").addEventListener("click", function () { localStorage.removeItem("plinth_exhibitions"); localStorage.removeItem("plinth_artworks"); rows(); kpis(); toast("Demo catalogue reset to seed data."); });
    $("#clear-saved").addEventListener("click", function () { save("plinth_saved", []); refreshCount(); kpis(); toast("Saved visit list cleared."); });
    kpis(); rows(); visitPanel();
  }

  /* generic validated forms: newsletter + contact */
  $$("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      $$("[required]", form).forEach(function (f) {
        var err = $("#err-" + f.id, form), bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
        if (err) err.textContent = bad ? "Please complete this field" + (f.type === "email" ? " with a valid email." : ".") : "";
        if (bad) ok = false;
      });
      if (!ok) return;
      var key = "plinth_" + form.dataset.demoForm, all = load(key, []);
      var rec = {}; $$("input,select,textarea", form).forEach(function (f) { if (f.id) rec[f.id] = f.value; });
      rec.at = new Date().toISOString(); all.push(rec); save(key, all);
      var note = $(".form-note", form);
      if (note) { note.hidden = false; note.textContent = "Thank you — saved as a demo record in this browser only. No email was sent."; }
      form.reset(); toast("Saved (demo, this browser only).");
    });
  });

  refreshCount(); observe(document);
})();
