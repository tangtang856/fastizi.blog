// Fastizi.blog 站内搜索（原生 JS，读取 window.FASTIZI_SEARCH_INDEX，兼容 file:// 与 HTTPS）
(function () {
  var index = window.FASTIZI_SEARCH_INDEX || [];
  var input = document.getElementById("search-input");
  var categorySelect = document.getElementById("search-category");
  var resultsEl = document.getElementById("search-results");
  var countEl = document.getElementById("search-count");
  if (!input || !resultsEl) return;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    var q = (input.value || "").trim().toLowerCase();
    var cat = categorySelect ? categorySelect.value : "all";

    var matches = index.filter(function (item) {
      if (cat !== "all" && item.category !== cat) return false;
      if (!q) return true;
      var hay = (item.title + " " + item.description + " " + (item.keywords || "")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (countEl) {
      countEl.textContent = "找到 " + matches.length + " 个相关页面";
    }

    if (!matches.length) {
      resultsEl.innerHTML =
        '<div class="empty-state"><p><strong>未找到匹配内容</strong></p><p class="section-subtitle">请尝试更换关键词，例如“机场推荐”、“性价比”、“IPLC”、“Clash”或“Just My Socks”。</p></div>';
      return;
    }

    var html = '<div class="grid grid-2">';
    matches.forEach(function (item) {
      html +=
        '<article class="card">' +
        '<div class="card-meta"><span class="badge badge-info">' + escapeHtml(item.categoryLabel) + "</span></div>" +
        '<h2 class="card-title"><a href="../' + escapeHtml(item.relPath) + '">' + escapeHtml(item.title) + "</a></h2>" +
        "<p>" + escapeHtml(item.description) + "</p>" +
        '<div><a class="btn btn-secondary btn-sm" href="../' + escapeHtml(item.relPath) + '">访问页面</a></div>' +
        "</article>";
    });
    html += "</div>";
    resultsEl.innerHTML = html;
  }

  input.addEventListener("input", render);
  if (categorySelect) categorySelect.addEventListener("change", render);

  // 支持 URL ?q=... 参数预填
  try {
    var params = new URLSearchParams(window.location.search);
    var initQ = params.get("q");
    if (initQ) input.value = initQ;
  } catch (e) {}

  render();
})();
