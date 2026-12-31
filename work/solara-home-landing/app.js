(function () {
  "use strict";
  var LEADS_KEY = "solara_leads";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function money(n) { return "£" + Math.round(n).toLocaleString("en-GB"); }
  function loadLeads() {
    try { var v = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]"); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function saveLeads(leads) { localStorage.setItem(LEADS_KEY, JSON.stringify(leads)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Respect reduced motion for the SVG sun-path animation */
  if (reduced) {
    var sunSvg = $("svg.sun-arc");
    if (sunSvg && sunSvg.pauseAnimations) sunSvg.pauseAnimations();
  }

  /* Header compact + mobile nav */
  var header = $(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("compact", window.scrollY > 40); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  var toggle = $(".nav-toggle"), nav = $(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "☰";
      });
    });
  }

  /* Scroll reveals */
  var revealEls = $$(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Animated number */
  function animateNum(el, to, format) {
    if (!el) return;
    var from = parseFloat(el.dataset.val || "0");
    el.dataset.val = String(to);
    if (reduced || from === to) { el.textContent = format(to); return; }
    var start = null, dur = 550;
    function frame(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = format(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Calculator ---------- */
  var calc = { bill: 140, panels: 12, sun: 4.2 };
  var estimate = null;
  function computeEstimate() {
    var kwp = calc.panels * 0.43;
    var annualKwh = kwp * calc.sun * 365 * 0.85;
    var selfUse = annualKwh * 0.65, exported = annualKwh * 0.35;
    var annualSaving = selfUse * 0.24 + exported * 0.15;
    annualSaving = Math.min(annualSaving, calc.bill * 12 * 0.92);
    var install = 1800 + kwp * 1450;
    return {
      kwp: kwp, annualKwh: annualKwh, annualSaving: annualSaving,
      monthlySaving: annualSaving / 12, install: install,
      payback: annualSaving > 0 ? install / annualSaving : 0
    };
  }
  function renderCalc() {
    estimate = computeEstimate();
    var bv = $("#bill-value"), pv = $("#panels-value"), sv = $("#sun-value");
    if (bv) bv.textContent = money(calc.bill) + " / month";
    if (pv) pv.textContent = calc.panels + " panels · " + estimate.kwp.toFixed(1) + " kWp";
    if (sv) sv.textContent = calc.sun.toFixed(1) + " hrs / day";
    animateNum($("#res-monthly"), estimate.monthlySaving, function (n) { return money(n); });
    animateNum($("#res-annual"), estimate.annualSaving, function (n) { return money(n); });
    animateNum($("#res-kwh"), estimate.annualKwh, function (n) { return Math.round(n).toLocaleString("en-GB") + " kWh"; });
    animateNum($("#res-install"), estimate.install, function (n) { return money(n); });
    var pb = $("#res-payback");
    if (pb) pb.textContent = estimate.payback ? estimate.payback.toFixed(1) + " years (demo)" : "—";
    var heroSave = $("#hero-saving");
    if (heroSave) animateNum(heroSave, estimate.monthlySaving, function (n) { return money(n); });
    updateSummary();
  }
  [["#bill-range", "bill", parseFloat], ["#panels-range", "panels", function (v) { return parseInt(v, 10); }],
   ["#sun-range", "sun", parseFloat]].forEach(function (cfg) {
    var input = $(cfg[0]);
    if (!input) return;
    calc[cfg[1]] = cfg[2](input.value);
    input.addEventListener("input", function () { calc[cfg[1]] = cfg[2](input.value); renderCalc(); });
  });

  /* ---------- Multi-step quote form ---------- */
  var form = $("#quote-form");
  var currentStep = 1, totalSteps = 3;
  function fieldVal(id) { var el = $("#" + id); return el ? el.value.trim() : ""; }
  function radioVal(name) { var el = $('input[name="' + name + '"]:checked'); return el ? el.value : ""; }

  function setInvalid(id, bad) {
    var el = $("#" + id);
    if (!el) return !bad;
    var wrap = el.closest(".field");
    if (wrap) wrap.classList.toggle("invalid", bad);
    el.setAttribute("aria-invalid", String(bad));
    return !bad;
  }
  function validateStep(step) {
    var ok = true;
    if (step === 1) {
      ok = setInvalid("postcode", fieldVal("postcode").length < 3) && ok;
      ok = setInvalid("property-type", !fieldVal("property-type")) && ok;
      ok = setInvalid("bill-range-select", !fieldVal("bill-range-select")) && ok;
    }
    if (step === 2) {
      ok = setInvalid("timeline", !fieldVal("timeline")) && ok;
    }
    if (step === 3) {
      ok = setInvalid("full-name", fieldVal("full-name").length < 2) && ok;
      ok = setInvalid("email", !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fieldVal("email"))) && ok;
      var consent = $("#consent");
      var cWrap = consent ? consent.closest(".field") : null;
      if (cWrap) cWrap.classList.toggle("invalid", !(consent && consent.checked));
      if (!(consent && consent.checked)) ok = false;
    }
    if (!ok) {
      var firstBad = $(".field.invalid input, .field.invalid select");
      if (firstBad) firstBad.focus();
    }
    return ok;
  }
  function showStep(step) {
    currentStep = step;
    $$("fieldset[data-step]").forEach(function (fs) {
      fs.classList.toggle("active", parseInt(fs.dataset.step, 10) === step);
    });
    var fill = $("#progress-fill");
    if (fill) fill.style.width = (step / totalSteps * 100) + "%";
    var meta = $("#progress-meta");
    if (meta) meta.textContent = "Step " + step + " of " + totalSteps;
    var bar = $("#progress-bar");
    if (bar) { bar.setAttribute("aria-valuenow", String(step)); }
    var back = $("#btn-back"), next = $("#btn-next"), submit = $("#btn-submit");
    if (back) back.style.visibility = step === 1 ? "hidden" : "visible";
    if (next) next.style.display = step === totalSteps ? "none" : "";
    if (submit) submit.style.display = step === totalSteps ? "" : "none";
    updateSummary();
  }
  function updateSummary() {
    var box = $("#summary-body");
    if (!box) return;
    if (!estimate) estimate = computeEstimate();
    var rows = [
      ["Monthly bill (slider)", money(calc.bill)],
      ["Panels", calc.panels + " · " + estimate.kwp.toFixed(1) + " kWp"],
      ["Sun hours", calc.sun.toFixed(1) + " hrs/day"],
      ["Demo saving", money(estimate.monthlySaving) + " / month"],
      ["Demo install estimate", money(estimate.install)]
    ];
    var pc = fieldVal("postcode"); if (pc) rows.push(["Postcode / area", pc]);
    var pt = fieldVal("property-type"); if (pt) rows.push(["Property", pt]);
    var rd = radioVal("roof-direction"); if (rd) rows.push(["Roof faces", rd]);
    var bat = radioVal("battery"); if (bat) rows.push(["Battery", bat]);
    var tl = fieldVal("timeline"); if (tl) rows.push(["Timeline", tl]);
    var nm = fieldVal("full-name"); if (nm) rows.push(["Name", nm]);
    box.innerHTML = "<dl>" + rows.map(function (r) {
      return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
    }).join("") + "</dl>";
  }
  if (form) {
    var nextBtn = $("#btn-next"), backBtn = $("#btn-back");
    if (nextBtn) nextBtn.addEventListener("click", function () {
      if (validateStep(currentStep) && currentStep < totalSteps) showStep(currentStep + 1);
    });
    if (backBtn) backBtn.addEventListener("click", function () {
      if (currentStep > 1) showStep(currentStep - 1);
    });
    $$("input, select, textarea", form).forEach(function (el) {
      el.addEventListener("input", updateSummary);
      el.addEventListener("change", updateSummary);
    });
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!validateStep(1)) { showStep(1); validateStep(1); return; }
      if (!validateStep(2)) { showStep(2); validateStep(2); return; }
      if (!validateStep(3)) { showStep(3); validateStep(3); return; }
      if (!estimate) estimate = computeEstimate();
      var ref = "SOL-" + Date.now().toString(36).toUpperCase().slice(-6);
      var lead = {
        ref: ref,
        createdAt: new Date().toISOString(),
        name: fieldVal("full-name"),
        email: fieldVal("email"),
        phone: fieldVal("phone"),
        postcode: fieldVal("postcode"),
        propertyType: fieldVal("property-type"),
        roofDirection: radioVal("roof-direction"),
        billRange: fieldVal("bill-range-select"),
        battery: radioVal("battery"),
        timeline: fieldVal("timeline"),
        notes: fieldVal("notes"),
        consent: true,
        calculator: {
          monthlyBill: calc.bill, panels: calc.panels, sunHours: calc.sun,
          systemKwp: Number(estimate.kwp.toFixed(2)),
          demoMonthlySaving: Math.round(estimate.monthlySaving),
          demoAnnualSaving: Math.round(estimate.annualSaving),
          demoInstallEstimate: Math.round(estimate.install),
          demoPaybackYears: Number(estimate.payback.toFixed(1))
        }
      };
      var leads = loadLeads();
      leads.push(lead);
      saveLeads(leads);
      localStorage.setItem("solara_last_ref", ref);
      window.location.href = "thank-you.html";
    });
    showStep(1);
  }
  renderCalc();

  /* ---------- Thank-you page ---------- */
  var thanksBox = $("#thank-you-body");
  if (thanksBox) {
    var leads = loadLeads();
    var lastRef = localStorage.getItem("solara_last_ref");
    var lead = null;
    for (var i = leads.length - 1; i >= 0; i--) {
      if (!lastRef || leads[i].ref === lastRef) { lead = leads[i]; break; }
    }
    if (!lead) {
      thanksBox.innerHTML = '<p class="summary-empty">No saved quote request was found in this browser yet. ' +
        'Complete the demo quote form first, then this page will show your reference.</p>' +
        '<p><a class="btn" href="index.html#quote">Start a demo quote</a></p>';
    } else {
      var c = lead.calculator || {};
      thanksBox.innerHTML =
        "<p>Thanks, <strong>" + esc(lead.name) + "</strong> — your demo quote request is saved in this browser.</p>" +
        '<p>Your reference code</p><p><span class="ref-code">' + esc(lead.ref) + "</span></p>" +
        "<dl>" +
        "<div><dt>Postcode / area</dt><dd>" + esc(lead.postcode) + "</dd></div>" +
        "<div><dt>Property</dt><dd>" + esc(lead.propertyType) + "</dd></div>" +
        "<div><dt>System (demo)</dt><dd>" + esc(c.panels) + " panels · " + esc(c.systemKwp) + " kWp</dd></div>" +
        "<div><dt>Demo saving</dt><dd>" + money(c.demoMonthlySaving || 0) + " / month</dd></div>" +
        "<div><dt>Demo install estimate</dt><dd>" + money(c.demoInstallEstimate || 0) + "</dd></div>" +
        "</dl>" +
        '<p class="demo-note">Demo estimate only — a real quote would follow a roof survey. ' +
        "Nothing was sent anywhere; this lead lives in your browser (localStorage).</p>";
    }
  }

  /* ---------- Dashboard ---------- */
  var dashList = $("#lead-list");
  if (dashList) {
    var renderDash = function () {
      var leads = loadLeads().slice().reverse();
      var count = $("#dash-count");
      if (count) count.textContent = leads.length === 1 ? "1 saved demo lead" : leads.length + " saved demo leads";
      if (!leads.length) {
        dashList.innerHTML = '<div class="empty-state"><div class="sun" aria-hidden="true">☀️</div>' +
          "<h3>No demo leads yet</h3><p>Quote requests submitted on the landing page will appear here, " +
          'saved in this browser only.</p><p><a class="btn btn-small" href="index.html#quote">Try the quote form</a></p></div>';
        return;
      }
      dashList.innerHTML = leads.map(function (lead) {
        var c = lead.calculator || {};
        var when = lead.createdAt ? new Date(lead.createdAt).toLocaleString("en-GB") : "";
        var rows = [
          ["Email", lead.email], ["Phone", lead.phone || "—"],
          ["Postcode / area", lead.postcode], ["Property", lead.propertyType],
          ["Roof faces", lead.roofDirection || "—"], ["Bill range", lead.billRange],
          ["Battery", lead.battery || "—"], ["Timeline", lead.timeline],
          ["Panels (demo)", (c.panels || "—") + " · " + (c.systemKwp || "—") + " kWp"],
          ["Demo saving", money(c.demoMonthlySaving || 0) + " / month"],
          ["Demo install estimate", money(c.demoInstallEstimate || 0)]
        ];
        if (lead.notes) rows.push(["Notes", lead.notes]);
        return '<article class="lead-card"><div class="lead-head"><h3>' + esc(lead.name) +
          ' <span class="ref-code">' + esc(lead.ref) + '</span></h3><span class="lead-meta">' + esc(when) + "</span></div>" +
          '<dl class="lead-grid">' + rows.map(function (r) {
            return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
          }).join("") + "</dl>" +
          '<button type="button" class="btn btn-small btn-danger delete-btn" data-delete="' + esc(lead.ref) +
          '">Delete this lead</button></article>';
      }).join("");
      $$("[data-delete]", dashList).forEach(function (btn) {
        btn.addEventListener("click", function () {
          saveLeads(loadLeads().filter(function (l) { return l.ref !== btn.dataset.delete; }));
          renderDash();
        });
      });
    };
    renderDash();
    var clearBtn = $("#clear-all");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      if (window.confirm("Delete all saved demo leads from this browser?")) {
        localStorage.removeItem(LEADS_KEY);
        localStorage.removeItem("solara_last_ref");
        renderDash();
      }
    });
    var exportBtn = $("#export-json");
    if (exportBtn) exportBtn.addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(loadLeads(), null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "solara-demo-leads.json";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
    });
  }

  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
