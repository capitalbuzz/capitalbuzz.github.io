/* CapitalBuzz landing: section nav. To add a page, add one entry to SECTIONS. */
(function () {
  var SECTIONS = [
    { label: "Stocks", href: "/stocks/" }
  ];

  var list = document.getElementById("section-list");
  var btn = document.getElementById("menu-btn");
  var scrim = document.getElementById("scrim");
  var sidebar = document.getElementById("sidebar");

  if (list) {
    list.innerHTML = "";
    SECTIONS.forEach(function (s) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = s.href;
      a.textContent = s.label;
      if (location.pathname.indexOf(s.href) === 0) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      list.appendChild(li);
    });
  }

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
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) setOpen(false);
  });
})();
