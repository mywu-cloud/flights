/* 旅途工具列：跨站連結自動帶上目前深淺色（?theme=dark|light），下一站沿用同一模式 */
(function () {
  function mode() {
    try { return getComputedStyle(document.documentElement).colorScheme.indexOf("dark") > -1 ? "dark" : "light"; }
    catch (e) { return "light"; }
  }
  function sync() {
    var m = mode();
    document.querySelectorAll(".tsuite a[href]").forEach(function (a) {
      try { var u = new URL(a.href); u.searchParams.set("theme", m); a.href = u.toString(); } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync); else sync();
  try { new MutationObserver(function () { setTimeout(sync, 30); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] }); } catch (e) {}
  document.addEventListener("pointerdown", function (e) { if (e.target.closest && e.target.closest(".tsuite a")) sync(); }, true);
})();
