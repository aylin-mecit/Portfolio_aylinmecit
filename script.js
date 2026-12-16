(function () {
  "use strict";

  var STORAGE_KEY = "aylin-portfolio-lang";
  var buttons = document.querySelectorAll("[data-set-lang]");
  var langEls = document.querySelectorAll("[data-lang]");

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : "de");
    langEls.forEach(function (el) {
      if (el.getAttribute("data-lang") === lang) {
        el.removeAttribute("hidden");
      } else {
        el.setAttribute("hidden", "");
      }
    });
    buttons.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === lang);
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (!saved) {
    var browserLang = (navigator.language || "de").slice(0, 2);
    saved = browserLang === "de" ? "de" : "en";
  }
  applyLang(saved);

  // scroll reveal
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
