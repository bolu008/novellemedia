/* NOCTURNE pure logic — shared by browser pages and Node QA tests. */
(function (root) {
  "use strict";
  function filmById(films, id) { return films.filter(function (f) { return f.id === id; })[0] || null; }
  function runtimeBand(mins) { return mins < 40 ? "short" : (mins <= 90 ? "mid" : "long"); }
  function filterFilms(films, q) {
    q = q || {};
    var needle = (q.search || "").trim().toLowerCase();
    return films.filter(function (f) {
      if (needle) {
        var hay = (f.title + " " + f.director + " " + f.country + " " + f.genre + " " + f.section + " " + f.logline).toLowerCase();
        if (hay.indexOf(needle) === -1) return false;
      }
      if (q.genre && q.genre !== "all" && f.genre !== q.genre) return false;
      if (q.country && q.country !== "all" && f.country !== q.country) return false;
      if (q.section && q.section !== "all" && f.section !== q.section) return false;
      if (q.runtime && q.runtime !== "all" && runtimeBand(f.runtime) !== q.runtime) return false;
      return true;
    });
  }
  function sortFilms(films, mode) {
    var out = films.slice();
    var by = {
      "title": function (a, b) { return a.title.localeCompare(b.title); },
      "runtime-asc": function (a, b) { return a.runtime - b.runtime; },
      "runtime-desc": function (a, b) { return b.runtime - a.runtime; },
      "year-desc": function (a, b) { return b.year - a.year || a.title.localeCompare(b.title); },
      "year-asc": function (a, b) { return a.year - b.year || a.title.localeCompare(b.title); }
    };
    return out.sort(by[mode] || by.title);
  }
  function formatTime(mins) {
    var h = Math.floor(mins / 60) % 24, m = mins % 60;
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
  }
  function parseTime(str) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(String(str || "").trim());
    if (!m) return null;
    var h = +m[1], mi = +m[2];
    if (h > 23 || mi > 59) return null;
    return h * 60 + mi;
  }
  function screeningEnd(screening, films) {
    var f = filmById(films, screening.filmId);
    return screening.start + (f ? f.runtime : 0);
  }
  function overlaps(a, b, films) {
    if (a.day !== b.day) return false;
    return a.start < screeningEnd(b, films) && b.start < screeningEnd(a, films);
  }
  /* Returns array of [idA, idB] conflict pairs within the chosen screenings. */
  function findConflicts(chosen, films) {
    var pairs = [];
    for (var i = 0; i < chosen.length; i++)
      for (var j = i + 1; j < chosen.length; j++)
        if (overlaps(chosen[i], chosen[j], films)) pairs.push([chosen[i].id, chosen[j].id]);
    return pairs;
  }
  function venueClash(candidate, screenings, films, ignoreId) {
    return screenings.filter(function (s) {
      return s.id !== ignoreId && s.venue === candidate.venue && overlaps(candidate, s, films);
    });
  }
  function sortScreenings(screenings, days) {
    var order = {}; (days || []).forEach(function (d, i) { order[d.id] = i; });
    return screenings.slice().sort(function (a, b) {
      return (order[a.day] - order[b.day]) || (a.start - b.start);
    });
  }
  function totalRuntime(chosen, films) {
    return chosen.reduce(function (sum, s) { var f = filmById(films, s.filmId); return sum + (f ? f.runtime : 0); }, 0);
  }
  function toggleId(list, id) {
    return list.indexOf(id) !== -1 ? list.filter(function (x) { return x !== id; }) : list.concat([id]);
  }
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function validateSubmission(d) {
    var errors = {};
    d = d || {};
    if (!d.title || d.title.trim().length < 2) errors.title = "Give your film a title (at least 2 characters).";
    if (!d.genre) errors.genre = "Choose a genre.";
    if (!d.section) errors.section = "Choose the strand you are submitting to.";
    var rt = Number(d.runtime);
    if (!rt || rt < 1 || rt > 400) errors.runtime = "Runtime must be between 1 and 400 minutes.";
    var yr = Number(d.year);
    if (!yr || yr < 1990 || yr > 2027) errors.year = "Completion year must be between 1990 and 2027.";
    if (!d.country || d.country.trim().length < 2) errors.country = "Add the country of production.";
    if (!d.logline || d.logline.trim().length < 20) errors.logline = "Logline needs at least 20 characters — one strong sentence.";
    if (!d.director || d.director.trim().length < 2) errors.director = "Add the director's name.";
    if (!d.email || !EMAIL.test(d.email.trim())) errors.email = "Enter a valid email address.";
    if (!d.screener || !/^https?:\/\/.+\..+/.test(d.screener.trim())) errors.screener = "Add a screener link starting with http:// or https://";
    if (!d.rights) errors.rights = "Please confirm you hold the rights to submit this film.";
    if (!d.demoAck) errors.demoAck = "Please acknowledge this is a demo submission stored only in your browser.";
    return errors;
  }
  function stepFields(step) {
    return [
      ["title", "genre", "section", "runtime", "year", "country", "logline"],
      ["director", "email"],
      ["screener", "rights", "demoAck"],
      []
    ][step] || [];
  }
  function makeReference(prefix, seed) {
    var n = Math.abs(Math.floor(seed || Math.random() * 900000 + 100000)) % 900000 + 100000;
    return prefix + "-" + n;
  }
  function validateScreening(s, films) {
    var errors = {};
    if (!s.filmId || !filmById(films, s.filmId)) errors.filmId = "Choose a film from the catalogue.";
    if (!s.day) errors.day = "Choose a festival day.";
    if (s.start === null || s.start === undefined || isNaN(s.start)) errors.start = "Enter a start time as HH:MM.";
    if (!s.venue) errors.venue = "Choose a venue.";
    return errors;
  }
  function validateContact(d) {
    var errors = {};
    if (!d.name || d.name.trim().length < 2) errors.name = "Please add your name.";
    if (!d.email || !EMAIL.test(d.email.trim())) errors.email = "Enter a valid email address.";
    if (!d.topic) errors.topic = "Choose a topic.";
    if (!d.message || d.message.trim().length < 10) errors.message = "Message needs at least 10 characters.";
    return errors;
  }
  var api = { filmById: filmById, runtimeBand: runtimeBand, filterFilms: filterFilms, sortFilms: sortFilms,
    formatTime: formatTime, parseTime: parseTime, screeningEnd: screeningEnd, overlaps: overlaps,
    findConflicts: findConflicts, venueClash: venueClash, sortScreenings: sortScreenings,
    totalRuntime: totalRuntime, toggleId: toggleId, validateSubmission: validateSubmission,
    stepFields: stepFields, makeReference: makeReference, validateScreening: validateScreening,
    validateContact: validateContact };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.NOCTURNE_LOGIC = api;
})(typeof window !== "undefined" ? window : globalThis);
