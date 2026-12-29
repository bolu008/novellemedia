/* APEX Performance Club — shared app logic (vanilla JS, localStorage demo data) */
"use strict";

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const money = n => "$" + n.toLocaleString("en-US");

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} },
  remove(key) { try { localStorage.removeItem(key); } catch {} }
};
const KEYS = { membership: "apex_membership", bookings: "apex_bookings", enquiries: "apex_enquiries" };

function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.hidden = false;
  clearTimeout(t._timer); t._timer = setTimeout(() => { t.hidden = true; }, 3600);
}
const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Shared chrome ---------- */
$("#year") && ($("#year").textContent = new Date().getFullYear());
const burger = $("#burger"), drawer = $("#drawer");
if (burger && drawer) {
  burger.addEventListener("click", () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
}
const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 }) : null;
$$(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

/* ---------- Data ---------- */
const IMG = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;
const PROGRAMS = [
  { id: "strength-foundations", name: "Strength Foundations", goal: "strength", level: "beginner",
    img: IMG("1605296867304-46d5465a13f1"), alt: "Athlete performing a deadlift",
    blurb: "Master the squat, hinge, press and pull with coached progressions.",
    points: ["3 coached sessions per week", "Technique-first barbell coaching", "Progressive loading plan", "Suitable for complete beginners"] },
  { id: "powerlifting-club", name: "Powerlifting Club", goal: "strength", level: "advanced",
    img: IMG("1517838277536-f5f99be501cd"), alt: "Barbell and plates on a lifting platform",
    blurb: "Competition-style squat, bench and deadlift training with peaking blocks.",
    points: ["Individualised programming", "Weekly max-effort and volume days", "Competition prep and attempt selection", "Video technique review"] },
  { id: "muscle-lab", name: "Muscle Building Lab", goal: "muscle", level: "intermediate",
    img: IMG("1581009146145-b5ef050c2e1e"), alt: "Member training with dumbbells",
    blurb: "Hypertrophy training with structured volume, tempo and nutrition targets.",
    points: ["Push / pull / legs split", "Volume tracking and deloads", "Protein and calorie guidance", "Monthly measurements check-in"] },
  { id: "engine-room", name: "Engine Room Conditioning", goal: "conditioning", level: "intermediate",
    img: IMG("1541534741688-6078c6bfb5c5"), alt: "Athlete training with battle ropes",
    blurb: "Intervals, sleds, bikes and ropes to build a serious engine.",
    points: ["Heart-rate zoned intervals", "Sled, bike, rower and ski erg work", "Team-based Saturday sessions", "Scaled options every workout"] },
  { id: "hybrid-athlete", name: "Hybrid Athlete", goal: "conditioning", level: "advanced",
    img: IMG("1518611012118-696072aa579a"), alt: "Athletes in a high-intensity group session",
    blurb: "Strength and endurance combined for race-day style fitness events.",
    points: ["Run + station race simulations", "Strength maintenance blocks", "Pacing and transition practice", "Event taper planning"] },
  { id: "boxing", name: "Boxing Conditioning", goal: "conditioning", level: "all-levels",
    img: IMG("1549719386-74dfcbf7dbed"), alt: "Boxer training with gloves in the ring",
    blurb: "Footwork, pad rounds and conditioning — no sparring required.",
    points: ["Technique and footwork drills", "Pad and heavy-bag rounds", "Gloves provided for first sessions", "All fitness levels welcome"] },
  { id: "run-strong", name: "Run Strong", goal: "endurance", level: "beginner",
    img: IMG("1552674605-db6ffd4facb5"), alt: "Runner training outdoors at sunrise",
    blurb: "Build from first 5K to confident 10K with strength support work.",
    points: ["Two coached runs per week", "Runner-specific strength sessions", "Pacing and cadence coaching", "Race-day preparation"] },
  { id: "mobility", name: "Mobility & Recovery", goal: "mobility", level: "all-levels",
    img: IMG("1552196563-55cd4e45efb3"), alt: "Member in a guided stretching session",
    blurb: "Joint health, breathwork and guided stretching to recover properly.",
    points: ["Hip, spine and shoulder focus", "Breathwork and down-regulation", "Ideal on rest days", "No experience needed"] }
];

const COACHES = [
  { id: "marcus", name: "Marcus D.", role: "Head of Strength", specialty: "strength",
    img: IMG("1574680096145-d05b474e2155"), alt: "Strength coach spotting a member",
    bio: "Barbell coach specialising in squat, bench and deadlift technique and long-term strength programming." },
  { id: "leah", name: "Leah R.", role: "Boxing & Conditioning", specialty: "conditioning",
    img: IMG("1571731956672-f2b94d7dd0cb"), alt: "Boxing coach preparing for training",
    bio: "Former amateur boxer coaching footwork, pad work and fight-fitness conditioning for all levels." },
  { id: "sofia", name: "Sofia M.", role: "Muscle Building", specialty: "muscle",
    img: IMG("1581009146145-b5ef050c2e1e"), alt: "Coach demonstrating a dumbbell exercise",
    bio: "Hypertrophy specialist focused on structured volume, exercise selection and sustainable nutrition habits." },
  { id: "ana", name: "Ana P.", role: "Mobility & Recovery", specialty: "mobility",
    img: IMG("1544367567-0f2fcb009e0b"), alt: "Mobility coach in a stretching pose",
    bio: "Movement coach helping members move better, manage stiffness and recover between hard sessions." },
  { id: "james", name: "James K.", role: "Endurance & Run", specialty: "endurance",
    img: IMG("1552674605-db6ffd4facb5"), alt: "Endurance coach running outdoors",
    bio: "Distance runner and strength coach building durable, faster runners from 5K to marathon." },
  { id: "david", name: "David O.", role: "Strength & Muscle", specialty: "strength",
    img: IMG("1599058917212-d750089bc07e"), alt: "Coach preparing a barbell for training",
    bio: "Strength and physique coach known for clear programming and honest, consistent progress tracking." }
];

const PLANS = [
  { id: "starter", name: "Starter", monthly: 39, blurb: "For training two to three times a week.",
    features: ["Open gym access", "2 classes per week", "Locker room & showers", "APEX app access"] },
  { id: "pro", name: "Pro", monthly: 69, featured: true, blurb: "Unlimited classes and monthly check-ins.",
    features: ["Open gym access", "Unlimited classes", "Monthly progress check-in", "1 guest pass / month", "1-month freeze / year"] },
  { id: "elite", name: "Elite", monthly: 119, blurb: "Coaching, nutrition and priority booking.",
    features: ["Everything in Pro", "2 PT sessions / month", "Nutrition guidance", "2 guest passes / month", "Priority class booking"] }
];
const planPrice = (plan, billing) => billing === "annual" ? plan.monthly * 10 : plan.monthly;

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const CLASSES = [
  ["Monday", "6:00am", "Strength Foundations", "strength", "Marcus D.", "Studio A", 16, 11],
  ["Monday", "12:15pm", "Engine Room Conditioning", "conditioning", "Leah R.", "Turf Zone", 20, 14],
  ["Monday", "5:30pm", "Muscle Building Lab", "strength", "Sofia M.", "Studio A", 16, 15],
  ["Monday", "7:00pm", "Mobility & Recovery", "mobility", "Ana P.", "Studio B", 18, 9],
  ["Tuesday", "6:00am", "Run Strong", "endurance", "James K.", "Track Meet Point", 24, 13],
  ["Tuesday", "5:30pm", "Boxing Conditioning", "boxing", "Leah R.", "Boxing Zone", 18, 17],
  ["Tuesday", "7:00pm", "Powerlifting Club", "strength", "Marcus D.", "Platforms", 12, 10],
  ["Wednesday", "6:00am", "Strength Foundations", "strength", "David O.", "Studio A", 16, 12],
  ["Wednesday", "12:15pm", "Mobility & Recovery", "mobility", "Ana P.", "Studio B", 18, 7],
  ["Wednesday", "5:30pm", "Engine Room Conditioning", "conditioning", "Leah R.", "Turf Zone", 20, 18],
  ["Wednesday", "7:00pm", "Hybrid Athlete", "conditioning", "James K.", "Turf Zone", 16, 16],
  ["Thursday", "6:00am", "Muscle Building Lab", "strength", "Sofia M.", "Studio A", 16, 10],
  ["Thursday", "5:30pm", "Strength Foundations", "strength", "Marcus D.", "Studio A", 16, 13],
  ["Thursday", "7:00pm", "Boxing Conditioning", "boxing", "Leah R.", "Boxing Zone", 18, 12],
  ["Friday", "6:00am", "Engine Room Conditioning", "conditioning", "David O.", "Turf Zone", 20, 15],
  ["Friday", "12:15pm", "Strength Foundations", "strength", "Sofia M.", "Studio A", 16, 9],
  ["Friday", "5:30pm", "Powerlifting Club", "strength", "Marcus D.", "Platforms", 12, 11],
  ["Saturday", "8:00am", "Hybrid Athlete", "conditioning", "James K.", "Turf Zone", 20, 14],
  ["Saturday", "9:30am", "Mobility & Recovery", "mobility", "Ana P.", "Studio B", 18, 11],
  ["Saturday", "11:00am", "Boxing Conditioning", "boxing", "Leah R.", "Boxing Zone", 18, 8],
  ["Sunday", "9:00am", "Run Strong", "endurance", "James K.", "Track Meet Point", 24, 16],
  ["Sunday", "10:30am", "Strength Foundations", "strength", "David O.", "Studio A", 16, 8],
  ["Sunday", "4:00pm", "Mobility & Recovery", "mobility", "Ana P.", "Studio B", 18, 6]
].map((c, i) => ({ id: "class-" + i, day: c[0], time: c[1], name: c[2], type: c[3],
                   coach: c[4], room: c[5], capacity: c[6], taken: c[7] }));

/* ---------- Home mini BMI ---------- */
const miniBmi = $("#miniBmi");
if (miniBmi) miniBmi.addEventListener("submit", e => {
  e.preventDefault();
  const h = parseFloat($("#miniHeight").value), w = parseFloat($("#miniWeight").value);
  const out = $("#miniBmiResult");
  if (!(h >= 100 && h <= 250) || !(w >= 30 && w <= 300)) {
    out.textContent = "Please enter a height between 100–250 cm and weight between 30–300 kg."; return;
  }
  const bmi = w / Math.pow(h / 100, 2);
  out.innerHTML = `Your BMI is <span class="big">${bmi.toFixed(1)}</span>${bmiCategory(bmi)} — see the full toolkit for calories and training numbers.`;
});
function bmiCategory(bmi) {
  if (bmi < 18.5) return "Below the typical healthy range";
  if (bmi < 25) return "Within the typical healthy range";
  if (bmi < 30) return "Above the typical healthy range";
  return "Well above the typical healthy range";
}

/* ---------- Programs ---------- */
const programGrid = $("#programGrid");
if (programGrid) {
  const search = $("#programSearch"), goal = $("#programGoal"), level = $("#programLevel");
  const modal = $("#programModal");
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const list = PROGRAMS.filter(p =>
      (goal.value === "all" || p.goal === goal.value) &&
      (level.value === "all" || p.level === level.value) &&
      (!q || (p.name + " " + p.blurb).toLowerCase().includes(q)));
    $("#programCount").textContent = `Showing ${list.length} of ${PROGRAMS.length} programs`;
    $("#programEmpty").hidden = list.length > 0;
    programGrid.innerHTML = list.map(p => `
      <article class="card">
        <img src="${p.img}" alt="${esc(p.alt)}" loading="lazy">
        <div class="card-body">
          <p class="tag">${esc(p.goal)} · ${esc(p.level.replace("-", " "))}</p>
          <h3>${esc(p.name)}</h3><p>${esc(p.blurb)}</p>
          <div class="card-actions">
            <button class="btn btn-dark btn-sm" type="button" data-program="${p.id}">Details</button>
            <a class="btn btn-outline-dark btn-sm" href="schedule.html">Book a class</a>
          </div>
        </div>
      </article>`).join("");
    $$("[data-program]", programGrid).forEach(b => b.addEventListener("click", () => openProgram(b.dataset.program)));
  };
  const openProgram = id => {
    const p = PROGRAMS.find(x => x.id === id); if (!p) return;
    $("#modalImg").src = p.img; $("#modalImg").alt = p.alt;
    $("#modalTag").textContent = `${p.goal} · ${p.level.replace("-", " ")}`;
    $("#modalTitle").textContent = p.name;
    $("#modalDesc").textContent = p.blurb;
    $("#modalPoints").innerHTML = p.points.map(x => `<li>${esc(x)}</li>`).join("");
    modal.hidden = false; $("#modalClose").focus();
  };
  const closeModal = () => { modal.hidden = true; };
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  [search, goal, level].forEach(el => el.addEventListener("input", render));
  $("#programReset").addEventListener("click", () => {
    search.value = ""; goal.value = "all"; level.value = "all"; render();
  });
  render();
}

