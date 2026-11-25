/* APEXIA · JOBS · enhancement (M2b). Vanilla JS, no dependencies. Every page works with JavaScript off:
   folders are native <details>; the sheet is a native <dialog>; load-more only hides rows that JS has
   not revealed yet; copy-link only adds a button handler. */
(function () {
  "use strict";
  // folder: keep aria-expanded in step with the native <details> state
  document.querySelectorAll("details.jb-folder").forEach(function (d) {
    var s = d.querySelector("summary");
    d.addEventListener("toggle", function () { if (s) s.setAttribute("aria-expanded", d.open ? "true" : "false"); });
  });
  // bottom sheet: open the native dialog modally (Esc, focus trap and focus return are the browser's)
  document.querySelectorAll("[data-sheet-open]").forEach(function (b) {
    var dlg = document.getElementById(b.getAttribute("data-sheet-open"));
    if (!dlg || typeof dlg.showModal !== "function") return;
    b.addEventListener("click", function () { dlg.showModal(); });
  });
  // toast: announce the copy result in the live region
  var toast = document.getElementById("copy-toast");
  function say(msg) { if (toast) toast.textContent = msg; }
  document.querySelectorAll("[data-copy-path]").forEach(function (b) {
    b.addEventListener("click", function () {
      var url = location.origin + b.getAttribute("data-copy-path");
      if (!navigator.clipboard) { say("Copying is not available here. The address is in the address bar."); return; }
      navigator.clipboard.writeText(url).then(
        function () { say("Link copied."); },
        function () { say("Could not copy. The address is in the address bar."); });
    });
  });
  // load more: rows past the first page are hidden only once JS runs
  var rows = document.querySelectorAll("li.jb-extra");
  var more = document.querySelector("[data-load-more]");
  if (more && rows.length) {
    rows.forEach(function (r) { r.hidden = true; });
    more.addEventListener("click", function () {
      var step = parseInt(more.getAttribute("data-load-more"), 10) || 60;
      var shown = parseInt(more.getAttribute("data-shown"), 10) || 0;
      var total = parseInt(more.getAttribute("data-total"), 10) || 0;
      var next = Math.min(shown + step, total);
      var hid = document.querySelectorAll("li.jb-extra[hidden]");
      for (var i = 0; i < hid.length && i < next - shown; i++) hid[i].hidden = false;
      more.setAttribute("data-shown", String(next));
      more.textContent = next < total ? "Show more (" + next + " of " + total + ")" : "All " + total + " shown";
      if (next >= total) more.disabled = true;
    });
  }
})();
