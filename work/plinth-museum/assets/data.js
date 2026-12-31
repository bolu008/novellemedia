/* PLINTH — demo data + pure logic. All exhibitions, artworks and artists are fictional demo content. */
(function (root) {
  "use strict";
  var U = function (id) { return "https://images.unsplash.com/" + id + "?w=1200&q=80&auto=format&fit=crop"; };
  var EXHIBITIONS = [
    { id: "ex-light", title: "Rooms of Light", era: "Contemporary", medium: "Installation", status: "Now showing", room: "Room I", dates: "Demo dates · 14 Mar – 02 Nov", curator: "Demo curator — A. Vale (fictional)", img: U("photo-1578301978693-85fa9c0320b9"), blurb: "A slow walk through projected colour, borrowed daylight and rooms that change while you stand in them.", works: 18 },
    { id: "ex-pigment", title: "Pigment & Pressure", era: "Modern", medium: "Painting", status: "Now showing", room: "Room II", dates: "Demo dates · 01 Feb – 28 Sep", curator: "Demo curator — M. Okafor (fictional)", img: U("photo-1541961017774-22349e4a1262"), blurb: "Thick paint, dragged colour and the physical argument between a hand and a surface.", works: 24 },
    { id: "ex-quiet", title: "The Quiet Figure", era: "Classical", medium: "Sculpture", status: "Now showing", room: "Room III", dates: "Demo dates · Permanent demo hang", curator: "Demo curator — L. Brandt (fictional)", img: U("photo-1503095396549-807759245b35"), blurb: "Stone, bronze and stillness — figures that ask you to lower your voice before you know why.", works: 12 },
    { id: "ex-frame", title: "Inside the Frame", era: "Modern", medium: "Painting", status: "Coming soon", room: "Room IV", dates: "Demo dates · Opens 12 Dec", curator: "Demo curator — R. Sen (fictional)", img: U("photo-1561214115-f2f134cc4912"), blurb: "What the edge of a painting does to everything inside it — borders, crops and deliberate interruptions.", works: 16 },
    { id: "ex-field", title: "Field Notes in Colour", era: "Contemporary", medium: "Works on paper", status: "Now showing", room: "Room V", dates: "Demo dates · 20 Apr – 19 Oct", curator: "Demo curator — J. Marlowe (fictional)", img: U("photo-1513364776144-60967b0f800f"), blurb: "Sketchbooks, swatches and studies — the working paper behind finished walls.", works: 31 },
    { id: "ex-dark", title: "After Dark: Nocturnes", era: "Classical", medium: "Painting", status: "Closing soon", room: "Room II", dates: "Demo dates · Closes 30 Aug", curator: "Demo curator — A. Vale (fictional)", img: U("photo-1550684376-efcbd6e3f031"), blurb: "Night as a material: deep blues, candle logic and landscapes that withhold their detail.", works: 14 },
    { id: "ex-wall", title: "The Wall Itself", era: "Contemporary", medium: "Photography", status: "Coming soon", room: "Room I", dates: "Demo dates · Opens 09 Jan", curator: "Demo curator — T. Iversen (fictional)", img: U("photo-1547891654-e66ed7ebb968"), blurb: "Photographs of gallery walls, street walls and the marks people leave on both.", works: 20 },
    { id: "ex-study", title: "Studies for a Portrait", era: "Classical", medium: "Works on paper", status: "Closing soon", room: "Room IV", dates: "Demo dates · Closes 14 Sep", curator: "Demo curator — L. Brandt (fictional)", img: U("photo-1579783902614-a3fb3927b6a5"), blurb: "Faces rehearsed in charcoal and wash before anyone committed to oil.", works: 19 },
    { id: "ex-motion", title: "Still / Moving", era: "Modern", medium: "Photography", status: "Now showing", room: "Room V", dates: "Demo dates · 05 May – 07 Dec", curator: "Demo curator — R. Sen (fictional)", img: U("photo-1536924940846-227afb31e2a5"), blurb: "Blur, gesture and frozen seconds — photography arguing with painting about time.", works: 22 }
  ];
  var ARTWORKS = [
    { id: "aw-01", title: "Vermilion Argument", artist: "Demo artist — Nia Calder (fictional)", year: "Demo · 2019", medium: "Painting", era: "Contemporary", room: "Room II", ex: "ex-pigment", img: U("photo-1541961017774-22349e4a1262"), note: "Layered pigment dragged wet-into-wet; the red is mixed on the canvas, never on the palette." },
    { id: "aw-02", title: "Gallery, Morning", artist: "Demo artist — Theo Lind (fictional)", year: "Demo · 2022", medium: "Photography", era: "Contemporary", room: "Room I", ex: "ex-light", img: U("photo-1578301978693-85fa9c0320b9"), note: "Shot before opening, when the rooms belong to the light and the cleaners." },
    { id: "aw-03", title: "Figures, Turning Away", artist: "Demo artist — Mara Voss (fictional)", year: "Demo · 1964", medium: "Sculpture", era: "Modern", room: "Room III", ex: "ex-quiet", img: U("photo-1503095396549-807759245b35"), note: "Silhouetted figures rehearsed against a red ground; read them in profile as you walk past." },
    { id: "aw-04", title: "Study in Ochre", artist: "Demo artist — Elias Ren (fictional)", year: "Demo · 1911", medium: "Works on paper", era: "Classical", room: "Room IV", ex: "ex-study", img: U("photo-1579783902614-a3fb3927b6a5"), note: "A rehearsal sheet — three poses, one decision circled in pencil." },
    { id: "aw-05", title: "Colour, Unframed", artist: "Demo artist — June Park (fictional)", year: "Demo · 2021", medium: "Painting", era: "Contemporary", room: "Room IV", ex: "ex-frame", img: U("photo-1561214115-f2f134cc4912"), note: "Paint continues over the frame edge, refusing the border it was given." },
    { id: "aw-06", title: "Tools of the Trade", artist: "Demo artist — Sam Whitaker (fictional)", year: "Demo · 2018", medium: "Photography", era: "Contemporary", room: "Room V", ex: "ex-field", img: U("photo-1513364776144-60967b0f800f"), note: "A studio table photographed as a still life — brushes sorted by loyalty, not size." },
    { id: "aw-07", title: "Nocturne No. 4", artist: "Demo artist — Ines Duarte (fictional)", year: "Demo · 1887", medium: "Painting", era: "Classical", room: "Room II", ex: "ex-dark", img: U("photo-1550684376-efcbd6e3f031"), note: "Near-black blues built from transparent glazes; detail appears after a minute of looking." },
    { id: "aw-08", title: "Gesture, Held", artist: "Demo artist — Karl Mensah (fictional)", year: "Demo · 1973", medium: "Photography", era: "Modern", room: "Room V", ex: "ex-motion", img: U("photo-1536924940846-227afb31e2a5"), note: "A long exposure of a painter mid-stroke — the arm is weather, the canvas is land." },
    { id: "aw-09", title: "The Long Wall", artist: "Demo artist — Priya Nair (fictional)", year: "Demo · 2023", medium: "Photography", era: "Contemporary", room: "Room I", ex: "ex-wall", img: U("photo-1547891654-e66ed7ebb968"), note: "One wall, forty years of posters, paint and argument, compressed into a single frame." },
    { id: "aw-10", title: "Interior with Easel", artist: "Demo artist — Hugo Fabre (fictional)", year: "Demo · 1932", medium: "Painting", era: "Modern", room: "Room II", ex: "ex-pigment", img: U("photo-1515405295579-ba7b45403062"), note: "The studio painted from the doorway, as if the artist had just stepped out." },
    { id: "aw-11", title: "The Red Room, Study", artist: "Demo artist — Mara Voss (fictional)", year: "Demo · 1968", medium: "Sculpture", era: "Modern", room: "Room III", ex: "ex-quiet", img: U("photo-1554907984-15263bfd63bd"), note: "A salon hang studied as sculpture — frames, plinths and wall as one composed object." },
    { id: "aw-12", title: "Paper Weather", artist: "Demo artist — Elias Ren (fictional)", year: "Demo · 1909", medium: "Works on paper", era: "Classical", room: "Room V", ex: "ex-field", img: U("photo-1460661419201-fd4cecdf8a8b"), note: "Watercolour studies of skies that never happened, painted from memory indoors." }
  ];
  var ROOMS = [
    { no: "I", name: "Rooms of Light", img: U("photo-1578301978693-85fa9c0320b9"), text: "Begin where the building breathes. Projected colour and borrowed daylight set the pace: slow down, let your eyes adjust, notice the wall labels before the walls.", focus: "Demo highlight — “Gallery, Morning” by Theo Lind (fictional)." },
    { no: "II", name: "Pigment & Pressure", img: U("photo-1541961017774-22349e4a1262"), text: "Paint as physical evidence. Stand close enough to see the drag of the brush, then step back until the argument resolves into weather.", focus: "Demo highlight — “Vermilion Argument” by Nia Calder (fictional)." },
    { no: "III", name: "The Quiet Figure", img: U("photo-1503095396549-807759245b35"), text: "Stone and bronze lower the volume of the whole building. Walk the full circle around each figure — several only resolve in profile.", focus: "Demo highlight — “Figures, Turning Away” by Mara Voss (fictional)." },
    { no: "IV", name: "Inside the Frame", img: U("photo-1561214115-f2f134cc4912"), text: "Edges, crops and borders. This room asks what a frame protects, what it excludes, and what happens when paint refuses to stop at it.", focus: "Demo highlight — “Colour, Unframed” by June Park (fictional)." },
    { no: "V", name: "Field Notes & Motion", img: U("photo-1513364776144-60967b0f800f"), text: "End with the working paper: sketchbooks, swatches and long exposures. The museum exhales here — take the bench, take your time.", focus: "Demo highlight — “Tools of the Trade” by Sam Whitaker (fictional)." }
  ];
  function filterExhibitions(list, q, era, medium, status, sort) {
    var out = list.filter(function (e) {
      var hay = (e.title + " " + e.blurb + " " + e.room + " " + e.curator).toLowerCase();
      return (!q || hay.indexOf(q.toLowerCase()) > -1) &&
        (!era || era === "All" || e.era === era) &&
        (!medium || medium === "All" || e.medium === medium) &&
        (!status || status === "All" || e.status === status);
    });
    if (sort === "title") out.sort(function (a, b) { return a.title.localeCompare(b.title); });
    if (sort === "works") out.sort(function (a, b) { return b.works - a.works; });
    if (sort === "room") out.sort(function (a, b) { return a.room.localeCompare(b.room); });
    return out;
  }
  function searchArtworks(list, q, medium, era) {
    return list.filter(function (a) {
      var hay = (a.title + " " + a.artist + " " + a.note + " " + a.room).toLowerCase();
      return (!q || hay.indexOf(q.toLowerCase()) > -1) &&
        (!medium || medium === "All" || a.medium === medium) &&
        (!era || era === "All" || a.era === era);
    });
  }
  function toggleSaved(saved, id) {
    var i = saved.indexOf(id);
    if (i > -1) saved.splice(i, 1); else saved.push(id);
    return saved;
  }
  function plannerTotal(p) { /* demo prices, labelled demo in UI */
    var adult = 14, concession = 9, tour = p.guided ? 6 : 0, audio = p.audio ? 4 : 0;
    var people = (p.adults || 0) + (p.concessions || 0);
    return (p.adults || 0) * adult + (p.concessions || 0) * concession + people * (tour + audio);
  }
  function validatePlanner(p) {
    var errs = {};
    if (!p.date) errs.date = "Choose a visit date.";
    else if (new Date(p.date + "T12:00:00") < new Date(new Date().toDateString())) errs.date = "Date must be today or later.";
    if (!p.slot) errs.slot = "Pick an entry slot.";
    if (!((p.adults || 0) + (p.concessions || 0) > 0)) errs.party = "Add at least one visitor.";
    if (!p.name || p.name.trim().length < 2) errs.name = "Enter the lead visitor name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email || "")) errs.email = "Enter a valid email.";
    return errs;
  }
  function makeRef(seed) {
    var s = 0, str = String(seed || Date.now());
    for (var i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) >>> 0;
    return "PLINTH-DEMO-" + s.toString(36).toUpperCase().slice(0, 6).padStart(6, "0");
  }
  function crud(list, action, item) {
    if (action === "add") { list.push(item); }
    if (action === "edit") { var i = list.findIndex(function (x) { return x.id === item.id; }); if (i > -1) list[i] = item; }
    if (action === "delete") { var j = list.findIndex(function (x) { return x.id === item.id; }); if (j > -1) list.splice(j, 1); }
    return list;
  }
  var api = { EXHIBITIONS: EXHIBITIONS, ARTWORKS: ARTWORKS, ROOMS: ROOMS, filterExhibitions: filterExhibitions, searchArtworks: searchArtworks, toggleSaved: toggleSaved, plannerTotal: plannerTotal, validatePlanner: validatePlanner, makeRef: makeRef, crud: crud };
  root.PLINTH = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
