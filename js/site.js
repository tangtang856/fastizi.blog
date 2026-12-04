// Fastizi.blog 轻量交互脚本（仅处理移动端菜单切换，无外部框架依赖）
(function () {
  var btn = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-nav-wrap]");
  if (!btn || !nav) return;

  btn.addEventListener("click", function () {
    var expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", expanded ? "false" : "true");
    nav.classList.toggle("is-open", !expanded);
  });
})();
