/* ASTRAEUM — Observatory & Planetarium (portfolio concept, demo data)
   All state persists only in the visitor's browser via localStorage. */
(function (global) {
  "use strict";

  var IMG = {
    galaxy: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1600&auto=format&fit=crop",
    milkyway: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=1600&auto=format&fit=crop",
    stars: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?q=80&w=1600&auto=format&fit=crop",
    observer: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=1600&auto=format&fit=crop",
    nebula: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?q=80&w=1600&auto=format&fit=crop",
    alpine: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop",
    ridge: "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?q=80&w=1600&auto=format&fit=crop",
    deepfield: "https://images.unsplash.com/photo-1447433589675-4aaa569f3e05?q=80&w=1600&auto=format&fit=crop",
    moon: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?q=80&w=1600&auto=format&fit=crop",
    earthrender: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=1600&auto=format&fit=crop",
    planetrender: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=1600&auto=format&fit=crop",
    moon2: "https://images.unsplash.com/photo-1537420327992-d6e192287183?q=80&w=1600&auto=format&fit=crop",
  };

  /* ---------- demo dataset: planets (approximate public figures, labelled demo) ---------- */
  var PLANETS = [
    { id:"mercury", name:"Mercury", epithet:"The Swift Messenger", color:"#b8a88f", orbit:9,  distance:"57.9M km", diameter:"4,879 km", moons:"0", day:"59 Earth days", year:"88 Earth days", temp:"167°C avg", gravity:"3.7 m/s²", img:IMG.deepfield,
      blurb:"A cratered iron world racing around the Sun, swinging between furnace days and frozen nights.",
      facts:["A year on Mercury lasts 88 days, yet a single solar day stretches to 176 Earth days.","Its oversized iron core makes up roughly 85% of the planet's radius.","Water ice hides in permanently shadowed polar craters despite the heat."] },
    { id:"venus", name:"Venus", epithet:"The Veiled Morning Star", color:"#e3c07f", orbit:15, distance:"108.2M km", diameter:"12,104 km", moons:"0", day:"243 Earth days", year:"225 Earth days", temp:"464°C avg", gravity:"8.9 m/s²", img:IMG.galaxy,
      blurb:"Earth's estranged twin, wrapped in acid cloud and the fiercest greenhouse in the solar system.",
      facts:["Venus spins backwards, and so slowly that its day outlasts its year.","Surface pressure is about 92 times Earth's — like standing 900m under the sea.","It is the brightest planet in our sky, outshining everything but the Sun and Moon."] },
    { id:"earth", name:"Earth", epithet:"The Pale Blue Dot", color:"#5ea8e6", orbit:21, distance:"149.6M km", diameter:"12,742 km", moons:"1", day:"23.9 hours", year:"365.25 days", temp:"15°C avg", gravity:"9.8 m/s²", img:IMG.planetrender,
      blurb:"The only known world with liquid-water oceans, breathable air and someone to look up and wonder.",
      facts:["Earth is the densest planet in the solar system.","About 71% of the surface is covered by ocean.","Our Moon is drifting away at roughly 3.8 cm per year."] },
    { id:"mars", name:"Mars", epithet:"The Red Wanderer", color:"#e07a4e", orbit:27, distance:"227.9M km", diameter:"6,779 km", moons:"2", day:"24.6 hours", year:"687 Earth days", temp:"−63°C avg", gravity:"3.7 m/s²", img:IMG.earthrender,
      blurb:"A cold desert of rust-red dust, ancient riverbeds and the tallest volcano known anywhere.",
      facts:["Olympus Mons rises about two and a half times the height of Everest.","Sunsets on Mars glow blue around the Sun.","Its two moons, Phobos and Deimos, are likely captured asteroids."] },
    { id:"jupiter", name:"Jupiter", epithet:"The Giant Shepherd", color:"#d9b48a", orbit:34, distance:"778.5M km", diameter:"139,820 km", moons:"95 known", day:"9.9 hours", year:"11.9 Earth years", temp:"−108°C avg", gravity:"24.8 m/s²", img:IMG.nebula,
      blurb:"More massive than every other planet combined, crowned by a storm wider than Earth itself.",
      facts:["The Great Red Spot has raged for at least 190 years.","Jupiter's gravity shepherds asteroids and comets across the outer system.","Its moon Europa likely hides a global ocean beneath an ice shell."] },
    { id:"saturn", name:"Saturn", epithet:"The Ringed Jewel", color:"#e8d29a", orbit:41, distance:"1.43B km", diameter:"116,460 km", moons:"146 known", day:"10.7 hours", year:"29.4 Earth years", temp:"−139°C avg", gravity:"10.4 m/s²", img:IMG.observer,
      blurb:"A pale-gold giant girdled by rings of ancient ice, wide enough to span most of the way to the Moon.",
      facts:["Saturn is so light for its size it would float in a large enough ocean.","The rings are mostly water ice, some pieces as small as grains of sand.","Its moon Enceladus sprays salty ocean water into space from south-pole geysers."] },
    { id:"uranus", name:"Uranus", epithet:"The Sideways World", color:"#8fd8dd", orbit:47, distance:"2.87B km", diameter:"50,724 km", moons:"28 known", day:"17.2 hours", year:"84 Earth years", temp:"−197°C avg", gravity:"8.9 m/s²", img:IMG.stars,
      blurb:"An ice giant knocked onto its side, rolling around the Sun with its rings standing vertical.",
      facts:["Uranus rotates at a 98° tilt — it essentially rolls along its orbit.","Methane in its atmosphere gives it a serene cyan glow.","It was the first planet found with a telescope, in 1781."] },
    { id:"neptune", name:"Neptune", epithet:"The Deep Blue Frontier", color:"#6d8fe8", orbit:53, distance:"4.50B km", diameter:"49,244 km", moons:"16 known", day:"16.1 hours", year:"164.8 Earth years", temp:"−201°C avg", gravity:"11.2 m/s²", img:IMG.moon,
      blurb:"The most distant planet: a deep-blue world of supersonic winds found by mathematics before telescopes.",
      facts:["Neptune's winds reach 2,100 km/h — the fastest in the solar system.","It was located by calculation in 1846 before it was ever seen.","It has completed just one full orbit since its discovery."] }
  ];

  /* ---------- demo dataset: constellations (stylised chart positions) ---------- */
  var CONSTELLATIONS = [
    { id:"orion", name:"Orion", latin:"Orion · The Hunter", best:"January evenings", brightest:"Rigel (β Orionis)", stars:7, hemisphere:"Both hemispheres",
      blurb:"The most recognisable figure in the winter sky: two bright shoulders, a three-star belt, and a sword hiding a stellar nursery.",
      lore:"In Greek myth Orion boasted he could kill every animal on Earth; the scorpion that stung him still chases him across the sky — when Scorpius rises, Orion sets.",
      points:[[300,120],[390,150],[340,260],[375,270],[410,280],[320,420],[440,430]], lines:[[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[5,6]] },
    { id:"ursa-major", name:"Ursa Major", latin:"Ursa Major · The Great Bear", best:"April evenings", brightest:"Alioth (ε Ursae Majoris)", stars:7, hemisphere:"Northern",
      blurb:"Home of the Plough (or Big Dipper): seven bright stars whose two pointer stars aim straight at Polaris, the North Star.",
      lore:"Zeus placed the nymph Callisto among the stars as a bear to protect her; her long tail, myth says, was stretched by being swung into the sky.",
      points:[[560,110],[640,130],[700,180],[760,175],[800,240],[735,265],[675,235]], lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,2]] },
    { id:"cassiopeia", name:"Cassiopeia", latin:"Cassiopeia · The Queen", best:"November evenings", brightest:"Schedar (α Cassiopeiae)", stars:5, hemisphere:"Northern",
      blurb:"A crisp W (or M) of five stars wheeling around the pole, never setting for most northern observers.",
      lore:"The vain queen Cassiopeia was chained to her throne and set circling the pole, spending half of each night upside down as punishment.",
      points:[[120,330],[190,280],[255,330],[320,275],[390,325]], lines:[[0,1],[1,2],[2,3],[3,4]] },
    { id:"cygnus", name:"Cygnus", latin:"Cygnus · The Swan", best:"September evenings", brightest:"Deneb (α Cygni)", stars:6, hemisphere:"Northern",
      blurb:"The Northern Cross, flying down the Milky Way with Deneb at its tail — one of the most luminous stars visible to the eye.",
      lore:"Zeus took the form of a swan to visit Leda; the bird still glides along the river of the Milky Way each late summer.",
      points:[[620,330],[620,420],[620,510],[520,400],[720,400],[620,465]], lines:[[0,1],[1,5],[5,2],[3,1],[1,4]] },
    { id:"scorpius", name:"Scorpius", latin:"Scorpius · The Scorpion", best:"July evenings", brightest:"Antares (α Scorpii)", stars:8, hemisphere:"Southern / low north",
      blurb:"A true scorpion shape — claws, a red heart (Antares, 'rival of Mars') and a stinger curled up from the galactic centre's glow.",
      lore:"The scorpion that felled Orion was raised to the sky opposite him, so the hunter and his killer are never seen together.",
      points:[[150,470],[205,450],[255,465],[300,505],[330,560],[395,585],[455,565],[490,515]], lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]] },
    { id:"lyra", name:"Lyra", latin:"Lyra · The Lyre", best:"August evenings", brightest:"Vega (α Lyrae)", stars:5, hemisphere:"Northern",
      blurb:"Small but unmistakable: brilliant blue-white Vega with a neat parallelogram of fainter stars beneath it.",
      lore:"Orpheus's lyre, whose music could charm stones and rivers, was set among the stars after his death.",
      points:[[830,330],[800,400],[860,405],[845,470],[795,465]], lines:[[0,1],[0,2],[1,4],[2,3],[3,4],[1,2]] }
  ];

  /* ---------- demo dataset: journal ---------- */
  var ARTICLES = [
    { id:"dark-sky-etiquette", title:"How to Read a Dark Sky", kicker:"Field Guide", minutes:6, img:IMG.milkyway, date:"Demo article",
      excerpt:"Dark adaptation, averted vision and the twenty minutes that change everything you can see.",
      body:["Your eyes are not cameras; they are chemistry. The rod cells that handle faint light need twenty to thirty minutes of true darkness to reach full sensitivity, and a single glance at a phone screen can undo most of it. That is why observatories glow red — deep red light barely touches the rods, so charts stay readable while your night vision survives.",
      "Once adapted, try averted vision: look slightly beside a faint object rather than straight at it. The centre of your retina is built for detail and colour, not sensitivity; the edges are packed with rods. A nebula that vanishes when stared at will bloom into view just off-centre, a trick every deep-sky observer learns and none ever stops enjoying.",
      "Finally, give the sky time. Constellations are not pictures but habits of seeing. Trace Orion's belt to the Hyades one way and Sirius the other, and the winter sky stops being a scatter of points and becomes a map you carry in your head. (Demo article written for this portfolio concept.)"] },
    { id:"moon-phases", title:"The Moon, Phase by Phase", kicker:"Lunar Notes", minutes:5, img:IMG.deepfield, date:"Demo article",
      excerpt:"Why the terminator line is the best place on the Moon to point a telescope.",
      body:["A full Moon is beautiful and, telescopically, almost boring: sunlight falls straight down, shadows vanish, and the surface looks flat as a coin. The drama lives along the terminator — the moving line between lunar day and night — where crater rims and mountain ranges throw long shadows and relief leaps out in three dimensions.",
      "Each night the terminator advances about 12 degrees, unveiling a new strip of terrain. A crescent Moon shows the rugged southern highlands; first quarter reveals the Apennine mountains; the waxing gibbous brings the great rayed crater Copernicus into raking light.",
      "Our moon-phase widget in the header computes tonight's phase from the date — a small demo of the same arithmetic astronomers have used for centuries. (Demo article written for this portfolio concept.)"] },
    { id:"telescope-types", title:"Refractor, Reflector, or Something Else?", kicker:"Instruments", minutes:7, img:IMG.ridge, date:"Demo article",
      excerpt:"A plain-language tour of the three telescope families in our planner — and who each one suits.",
      body:["A refractor bends light through lenses. It is sealed, rugged, needs almost no maintenance and gives crisp, high-contrast views of the Moon and planets. Its limit is cost: large flawless lenses are expensive, so refractors tend to be smaller.",
      "A reflector gathers light with a mirror instead. Mirrors scale cheaply, so reflectors offer the most aperture per pound or dollar — and aperture is what reveals faint galaxies and nebulae. The trade-off is occasional collimation, aligning the mirrors, which takes minutes once learned.",
      "Catadioptric designs fold the light path with mirrors and a corrector lens, packing a long focal length into a short, portable tube. They are the all-rounders of the three. Whichever you choose, the best telescope is the one that gets carried outside — our observation planner asks about equipment for exactly this reason. (Demo article written for this portfolio concept.)"] },
    { id:"meteor-showers", title:"Chasing Meteor Showers", kicker:"Sky Events", minutes:5, img:IMG.moon2, date:"Demo article",
      excerpt:"Radiants, rates and why you should leave the telescope at home on shower night.",
      body:["A meteor shower happens when Earth ploughs through a stream of dust left by a comet. Each grain, often no bigger than sand, hits the atmosphere at tens of kilometres per second and burns in a streak of light. Because the stream is parallel, perspective makes the streaks appear to radiate from one point — the radiant.",
      "Rates quoted for showers assume a perfectly dark sky with the radiant overhead; real counts are lower, and moonlight can wash out the faintest meteors entirely. Still, a good shower from a dark site is the most democratic of astronomical events: no equipment, no expertise, just a reclining chair and patience.",
      "Our sky-events calendar marks shower peaks as demo entries so you can see how a production calendar would flag them. (Demo article written for this portfolio concept.)"] },
    { id:"planetarium-dome", title:"Inside the Dome: How a Planetarium Works", kicker:"Behind the Scenes", minutes:6, img:IMG.moon, date:"Demo article",
      excerpt:"From optical star balls to full-dome digital projection — the machinery of artificial skies.",
      body:["The classic planetarium projector is a dumbbell of two spheres pierced with thousands of tiny holes, each projecting one star. Motors turn it to mimic the sky's daily rotation, the seasons, even precession — the slow wobble of Earth's axis across 26,000 years.",
      "Modern digital systems replace the star ball with banks of projectors and a real-time 3D model of the universe. The same dome can show tonight's sky, fly to Saturn's rings, or stand on the surface of Mars at dawn, all before the audience's eyes have adapted.",
      "Astraeum's shows in this concept are demo listings, but the craft they describe is real: part astronomy, part theatre, part time machine. (Demo article written for this portfolio concept.)"] },
    { id:"light-pollution", title:"The Vanishing Stars", kicker:"Dark Skies", minutes:6, img:IMG.alpine, date:"Demo article",
      excerpt:"Most city children have never seen the Milky Way. What we lose, and how shielded light brings it back.",
      body:["Two centuries ago, everyone on Earth saw the Milky Way arch overhead on clear nights. Today, artificial skyglow hides it from roughly a third of humanity. The loss is not only aesthetic: migrating birds, sea turtles and pollinating insects all navigate or feed by starlight and darkness.",
      "The fix is unglamorous and effective — shield lights so they point down, use warmer colours, dim or switch off when nobody is there. Dark-sky reserves prove the point: within a few years of sensible lighting, the galaxy returns.",
      "Every observation plan made with this concept's planner asks about sky brightness, because where you stand matters as much as what you point at. (Demo article written for this portfolio concept.)"] }
  ];

  var EVENT_TYPES = ["Meteor shower","Eclipse","Conjunction","Planetarium show","Workshop","Full Moon","Observing night"];
  var TYPE_CLASS = { "Meteor shower":"rose", "Eclipse":"rose", "Conjunction":"cyan", "Planetarium show":"cyan", "Workshop":"", "Full Moon":"", "Observing night":"cyan" };

  /* ---------- storage ---------- */
  var KEYS = { events:"astraeum_events_v1", plans:"astraeum_plans_v1", saved:"astraeum_saved_v1", msgs:"astraeum_msgs_v1", news:"astraeum_news_v1" };
  var memoryFallback = {};
  function storeGet(key, fallback) {
    try {
      var raw = global.localStorage ? global.localStorage.getItem(key) : memoryFallback[key];
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try {
      if (global.localStorage) global.localStorage.setItem(key, JSON.stringify(value));
      else memoryFallback[key] = JSON.stringify(value);
    } catch (e) { memoryFallback[key] = JSON.stringify(value); }
  }
  function uid(prefix) { return prefix + "-" + Math.random().toString(36).slice(2, 8).toUpperCase(); }
  function makeRef(prefix) {
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", s = "";
    for (var i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return prefix + "-" + s;
  }

  /* ---------- dates & moon ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function isoDate(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function addDays(d, n) { var c = new Date(d); c.setDate(c.getDate() + n); return c; }
  function fmtDate(iso) {
    if (!iso) return "—";
    var p = iso.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("en-GB", { weekday:"short", day:"numeric", month:"short", year:"numeric" });
  }
  function moonPhase(date) {
    var synodic = 29.53058867;
    var known = Date.UTC(2000, 0, 6, 18, 14) / 86400000;
    var days = date.getTime() / 86400000 - known;
    var age = ((days % synodic) + synodic) % synodic;
    var illum = (1 - Math.cos(2 * Math.PI * age / synodic)) / 2;
    var names = ["New Moon","Waxing Crescent","First Quarter","Waxing Gibbous","Full Moon","Waning Gibbous","Last Quarter","Waning Crescent"];
    var idx = Math.floor(((age / synodic) * 8 + 0.5)) % 8;
    return { age: age, illumination: Math.round(illum * 100), name: names[idx], waxing: age < synodic / 2 };
  }

  /* ---------- events (seeded demo data, then fully editable) ---------- */
  function seedEvents() {
    var today = new Date();
    var rows = [
      [-9,"Planetarium show","Voyager: The Farthest Shore","19:30","Main Dome","A full-dome voyage following the Voyager probes beyond the heliosphere, narrated live by our astronomers."],
      [-4,"Workshop","Telescope Clinic: First Light","18:00","Instrument Lab","Bring your telescope or borrow ours: alignment, eyepieces and finding your first deep-sky object."],
      [-1,"Observing night","Public Observing: Lunar Terminator","20:00","South Terrace","Crater shadows along the terminator through the 14-inch reflector, weather permitting."],
      [0,"Planetarium show","Tonight's Sky, Live","19:30","Main Dome","A presenter-led tour of exactly what is overhead tonight, ending under a dark-sky Milky Way."],
      [2,"Conjunction","Venus Meets the Crescent Moon","19:05","South Terrace","A photogenic pairing low in the west after sunset; binoculars provided on the terrace."],
      [4,"Workshop","Astrophotography Foundations","18:30","Instrument Lab","Tripod, camera, patience: capturing the Milky Way and star trails with ordinary gear."],
      [6,"Full Moon","Full Moon Evening","20:15","Main Dome + Terrace","Lunar geology talk followed by filtered full-Moon viewing and moonrise photography tips."],
      [9,"Meteor shower","Meteor Shower Peak Watch","22:00","Dark Field","Recliners, blankets and hot drinks under the radiant. Demo entry — check a real almanac for live dates."],
      [12,"Planetarium show","Black Holes: Event Horizon","19:30","Main Dome","Falling past the point of no return in full-dome visualisation, with live Q&A."],
      [15,"Observing night","Deep-Sky Night: Galaxies","21:00","South Terrace","Spring galaxies through the big reflector; averted-vision coaching included."],
      [19,"Eclipse","Eclipse Briefing & Safe Viewing","18:45","Main Dome","How eclipses work, how to watch them safely, and a demo countdown to the next event."],
      [23,"Workshop","Constellation Storytelling","19:00","Main Dome","The myths behind the figures, told under the dome's recreated ancient sky."],
      [27,"Planetarium show","Aurora: Lights of the North","19:30","Main Dome","The physics and folklore of the northern lights, filmed in full dome."],
      [32,"Conjunction","Jupiter & Saturn in the Eyepiece","20:30","South Terrace","Both giants in one evening, with Galilean moons and Saturn's rings at high power."],
      [38,"Observing night","Family Stargazing Evening","19:45","Dark Field","A gentle first night under the stars for young astronomers and their grown-ups."],
      [45,"Meteor shower","Meteor Shower Peak Watch II","22:30","Dark Field","Second demo shower peak of the season; recliners and red torches provided."]
    ];
    return rows.map(function (r, i) {
      return { id:"evt-demo-" + (i + 1), date: isoDate(addDays(today, r[0])), type:r[1], title:r[2], time:r[3], venue:r[4], desc:r[5], demo:true };
    });
  }
  function getEvents() {
    var ev = storeGet(KEYS.events, null);
    if (!ev) { ev = seedEvents(); storeSet(KEYS.events, ev); }
    return ev.slice().sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
  }
  function saveEvents(list) { storeSet(KEYS.events, list); }
  function addEvent(data) {
    var ev = getEvents(); var item = Object.assign({ id: uid("evt"), demo:false }, data);
    ev.push(item); saveEvents(ev); return item;
  }
  function updateEvent(id, data) {
    var ev = getEvents(), found = null;
    ev = ev.map(function (e) { if (e.id === id) { found = Object.assign({}, e, data); return found; } return e; });
    saveEvents(ev); return found;
  }
  function deleteEvent(id) {
    var ev = getEvents().filter(function (e) { return e.id !== id; });
    saveEvents(ev); return ev;
  }
  function filterEvents(events, opts) {
    opts = opts || {};
    return events.filter(function (e) {
      if (opts.type && opts.type !== "All" && e.type !== opts.type) return false;
      if (opts.month && e.date.slice(0, 7) !== opts.month) return false;
      if (opts.query) {
        var q = opts.query.toLowerCase();
        if ((e.title + " " + e.type + " " + e.venue).toLowerCase().indexOf(q) === -1) return false;
      }
      if (opts.upcomingOnly && e.date < isoDate(new Date())) return false;
      return true;
    });
  }

  /* ---------- plans & saved observations ---------- */
  function getPlans() { return storeGet(KEYS.plans, []); }
  function addPlan(plan) {
    var plans = getPlans();
    plan.id = uid("plan"); plan.ref = makeRef("AST"); plan.status = "Planned"; plan.created = isoDate(new Date());
    plans.unshift(plan); storeSet(KEYS.plans, plans); return plan;
  }
  function cancelPlan(id) {
    var plans = getPlans().map(function (p) { if (p.id === id) p.status = "Cancelled"; return p; });
    storeSet(KEYS.plans, plans); return plans;
  }
  function deletePlan(id) {
    var plans = getPlans().filter(function (p) { return p.id !== id; });
    storeSet(KEYS.plans, plans); return plans;
  }
  function getSaved() { return storeGet(KEYS.saved, []); }
  function isSaved(kind, id) { return getSaved().some(function (s) { return s.kind === kind && s.id === id; }); }
  function toggleSaved(item) {
    var list = getSaved();
    if (isSaved(item.kind, item.id)) list = list.filter(function (s) { return !(s.kind === item.kind && s.id === item.id); });
    else list.unshift(item);
    storeSet(KEYS.saved, list); return list;
  }
  function clearSaved() { storeSet(KEYS.saved, []); }
  function resetDemo() {
    storeSet(KEYS.events, seedEvents()); storeSet(KEYS.plans, []); storeSet(KEYS.saved, []);
  }

  /* ---------- planner validation ---------- */
  function validatePlannerStep(step, d) {
    var errors = {};
    if (step === 1) {
      if (!d.date) errors.date = "Choose an observation date.";
      else if (d.date < isoDate(new Date())) errors.date = "That date has already passed — pick a future night.";
      if (!d.startTime) errors.startTime = "Choose a start time.";
      if (!d.location) errors.location = "Tell us where you will observe from.";
      if (!d.sky) errors.sky = "Select your sky brightness.";
    }
    if (step === 2) {
      if (!d.target) errors.target = "Choose a target for the night.";
      if (!d.objective) errors.objective = "Pick what you want from the session.";
    }
    if (step === 3) {
      if (!d.telescope) errors.telescope = "Select your telescope (or naked eye / binoculars).";
      if (!d.experience) errors.experience = "Tell us your experience level so guidance matches.";
    }
    if (step === 4) {
      if (!d.name || d.name.trim().length < 2) errors.name = "Add a name for the plan (2+ characters).";
      if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.email = "Enter a valid email for the plan summary.";
      if (!d.agree) errors.agree = "Please confirm you understand this is a demo plan saved only in your browser.";
    }
    return errors;
  }
  function validateEventForm(d) {
    var errors = {};
    if (!d.title || d.title.trim().length < 4) errors.title = "Title needs at least 4 characters.";
    if (!d.date) errors.date = "Choose a date.";
    if (!d.time) errors.time = "Choose a start time.";
    if (EVENT_TYPES.indexOf(d.type) === -1) errors.type = "Pick an event type.";
    if (!d.venue || d.venue.trim().length < 2) errors.venue = "Add a venue.";
    return errors;
  }

  global.ASTRA = {
    IMG: IMG, PLANETS: PLANETS, CONSTELLATIONS: CONSTELLATIONS, ARTICLES: ARTICLES,
    EVENT_TYPES: EVENT_TYPES, TYPE_CLASS: TYPE_CLASS, KEYS: KEYS,
    storeGet: storeGet, storeSet: storeSet, uid: uid, makeRef: makeRef,
    isoDate: isoDate, addDays: addDays, fmtDate: fmtDate, moonPhase: moonPhase, pad: pad,
    seedEvents: seedEvents, getEvents: getEvents, addEvent: addEvent, updateEvent: updateEvent,
    deleteEvent: deleteEvent, filterEvents: filterEvents,
    getPlans: getPlans, addPlan: addPlan, cancelPlan: cancelPlan, deletePlan: deletePlan,
    getSaved: getSaved, isSaved: isSaved, toggleSaved: toggleSaved, clearSaved: clearSaved,
    resetDemo: resetDemo, validatePlannerStep: validatePlannerStep, validateEventForm: validateEventForm
  };
  if (typeof module !== "undefined" && module.exports) module.exports = global.ASTRA;
})(typeof window !== "undefined" ? window : globalThis);
