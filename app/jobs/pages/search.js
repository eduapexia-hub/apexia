/* APEXIA · JOBS · search (F2). Vanilla JS, no dependencies.
   The index is fetched only on first input, never on page load.
   Every result is a link to a static page; nothing is invented here. */
(function () {
  "use strict";
  var form = document.getElementById("jb-search-form");
  var input = document.getElementById("jb-q");
  var out = document.getElementById("jb-results");
  var status = document.getElementById("jb-status");
  if (!form || !input || !out) return;
  var index = null, loading = null, failed = false, timer = 0;
  var LABEL = { authority: "Body", exam: "Examination", post: "Post", department: "Department", register: "Register", notice: "Notice" };
  var ORDER = ["authority", "exam", "post", "department", "register", "notice"];
  var LIMIT = 80;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function load() {
    if (index) return Promise.resolve(index);
    if (loading) return loading;
    out.setAttribute("aria-busy", "true");
    var sk = document.getElementById("jb-tpl-skel");
    if (sk && !out.innerHTML) out.innerHTML = sk.innerHTML;
    loading = fetch("/jobs/search.json", { credentials: "omit" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) { index = j; failed = false; return j; })
      .catch(function () { failed = true; loading = null; throw new Error("load"); })
      .finally(function () { out.setAttribute("aria-busy", "false"); });
    return loading;
  }
  var terms = { bengali: {}, query: {} }, termsLoading = null;
  // Expansion terms come from the build (app/jobs/_data/x8-search-aliases.json). Missing file = no expansion, never a guess.
  function loadTerms() {
    if (termsLoading) return termsLoading;
    termsLoading = fetch("/jobs/search-terms.json", { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : terms; })
      .then(function (j) { terms = j; return j; })
      .catch(function () { return terms; });
    return termsLoading;
  }
  // A query token matches an entry if the token itself or one of its listed expansions matches.
  function groupFor(tok) {
    return [tok].concat(terms.bengali[tok] || [], terms.query[tok] || []);
  }
  function run() {
    var q = input.value.trim().toLowerCase();
    try { history.replaceState(null, "", q ? "?q=" + encodeURIComponent(input.value.trim()) : location.pathname); } catch (e) {}
    if (!q) {
      out.innerHTML = "";
      status.textContent = "Type a name, a post, an examination or a town to search the Jobs database.";
      return;
    }
    var tokens = q.split(/\s+/);
    Promise.all([load(), loadTerms()]).then(function (both) {
      var list = both[0];
      var groups = tokens.map(groupFor);
      var hits = [];
      for (var i = 0; i < list.length; i++) {
        var e = list[i];
        var hay = (e.t + " " + e.s + " " + e.k + " " + (e.q || "")).toLowerCase();
        var words = hay.split(/[^a-z0-9\u0980-\u09ff]+/);
        var ok = true, exact = true;
        for (var g = 0; g < groups.length; g++) {
          var grp = groups[g];
          var inHay = grp.some(function (t) { return hay.indexOf(t) >= 0; });
          if (!inHay) { ok = false; break; }
          if (!grp.some(function (t) { return words.indexOf(t) >= 0; })) exact = false;
        }
        if (!ok) continue;
        // Ranking: an exact word match (e.g. "si" = the word SI) first, then a title prefix, then a title substring.
        var title = e.t.toLowerCase();
        var score = exact ? -1 : (title.indexOf(q) === 0 ? 0 : (title.indexOf(q) >= 0 ? 1 : 2));
        hits.push({ e: e, score: score });
      }
      hits.sort(function (a, b) {
        return a.score - b.score || ORDER.indexOf(a.e.k) - ORDER.indexOf(b.e.k) || a.e.t.localeCompare(b.e.t);
      });
      var total = hits.length;
      hits = hits.slice(0, LIMIT);
      if (!total) {
        out.innerHTML = '<p class="jb-empty">No match in the Jobs database for “' + esc(input.value.trim()) + '”. Try a shorter word, or browse the <a href="/jobs/sites/">job websites</a>, <a href="/jobs/exams/">examinations</a> or <a href="/jobs/posts/">posts</a>.</p>';
        status.textContent = "0 results.";
        return;
      }
      var html = "", current = "";
      for (var k = 0; k < hits.length; k++) {
        var h = hits[k].e;
        if (h.k !== current) {
          if (current) html += "</ul>";
          current = h.k;
          html += '<h3 class="jb-group-title">' + esc(LABEL[h.k] || h.k) + "s</h3><ul class=\"jb-list\">";
        }
        html += '<li class="jb-row"><a class="jb-name" href="' + esc(h.u) + '">' + esc(h.t) + "</a>" +
          (h.s ? '<div class="jb-sub">' + esc(h.s) + "</div>" : "") + "</li>";
      }
      if (current) html += "</ul>";
      out.innerHTML = html;
      status.textContent = total + (total === 1 ? " result" : " results") + (total > LIMIT ? ", first " + LIMIT + " shown. Refine the words to narrow." : ".");
    }).catch(function () {
      var tpl = document.getElementById(navigator.onLine === false ? "jb-tpl-offline" : "jb-tpl-error");
      if (tpl) { out.innerHTML = tpl.innerHTML; status.textContent = "Search unavailable."; return; }
      out.innerHTML = '<p class="jb-empty">Search could not load right now. Browse the <a href="/jobs/sites/">job websites</a>, <a href="/jobs/exams/">examinations</a> or <a href="/jobs/posts/">posts</a> directly.</p>';
      status.textContent = "Search unavailable.";
    });
  }
  input.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(run, 120);
  });
  input.addEventListener("focus", function () { load().catch(function () {}); }, { once: true });
  form.addEventListener("submit", function (ev) { ev.preventDefault(); run(); });
  var start = new URLSearchParams(location.search).get("q");
  if (start) { input.value = start; run(); }
})();
