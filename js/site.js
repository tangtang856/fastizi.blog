// Fastizi.blog 轻量交互脚本（移动端菜单 + 首页全球节点地图交互，无外部框架依赖）
(function () {
  var btn = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-nav-wrap]");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      nav.classList.toggle("is-open", !expanded);
    });
  }

  // 顶部「联系我们」弹窗交互 + 一键复制账号/邮箱
  var contactWrap = document.querySelector("[data-contact-wrap]");
  var contactToggle = document.querySelector("[data-contact-toggle]");
  var contactPanel = document.querySelector("[data-contact-panel]");
  if (contactWrap && contactToggle && contactPanel) {
    function closeContact() {
      contactPanel.hidden = true;
      contactToggle.setAttribute("aria-expanded", "false");
      contactWrap.classList.remove("is-open");
    }

    contactToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = contactPanel.hidden;
      if (willOpen && nav && nav.classList.contains("is-open") && btn) {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }
      contactPanel.hidden = !willOpen;
      contactToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
      contactWrap.classList.toggle("is-open", willOpen);
    });

    document.addEventListener("click", function (e) {
      if (!contactPanel.hidden && !contactWrap.contains(e.target)) {
        closeContact();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !contactPanel.hidden) {
        closeContact();
        contactToggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = copyBtn.getAttribute("data-copy") || "";
      if (!text) return;
      var orig = copyBtn.textContent;
      function markCopied() {
        copyBtn.textContent = "已复制";
        copyBtn.classList.add("is-copied");
        setTimeout(function () {
          copyBtn.textContent = orig;
          copyBtn.classList.remove("is-copied");
        }, 1600);
      }
      function fallbackCopy() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); markCopied(); } catch (_) {}
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  });

  var mapDock = document.querySelector("[data-node-map]");
  if (!mapDock) return;

  var regions = {
    hk: {
      title: "香港 HK · 14/14 品牌全覆盖（参考延迟 10–22 ms）",
      desc: "IEPL/IPLC 主力低延迟入口，适合日常高速浏览与涉外办公。",
      link: "recommend/stable/index.html",
      linkText: "查看稳定节点推荐 →"
    },
    tw: {
      title: "台湾 TW · 14/14 品牌全覆盖（参考延迟 15–32 ms）",
      desc: "支持 B站港澳台限定番剧、巴哈姆特与繁中流媒体解锁。",
      link: "blog/bilibili-hk-tw-anime/index.html",
      linkText: "查看港澳台番剧解锁 →"
    },
    jp: {
      title: "日本 JP · 14/14 品牌全覆盖（参考延迟 30–52 ms）",
      desc: "适合 ChatGPT / Claude / 动画疯与日服游戏低延迟联机。",
      link: "recommend/ai/index.html",
      linkText: "查看 AI 专用推荐 →"
    },
    sg: {
      title: "新加坡 SG · 14/14 品牌全覆盖（参考延迟 35–59 ms）",
      desc: "东南亚主力枢纽，兼顾 ChatGPT、Netflix 与 TikTok 解锁。",
      link: "recommend/streaming/index.html",
      linkText: "查看流媒体解锁推荐 →"
    },
    kr: {
      title: "韩国 KR · 飞猫云 / 隐形人覆盖（参考延迟 33–35 ms）",
      desc: "适合韩区流媒体、韩服游戏与东北亚补充线路。",
      link: "blog/korea-node-airports/index.html",
      linkText: "查看含韩国节点机场 →"
    },
    us: {
      title: "美国 US · 14/14 品牌全覆盖（参考延迟 115–146 ms）",
      desc: "全量 AI 工具免风控、美区 Apple ID / PayPal 与美区流媒体。",
      link: "blog/hbo-max-hulu-access/index.html",
      linkText: "查看美区流媒体指南 →"
    },
    eu: {
      title: "欧洲 EU（英国 / 德国）· 7 家建档品牌覆盖（参考 129–172 ms）",
      desc: "浪网 WaveNet 覆盖英德双区，暮光含德国，微风/隐形人/灵猫/跨界/梯子云含英国。",
      link: "blog/europe-uk-de-node-airports/index.html",
      linkText: "查看欧洲节点全整理 →"
    }
  };

  var titleEl = mapDock.querySelector("[data-map-title]");
  var descEl = mapDock.querySelector("[data-map-desc]");
  var linkEl = mapDock.querySelector("[data-map-link]");
  var pills = mapDock.querySelectorAll("[data-region]");
  var nodes = mapDock.querySelectorAll(".map-node[data-region]");

  function selectRegion(key) {
    var info = regions[key];
    if (!info) return;
    if (titleEl) titleEl.textContent = info.title;
    if (descEl) descEl.textContent = info.desc;
    if (linkEl) {
      linkEl.setAttribute("href", info.link);
      linkEl.textContent = info.linkText;
    }
    pills.forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-region") === key);
    });
    nodes.forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-region") === key);
    });
  }

  pills.forEach(function (el) {
    el.addEventListener("click", function () {
      selectRegion(el.getAttribute("data-region"));
    });
  });

  nodes.forEach(function (el) {
    el.addEventListener("click", function () {
      selectRegion(el.getAttribute("data-region"));
    });
  });
})();
