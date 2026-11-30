(function () {
  var BREAK = 900;
  var btn = document.querySelector(".nav-toggle");
  var menu = document.getElementById("mobile-menu");
  if (!btn || !menu) { return; }
  function setOpen(open) {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  btn.addEventListener("click", function () { setOpen(!menu.classList.contains("open")); });
  window.addEventListener("resize", function () { if (window.innerWidth > BREAK) { setOpen(false); } });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") { setOpen(false); } });
})();