/* ---------- Coaches ---------- */
const coachGrid = $("#coachGrid");
if (coachGrid) {
  const render = spec => {
    const list = COACHES.filter(c => spec === "all" || c.specialty === spec);
    coachGrid.innerHTML = list.map(c => `
      <article class="card">
        <img src="${c.img}" alt="${esc(c.alt)}" loading="lazy">
        <div class="card-body">
          <p class="tag">${esc(c.role)}</p><h3>${esc(c.name)}</h3><p>${esc(c.bio)}</p>
          <div class="card-actions">
            <a class="btn btn-dark btn-sm" href="join.html?coach=${c.id}">Book a session</a>
            <a class="btn btn-outline-dark btn-sm" href="schedule.html">See classes</a>
          </div>
        </div>
      </article>`).join("");
  };
  $$("[data-specialty]").forEach(chip => chip.addEventListener("click", () => {
    $$("[data-specialty]").forEach(c => c.classList.remove("active"));
    chip.classList.add("active"); render(chip.dataset.specialty);
  }));
  render("all");
}

/* ---------- Schedule & booking ---------- */
const scheduleList = $("#scheduleList");
if (scheduleList) {
  let activeDay = "All";
  const dayChips = $("#dayChips");
  dayChips.innerHTML = ["All", ...DAYS].map(d =>
    `<button class="chip${d === "All" ? " active" : ""}" type="button" data-day="${d}">${d === "All" ? "All week" : d.slice(0, 3)}</button>`).join("");
  const bookings = () => store.get(KEYS.bookings, []);
  const spotsLeft = c => c.capacity - c.taken - bookings().filter(b => b.classId === c.id).length;
  const isBooked = c => bookings().some(b => b.classId === c.id);
  const modal = $("#bookingModal");
  let pendingClass = null;

  const renderMine = () => {
    const mine = bookings();
    $("#myBookings").innerHTML = mine.length ? `<div class="schedule-list">${mine.map(b => `
      <div class="class-row">
        <span class="class-time">${esc(b.time)}</span>
        <div class="class-info"><strong>${esc(b.name)}</strong>
        <p>${esc(b.day)} · ${esc(b.coach)} · ${esc(b.room)} · booked for ${esc(b.memberName)}</p></div>
        <span class="booked-badge">Booked</span>
        <button class="btn btn-outline-dark btn-sm" type="button" data-cancel="${b.id}">Cancel booking</button>
      </div>`).join("")}</div>`
      : `<p class="empty">No classes booked yet. Pick a session above and reserve your spot.</p>`;
    $$("[data-cancel]").forEach(btn => btn.addEventListener("click", () => {
      store.set(KEYS.bookings, bookings().filter(b => b.id !== btn.dataset.cancel));
      toast("Booking cancelled."); render(); renderMine();
    }));
  };

  const render = () => {
    const type = $("#classType").value;
    const list = CLASSES.filter(c =>
      (activeDay === "All" || c.day === activeDay) && (type === "all" || c.type === type));
    $("#scheduleCount").textContent = `Showing ${list.length} classes`;
    scheduleList.innerHTML = list.length ? list.map(c => {
      const left = spotsLeft(c), booked = isBooked(c);
      return `<div class="class-row">
        <span class="class-time">${esc(c.time)}</span>
        <div class="class-info"><strong>${esc(c.name)}</strong>
        <p>${esc(c.day)} · ${esc(c.coach)} · ${esc(c.room)}</p></div>
        <span class="spots ${left <= 0 ? "full" : left <= 3 ? "low" : ""}">${left <= 0 ? "Class full" : left + " spots left"}</span>
        ${booked ? `<span class="booked-badge">Booked ✓</span>`
                 : `<button class="btn ${left <= 0 ? "btn-outline-dark" : "btn-dark"} btn-sm" type="button" data-book="${c.id}" ${left <= 0 ? "disabled" : ""}>${left <= 0 ? "Full" : "Book class"}</button>`}
      </div>`;
    }).join("") : `<p class="empty">No classes match that filter.</p>`;
    $$("[data-book]", scheduleList).forEach(btn => btn.addEventListener("click", () => {
      pendingClass = CLASSES.find(c => c.id === btn.dataset.book);
      $("#bookingTitle").textContent = pendingClass.name;
      $("#bookingMeta").textContent = `${pendingClass.day} at ${pendingClass.time} · ${pendingClass.coach} · ${pendingClass.room}`;
      const member = store.get(KEYS.membership, null);
      if (member) { $("#bookingName").value = member.name || ""; $("#bookingEmail").value = member.email || ""; }
      $("#bookingError").textContent = "";
      modal.hidden = false; $("#bookingName").focus();
    }));
  };

  $$("[data-day]", dayChips).forEach(chip => chip.addEventListener("click", () => {
    $$("[data-day]", dayChips).forEach(c => c.classList.remove("active"));
    chip.classList.add("active"); activeDay = chip.dataset.day; render();
  }));
  $("#classType").addEventListener("change", render);
  $("#bookingClose").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", e => { if (e.target === modal) modal.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) modal.hidden = true; });

  $("#bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#bookingName").value.trim(), email = $("#bookingEmail").value.trim();
    if (name.length < 2) { $("#bookingError").textContent = "Please enter your full name."; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $("#bookingError").textContent = "Please enter a valid email address."; return; }
    if (!pendingClass || spotsLeft(pendingClass) <= 0) { $("#bookingError").textContent = "Sorry, this class just filled up."; return; }
    const all = bookings();
    all.push({ id: "bk-" + Date.now(), classId: pendingClass.id, name: pendingClass.name,
      day: pendingClass.day, time: pendingClass.time, coach: pendingClass.coach,
      room: pendingClass.room, memberName: name, email, bookedAt: new Date().toISOString() });
    store.set(KEYS.bookings, all);
    modal.hidden = true;
    toast(`Booked: ${pendingClass.name} on ${pendingClass.day} at ${pendingClass.time}.`);
    render(); renderMine();
  });
  render(); renderMine();
}

