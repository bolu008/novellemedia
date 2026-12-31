"use strict";
/* AURA REST — Novelle Media portfolio concept.
   Demo only: waitlist entries live in this browser's localStorage.
   No data leaves the device; there is no backend, queue or member count. */
var STORAGE_KEY = "aura_rest_waitlist";
var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- storage helpers ---------- */
function loadEntries() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    var parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) { return []; }
}
function saveEntries(entries) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); return true; }
  catch (e) { return false; }
}
function makeRef() {
  return "AURA-" + Date.now().toString(36).toUpperCase() + "-" +
    Math.random().toString(36).slice(2, 6).toUpperCase();
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function toast(msg) {
  var t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg;
  requestAnimationFrame(function () { t.classList.add("show"); });
  setTimeout(function () { t.classList.remove("show"); }, 3600);
}

/* ---------- header: compact on scroll + mobile nav ---------- */
(function header() {
  var header = document.querySelector("header.site");
  if (header) {
    var onScroll = function () { header.classList.toggle("compact", window.scrollY > 40); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.main");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }
})();

/* ---------- scroll reveals ---------- */
(function reveals() {
  var els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); }); return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

/* ---------- breathing circle ----------
   Guided cycle: inhale 4s → hold 4s → exhale 6s → rest 2s.
   Pausable at any time; with prefers-reduced-motion the orb stays
   still and only the phase label/count update. */
(function breathing() {
  var orb = document.getElementById("breathOrb");
  if (!orb) return;
  var phaseEl = document.getElementById("breathPhase");
  var countEl = document.getElementById("breathCount");
  var barEl = document.getElementById("breathBar");
  var startBtn = document.getElementById("breathStart");
  var resetBtn = document.getElementById("breathReset");
  var cycleNote = document.getElementById("breathCycleNote");
  var phases = [
    { name: "Breathe in", secs: 4, from: 0.72, to: 1.08 },
    { name: "Hold", secs: 4, from: 1.08, to: 1.08 },
    { name: "Breathe out", secs: 6, from: 1.08, to: 0.72 },
    { name: "Rest", secs: 2, from: 0.72, to: 0.72 }
  ];
  var running = false, raf = null, phaseIdx = 0, phaseStart = 0, elapsedBefore = 0, rounds = 0;

  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function render(scale, phase, frac, remain) {
    if (!reducedMotion) orb.style.transform = "scale(" + scale.toFixed(3) + ")";
    phaseEl.textContent = phase.name;
    countEl.textContent = Math.ceil(remain) + (Math.ceil(remain) === 1 ? " second" : " seconds");
    if (barEl) barEl.style.width = (frac * 100).toFixed(1) + "%";
    orb.setAttribute("aria-label", "Breathing guide: " + phase.name.toLowerCase() + ", " + Math.ceil(remain) + " seconds remaining");
  }
  function tick(now) {
    if (!running) return;
    var phase = phases[phaseIdx];
    var elapsed = elapsedBefore + (now - phaseStart) / 1000;
    if (elapsed >= phase.secs) {
      phaseIdx = (phaseIdx + 1) % phases.length;
      if (phaseIdx === 0) {
        rounds++;
        if (cycleNote) cycleNote.textContent = rounds === 1
          ? "One full breathing round complete — the cycle visualiser below glows in time with the orb."
          : rounds + " breathing rounds complete — the cycle visualiser below glows in time with the orb.";
      }
      elapsedBefore = 0; phaseStart = now; elapsed = 0; phase = phases[phaseIdx];
    }
    var frac = Math.min(elapsed / phase.secs, 1);
    render(phase.from + (phase.to - phase.from) * ease(frac), phase, frac, phase.secs - elapsed);
    raf = requestAnimationFrame(tick);
  }
  function setRunning(on) {
    running = on;
    document.body.classList.toggle("breathing-on", on);
    startBtn.textContent = on ? "Pause breathing" : (elapsedBefore > 0 || phaseIdx > 0 ? "Resume breathing" : "Start breathing");
    startBtn.setAttribute("aria-pressed", String(on));
    if (on) { phaseStart = performance.now(); raf = requestAnimationFrame(tick); }
    else if (raf) {
      cancelAnimationFrame(raf);
      elapsedBefore += (performance.now() - phaseStart) / 1000;
      countEl.textContent = "Paused — tap resume when you're ready";
    }
  }
  startBtn.addEventListener("click", function () { setRunning(!running); });
  if (resetBtn) resetBtn.addEventListener("click", function () {
    if (running) setRunning(false);
    phaseIdx = 0; elapsedBefore = 0; rounds = 0;
    if (!reducedMotion) orb.style.transform = "scale(0.72)";
    phaseEl.textContent = "Ready when you are";
    countEl.textContent = "4 · 4 · 6 · 2 — in, hold, out, rest";
    if (barEl) barEl.style.width = "0%";
    startBtn.textContent = "Start breathing";
    if (cycleNote) cycleNote.textContent = "Press start and the sleep-cycle visualiser below will glow in time with the orb.";
  });
  if (reducedMotion) {
    countEl.textContent = "Reduced motion is on, so the orb stays still — the phase label and count still guide you.";
  }
})();

/* ---------- sleep-cycle visualiser (illustrative demo) ----------
   Simple illustration only: 90-minute cycles + a 15-minute
   "falling asleep" allowance. Not medical advice. */
(function visualiser() {
  var barsEl = document.getElementById("cycleBars");
  if (!barsEl) return;
  var bedInput = document.getElementById("bedtime");
  var windowSelect = document.getElementById("wakeWindow");
  var resultEl = document.getElementById("wakeResult");
  var detailEl = document.getElementById("wakeDetail");
  var optionsEl = document.getElementById("wakeOptions");
  var axisStart = document.getElementById("axisStart");
  var axisEnd = document.getElementById("axisEnd");
  var selectedCycles = 5; /* default suggestion: 5 cycles */

  function fmt(mins) {
    mins = ((mins % 1440) + 1440) % 1440;
    var h = Math.floor(mins / 60), m = mins % 60;
    var suffix = h >= 12 ? "pm" : "am";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + String(m).padStart(2, "0") + " " + suffix;
  }
  function bedMinutes() {
    var v = (bedInput.value || "22:45").split(":");
    return (parseInt(v[0], 10) || 0) * 60 + (parseInt(v[1], 10) || 0);
  }
  function render() {
    var bed = bedMinutes();
    var asleep = bed + 15; /* demo allowance */
    var windowMins = parseInt(windowSelect.value, 10) || 30;
    /* candidate wake times: end of cycles 4, 5 and 6 */
    var candidates = [4, 5, 6].map(function (c) {
      return { cycles: c, wake: asleep + c * 90, hours: (c * 90) / 60 };
    });
    var chosen = candidates.filter(function (c) { return c.cycles === selectedCycles; })[0] || candidates[1];

    /* bars: one bar per 30 minutes from bedtime to chosen wake,
       height follows a gentle wave, deeper-looking early on */
    var totalMins = 15 + chosen.cycles * 90;
    var barCount = Math.round(totalMins / 30);
    barsEl.innerHTML = "";
    for (var i = 0; i < barCount; i++) {
      var t = i / Math.max(barCount - 1, 1);
      var wave = Math.sin(t * Math.PI * chosen.cycles) * 0.5 + 0.5; /* one swell per cycle */
      var depth = 1 - t * 0.45; /* earlier = deeper-looking */
      var h = 22 + wave * 62 * depth + depth * 26;
      var bar = document.createElement("div");
      bar.className = "cycle-bar" + (wave < 0.35 && t < 0.6 ? " deep" : wave > 0.8 ? " light" : "");
      bar.style.height = Math.min(h, 148) + "px";
      bar.style.animationDelay = reducedMotion ? "0s" : (i * 45) + "ms";
      bar.title = fmt(bed + i * 30);
      barsEl.appendChild(bar);
    }
    axisStart.textContent = fmt(bed) + " · lights out";
    axisEnd.textContent = fmt(chosen.wake) + " · suggested wake";
    resultEl.textContent = fmt(chosen.wake);
    detailEl.textContent = chosen.cycles + " illustrated cycles · about " + chosen.hours.toFixed(1) +
      " hours from falling asleep · gentle wake window " + fmt(chosen.wake - windowMins) + " – " + fmt(chosen.wake) +
      " (demo illustration, not medical advice)";

    optionsEl.innerHTML = "";
    candidates.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip";
      b.setAttribute("aria-pressed", String(c.cycles === selectedCycles));
      b.textContent = c.cycles + " cycles · " + fmt(c.wake);
      b.addEventListener("click", function () { selectedCycles = c.cycles; render(); });
      optionsEl.appendChild(b);
    });
  }
  bedInput.addEventListener("change", render);
  bedInput.addEventListener("input", render);
  windowSelect.addEventListener("change", render);
  render();
})();

