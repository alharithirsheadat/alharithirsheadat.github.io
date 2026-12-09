// Al Harith Irsheadat, portfolio scripts:
// 1. English / Arabic switch (remembered between pages)   2. image viewer   3. footer year

(function () {
  "use strict";

  /* ---------- 1. language ---------- */
  var html = document.documentElement;
  var body = document.body;
  var toggle = document.getElementById("langToggle");

  function setLang(lang) {
    document.querySelectorAll("[data-ar]").forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "ar" ? el.dataset.ar : el.dataset.en;
    });
    document.querySelectorAll("[data-ar-alt]").forEach(function (img) {
      if (img.dataset.enAlt === undefined) img.dataset.enAlt = img.alt;
      img.alt = lang === "ar" ? img.dataset.arAlt : img.dataset.enAlt;
    });
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? body.dataset.titleAr : body.dataset.titleEn;
    toggle.textContent = lang === "ar" ? "English" : "العربية";
    toggle.lang = lang === "ar" ? "en" : "ar";
    toggle.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  toggle.addEventListener("click", function () {
    setLang(html.lang === "ar" ? "en" : "ar");
  });

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved === "ar") setLang("ar");

  /* ---------- 2. image viewer (project pages) ---------- */
  var box = document.getElementById("lightbox");
  if (box) {
    var boxImg = box.querySelector("img");
    var count = box.querySelector(".lb-count");
    var group = Array.prototype.slice.call(
      document.querySelectorAll(".p-lead img, .plan img, .gallery img")
    );
    var index = 0;

    var render = function () {
      var img = group[index];
      boxImg.src = img.getAttribute("data-full") || img.getAttribute("src");
      boxImg.alt = img.alt;
      count.textContent = (index + 1) + " / " + group.length;
    };
    var step = function (d) {
      index = (index + d + group.length) % group.length;
      render();
    };

    group.forEach(function (img, i) {
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      var open = function () {
        index = i; render();
        if (typeof box.showModal === "function") box.showModal();
      };
      img.addEventListener("click", open);
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });

    box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
    box.querySelector(".lb-prev").addEventListener("click", function () { step(-1); });
    box.querySelector(".lb-next").addEventListener("click", function () { step(1); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---------- 3. footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
