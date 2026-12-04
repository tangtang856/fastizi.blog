// Fastizi.blog 机场横向对比工具（原生 JS，读取 window.FASTIZI_AIRPORTS，兼容 file:// 与 HTTPS）
(function () {
  var data = window.FASTIZI_AIRPORTS || [];
  var container = document.getElementById("compare-app");
  var selectEl = document.getElementById("compare-add-select");
  var addBtn = document.getElementById("compare-add-btn");
  var resetBtn = document.getElementById("compare-reset-btn");
  var statusEl = document.getElementById("compare-status");
  if (!container || !selectEl || !addBtn || !data.length) return;

  var selectedIds = ["breezenet", "muguang", "feimaoyun"];

  function getAirport(id) {
    for (var i = 0; i < data.length; i++) {
      if (data[i].id === id) return data[i];
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSelect() {
    selectEl.innerHTML = "";
    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "选择要加入对比的机场...";
    selectEl.appendChild(placeholder);

    data.forEach(function (a) {
      if (selectedIds.indexOf(a.id) === -1) {
        var opt = document.createElement("option");
        opt.value = a.id;
        opt.textContent = a.name + "（" + a.startingPriceText + "）";
        selectEl.appendChild(opt);
      }
    });
  }

  function render() {
    renderSelect();
    if (statusEl) {
      statusEl.textContent = "已选 " + selectedIds.length + " / 4 家机场（最少 2 家，最多 4 家）";
    }

    if (selectedIds.length < 2) {
      container.innerHTML =
        '<div class="empty-state">' +
        "<p><strong>请至少选择 2 家机场进行横向对比</strong></p>" +
        '<p class="section-subtitle">从上方下拉列表中添加候选品牌，最多支持同时对比 4 家机场。</p>' +
        "</div>";
      return;
    }

    var items = selectedIds.map(getAirport).filter(Boolean);
    var rows = [
      { label: "核心线路", fn: function (a) { return escapeHtml(a.lineType); } },
      { label: "起步参考价", fn: function (a) { return "<strong>" + escapeHtml(a.startingPriceText) + "</strong>"; } },
      { label: "代表月付流量", fn: function (a) { return escapeHtml(a.representativeTraffic); } },
      { label: "每 GB 参考成本", fn: function (a) { return escapeHtml(a.costPerGBText); } },
      { label: "节点地区", fn: function (a) { return escapeHtml(a.regions.join("、")); } },
      { label: "支持协议", fn: function (a) { return escapeHtml(a.protocols.join(" / ")); } },
      { label: "设备限制", fn: function (a) { return escapeHtml(a.deviceLimit); } },
      { label: "AI 服务支持", fn: function (a) { return escapeHtml(a.aiSupport.join("；")); } },
      { label: "流媒体支持", fn: function (a) { return escapeHtml(a.streamingSupport.join("；")); } },
      { label: "主要优点", fn: function (a) { return "<ul><li>" + a.advantages.map(escapeHtml).join("</li><li>") + "</li></ul>"; } },
      { label: "缺点与注意", fn: function (a) { return "<ul><li>" + a.disadvantages.map(escapeHtml).join("</li><li>") + "</li></ul>"; } },
      { label: "优惠码", fn: function (a) { return a.promoCode ? "<code>" + escapeHtml(a.promoCode) + "</code>" : "暂无"; } },
      { label: "资料核验状态", fn: function (a) { return escapeHtml(a.statusLabel) + "<br><small>核验日期：" + escapeHtml(a.lastVerified) + "</small>"; } },
      {
        label: "详细页面",
        fn: function (a) {
          return '<a class="btn btn-primary btn-sm" href="' + escapeHtml(a.affiliateUrl) + '" target="_blank" rel="nofollow sponsored noopener noreferrer">前往官网</a> ' +
            '<a class="btn btn-secondary btn-sm" href="../review/' + encodeURIComponent(a.slug) + '/index.html">评测</a> ' +
            '<a class="btn btn-secondary btn-sm" href="../airport/' + encodeURIComponent(a.slug) + '/index.html">参数</a>';
        }
      }
    ];

    var thead = "<thead><tr><th>比较维度</th>";
    items.forEach(function (a) {
      thead +=
        '<th><div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
        "<span>" + escapeHtml(a.name) + "</span>" +
        '<button type="button" class="btn btn-secondary btn-sm" data-remove-id="' + escapeHtml(a.id) + '" aria-label="移除 ' + escapeHtml(a.name) + '">移除</button>' +
        "</div></th>";
    });
    thead += "</tr></thead>";

    var tbody = "<tbody>";
    rows.forEach(function (r) {
      tbody += "<tr><th>" + escapeHtml(r.label) + "</th>";
      items.forEach(function (a) {
        tbody += "<td>" + r.fn(a) + "</td>";
      });
      tbody += "</tr>";
    });
    tbody += "</tbody>";

    container.innerHTML = '<div class="table-wrap"><table>' + thead + tbody + "</table></div>";

    var removeBtns = container.querySelectorAll("[data-remove-id]");
    removeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-remove-id");
        selectedIds = selectedIds.filter(function (x) { return x !== id; });
        render();
      });
    });
  }

  addBtn.addEventListener("click", function () {
    var val = selectEl.value;
    if (!val) return;
    if (selectedIds.length >= 4) {
      alert("最多同时对比 4 家机场，请先移除一家后再添加。");
      return;
    }
    if (selectedIds.indexOf(val) === -1) {
      selectedIds.push(val);
      render();
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      selectedIds = ["breezenet", "muguang", "feimaoyun"];
      render();
    });
  }

  render();
})();
