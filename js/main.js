// Al Harith Irsheadat, portfolio scripts:
// 1. English / Arabic switch   2. project list preview   3. image viewer

(function () {
  "use strict";

  /* ---------- 1. language ---------- */
  var html = document.documentElement;
  var toggle = document.getElementById("langToggle");
  var titles = {
    en: "Al Harith Irsheadat, Interior Designer",
    ar: "الحارث ارشيدات، مصمم داخلي"
  };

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
    document.title = titles[lang];
    toggle.textContent = lang === "ar" ? "English" : "العربية";
    toggle.lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  toggle.addEventListener("click", function () {
    setLang(html.lang === "ar" ? "en" : "ar");
  });

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved === "ar") setLang("ar"); else document.title = titles.en;

  /* ---------- 2. project list preview ---------- */
  var preview = document.querySelector(".index-preview img");
  if (preview) {
    document.querySelectorAll(".index-list a").forEach(function (a) {
      var src = a.getAttribute("data-preview");
      new Image().src = src; // warm the cache
      function show() {
        if (preview.getAttribute("src") === src) return;
        preview.classList.add("swap");
        setTimeout(function () {
          preview.src = src;
          preview.classList.remove("swap");
        }, 160);
      }
      a.addEventListener("mouseenter", show);
      a.addEventListener("focus", show);
    });
  }

  /* ---------- 3. image viewer ---------- */
  var box = document.getElementById("lightbox");
  var boxImg = box.querySelector("img");
  var count = box.querySelector(".lb-count");
  var group = [], index = 0;

  function fullSrc(img) { return img.getAttribute("data-full") || img.getAttribute("src"); }

  function render() {
    var img = group[index];
    boxImg.src = fullSrc(img);
    boxImg.alt = img.alt;
    count.textContent = (index + 1) + " / " + group.length;
  }

  function step(d) {
    index = (index + d + group.length) % group.length;
    render();
  }

  document.querySelectorAll(".project").forEach(function (project) {
    var imgs = Array.prototype.slice.call(
      project.querySelectorAll(".p-lead img, .p-plan img, .gallery img")
    );
    imgs.forEach(function (img, i) {
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      function open() {
        group = imgs; index = i; render();
        if (typeof box.showModal === "function") box.showModal();
      }
      img.addEventListener("click", open);
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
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

  /* ---------- footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
