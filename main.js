// Language switch (remembered), nav shadow on scroll, current year.
(function () {
  var root = document.documentElement;
  var titles = {
    en: "Karim Khalaf · Full-stack developer",
    ar: "كريم خلف · مطوّر Full-stack",
  };
  function setLang(l) {
    root.lang = l;
    root.dir = l === "ar" ? "rtl" : "ltr";
    document.title = titles[l];
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  document.title = titles[root.lang] || titles.en;
  document.getElementById("langBtn").addEventListener("click", function () {
    setLang(root.lang === "ar" ? "en" : "ar");
  });

  var nav = document.querySelector(".nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.getElementById("year").textContent = new Date().getFullYear();
})();