/* ---------- Membership plans ---------- */
const planGrid = $("#planGrid");
if (planGrid) {
  let billing = "monthly";
  const render = () => {
    planGrid.innerHTML = PLANS.map(p => {
      const total = planPrice(p, billing);
      const perMonth = billing === "annual" ? Math.round(total / 12) : p.monthly;
      return `<article class="price-card${p.featured ? " featured" : ""}">
        ${p.featured ? `<p class="badge">Most popular</p>` : ""}
        <h3>${p.name}</h3><p class="${p.featured ? "muted-light" : "muted"}">${p.blurb}</p>
        <p class="price">$${perMonth}<span>/month</span></p>
        <p class="billing-note">${billing === "annual"
          ? `${money(total)} billed annually (2 months free)`
          : "Billed monthly · cancel with 30 days' notice"}</p>
        <ul>${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        <a class="btn ${p.featured ? "btn-lime" : "btn-outline-dark"}" href="join.html?plan=${p.id}&billing=${billing}">Choose ${p.name}</a>
      </article>`;
    }).join("");
  };
  $$("[data-billing]").forEach(chip => chip.addEventListener("click", () => {
    $$("[data-billing]").forEach(c => c.classList.remove("active"));
    chip.classList.add("active"); billing = chip.dataset.billing; render();
  }));
  render();
}

