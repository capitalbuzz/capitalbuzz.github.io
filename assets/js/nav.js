/* CapitalBuzz landing: section nav. To add a page, add one entry to SECTIONS. */
(function () {
  var SECTIONS = [
    { label: "Stocks", href: "/stocks/" }
  ];

  var list = document.getElementById("section-list");
  var btn = document.getElementById("menu-btn");
  var scrim = document.getElementById("scrim");
  var sidebar = document.getElementById("sidebar");

  // Same section list in the drawer (phones) and centered in the top bar (desktop).
  [list, document.getElementById("topbar-list")].forEach(function (target) {
    if (!target) return;
    target.innerHTML = "";
    SECTIONS.forEach(function (s) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "nav-btn";
      a.href = s.href;
      a.textContent = s.label;
      if (location.pathname.indexOf(s.href) === 0) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      target.appendChild(li);
    });
  });

  function setOpen(open) {
    document.body.classList.toggle("menu-open", open);
    if (btn) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (open) {
      var first = sidebar && sidebar.querySelector("a[href]:not(.side-brand)");
      if (first) first.focus();
    }
  }
  if (btn) btn.addEventListener("click", function () { setOpen(!document.body.classList.contains("menu-open")); });
  if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
      setOpen(false);
      if (btn) btn.focus();
    }
  });
  // Swipe the drawer left to close it.
  var x0 = null, y0 = null;
  if (sidebar) {
    sidebar.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    sidebar.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = Math.abs(e.changedTouches[0].clientY - y0);
      x0 = null;
      if (dx < -50 && dy < 40) setOpen(false);
    }, { passive: true });
  }
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) setOpen(false);
  });
})();
