import type { Airport, Plan } from "../../src/data/airports";
import { calculateCostPerGBCNY, getOverallScore, toMonthlyCNY } from "../../src/data/airports";

export const SITE_DOMAIN = "https://fastizi.blog";
export const SITE_NAME = "快梯观察";
export const TODAY = "2026-12-04";
export const INDEXNOW_KEY = "f4a9c2e81b7d4039a6e5c1f82d9b4703";

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function prefixForPath(relFilePath: string): string {
  const parts = relFilePath.split("/").filter(Boolean);
  const depth = Math.max(0, parts.length - 1);
  return "../".repeat(depth);
}

export function canonicalUrl(relFilePath: string): string {
  if (relFilePath === "index.html") return `${SITE_DOMAIN}/`;
  if (relFilePath === "404.html") return `${SITE_DOMAIN}/404.html`;
  if (relFilePath.endsWith("/index.html")) {
    return `${SITE_DOMAIN}/${relFilePath.slice(0, -"index.html".length)}`;
  }
  return `${SITE_DOMAIN}/${relFilePath}`;
}

export function formatCycle(cycle: Plan["cycle"]): string {
  const map: Record<Plan["cycle"], string> = {
    monthly: "月付",
    quarterly: "季付",
    annual: "年付",
    "one-time": "不限时按量"
  };
  return map[cycle];
}

export function formatPrice(plan: Plan): string {
  if (plan.price <= 0) return "以官网结算为准";
  return plan.currency === "USD" ? `$${plan.price.toFixed(2)}` : `¥${plan.price}`;
}

export function formatStartingPrice(airport: Airport): string {
  if (!airport.startingPrice) return "尚未核实";
  return airport.currency === "USD"
    ? `$${airport.startingPrice.toFixed(2)}/月起`
    : `¥${airport.startingPrice}/月起`;
}

export function formatStatusBadge(status: Airport["testStatus"]): string {
  if (status === "tested") return '<span class="badge badge-success">含实测记录</span>';
  if (status === "official-data") return '<span class="badge badge-info">官方公开资料（测速尚未核实）</span>';
  return '<span class="badge badge-warn">部分资料尚未核实</span>';
}

export function formatStatusText(status: Airport["testStatus"]): string {
  if (status === "tested") return "含实测记录";
  if (status === "official-data") return "官方公开资料（未包含实时测速）";
  return "尚未核实（仅参考历史公开档案）";
}

export function getBestVerifiedMonthlyPlan(airport: Airport): { plan: Plan; costPerGB: number } | null {
  let best: { plan: Plan; costPerGB: number } | null = null;
  for (const plan of airport.plans) {
    if (plan.cycle !== "monthly" || !plan.verified) continue;
    const c = calculateCostPerGBCNY(plan);
    if (c !== null && (!best || c < best.costPerGB)) {
      best = { plan, costPerGB: c };
    }
  }
  return best;
}

export function getRepresentativeTraffic(airport: Airport): string {
  const monthly = airport.plans.find((p) => p.cycle === "monthly" && p.trafficGB > 0);
  if (monthly) return `${monthly.trafficGB}GB/月（${monthly.name}）`;
  const first = airport.plans[0];
  if (first && first.trafficGB > 0) return `${first.trafficGB}GB（${formatCycle(first.cycle)}）`;
  return "尚未核实";
}

export interface BreadcrumbItem {
  label: string;
  relPath?: string;
}

export interface PageMeta {
  relFilePath: string;
  title: string;
  description: string;
  keywords?: string;
  activeNav: "home" | "recommend" | "ranking" | "review" | "compare" | "guides" | "blog" | "other";
  noindex?: boolean;
  ogType?: "website" | "article";
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
  extraScripts?: string[];
  bodyHtml: string;
}

export function renderBreadcrumbHtml(items: BreadcrumbItem[] | undefined, prefix: string): string {
  if (!items || items.length === 0) return "";
  const lis = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      if (isLast || !item.relPath) {
        return `<li aria-current="page">${escapeHtml(item.label)}</li>`;
      }
      return `<li><a href="${prefix}${item.relPath}">${escapeHtml(item.label)}</a></li>`;
    })
    .join("");
  return `<nav class="breadcrumb" aria-label="面包屑导航"><div class="container"><ol>${lis}</ol></div></nav>`;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[] | undefined): Record<string, unknown> | null {
  if (!items || items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.relPath ? { item: canonicalUrl(item.relPath) } : {})
    }))
  };
}