/* ---------- Tools ---------- */
const bmiForm = $("#bmiForm");
if (bmiForm) {
  const units = $("#bmiUnits");
  units.addEventListener("change", () => {
    const imp = units.value === "imperial";
    $("#bmiHeightLabel").textContent = imp ? "Height (inches)" : "Height (cm)";
    $("#bmiWeightLabel").textContent = imp ? "Weight (lb)" : "Weight (kg)";
  });
  bmiForm.addEventListener("submit", e => {
    e.preventDefault();
    let h = parseFloat($("#bmiHeight").value), w = parseFloat($("#bmiWeight").value);
    const out = $("#bmiResult");
    if (!(h > 0) || !(w > 0)) { out.textContent = "Please enter your height and weight."; return; }
    if (units.value === "imperial") { h *= 2.54; w *= 0.453592; }
    if (h < 100 || h > 250 || w < 30 || w > 300) { out.textContent = "Those values look out of range — please check them."; return; }
    const bmi = w / Math.pow(h / 100, 2);
    const lo = 18.5 * Math.pow(h / 100, 2), hi = 24.9 * Math.pow(h / 100, 2);
    out.innerHTML = `Your BMI is <span class="big">${bmi.toFixed(1)}</span>${bmiCategory(bmi)}.<br>
      Typical healthy weight range for your height: ${lo.toFixed(0)}–${hi.toFixed(0)} kg.`;
  });
}
const tdeeForm = $("#tdeeForm");
if (tdeeForm) tdeeForm.addEventListener("submit", e => {
  e.preventDefault();
  const sex = $("#tdeeSex").value, age = parseFloat($("#tdeeAge").value),
        h = parseFloat($("#tdeeHeight").value), w = parseFloat($("#tdeeWeight").value),
        act = parseFloat($("#tdeeActivity").value), out = $("#tdeeResult");
  if (!(age >= 14 && age <= 100) || !(h >= 100 && h <= 250) || !(w >= 30 && w <= 300)) {
    out.textContent = "Please check your age, height and weight values."; return;
  }
  const bmr = 10 * w + 6.25 * h - 5 * age + (sex === "male" ? 5 : -161);
  const tdee = Math.round(bmr * act);
  out.innerHTML = `Estimated maintenance: <span class="big">${tdee.toLocaleString()} kcal/day</span>
    BMR ≈ ${Math.round(bmr).toLocaleString()} kcal · Gentle fat loss ≈ ${(tdee - 400).toLocaleString()} kcal ·
    Muscle gain ≈ ${(tdee + 300).toLocaleString()} kcal.`;
});
const ormForm = $("#ormForm");
if (ormForm) ormForm.addEventListener("submit", e => {
  e.preventDefault();
  const w = parseFloat($("#ormWeight").value), reps = parseInt($("#ormReps").value, 10);
  const out = $("#ormResult");
  if (!(w > 0 && w <= 500) || !(reps >= 1 && reps <= 20)) {
    out.textContent = "Enter a weight up to 500 kg and 1–20 reps."; return;
  }
  const orm = reps === 1 ? w : w * (1 + reps / 30);
  const rows = [95, 90, 85, 80, 75, 70, 65, 60].map(p =>
    `<tr><td>${p}%</td><td>${(orm * p / 100).toFixed(1)} kg</td></tr>`).join("");
  out.innerHTML = `Estimated 1RM: <span class="big">${orm.toFixed(1)} kg</span>
    <table class="orm-table"><thead><tr><th>Intensity</th><th>Load</th></tr></thead><tbody>${rows}</tbody></table>`;
});