/* ---------- waitlist form ---------- */
(function waitlistForm() {
  var form = document.getElementById("waitlistForm");
  if (!form) return;
  function setError(id, msg) {
    var input = document.getElementById(id);
    var err = document.getElementById(id + "Error");
    if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) { err.textContent = msg || ""; err.classList.toggle("show", !!msg); }
    return !msg;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("wlName").value.trim();
    var email = document.getElementById("wlEmail").value.trim();
    var interestEl = form.querySelector('input[name="interest"]:checked');
    var consent = document.getElementById("wlConsent").checked;
    var ok = true;
    ok = setError("wlName", name.length >= 2 ? "" : "Please enter your name (at least 2 characters).") && ok;
    ok = setError("wlEmail", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Please enter a valid email address, e.g. you@example.com.") && ok;
    ok = setError("wlInterest", interestEl ? "" : "Please choose what you're most interested in.") && ok;
    ok = setError("wlConsent", consent ? "" : "Please tick the consent box so we know you're happy to be contacted in this demo.") && ok;
    if (!ok) {
      var firstBad = form.querySelector('[aria-invalid="true"]');
      if (firstBad) firstBad.focus();
      return;
    }
    var entries = loadEntries();
    var dupe = entries.filter(function (en) { return en.email.toLowerCase() === email.toLowerCase(); })[0];
    if (dupe) {
      setError("wlEmail", "That email is already on this browser's local demo waitlist (position #" +
        (entries.indexOf(dupe) + 1) + ", ref " + dupe.ref + "). See the demo dashboard to manage it.");
      document.getElementById("wlEmail").focus();
      return;
    }
    var entry = {
      ref: makeRef(), name: name, email: email,
      interest: interestEl.value, consent: true,
      createdAt: new Date().toISOString()
    };
    entries.push(entry);
    if (!saveEntries(entries)) {
      toast("Sorry — this browser blocked local storage, so the demo entry could not be saved.");
      return;
    }
    window.location.href = "thank-you.html?ref=" + encodeURIComponent(entry.ref);
  });
  ["wlName", "wlEmail", "wlConsent"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", function () { setError(id, ""); });
  });
})();