export function renderPage(meta: PageMeta): string {
  const prefix = prefixForPath(meta.relFilePath);
  const canUrl = canonicalUrl(meta.relFilePath);
  const robots = meta.noindex ? "noindex, nofollow" : "index, follow";
  const ogType = meta.ogType || "website";

  const schemas: Record<string, unknown>[] = [...(meta.schemas || [])];
  const bcSchema = buildBreadcrumbSchema(meta.breadcrumbs);
  if (bcSchema) schemas.push(bcSchema);

  const schemaScripts = schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n  ");

  const extraScripts = (meta.extraScripts || [])
    .map((s) => `<script src="${prefix}${s}" defer></script>`)
    .join("\n  ");

  const navItems: Array<{ key: PageMeta["activeNav"]; label: string; path: string }> = [
    { key: "home", label: "首页", path: "index.html" },
    { key: "recommend", label: "机场推荐", path: "recommend/index.html" },
    { key: "ranking", label: "机场排行", path: "ranking/overall/index.html" },
    { key: "review", label: "机场评测", path: "review/index.html" },
    { key: "compare", label: "机场对比", path: "compare/index.html" },
    { key: "guides", label: "使用教程", path: "guides/index.html" },
    { key: "blog", label: "博客文章", path: "blog/index.html" }
  ];

  const navHtml = navItems
    .map((n) => {
      const current = meta.activeNav === n.key ? ' aria-current="page"' : "";
      return `<li><a href="${prefix}${n.path}"${current}>${n.label}</a></li>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(meta.title)}</title>
  <meta name="description" content="${escapeHtml(meta.description)}">
  ${meta.keywords ? `<meta name="keywords" content="${escapeHtml(meta.keywords)}">` : ""}
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${escapeHtml(canUrl)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:title" content="${escapeHtml(meta.title)}">
  <meta property="og:description" content="${escapeHtml(meta.description)}">
  <meta property="og:url" content="${escapeHtml(canUrl)}">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:locale" content="zh_CN">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(meta.title)}">
  <meta name="twitter:description" content="${escapeHtml(meta.description)}">
  <link rel="icon" type="image/svg+xml" href="${prefix}images/favicon.svg">
  <link rel="stylesheet" href="${prefix}css/style.css">
  ${schemaScripts}
</head>
<body id="top">
  <div class="top-strip">
    <div class="container top-strip-inner">
      <span>快梯观察（fastizi.blog）· 2026 中文机场节点数据库 · 14 家档案 · 100 篇指南 · 30 篇教程</span>
      <span><a href="${prefix}editorial-policy/index.html">公开参数核验准则</a> · <a href="${prefix}compare/index.html">横向比较工具</a></span>
    </div>
  </div>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-logo" href="${prefix}index.html">
        <span class="brand-badge" aria-hidden="true">快</span>
        <span class="brand-title-wrap">
          <span class="brand-name">快梯观察</span>
          <span class="brand-domain">fastizi.blog</span>
        </span>
      </a>
      <nav class="nav-wrap" id="primary-nav" data-nav-wrap aria-label="主导航">
        <ul class="nav-links">
          ${navHtml}
        </ul>
      </nav>
      <div class="header-actions">
        <div class="contact-dropdown" data-contact-wrap>
          <button class="contact-trigger" type="button" data-contact-toggle aria-expanded="false" aria-haspopup="dialog" aria-controls="header-contact-panel">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>联系我们</span>
          </button>
          <div class="contact-popover" id="header-contact-panel" data-contact-panel role="dialog" aria-label="快梯观察 官方联络通道" hidden>
            <div class="contact-pop-head">
              <span class="contact-pop-badge">官方通道 · 24h 内响应</span>
              <strong>商务合作、品牌收录与内容勘误</strong>
              <p>欢迎机场服务商申请建档核验、提交最新套餐变动凭证，或咨询站务与选型建议。</p>
            </div>
            <div class="contact-channel-list">
              <div class="contact-channel-card">
                <div class="contact-channel-info">
                  <span class="contact-channel-icon contact-icon-gmail" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </span>
                  <div>
                    <div class="contact-channel-title">Gmail 官方邮箱</div>
                    <div class="contact-channel-val">xintangtang888@gmail.com</div>
                  </div>
                </div>
                <div class="contact-channel-btns">
                  <a class="btn-ch btn-ch-gmail" href="mailto:xintangtang888@gmail.com?subject=%E5%BF%AB%E6%A2%AF%E8%A7%82%E5%AF%9F%20(fastizi.blog)%20%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C%E4%B8%8E%E8%B5%84%E6%96%99%E6%A0%B8%E9%AA%8C">写邮件</a>
                  <button class="btn-ch-copy" type="button" data-copy="xintangtang888@gmail.com">复制</button>
                </div>
              </div>
              <div class="contact-channel-card">
                <div class="contact-channel-info">
                  <span class="contact-channel-icon contact-icon-tg" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                  </span>
                  <div>
                    <div class="contact-channel-title">Telegram 即时沟通</div>
                    <div class="contact-channel-val">@xintangtang</div>
                  </div>
                </div>
                <div class="contact-channel-btns">
                  <a class="btn-ch btn-ch-tg" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">去联系</a>
                  <button class="btn-ch-copy" type="button" data-copy="@xintangtang">复制</button>
                </div>
              </div>
            </div>
            <div class="contact-pop-foot">
              <span>附带品牌名称或页面链接处理更快</span>
              <a href="${prefix}contact/index.html">详细联络说明 →</a>
            </div>
          </div>
        </div>
        <form class="header-search-form" action="${prefix}search/index.html" method="get" role="search">
          <label for="top-q" class="sr-only">搜索机场、教程或关键词</label>
          <input id="top-q" name="q" type="search" placeholder="搜索机场 / 教程...">
          <button type="submit">搜索</button>
        </form>
        <a class="search-btn-mobile" href="${prefix}search/index.html" aria-label="站内搜索">搜索</a>
        <button class="menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="primary-nav">菜单</button>
      </div>
    </div>
  </header>

  ${renderBreadcrumbHtml(meta.breadcrumbs, prefix)}

  <main>
    ${meta.bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-title">快梯观察（fastizi.blog）中文机场资讯与核验导航</div>
          <p>专注机场推荐、性价比机场核算、VPN 机场节点技术科普与全平台客户端教程。坚持公开参数与未核实标注原则，不虚构任何测速评分。</p>
        </div>
        <div>
          <div class="footer-title">网站导航</div>
          <ul class="footer-links">
            <li><a href="${prefix}index.html">首页</a></li>
            <li><a href="${prefix}recommend/index.html">机场推荐专题</a></li>
            <li><a href="${prefix}ranking/index.html">排行榜中心</a></li>
            <li><a href="${prefix}ranking/overall/index.html">综合排行榜</a></li>
            <li><a href="${prefix}compare/index.html">机场横向对比</a></li>
            <li><a href="${prefix}guides/index.html">使用教程中心</a></li>
            <li><a href="${prefix}glossary/index.html">知识百科</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-title">数据库与评测</div>
          <ul class="footer-links">
            <li><a href="${prefix}airport/index.html">机场资料库</a></li>
            <li><a href="${prefix}review/index.html">独立品牌评测</a></li>
            <li><a href="${prefix}ranking/value/index.html">性价比排行榜</a></li>
            <li><a href="${prefix}blog/index.html">选型指南博客</a></li>
            <li><a href="${prefix}sitemap.xml">XML Sitemap</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-title">合规与站点说明</div>
          <ul class="footer-links">
            <li><a href="${prefix}editorial-policy/index.html">编辑政策</a></li>
            <li><a href="${prefix}about/index.html">关于我们</a></li>
            <li><a href="${prefix}contact/index.html">联系方式</a></li>
            <li><a href="${prefix}privacy-policy/index.html">隐私政策</a></li>
            <li><a href="${prefix}disclaimer/index.html">免责声明</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 快梯观察（fastizi.blog）· 内容仅供技术研究与公开信息核验参考</span>
        <span>最近核验日期：${TODAY}</span>
      </div>
    </div>
  </footer>

  <script src="${prefix}js/site.js" defer></script>
  ${extraScripts}
</body>
</html>`;
}

export function renderRankPill(rank: number): string {
  const cls = rank === 1 ? " rank-1" : rank === 2 ? " rank-2" : rank === 3 ? " rank-3" : "";
  return `<span class="rank-pill${cls}">#${rank}</span>`;
}

export function renderScoreMeter(score: number): string {
  const pct = Math.max(0, Math.min(100, score));
  return `<div class="score-meter">
  <div class="score-track" aria-hidden="true"><div class="score-fill" style="width:${pct}%"></div></div>
  <span class="score-val">${score}/100</span>
</div>`;
}

export function renderReviewScorecardBanner(airport: Airport): string {
  const total = getOverallScore(airport);
  const s = airport.publicDimensionScores;
  const dims = [
    { label: "计费透明与月付门槛", val: s.billingTransparency },
    { label: "线路架构与稳定设计", val: s.architectureStability },
    { label: "协议生态与客户端兼容", val: s.clientEcosystem },
    { label: "并发限制与解锁声明", val: s.deviceAndUnlock }
  ];
  return `<div class="scorecard-banner">
  <div class="scorecard-total">
    <strong class="big-num">${total}</strong>
    <span>公开维度综合分 / 100</span>
  </div>
  <div class="scorecard-bars">
    ${dims
      .map(
        (d) => `<div>
      <div class="sub-bar-head"><span>${d.label}</span><strong>${d.val} / 25</strong></div>
      <div class="score-track" style="background:rgba(255,255,255,0.16);"><div class="score-fill" style="width:${d.val * 4}%"></div></div>
    </div>`
      )
      .join("\n")}
  </div>
</div>`;
}

export function renderAirportCard(airport: Airport, prefix: string, featured = false, rank?: number): string {
  const bestMonthly = getBestVerifiedMonthlyPlan(airport);
  const costText = bestMonthly ? `约 ¥${bestMonthly.costPerGB.toFixed(3)}/GB（${bestMonthly.plan.name}）` : "尚未核实";
  const trafficText = getRepresentativeTraffic(airport);
  const score = getOverallScore(airport);

  const promoBadge = airport.promoCode
    ? `<span class="promo-ticket">券 ${escapeHtml(airport.promoCode)}</span>`
    : "";

  return `<article class="card${featured ? " card-spotlight" : ""}">
  <div class="card-meta" style="justify-content:space-between;">
    <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
      ${rank ? renderRankPill(rank) : ""}
      ${formatStatusBadge(airport.testStatus)}
      ${promoBadge}
    </div>
    <div style="min-width:125px;">${renderScoreMeter(score)}</div>
  </div>
  <h3 class="card-title"><a href="${prefix}review/${airport.slug}/index.html">${escapeHtml(airport.name)}</a></h3>
  <p>${escapeHtml(airport.description)}</p>
  <div class="spec-list">
    <div class="spec-item"><strong>起步参考价</strong><span>${escapeHtml(formatStartingPrice(airport))}</span></div>
    <div class="spec-item"><strong>代表套餐流量</strong><span>${escapeHtml(trafficText)}</span></div>
    <div class="spec-item"><strong>线路类型</strong><span>${escapeHtml(airport.lineType)}</span></div>
    <div class="spec-item"><strong>每 GB 折算</strong><span>${escapeHtml(costText)}</span></div>
  </div>
  <p><strong>适合人群：</strong>${escapeHtml(airport.suitableFor.slice(0, 2).join("、"))}</p>
  <div class="pros-cons">
    <div class="pros-box"><strong>主要优点</strong><ul>${airport.advantages.slice(0, 2).map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul></div>
    <div class="cons-box"><strong>注意事项</strong><ul>${airport.cautions.slice(0, 2).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></div>
  </div>
  <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:auto;padding-top:0.35rem;">
    <a class="btn btn-primary btn-sm" href="${escapeHtml(airport.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">前往官网</a>
    <a class="btn btn-secondary btn-sm" href="${prefix}review/${airport.slug}/index.html">深度评测</a>
    <a class="btn btn-secondary btn-sm" href="${prefix}airport/${airport.slug}/index.html">套餐与测速</a>
  </div>
</article>`;
}

export function renderCompactBrandCard(airport: Airport, rank: number, prefix: string): string {
  const bestMonthly = getBestVerifiedMonthlyPlan(airport);
  const costText = bestMonthly ? `约 ¥${bestMonthly.costPerGB.toFixed(3)}/GB` : "尚未核实";
  const trafficText = getRepresentativeTraffic(airport);
  const score = getOverallScore(airport);

  return `<article class="card">
  <div class="card-meta" style="justify-content:space-between;">
    <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
      ${renderRankPill(rank)}
      <span class="badge badge-info">${escapeHtml(airport.lineType)}</span>
      ${airport.promoCode ? `<span class="promo-ticket">券 ${escapeHtml(airport.promoCode)}</span>` : ""}
    </div>
    <div style="min-width:118px;">${renderScoreMeter(score)}</div>
  </div>
  <h3 class="card-title"><a href="${prefix}review/${airport.slug}/index.html">${escapeHtml(airport.name)}</a></h3>
  <div class="spec-list">
    <div class="spec-item"><strong>起步价</strong><span>${escapeHtml(formatStartingPrice(airport))}</span></div>
    <div class="spec-item"><strong>流量与单价</strong><span>${escapeHtml(trafficText)} · ${escapeHtml(costText)}</span></div>
    <div class="spec-item"><strong>支持协议</strong><span>${escapeHtml(airport.protocols.join(" / "))}</span></div>
    <div class="spec-item"><strong>设备限制</strong><span>${escapeHtml(airport.deviceLimit || "以官网为准")}</span></div>
  </div>
  <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:auto;padding-top:0.25rem;">
    <a class="btn btn-primary btn-sm" href="${escapeHtml(airport.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">立即前往官网</a>
    <a class="btn btn-secondary btn-sm" href="${prefix}review/${airport.slug}/index.html">查看评测</a>
    <a class="btn btn-secondary btn-sm" href="${prefix}airport/${airport.slug}/index.html">测速档案</a>
  </div>
</article>`;
}

export function renderMonthlyPriceSummary(airport: Airport): string {
  const monthly = airport.plans.find((p) => p.cycle === "monthly");
  if (!monthly) return formatStartingPrice(airport);
  const cny = toMonthlyCNY(monthly);
  if (monthly.currency === "USD" && cny !== null) {
    return `${formatPrice(monthly)}/月（折合约 ¥${cny.toFixed(1)}）`;
  }
  return `${formatPrice(monthly)}/月`;
}

export function renderNodeBenchmarksTable(airport: Airport): string {
  if (!airport.nodeBenchmarks || airport.nodeBenchmarks.length === 0) {
    return `<p>节点测速基准表：尚未核实。</p>`;
  }
  return `<div class="table-wrap" style="margin-bottom:1.25rem;">
  <table>
    <thead>
      <tr>
        <th style="width:27%;">地区与参考机房</th>
        <th style="width:22%;">延迟 · 抖动 · 丢包</th>
        <th style="width:13%;">峰值速率</th>
        <th style="width:15%;">4K 参考吞吐</th>
        <th style="width:23%;">适用场景</th>
      </tr>
    </thead>
    <tbody>
      ${airport.nodeBenchmarks
        .map(
          (row) => `<tr>
        <td><strong>${escapeHtml(row.region)}</strong><span class="table-sub">${escapeHtml(row.datacenter)}</span></td>
        <td><strong>${escapeHtml(row.ping)}</strong><span class="table-sub">抖动 ${escapeHtml(row.jitter)} · 丢包 ${escapeHtml(row.packetLoss)}</span></td>
        <td><strong>${escapeHtml(row.peakDownload)}</strong></td>
        <td>${escapeHtml(row.youtube4k)}</td>
        <td>${escapeHtml(row.bestFor)}</td>
      </tr>`
        )
        .join("\n")}
    </tbody>
  </table>
</div>
<p class="section-subtitle">注：上表机房节点与 20:30–22:30 抽测基准数据提取自外部公开档案（jiediantuijian.shop 2026-11-26 记录），仅供横向参数参考；本站未运行独立实机测速，不同宽带实测结果请以个人月付体验为准。</p>`;
}

export interface PagerLink {
  label: string;
  title: string;
  href: string;
}

export function renderPostPager(
  prev: PagerLink,
  next: PagerLink,
  hub: { label: string; href: string },
  positionText: string
): string {
  return `<nav class="post-pager" aria-label="上下篇阅读导航">
  <a class="pager-card" href="${escapeHtml(prev.href)}">
    <span class="pager-dir">← ${escapeHtml(prev.label)}</span>
    <span class="pager-title">${escapeHtml(prev.title)}</span>
  </a>
  <a class="pager-card pager-next" href="${escapeHtml(next.href)}">
    <span class="pager-dir">${escapeHtml(next.label)} →</span>
    <span class="pager-title">${escapeHtml(next.title)}</span>
  </a>
</nav>
<div class="quick-hub-bar">
  <span class="section-subtitle">${escapeHtml(positionText)}</span>
  <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
    <a class="btn btn-secondary btn-sm" href="${escapeHtml(hub.href)}">${escapeHtml(hub.label)}</a>
    <a class="btn btn-secondary btn-sm" href="#top">↑ 回到顶部</a>
  </div>
</div>`;
}