/* ---------- Join flow ---------- */
const joinForm = $("#joinForm");
if (joinForm) {
  const params = new URLSearchParams(location.search);
  let billing = params.get("billing") === "annual" ? "annual" : "monthly";
  let selectedPlan = PLANS.some(p => p.id === params.get("plan")) ? params.get("plan") : "pro";
  const coachSelect = $("#joinCoach");
  COACHES.forEach(c => {
    const o = document.createElement("option");
    o.value = c.name; o.textContent = `${c.name} — ${c.role}`;
    if (params.get("coach") === c.id) o.selected = true;
    coachSelect.appendChild(o);
  });
  $("#joinStart").min = new Date().toISOString().slice(0, 10);

  const renderPlans = () => {
    $("#joinPlans").innerHTML = PLANS.map(p => `
      <label class="plan-option${p.id === selectedPlan ? " selected" : ""}">
        <input type="radio" name="plan" value="${p.id}" ${p.id === selectedPlan ? "checked" : ""}>
        <span><strong>${p.name}</strong><small>${p.blurb}</small></span>
        <span class="plan-price">${money(planPrice(p, billing))}<small>${billing === "annual" ? " / year" : " / month"}</small></span>
      </label>`).join("");
    $$('input[name="plan"]').forEach(r => r.addEventListener("change", () => {
      selectedPlan = r.value; renderPlans();
    }));
    $$("[data-join-billing]").forEach(chip =>
      chip.classList.toggle("active", chip.dataset.joinBilling === billing));
  };
  $$("[data-join-billing]").forEach(chip => chip.addEventListener("click", () => {
    billing = chip.dataset.joinBilling; renderPlans();
  }));

  const showStep = n => {
    $$(".join-panel").forEach(p => { p.hidden = Number(p.dataset.step) !== n; });
    $$("#joinSteps li").forEach((li, i) => {
      li.classList.toggle("active", i === n - 1);
      li.classList.toggle("done", i < n - 1);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const error = (step, msg) => { $(`[data-error="${step}"]`).textContent = msg; };
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const validate = step => {
    if (step === 2) {
      if ($("#joinName").value.trim().length < 2) return error(2, "Please enter your full name."), false;
      if (!validEmail($("#joinEmail").value.trim())) return error(2, "Please enter a valid email address."), false;
      if ($("#joinPhone").value.replace(/\D/g, "").length < 7) return error(2, "Please enter a valid phone number."), false;
    }
    if (step === 3) {
      if (!$("#joinGoal").value) return error(3, "Please select your main goal."), false;
      if (!$("#joinExperience").value) return error(3, "Please select your experience level."), false;
      if (!$("#joinSessions").value) return error(3, "Please select sessions per week."), false;
      if (!$("#joinStart").value) return error(3, "Please choose a start date."), false;
    }
    error(step, ""); return true;
  };
  const renderReview = () => {
    const plan = PLANS.find(p => p.id === selectedPlan);
    const rows = [
      ["Plan", `${plan.name} — ${money(planPrice(plan, billing))} ${billing === "annual" ? "per year" : "per month"}`],
      ["Name", $("#joinName").value.trim()],
      ["Email", $("#joinEmail").value.trim()],
      ["Phone", $("#joinPhone").value.trim()],
      ["Preferred coach", coachSelect.value || "No preference"],
      ["Goal", $("#joinGoal").value],
      ["Experience", $("#joinExperience").value],
      ["Sessions / week", $("#joinSessions").value],
      ["Start date", $("#joinStart").value],
      ["Notes", $("#joinNotes").value.trim() || "—"]
    ];
    $("#joinReview").innerHTML =
      `<dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
       <p class="fine" style="margin-top:14px">Demo checkout: confirming saves your membership in this browser only. No payment is collected.</p>`;
  };
  $$("[data-next]").forEach(btn => btn.addEventListener("click", () => {
    const target = Number(btn.dataset.next);
    if (!validate(target - 1)) return;
    if (target === 4) renderReview();
    showStep(target);
  }));
  $$("[data-back]").forEach(btn => btn.addEventListener("click", () => showStep(Number(btn.dataset.back))));

  joinForm.addEventListener("submit", e => {
    e.preventDefault();
    if (!$("#joinAgree").checked) { error(4, "Please tick the box to confirm you understand this is a demo checkout."); return; }
    const plan = PLANS.find(p => p.id === selectedPlan);
    const ref = "APEX-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const member = {
      ref, plan: plan.name, planId: plan.id, billing,
      price: planPrice(plan, billing),
      name: $("#joinName").value.trim(), email: $("#joinEmail").value.trim(),
      phone: $("#joinPhone").value.trim(), coach: coachSelect.value || "No preference",
      goal: $("#joinGoal").value, experience: $("#joinExperience").value,
      sessions: $("#joinSessions").value, startDate: $("#joinStart").value,
      notes: $("#joinNotes").value.trim(), joinedAt: new Date().toISOString()
    };
    store.set(KEYS.membership, member);
    joinForm.hidden = true; $("#joinSteps").hidden = true;
    const success = $("#joinSuccess");
    $("#joinSuccessText").innerHTML =
      `Welcome, ${esc(member.name.split(" ")[0])}. Your <strong>${esc(plan.name)}</strong> membership
       (${billing}, ${money(member.price)}) starts ${esc(member.startDate)}.<br>
       Member reference<br><span class="ref">${ref}</span>`;
    success.hidden = false;
    toast("Membership confirmed — welcome to APEX.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  renderPlans();
}

/* ---------- Contact ---------- */
const contactForm = $("#contactForm");
if (contactForm) contactForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#contactName").value.trim(), email = $("#contactEmail").value.trim(),
        topic = $("#contactTopic").value, message = $("#contactMessage").value.trim();
  const err = $("#contactError"), out = $("#contactResult");
  if (name.length < 2) { err.textContent = "Please enter your name."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "Please enter a valid email address."; return; }
  if (!topic) { err.textContent = "Please select a topic."; return; }
  if (message.length < 10) { err.textContent = "Please write a message of at least 10 characters."; return; }
  err.textContent = "";
  const all = store.get(KEYS.enquiries, []);
  all.push({ id: "enq-" + Date.now(), name, email, topic, message, sentAt: new Date().toISOString() });
  store.set(KEYS.enquiries, all);
  contactForm.reset();
  out.textContent = `Thanks, ${name.split(" ")[0]} — your ${topic.toLowerCase()} enquiry has been saved. We reply within one business day.`;
  toast("Enquiry sent.");
});

/* ---------- Dashboard ---------- */
const dashMembership = $("#dashMembership");
if (dashMembership) {
  const render = () => {
    const member = store.get(KEYS.membership, null);
    const bookings = store.get(KEYS.bookings, []);
    const enquiries = store.get(KEYS.enquiries, []);
    $("#dashPlan").textContent = member ? member.plan : "No plan yet";
    $("#dashPlanMeta").textContent = member
      ? `${member.billing} · ${money(member.price)} · ref ${member.ref}` : "Join to activate your membership";
    $("#dashBookingCount").textContent = bookings.length;
    $("#dashEnquiryCount").textContent = enquiries.length;

    dashMembership.innerHTML = member ? `<div class="dash-card"><div class="review-box" style="margin:0"><dl>
      ${[["Member", member.name], ["Reference", member.ref],
         ["Plan", `${member.plan} (${member.billing}) — ${money(member.price)}`],
         ["Goal", member.goal], ["Experience", member.experience],
         ["Sessions / week", member.sessions], ["Preferred coach", member.coach],
         ["Start date", member.startDate], ["Email", member.email]]
        .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}
      </dl></div></div>`
      : `<p class="empty">No membership saved yet.<br><br><a class="btn btn-lime" href="join.html">Join APEX</a></p>`;

    $("#dashBookings").innerHTML = bookings.length
      ? `<div class="schedule-list">${bookings.map(b => `
        <div class="class-row"><span class="class-time">${esc(b.time)}</span>
          <div class="class-info"><strong>${esc(b.name)}</strong>
          <p>${esc(b.day)} · ${esc(b.coach)} · ${esc(b.room)} · booked for ${esc(b.memberName)}</p></div>
          <span class="booked-badge">Booked</span>
          <button class="btn btn-outline-dark btn-sm" type="button" data-dash-cancel="${b.id}">Cancel</button>
        </div>`).join("")}</div>`
      : `<p class="empty">No class bookings yet.<br><br><a class="btn btn-dark" href="schedule.html">Browse the schedule</a></p>`;
    $$("[data-dash-cancel]").forEach(btn => btn.addEventListener("click", () => {
      store.set(KEYS.bookings, store.get(KEYS.bookings, []).filter(b => b.id !== btn.dataset.dashCancel));
      toast("Booking cancelled."); render();
    }));

    $("#dashEnquiries").innerHTML = enquiries.length
      ? `<div class="schedule-list">${enquiries.slice().reverse().map(en => `
        <div class="class-row"><div class="class-info"><strong>${esc(en.topic)}</strong>
          <p>${esc(en.message)}</p><p>${esc(en.name)} · ${esc(en.email)} · ${new Date(en.sentAt).toLocaleDateString()}</p></div>
        </div>`).join("")}</div>`
      : `<p class="empty">No enquiries sent yet.<br><br><a class="btn btn-outline-dark" href="contact.html">Contact the team</a></p>`;
  };
  $("#clearData").addEventListener("click", () => {
    Object.values(KEYS).forEach(k => store.remove(k));
    toast("Demo data cleared."); render();
  });
  render();
}
