/* TERRAFAUNA — portfolio concept / demo. All species status, tracker and
   project figures are illustrative demo data, not real conservation data.
   Persistence: browser localStorage only. */
(function () {
  "use strict";
  var U = function (id, w) { return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 1100) + "&q=80&auto=format&fit=crop"; };

  var SPECIES = [
    { id: "savanna-elephant", name: "Savanna Elephant", latin: "Loxodonta africana", cls: "Mammal", habitat: "Savanna", status: "Endangered", img: "1557050543-4d5f4e07ef46", blurb: "Matriarch-led herds shape the grassland itself — felling trees, digging waterholes, carrying seeds for kilometres.", diet: "Herbivore — grasses, bark, fruit", range: "East & southern African savanna (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "african-lion", name: "African Lion", latin: "Panthera leo", cls: "Mammal", habitat: "Savanna", status: "Vulnerable", img: "1546182990-dffeafbe841d", blurb: "The only truly social big cat. Pride territories anchor whole grazing systems and the scavengers that follow them.", diet: "Carnivore — large ungulates", range: "Savanna & open woodland (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "masai-giraffe", name: "Masai Giraffe", latin: "Giraffa tippelskirchi", cls: "Mammal", habitat: "Savanna", status: "Endangered", img: "1547721064-da6cfb341d50", blurb: "Browsing above every competitor, giraffes prune acacia canopies and pollinate as they move between trees.", diet: "Herbivore — acacia leaves", range: "East African savanna (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "white-rhinoceros", name: "White Rhinoceros", latin: "Ceratotherium simum", cls: "Mammal", habitat: "Grassland", status: "Near Threatened", img: "1535338454770-8be927b5a00b", blurb: "A grazing lawnmower of the plains; its short-grass patches feed smaller grazers that cannot crop tall stems.", diet: "Herbivore — short grasses", range: "Southern African grassland (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "plains-zebra", name: "Plains Zebra", latin: "Equus quagga", cls: "Mammal", habitat: "Grassland", status: "Near Threatened", img: "1501706362039-c06b2d715385", blurb: "Migration pioneers: zebras graze the coarse top growth first, opening the sward for wildebeest and gazelle.", diet: "Herbivore — coarse grasses", range: "Eastern & southern grasslands (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "cheetah", name: "Cheetah", latin: "Acinonyx jubatus", cls: "Mammal", habitat: "Grassland", status: "Vulnerable", img: "1551009175-8a68da93d5f9", blurb: "Built for one breathless sprint. Open sightlines and connected plains matter more to cheetahs than dense cover.", diet: "Carnivore — small antelope", range: "Open plains (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "bengal-tiger", name: "Bengal Tiger", latin: "Panthera tigris tigris", cls: "Mammal", habitat: "Rainforest", status: "Endangered", img: "1561731216-c3a4d99437d5", blurb: "An umbrella species: protect a tiger's forest and you protect everything that lives beneath its canopy.", diet: "Carnivore — deer & boar", range: "South Asian forests (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "giant-panda", name: "Giant Panda", latin: "Ailuropoda melanoleuca", cls: "Mammal", habitat: "Rainforest", status: "Vulnerable", img: "1564349683136-77e08dba1ef7", blurb: "A bear that eats like a grazer. Bamboo corridors between mountain forests decide where pandas can thrive.", diet: "Herbivore — bamboo", range: "Montane bamboo forest (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "green-sea-turtle", name: "Green Sea Turtle", latin: "Chelonia mydas", cls: "Reptile", habitat: "Ocean", status: "Endangered", img: "1437622368342-7a3d73a34c8f", blurb: "Grazing seagrass meadows keeps them cropped and carbon-rich; turtles return to the beach they hatched on.", diet: "Herbivore — seagrass & algae", range: "Tropical & subtropical seas (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "greater-flamingo", name: "Greater Flamingo", latin: "Phoenicopterus roseus", cls: "Bird", habitat: "Wetland", status: "Least Concern", img: "1497206365907-f5e630693df0", blurb: "Filter-feeding flocks turn shallow lagoons pink and stir nutrients that feed whole wetland food webs.", diet: "Filter feeder — algae & brine shrimp", range: "Lagoons & salt pans (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "common-kingfisher", name: "Common Kingfisher", latin: "Alcedo atthis", cls: "Bird", habitat: "Wetland", status: "Least Concern", img: "1444464666168-49d633b86797", blurb: "A living water-quality gauge: where kingfishers hunt, the river still runs clear enough to see through.", diet: "Piscivore — small fish", range: "Rivers & streams (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "red-fox", name: "Red Fox", latin: "Vulpes vulpes", cls: "Mammal", habitat: "Woodland", status: "Least Concern", img: "1474511320723-9a56873867b5", blurb: "The adaptable generalist — hedgerows, field margins and woodland edge are its hunting map.", diet: "Omnivore — rodents, birds, berries", range: "Woodland edge & farmland (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "humpback-whale", name: "Humpback Whale", latin: "Megaptera novaeangliae", cls: "Mammal", habitat: "Ocean", status: "Least Concern", img: "1568430462989-44163eb1752f", blurb: "Ocean gardeners: whale waste fertilises the plankton blooms that underpin marine food chains.", diet: "Filter feeder — krill & small fish", range: "All major oceans (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." },
    { id: "barn-owl", name: "Barn Owl", latin: "Tyto alba", cls: "Bird", habitat: "Woodland", status: "Least Concern", img: "1543549790-8b5f4a028cfb", blurb: "Silent flight over rough grassland; a single family can clear thousands of rodents from farmland in a season.", diet: "Carnivore — voles & mice", range: "Rough grassland & barns (illustrative)", note: "Demo profile. Status shown is illustrative for this concept, not a live assessment." }
  ];

  var HABITATS = [
    { id: "savanna", name: "Savanna", img: "1516026672322-bc52d61a55d5", region: "East Africa (illustrative)", blurb: "Grass, scattered acacia and a sky that does the talking. Fire and grazing keep the trees honest and the herds moving.", threats: "Fencing of migration routes, habitat conversion (illustrative)", focus: "Corridor protection & community grazing agreements" },
    { id: "rainforest", name: "Rainforest", img: "1441974231531-c6227db76b6e", region: "Equatorial belt (illustrative)", blurb: "Layer upon layer of life, from canopy hornbills to forest-floor fungi. The most species-dense habitat on land.", threats: "Logging, fragmentation (illustrative)", focus: "Canopy corridor reconnection" },
    { id: "coral-reef", name: "Coral Reef", img: "1546026423-cc4642628d2b", region: "Tropical seas (illustrative)", blurb: "Cities built by animals. A quarter of marine species shelter in reefs that cover a fraction of the ocean floor.", threats: "Warming seas, runoff (illustrative)", focus: "Reef nurseries & mooring buoys" },
    { id: "wetland", name: "Wetland", img: "1470071459604-3b5ec3a7fe05", region: "Floodplains & deltas (illustrative)", blurb: "Sponges, nurseries and bird airports in one. Wetlands filter water and buffer floods for everything downstream.", threats: "Drainage, pollution (illustrative)", focus: "Re-wetting & reedbed restoration" },
    { id: "alpine", name: "Alpine", img: "1464822759023-fed622ff2c3b", region: "High ranges (illustrative)", blurb: "Thin air, short summers, specialists everywhere. Alpine species have nowhere higher to retreat to.", threats: "Warming, grazing pressure (illustrative)", focus: "Summit refuge monitoring" },
    { id: "dry-scrubland", name: "Dry Scrubland", img: "1509316785289-025f5b846b35", region: "Arid margins (illustrative)", blurb: "Easy to overlook, hard to replace. Scrub holds soil, shelters pollinators and feeds browsers in the dry season.", threats: "Overgrazing, clearance (illustrative)", focus: "Rotational grazing & reseeding" }
  ];

  var PROJECTS = [
    { id: "corridor-bridge", title: "Migration Corridor Bridge", habitat: "Savanna", region: "East Africa", focus: "Corridors", status: "Active", img: "1516026672322-bc52d61a55d5", blurb: "Keeping a historic herd route open between two protected areas with community-negotiated grazing land.", goal: 100, raised: 64 },
    { id: "acacia-replant", title: "Acacia Replanting Circles", habitat: "Savanna", region: "East Africa", focus: "Restoration", status: "Active", img: "1547721064-da6cfb341d50", blurb: "Village nurseries raise native acacia seedlings for giraffe browsing habitat along seasonal rivers.", goal: 100, raised: 38 },
    { id: "reef-nursery", title: "Coral Reef Nursery", habitat: "Ocean", region: "Indian Ocean", focus: "Restoration", status: "Active", img: "1546026423-cc4642628d2b", blurb: "Fragments grown on underwater frames, then planted back onto degraded reef by local dive teams.", goal: 100, raised: 81 },
    { id: "turtle-patrol", title: "Nesting Beach Night Patrol", habitat: "Ocean", region: "Indian Ocean", focus: "Species protection", status: "Active", img: "1437622368342-7a3d73a34c8f", blurb: "Community rangers guard nesting beaches through the season and log every nest for the demo dashboard.", goal: 100, raised: 52 },
    { id: "wetland-rewet", title: "Floodplain Re-wetting", habitat: "Wetland", region: "Europe", focus: "Restoration", status: "Planning", img: "1470071459604-3b5ec3a7fe05", blurb: "Blocking old drainage ditches so the floodplain holds water — and wading birds — again.", goal: 100, raised: 17 },
    { id: "canopy-link", title: "Canopy Corridor Link", habitat: "Rainforest", region: "Southeast Asia", focus: "Corridors", status: "Planning", img: "1441974231531-c6227db76b6e", blurb: "Replanting a forest strip so canopy species can cross between two isolated fragments.", goal: 100, raised: 29 },
    { id: "owl-boxes", title: "Barn Owl Box Network", habitat: "Woodland", region: "Europe", focus: "Species protection", status: "Active", img: "1543549790-8b5f4a028cfb", blurb: "Nest boxes on partner farms, checked each season by trained volunteers.", goal: 100, raised: 73 },
    { id: "alpine-refuge", title: "Summit Refuge Monitoring", habitat: "Alpine", region: "Central Asia", focus: "Research", status: "Completed", img: "1464822759023-fed622ff2c3b", blurb: "A demo research season mapping where alpine specialists persist as snowlines shift.", goal: 100, raised: 100 }
  ];

  /* Demo tracker paths on a 900x460 viewBox — invented movement, labelled demo. */
  var TRACKED = [
    { id: "tembo", name: "Tembo", species: "Savanna Elephant", collar: "Demo collar TF-01", color: "#b5522f",
      path: "M60,360 C180,300 210,380 320,320 C430,260 470,330 580,250 C690,170 760,210 845,120",
      stops: ["Riverine forest", "Salt lick", "Acacia grove", "Northern plains"] },
    { id: "zuri", name: "Zuri", species: "Masai Giraffe", collar: "Demo collar TF-02", color: "#c47a2b",
      path: "M70,120 C200,170 260,90 380,150 C500,210 560,120 680,180 C770,225 810,170 850,200",
      stops: ["Acacia stand", "Dry riverbed", "Browsing ridge", "Waterhole"] },
    { id: "kito", name: "Kito", species: "Cheetah", collar: "Demo collar TF-03", color: "#3d6b4f",
      path: "M60,230 C170,180 300,260 420,200 C540,140 640,230 740,180 C800,150 830,175 852,150",
      stops: ["Termite mound lookout", "Open plain", "Gazelle herd edge", "Shade tree"] },
    { id: "nyota", name: "Nyota", species: "African Lion", collar: "Demo collar TF-04", color: "#7c4a1e",
      path: "M90,400 C220,350 330,410 450,350 C570,290 660,360 770,300 C815,275 840,290 855,265",
      stops: ["Pride kopje", "Hunting grounds", "River crossing", "Den site"] }
  ];

  /* ---------- pure logic (Node-testable) ---------- */
  function filterSpecies(list, f) {
    f = f || {};
    var q = (f.q || "").trim().toLowerCase();
    var out = list.filter(function (s) {
      if (q && (s.name + " " + s.latin).toLowerCase().indexOf(q) === -1) return false;
      if (f.cls && f.cls !== "All" && s.cls !== f.cls) return false;
      if (f.habitat && f.habitat !== "All" && s.habitat !== f.habitat) return false;
      if (f.status && f.status !== "All" && s.status !== f.status) return false;
      return true;
    });
    var order = { "Endangered": 0, "Vulnerable": 1, "Near Threatened": 2, "Least Concern": 3 };
    if (f.sort === "name") out.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else if (f.sort === "status") out.sort(function (a, b) { return (order[a.status] - order[b.status]) || a.name.localeCompare(b.name); });
    else if (f.sort === "class") out.sort(function (a, b) { return a.cls.localeCompare(b.cls) || a.name.localeCompare(b.name); });
    return out;
  }
  function filterProjects(list, f) {
    f = f || {};
    var q = (f.q || "").trim().toLowerCase();
    return list.filter(function (p) {
      if (q && (p.title + " " + p.region + " " + p.habitat).toLowerCase().indexOf(q) === -1) return false;
      if (f.focus && f.focus !== "All" && p.focus !== f.focus) return false;
      if (f.status && f.status !== "All" && p.status !== f.status) return false;
      if (f.habitat && f.habitat !== "All" && p.habitat !== f.habitat) return false;
      return true;
    });
  }
  function validateSightingStep(step, d) {
    d = d || {}; var errors = {};
    if (step === 1) {
      if (!d.speciesId) errors.speciesId = "Choose the species you saw.";
      if (!d.count || !(+d.count >= 1) || +d.count > 500) errors.count = "Enter a count between 1 and 500.";
      if (!d.behaviour) errors.behaviour = "Pick the closest behaviour.";
    }
    if (step === 2) {
      if (!d.location || d.location.trim().length < 3) errors.location = "Describe the location (at least 3 characters).";
      if (!d.habitat) errors.habitat = "Choose the habitat.";
      if (!d.date) errors.date = "Add the date of the sighting.";
      else if (new Date(d.date) > new Date()) errors.date = "The date cannot be in the future.";
    }
    if (step === 3) {
      if (!d.name || d.name.trim().length < 2) errors.name = "Add your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || "")) errors.email = "Enter a valid email address.";
      if (!d.consent) errors.consent = "Please confirm this is a genuine observation.";
    }
    return errors;
  }
  function makeRef(seed) {
    var s = String(seed || Date.now()), h = 0, i;
    for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return "TF-" + h.toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
  }
  function transitionSighting(sighting, action) {
    if (!sighting) return null;
    var allowed = { pending: ["verified", "rejected"], verified: ["rejected"], rejected: ["pending"] };
    var next = { verify: "verified", reject: "rejected", reopen: "pending" }[action];
    if (!next || (allowed[sighting.status] || []).indexOf(next) === -1) return null;
    var copy = {}; for (var k in sighting) copy[k] = sighting[k];
    copy.status = next; return copy;
  }
  function upsertProject(list, project) {
    var out = list.slice(), i = out.findIndex(function (p) { return p.id === project.id; });
    if (i >= 0) out[i] = project; else out.push(project);
    return out;
  }
  function deleteProject(list, id) { return list.filter(function (p) { return p.id !== id; }); }
  function slugify(t) { return String(t || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project"; }

  var api = { SPECIES: SPECIES, HABITATS: HABITATS, PROJECTS: PROJECTS, TRACKED: TRACKED,
    filterSpecies: filterSpecies, filterProjects: filterProjects,
    validateSightingStep: validateSightingStep, makeRef: makeRef,
    transitionSighting: transitionSighting, upsertProject: upsertProject,
    deleteProject: deleteProject, slugify: slugify, img: U };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }

  /* ---------- browser layer ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var store = {
    get: function (k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function toast(msg) {
    var t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3400);
  }
  function statusTag(st) {
    var cls = st === "Endangered" ? "bad" : st === "Vulnerable" ? "warn" : st === "Near Threatened" ? "warn" : "good";
    return '<span class="tag ' + cls + '">' + esc(st) + " · illustrative</span>";
  }
  function savedIds() { return store.get("tf_saved_species", []); }
  function speciesCard(s) {
    var saved = savedIds().indexOf(s.id) > -1;
    return '<article class="card rv"><div class="ph"><img loading="lazy" src="' + U(s.img, 800) + '" alt="' + esc(s.name) + ' (stock photo)"></div>' +
      '<div class="bd"><div>' + statusTag(s.status) + '</div><h3>' + esc(s.name) + '</h3>' +
      '<p class="meta"><em>' + esc(s.latin) + '</em> · ' + esc(s.cls) + ' · ' + esc(s.habitat) + '</p><p>' + esc(s.blurb) + '</p>' +
      '<div class="foot"><a class="btn small ghost" href="species-detail.html?id=' + s.id + '">View species</a>' +
      '<button class="save-btn" data-save="' + s.id + '" aria-pressed="' + saved + '">' + (saved ? "★ Saved" : "☆ Save") + "</button></div></div></article>";
  }
  function projectCard(p) {
    var pct = Math.min(100, Math.round((p.raised / (p.goal || 100)) * 100));
    return '<article class="card rv"><div class="ph"><img loading="lazy" src="' + U(p.img, 800) + '" alt="' + esc(p.title) + ' (stock photo)"></div>' +
      '<div class="bd"><div><span class="tag">' + esc(p.status) + '</span> <span class="tag">' + esc(p.focus) + '</span></div>' +
      "<h3>" + esc(p.title) + '</h3><p class="meta">' + esc(p.habitat) + " · " + esc(p.region) + "</p><p>" + esc(p.blurb) + "</p>" +
      '<div class="progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
      '<p class="meta">Demo funding progress: ' + pct + "% (illustrative)</p>" +
      '<div class="foot"><a class="btn small" href="project-detail.html?id=' + esc(p.id) + '">Open project</a></div></div></article>';
  }
  function getProjects() { return store.get("tf_projects", null) || PROJECTS.slice(); }

  /* rail / mobile nav / compact on scroll */
  var burger = $(".burger"), rail = $(".rail"), scrim = $(".scrim");
  function setNav(open) {
    if (!rail) return;
    rail.classList.toggle("open", open);
    if (scrim) scrim.classList.toggle("on", open);
    if (burger) burger.setAttribute("aria-expanded", String(open));
  }
  if (burger) burger.addEventListener("click", function () { setNav(!rail.classList.contains("open")); });
  if (scrim) scrim.addEventListener("click", function () { setNav(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  window.addEventListener("scroll", function () {
    document.body.classList.toggle("compact", window.scrollY > 140);
  }, { passive: true });

  /* reveal on scroll */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function reveal(scope) {
    $$(".rv:not(.in)", scope).forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }

  /* save-species delegation */
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-save]") : null;
    if (!b) return;
    var id = b.getAttribute("data-save"), list = savedIds(), i = list.indexOf(id);
    if (i > -1) { list.splice(i, 1); toast("Removed from your saved species."); }
    else { list.push(id); toast("Saved — find it under My Sightings."); }
    store.set("tf_saved_species", list);
    $$('[data-save="' + id + '"]').forEach(function (x) {
      var on = list.indexOf(id) > -1;
      x.setAttribute("aria-pressed", String(on)); x.textContent = on ? "★ Saved" : "☆ Save";
    });
    if (document.body.dataset.page === "my-sightings") renderMySightings();
  });

  /* ---------- home ---------- */
  function initHome() {
    var feat = $("#featured-species");
    if (feat) feat.innerHTML = SPECIES.slice(0, 6).map(speciesCard).join("");
    var hp = $("#home-projects");
    if (hp) hp.innerHTML = getProjects().slice(0, 3).map(projectCard).join("");
    /* signature: scroll-driven migration path */
    var path = $("#mig-path"), dot = $("#mig-dot"), bar = $("#mig-bar"), label = $("#mig-label"), sec = $("#migration");
    if (path && sec) {
      var len = path.getTotalLength();
      path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
      var stops = ["Riverine forest", "Salt lick", "Acacia grove", "Northern plains"];
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var draw = function () {
        var r = sec.getBoundingClientRect(), vh = window.innerHeight;
        var p = reduced ? 1 : Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * 0.7)));
        path.style.strokeDashoffset = len * (1 - p);
        var pt = path.getPointAtLength(len * p);
        dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
        if (bar) bar.style.width = (p * 100) + "%";
        if (label) label.textContent = "Tembo (demo track) — " + stops[Math.min(3, Math.floor(p * 4))] + " · " + Math.round(p * 100) + "% of route drawn";
      };
      window.addEventListener("scroll", draw, { passive: true }); draw();
    }
    var nl = $("#newsletter-form");
    if (nl) nl.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = $("#nl-email").value.trim(), err = $("#nl-err");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "Enter a valid email address."; return; }
      err.textContent = ""; store.set("tf_newsletter", email);
      nl.innerHTML = "<p><strong>You're on the demo list.</strong> Stored only in this browser (localStorage) — no email is sent.</p>";
      toast("Newsletter demo signup saved locally.");
    });
  }

  /* ---------- species catalogue ---------- */
  function initSpecies() {
    var grid = $("#species-grid"); if (!grid) return;
    var fields = { q: $("#f-q"), cls: $("#f-class"), habitat: $("#f-habitat"), status: $("#f-status"), sort: $("#f-sort") };
    function render() {
      var list = filterSpecies(SPECIES, { q: fields.q.value, cls: fields.cls.value,
        habitat: fields.habitat.value, status: fields.status.value, sort: fields.sort.value });
      $("#species-count").textContent = list.length + " of " + SPECIES.length + " demo species";
      grid.innerHTML = list.length ? list.map(speciesCard).join("")
        : '<div class="empty"><b>No species match</b>Try widening the filters — this is a demo catalogue, so the savanna is small.<br><br><button class="btn small" id="reset-filters">Reset filters</button></div>';
      var r = $("#reset-filters");
      if (r) r.addEventListener("click", function () {
        fields.q.value = ""; fields.cls.value = fields.habitat.value = fields.status.value = "All"; fields.sort.value = "name"; render();
      });
      reveal(grid);
    }
    Object.keys(fields).forEach(function (k) { fields[k].addEventListener("input", render); fields[k].addEventListener("change", render); });
    render();
  }

  /* ---------- species detail ---------- */
  function initSpeciesDetail() {
    var box = $("#species-detail"); if (!box) return;
    var id = new URLSearchParams(location.search).get("id");
    var s = SPECIES.filter(function (x) { return x.id === id; })[0] || SPECIES[0];
    document.title = s.name + " — TERRAFAUNA (portfolio concept)";
    var saved = savedIds().indexOf(s.id) > -1;
    box.innerHTML =
      '<div class="detail-hero"><div><p class="eyebrow">Species profile · demo data</p><h1 style="font-size:clamp(2.4rem,5vw,4rem)">' + esc(s.name) + "</h1>" +
      '<p class="lede"><em>' + esc(s.latin) + "</em> — " + esc(s.blurb) + "</p><p>" + statusTag(s.status) +
      ' <span class="tag">' + esc(s.cls) + '</span> <span class="tag">' + esc(s.habitat) + "</span></p>" +
      '<div class="hero-actions"><button class="btn" data-save="' + s.id + '" aria-pressed="' + saved + '">' + (saved ? "★ Saved" : "☆ Save species") + "</button>" +
      '<a class="btn ghost" href="report.html?species=' + s.id + '">Report a sighting</a></div></div>' +
      '<div class="ph"><img src="' + U(s.img, 1200) + '" alt="' + esc(s.name) + ' (stock photo)"></div></div>' +
      '<div class="fact-grid"><div class="fact"><span>Diet</span><b>' + esc(s.diet) + '</b></div>' +
      '<div class="fact"><span>Range</span><b>' + esc(s.range) + '</b></div>' +
      '<div class="fact"><span>Habitat</span><b>' + esc(s.habitat) + '</b></div>' +
      '<div class="fact"><span>Status note</span><b style="font-size:1rem;font-family:var(--sans)">' + esc(s.note) + "</b></div></div>";
    var rel = $("#related-species");
    if (rel) rel.innerHTML = SPECIES.filter(function (x) { return x.habitat === s.habitat && x.id !== s.id; })
      .concat(SPECIES.filter(function (x) { return x.habitat !== s.habitat; })).slice(0, 3).map(speciesCard).join("");
  }

  /* ---------- tracker ---------- */
  function initTracker() {
    var list = $("#animal-list"); if (!list) return;
    var svgPath = $("#track-path"), ghost = $("#track-ghost"), dot = $("#track-dot"),
        slider = $("#track-slider"), playBtn = $("#track-play"), info = $("#track-info"), readout = $("#track-readout");
    var current = TRACKED[0], playing = false, raf = null, t = 0;
    list.innerHTML = TRACKED.map(function (a, i) {
      return '<button class="animal-btn" data-animal="' + a.id + '" aria-pressed="' + (i === 0) + '"><strong>' + esc(a.name) +
        "</strong> · " + esc(a.species) + "<small>" + esc(a.collar) + " · illustrative movement</small></button>";
    }).join("");
    function draw(p) {
      var len = svgPath.getTotalLength();
      svgPath.style.strokeDasharray = len;
      svgPath.style.strokeDashoffset = len * (1 - p);
      var pt = svgPath.getPointAtLength(len * p);
      dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
      slider.value = Math.round(p * 1000);
      var stop = current.stops[Math.min(3, Math.floor(p * 4))];
      readout.textContent = current.name + " (demo track) — near " + stop + " · " + Math.round(p * 100) + "% along the illustrative route.";
    }
    function select(a) {
      current = a; t = 0; stopPlay();
      $$("[data-animal]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.animal === a.id)); });
      svgPath.setAttribute("d", a.path); ghost.setAttribute("d", a.path);
      svgPath.style.stroke = a.color; dot.style.stroke = a.color;
      info.innerHTML = "<h3>" + esc(a.name) + " — " + esc(a.species) + "</h3><p>" + esc(a.collar) +
        ". This route is invented demo movement drawn on a stylised map; it is not real telemetry. " +
        "Stops: " + a.stops.map(esc).join(" → ") + ".</p>";
      draw(0);
    }
    function stopPlay() { playing = false; if (raf) cancelAnimationFrame(raf); playBtn.textContent = "▶ Play route"; }
    list.addEventListener("click", function (e) {
      var b = e.target.closest("[data-animal]"); if (!b) return;
      select(TRACKED.filter(function (a) { return a.id === b.dataset.animal; })[0]);
    });
    slider.addEventListener("input", function () { stopPlay(); t = slider.value / 1000; draw(t); });
    playBtn.addEventListener("click", function () {
      if (playing) { stopPlay(); return; }
      if (t >= 1) t = 0;
      playing = true; playBtn.textContent = "❚❚ Pause";
      var last = performance.now();
      var step = function (now) {
        if (!playing) return;
        t += (now - last) / 7000; last = now;
        if (t >= 1) { t = 1; draw(t); stopPlay(); return; }
        draw(t); raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    $("#track-reset").addEventListener("click", function () { stopPlay(); t = 0; draw(0); });
    select(TRACKED[0]);
  }

  /* ---------- habitats ---------- */
  function initHabitats() {
    var grid = $("#habitat-grid"); if (!grid) return;
    grid.innerHTML = HABITATS.map(function (h) {
      return '<article class="card rv"><div class="ph"><img loading="lazy" src="' + U(h.img, 800) + '" alt="' + esc(h.name) + ' habitat (stock photo)"></div>' +
        '<div class="bd"><p class="meta">' + esc(h.region) + "</p><h3>" + esc(h.name) + "</h3><p>" + esc(h.blurb) + "</p>" +
        '<div class="foot"><a class="btn small" href="habitat-detail.html?id=' + h.id + '">Explore habitat</a></div></div></article>';
    }).join("");
  }
  function initHabitatDetail() {
    var box = $("#habitat-detail"); if (!box) return;
    var id = new URLSearchParams(location.search).get("id");
    var h = HABITATS.filter(function (x) { return x.id === id; })[0] || HABITATS[0];
    document.title = h.name + " habitat — TERRAFAUNA (portfolio concept)";
    box.innerHTML =
      '<div class="detail-hero"><div><p class="eyebrow">Habitat · ' + esc(h.region) + '</p><h1 style="font-size:clamp(2.4rem,5vw,4rem)">' + esc(h.name) + "</h1>" +
      '<p class="lede">' + esc(h.blurb) + '</p><div class="hero-actions"><a class="btn" href="species.html">Species in this habitat</a>' +
      '<a class="btn ghost" href="projects.html">Related projects</a></div></div>' +
      '<div class="ph"><img src="' + U(h.img, 1200) + '" alt="' + esc(h.name) + ' habitat (stock photo)"></div></div>' +
      '<div class="fact-grid"><div class="fact"><span>Pressures (illustrative)</span><b style="font-size:1.05rem">' + esc(h.threats) + "</b></div>" +
      '<div class="fact"><span>Conservation focus</span><b style="font-size:1.05rem">' + esc(h.focus) + "</b></div></div>";
    var rel = $("#habitat-species");
    if (rel) {
      var inHab = SPECIES.filter(function (s) { return s.habitat.toLowerCase() === h.name.toLowerCase() ||
        (h.id === "coral-reef" && s.habitat === "Ocean") || (h.id === "dry-scrubland" && s.habitat === "Grassland") ||
        (h.id === "alpine" && s.habitat === "Woodland"); });
      rel.innerHTML = (inHab.length ? inHab : SPECIES.slice(0, 3)).slice(0, 3).map(speciesCard).join("");
    }
  }

  /* ---------- projects ---------- */
  function initProjects() {
    var grid = $("#project-grid"); if (!grid) return;
    var f = { q: $("#p-q"), focus: $("#p-focus"), status: $("#p-status"), habitat: $("#p-habitat") };
    function render() {
      var all = getProjects();
      var list = filterProjects(all, { q: f.q.value, focus: f.focus.value, status: f.status.value, habitat: f.habitat.value });
      $("#project-count").textContent = list.length + " of " + all.length + " demo projects";
      grid.innerHTML = list.length ? list.map(projectCard).join("")
        : '<div class="empty"><b>No projects match</b>Clear a filter to see the full demo explorer.</div>';
      reveal(grid);
    }
    Object.keys(f).forEach(function (k) { f[k].addEventListener("input", render); f[k].addEventListener("change", render); });
    render();
  }
  function initProjectDetail() {
    var box = $("#project-detail"); if (!box) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = getProjects().filter(function (x) { return x.id === id; })[0] || getProjects()[0];
    document.title = p.title + " — TERRAFAUNA (portfolio concept)";
    var pct = Math.min(100, Math.round((p.raised / (p.goal || 100)) * 100));
    box.innerHTML =
      '<div class="detail-hero"><div><p class="eyebrow">Conservation project · demo</p><h1 style="font-size:clamp(2.2rem,4.6vw,3.6rem)">' + esc(p.title) + "</h1>" +
      '<p class="lede">' + esc(p.blurb) + "</p><p><span class=\"tag\">" + esc(p.status) + '</span> <span class="tag">' + esc(p.focus) +
      '</span> <span class="tag">' + esc(p.habitat) + " · " + esc(p.region) + "</span></p>" +
      '<div class="progress"><i style="width:' + pct + '%"></i></div><p class="meta">Demo funding progress ' + pct +
      "% — illustrative only; no real donations are taken on this concept.</p>" +
      '<div class="hero-actions"><a class="btn" href="report.html">Report a sighting here</a><a class="btn ghost" href="projects.html">All projects</a></div></div>' +
      '<div class="ph"><img src="' + U(p.img, 1200) + '" alt="' + esc(p.title) + ' (stock photo)"></div></div>';
  }

  /* ---------- report a sighting (multi-step) ---------- */
  function initReport() {
    var form = $("#report-form"); if (!form) return;
    var sel = $("#r-species");
    sel.innerHTML = '<option value="">Choose a species…</option>' + SPECIES.map(function (s) {
      return '<option value="' + s.id + '">' + esc(s.name) + "</option>"; }).join("");
    var pre = new URLSearchParams(location.search).get("species");
    if (pre) sel.value = pre;
    var step = 1;
    var data = function () {
      return { speciesId: sel.value, count: $("#r-count").value, behaviour: $("#r-behaviour").value,
        location: $("#r-location").value, habitat: $("#r-habitat").value, date: $("#r-date").value,
        notes: $("#r-notes").value, name: $("#r-name").value, email: $("#r-email").value,
        consent: $("#r-consent").checked };
    };
    function summary() {
      var d = data(), sp = SPECIES.filter(function (s) { return s.id === d.speciesId; })[0];
      $("#sum-body").innerHTML =
        "<dt>Species</dt><dd>" + esc(sp ? sp.name : "—") + "</dd>" +
        "<dt>Count / behaviour</dt><dd>" + esc(d.count || "—") + " · " + esc(d.behaviour || "—") + "</dd>" +
        "<dt>Location</dt><dd>" + esc(d.location || "—") + "</dd>" +
        "<dt>Habitat / date</dt><dd>" + esc(d.habitat || "—") + " · " + esc(d.date || "—") + "</dd>" +
        "<dt>Reporter</dt><dd>" + esc(d.name || "—") + "</dd>" +
        "<dt>Status</dt><dd>Will enter the ranger queue as <strong>pending</strong> (demo, stored in this browser).</dd>";
    }
    function show() {
      [1, 2, 3].forEach(function (n) {
        $("#step-" + n).hidden = n !== step;
        $("#chip-" + n).classList.toggle("on", n === step);
      });
      $("#r-back").disabled = step === 1;
      $("#r-next").textContent = step === 3 ? "Submit sighting" : "Continue →";
      summary();
    }
    form.addEventListener("input", summary);
    $("#r-back").addEventListener("click", function () { if (step > 1) { step--; show(); } });
    $("#r-next").addEventListener("click", function () {
      var d = data(), errors = validateSightingStep(step, d);
      $("#r-err").textContent = Object.keys(errors).map(function (k) { return errors[k]; }).join(" ");
      if (Object.keys(errors).length) return;
      if (step < 3) { step++; show(); return; }
      var sp = SPECIES.filter(function (s) { return s.id === d.speciesId; })[0];
      var sighting = { ref: makeRef(d.email + Date.now()), speciesId: d.speciesId,
        speciesName: sp ? sp.name : d.speciesId, count: +d.count, behaviour: d.behaviour,
        location: d.location.trim(), habitat: d.habitat, date: d.date, notes: d.notes.trim(),
        name: d.name.trim(), email: d.email.trim(), status: "pending", submittedAt: new Date().toISOString() };
      var list = store.get("tf_sightings", []); list.unshift(sighting);
      store.set("tf_sightings", list);
      form.hidden = true; $("#report-done").hidden = false;
      $("#done-ref").textContent = sighting.ref;
      toast("Sighting " + sighting.ref + " saved to the demo ranger queue.");
    });
    show();
  }

  /* ---------- my sightings + saved ---------- */
  function sightingRow(s, actions) {
    return "<tr><td><strong>" + esc(s.ref) + "</strong><br><span class=\"meta\">" + esc(s.speciesName) + " × " + esc(s.count) + "</span></td>" +
      "<td>" + esc(s.location) + "<br><span class=\"meta\">" + esc(s.habitat) + " · " + esc(s.date) + "</span></td>" +
      "<td>" + esc(s.behaviour) + (s.notes ? "<br><span class=\"meta\">" + esc(s.notes) + "</span>" : "") + "</td>" +
      '<td><span class="tag ' + (s.status === "verified" ? "good" : s.status === "rejected" ? "bad" : "warn") + '">' + esc(s.status) + "</span></td>" +
      "<td>" + actions + "</td></tr>";
  }
  function renderMySightings() {
    var box = $("#my-sightings"); if (!box) return;
    var list = store.get("tf_sightings", []);
    box.innerHTML = list.length
      ? '<div class="table-scroll"><table><thead><tr><th>Reference</th><th>Where / when</th><th>Behaviour</th><th>Status</th><th></th></tr></thead><tbody>' +
        list.map(function (s) { return sightingRow(s, '<button class="btn small ghost" data-cancel="' + esc(s.ref) + '">Cancel</button>'); }).join("") +
        "</tbody></table></div>"
      : '<div class="empty"><b>No sightings yet</b>Your reports will appear here, stored only in this browser.<br><br><a class="btn small" href="report.html">Report your first sighting</a></div>';
    var saved = savedIds().map(function (id) { return SPECIES.filter(function (s) { return s.id === id; })[0]; }).filter(Boolean);
    $("#saved-species").innerHTML = saved.length ? saved.map(speciesCard).join("")
      : '<div class="empty"><b>No saved species</b>Tap “Save” on any species card and it will wait for you here.<br><br><a class="btn small" href="species.html">Browse species</a></div>';
    reveal(document);
  }
  function initMySightings() {
    if (!$("#my-sightings")) return;
    renderMySightings();
    document.addEventListener("click", function (e) {
      var c = e.target.closest ? e.target.closest("[data-cancel]") : null;
      if (!c) return;
      var list = store.get("tf_sightings", []).filter(function (s) { return s.ref !== c.dataset.cancel; });
      store.set("tf_sightings", list); renderMySightings(); toast("Sighting cancelled and removed.");
    });
    $("#clear-all").addEventListener("click", function () {
      store.set("tf_sightings", []); store.set("tf_saved_species", []);
      renderMySightings(); toast("All local demo data cleared.");
    });
  }

  /* ---------- ranger dashboard ---------- */
  function initRanger() {
    var queue = $("#ranger-queue"); if (!queue) return;
    function renderQueue() {
      var list = store.get("tf_sightings", []);
      var counts = { pending: 0, verified: 0, rejected: 0 };
      list.forEach(function (s) { counts[s.status] = (counts[s.status] || 0) + 1; });
      $("#queue-stats").textContent = list.length + " sightings in this browser · " +
        counts.pending + " pending · " + counts.verified + " verified · " + counts.rejected + " rejected";
      queue.innerHTML = list.length
        ? '<div class="table-scroll"><table><thead><tr><th>Reference</th><th>Where / when</th><th>Behaviour</th><th>Status</th><th>Ranger action</th></tr></thead><tbody>' +
          list.map(function (s) {
            var btns = "";
            if (s.status === "pending") btns = '<button class="btn small" data-act="verify" data-ref="' + esc(s.ref) + '">Verify</button> <button class="btn small ghost" data-act="reject" data-ref="' + esc(s.ref) + '">Reject</button>';
            else if (s.status === "verified") btns = '<button class="btn small ghost" data-act="reject" data-ref="' + esc(s.ref) + '">Reject</button>';
            else btns = '<button class="btn small ghost" data-act="reopen" data-ref="' + esc(s.ref) + '">Reopen</button>';
            return sightingRow(s, btns);
          }).join("") + "</tbody></table></div>"
        : '<div class="empty"><b>Queue is empty</b>Submit a sighting via the report flow, or load the labelled demo sample below to try the workflow.</div>';
    }
    queue.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      var list = store.get("tf_sightings", []).map(function (s) {
        return s.ref === b.dataset.ref ? (transitionSighting(s, b.dataset.act) || s) : s;
      });
      store.set("tf_sightings", list); renderQueue();
      toast("Sighting " + b.dataset.ref + " updated.");
    });
    $("#load-demo-queue").addEventListener("click", function () {
      var demo = [
        { ref: "TF-DEMO1", speciesId: "savanna-elephant", speciesName: "Savanna Elephant", count: 14, behaviour: "Feeding", location: "Demo: north river bend", habitat: "Savanna", date: "2026-12-20", notes: "Labelled demo sample record.", name: "Demo Ranger", email: "demo@example.com", status: "pending", submittedAt: new Date().toISOString() },
        { ref: "TF-DEMO2", speciesId: "greater-flamingo", speciesName: "Greater Flamingo", count: 120, behaviour: "Resting", location: "Demo: salt pan edge", habitat: "Wetland", date: "2026-12-21", notes: "Labelled demo sample record.", name: "Demo Ranger", email: "demo@example.com", status: "pending", submittedAt: new Date().toISOString() }
      ];
      var existing = store.get("tf_sightings", []).filter(function (s) { return s.ref.indexOf("TF-DEMO") !== 0; });
      store.set("tf_sightings", demo.concat(existing)); renderQueue();
      toast("Demo sample queue loaded (labelled demo records).");
    });
    $("#clear-queue").addEventListener("click", function () {
      store.set("tf_sightings", []); renderQueue(); toast("Sighting queue cleared from this browser.");
    });

    /* project CRUD -> explorer */
    var pList = $("#ranger-projects"), editingId = null;
    function renderProjects() {
      var list = getProjects();
      pList.innerHTML = list.length
        ? '<div class="table-scroll"><table><thead><tr><th>Project</th><th>Habitat / region</th><th>Focus</th><th>Status</th><th>Demo progress</th><th></th></tr></thead><tbody>' +
          list.map(function (p) {
            return "<tr><td><strong>" + esc(p.title) + "</strong></td><td>" + esc(p.habitat) + " · " + esc(p.region) + "</td><td>" +
              esc(p.focus) + "</td><td>" + esc(p.status) + "</td><td>" + Math.round(p.raised / (p.goal || 100) * 100) + "%</td>" +
              '<td><button class="btn small ghost" data-edit="' + esc(p.id) + '">Edit</button> <button class="btn small ghost" data-del="' + esc(p.id) + '">Delete</button></td></tr>';
          }).join("") + "</tbody></table></div>"
        : '<div class="empty"><b>No projects</b>Add one with the form — it will appear in the public explorer immediately.</div>';
    }
    pList.addEventListener("click", function (e) {
      var ed = e.target.closest("[data-edit]"), del = e.target.closest("[data-del]");
      if (del) {
        store.set("tf_projects", deleteProject(getProjects(), del.dataset.del));
        renderProjects(); toast("Project deleted — explorer updated.");
      }
      if (ed) {
        var p = getProjects().filter(function (x) { return x.id === ed.dataset.edit; })[0];
        if (!p) return;
        editingId = p.id;
        $("#pf-title").value = p.title; $("#pf-habitat").value = p.habitat; $("#pf-region").value = p.region;
        $("#pf-focus").value = p.focus; $("#pf-status").value = p.status; $("#pf-raised").value = p.raised;
        $("#pf-blurb").value = p.blurb; $("#pf-submit").textContent = "Save changes";
        $("#pf-title").focus();
      }
    });
    $("#project-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var title = $("#pf-title").value.trim(), raised = Math.max(0, Math.min(100, +$("#pf-raised").value || 0));
      if (title.length < 3) { $("#pf-err").textContent = "Give the project a title (at least 3 characters)."; return; }
      $("#pf-err").textContent = "";
      var existing = editingId ? getProjects().filter(function (x) { return x.id === editingId; })[0] : null;
      var project = { id: editingId || slugify(title) + "-" + makeRef(title + Date.now()).slice(3).toLowerCase(),
        title: title, habitat: $("#pf-habitat").value, region: $("#pf-region").value.trim() || "Demo region",
        focus: $("#pf-focus").value, status: $("#pf-status").value,
        img: existing ? existing.img : "1516026672322-bc52d61a55d5",
        blurb: $("#pf-blurb").value.trim() || "Demo project created in the ranger dashboard.",
        goal: 100, raised: raised };
      store.set("tf_projects", upsertProject(getProjects(), project));
      editingId = null; e.target.reset(); $("#pf-submit").textContent = "Add project";
      renderProjects(); toast("Project saved — see it in the explorer.");
    });
    $("#reset-projects").addEventListener("click", function () {
      try { localStorage.removeItem("tf_projects"); } catch (e) {}
      renderProjects(); toast("Demo projects restored to defaults.");
    });
    renderQueue(); renderProjects();
  }

  /* ---------- journal contact ---------- */
  function initJournal() {
    var form = $("#contact-form"); if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#c-name").value.trim(), email = $("#c-email").value.trim(), msg = $("#c-msg").value.trim();
      var err = "";
      if (name.length < 2) err = "Add your name.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err = "Enter a valid email address.";
      else if (msg.length < 10) err = "Tell us a little more (at least 10 characters).";
      $("#c-err").textContent = err;
      if (err) return;
      var ref = makeRef(email + Date.now());
      var list = store.get("tf_messages", []); list.unshift({ ref: ref, name: name, email: email, msg: msg });
      store.set("tf_messages", list);
      form.innerHTML = "<p><strong>Message saved (demo).</strong> Reference " + ref +
        ". Stored only in this browser — nothing was emailed.</p>";
      toast("Demo message " + ref + " saved locally.");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.dataset.page;
    ({ home: initHome, species: initSpecies, "species-detail": initSpeciesDetail,
       tracker: initTracker, habitats: initHabitats, "habitat-detail": initHabitatDetail,
       projects: initProjects, "project-detail": initProjectDetail, report: initReport,
       "my-sightings": initMySightings, ranger: initRanger, journal: initJournal }[page] || function () {})();
    reveal(document);
  });
})();
