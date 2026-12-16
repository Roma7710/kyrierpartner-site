// Цель click_partner на любую кнопку с data-goal. Вызывается до перехода по ссылке.
document.addEventListener("click", function (ev) {
  var el = ev.target.closest ? ev.target.closest("[data-goal]") : null;
  if (!el) { return; }
  try {
    if (typeof ym === "function" && typeof METRIKA_ID !== "undefined" && METRIKA_ID) {
      ym(METRIKA_ID, "reachGoal", "click_partner", { place: el.getAttribute("data-place") || "" });
    }
  } catch (e) {}
}, true);

// Липкая кнопка (мобильный): видна, когда карточки форматов первого экрана ушли из вида,
// и скрыта, пока на экране тёмный блок или подвал.
(function () {
  var bar = document.getElementById("sticky");
  if (!bar || !("IntersectionObserver" in window)) { return; }
  var link = bar.querySelector("a");
  var vis = { hero: true, cta: false, foot: false };
  function update() {
    var on = !vis.hero && !vis.cta && !vis.foot;
    bar.classList.toggle("on", on);
    if (link) { link.tabIndex = on ? 0 : -1; }
  }
  [["hero", "hero-formats"], ["cta", "transport-cta"], ["foot", "foot"]].forEach(function (p) {
    var el = document.getElementById(p[1]);
    if (!el) { return; }
    new IntersectionObserver(function (e) { vis[p[0]] = e[0].isIntersecting; update(); }).observe(el);
  });
})();