/* ---------- thank-you page ---------- */
(function thankYou() {
  var box = document.getElementById("confirmBox");
  if (!box) return;
  var entries = loadEntries();
  var ref = new URLSearchParams(window.location.search).get("ref");
  var idx = ref ? entries.findIndex(function (en) { return en.ref === ref; }) : entries.length - 1;
  if (idx < 0 || !entries[idx]) {
    box.innerHTML = '<div class="empty"><h2>No demo entry found</h2>' +
      "<p>This browser has no saved AURA REST waitlist entry yet — entries are stored only in localStorage on this device.</p>" +
      '<p style="margin-top:1.2rem"><a class="btn" href="index.html#waitlist">Join the demo waitlist</a></p></div>';
    return;
  }
  var entry = entries[idx];
  var when = new Date(entry.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  box.innerHTML =
    '<div class="confirm-orb" aria-hidden="true">✓</div>' +
    "<h1 style=\"font-size:clamp(2rem,5vw,3.2rem)\">You're on the list, " + esc(entry.name.split(" ")[0]) + ".</h1>" +
    '<p class="lede" style="margin-left:auto;margin-right:auto">Demo position <strong style="color:var(--action)">#' + (idx + 1) +
    "</strong> — that's your place within <em>this browser's local demo waitlist only</em>, not a global queue. No email has been sent; nothing left this device.</p>" +
    '<div class="stat-row" style="text-align:left">' +
      '<div class="stat"><div class="num">#' + (idx + 1) + '</div><div class="lbl">Demo position in this browser</div></div>' +
      '<div class="stat"><div class="num" style="font-size:1.35rem;padding-top:.55rem"><span class="ref">' + esc(entry.ref) + '</span></div><div class="lbl">Your demo reference</div></div>' +
      '<div class="stat"><div class="num" style="font-size:1.35rem;padding-top:.55rem">' + esc(entry.interest) + '</div><div class="lbl">You\'re most interested in</div></div>' +
    "</div>" +
    '<p class="muted">Saved for <strong style="color:var(--ink)">' + esc(entry.email) + "</strong> on " + esc(when) +
    ' (localStorage key <span class="ref">aura_rest_waitlist</span>).</p>' +
    '<div class="hero-ctas" style="justify-content:center;margin-top:1.6rem">' +
      '<a class="btn" href="dashboard.html">View demo dashboard</a>' +
      '<a class="btn ghost" href="index.html">Back to the landing page</a></div>';
})();

/* ---------- dashboard ---------- */
(function dashboard() {
  var listEl = document.getElementById("dashList");
  if (!listEl) return;
  var statsEl = document.getElementById("dashStats");
  var clearBtn = document.getElementById("clearAll");

  function render() {
    var entries = loadEntries();
    var interests = {};
    entries.forEach(function (en) { interests[en.interest] = (interests[en.interest] || 0) + 1; });
    var topInterest = Object.keys(interests).sort(function (a, b) { return interests[b] - interests[a]; })[0] || "—";
    statsEl.innerHTML =
      '<div class="stat"><div class="num">' + entries.length + '</div><div class="lbl">Entries in this browser (local demo)</div></div>' +
      '<div class="stat"><div class="num" style="font-size:1.5rem;padding-top:.4rem">' + esc(topInterest) + '</div><div class="lbl">Most-chosen interest here</div></div>' +
      '<div class="stat"><div class="num" style="font-size:1.5rem;padding-top:.4rem">localStorage</div><div class="lbl">Storage — nothing is sent anywhere</div></div>';
    clearBtn.disabled = entries.length === 0;
    clearBtn.style.opacity = entries.length === 0 ? ".45" : "1";

    if (!entries.length) {
      listEl.innerHTML = '<div class="empty"><h2>No demo entries yet</h2>' +
        "<p>When someone joins the waitlist on this device, their entry appears here with its local demo position.</p>" +
        '<p style="margin-top:1.2rem"><a class="btn" href="index.html#waitlist">Join the demo waitlist</a></p></div>';
      return;
    }
    var rows = entries.map(function (en, i) {
      var when = new Date(en.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
      return "<tr><td><span class=\"pos-badge\" aria-label=\"Demo position " + (i + 1) + "\">" + (i + 1) + "</span></td>" +
        "<td><strong>" + esc(en.name) + "</strong><br><span class=\"muted small\">" + esc(en.email) + "</span></td>" +
        "<td>" + esc(en.interest) + "</td>" +
        "<td><span class=\"ref\">" + esc(en.ref) + "</span><br><span class=\"muted small\">" + esc(when) + "</span></td>" +
        '<td><button type="button" class="btn danger small" data-delete="' + esc(en.ref) + '" aria-label="Delete entry for ' + esc(en.name) + '">Delete</button></td></tr>';
    }).join("");
    listEl.innerHTML = '<div style="overflow-x:auto"><table><thead><tr>' +
      "<th scope=\"col\">Demo position</th><th scope=\"col\">Name &amp; email</th><th scope=\"col\">Interest</th><th scope=\"col\">Reference &amp; saved</th><th scope=\"col\">Action</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="hint" style="margin-top:.9rem">Positions are simply the order of entries in this browser\'s local demo waitlist — there is no global queue or member count behind this concept page.</p>';
    listEl.querySelectorAll("[data-delete]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var ref = btn.getAttribute("data-delete");
        var remaining = loadEntries().filter(function (en) { return en.ref !== ref; });
        saveEntries(remaining);
        toast("Demo entry deleted. Positions in this browser have been renumbered.");
        render();
      });
    });
  }
  clearBtn.addEventListener("click", function () {
    if (!loadEntries().length) return;
    if (!window.confirm("Clear every demo waitlist entry stored in this browser? This cannot be undone.")) return;
    saveEntries([]);
    toast("All local demo entries cleared.");
    render();
  });
  render();
})();

/* ---------- FAQ: one open at a time ---------- */
(function faq() {
  var items = document.querySelectorAll("details.faq-item");
  items.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();

/* ---------- footer year ---------- */
document.querySelectorAll("[data-year]").forEach(function (el) {
  el.textContent = String(new Date().getFullYear());
});
