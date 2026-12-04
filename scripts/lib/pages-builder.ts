import type { Airport } from "../../src/data/airports";
import {
  AIRPORTS,
  USD_TO_CNY_REF,
  calculateCostPerGBCNY,
  getOverallScore,
  toMonthlyCNY
} from "../../src/data/airports";
import type { EditorialArticle, RecommendTopic } from "../../src/data/editorial";
import { AIRPORT_EDITORIALS } from "../../src/data/airport-editorials";
import { EDITORIAL_ARTICLES, RECOMMEND_TOPICS } from "../../src/data/editorial";
import {
  SITE_DOMAIN,
  TODAY,
  canonicalUrl,
  escapeHtml,
  formatCycle,
  formatPrice,
  formatStartingPrice,
  formatStatusBadge,
  formatStatusText,
  getBestVerifiedMonthlyPlan,
  getRepresentativeTraffic,
  prefixForPath,
  renderAirportCard,
  renderCompactBrandCard,
  renderMonthlyPriceSummary,
  renderNodeBenchmarksTable,
  renderPage,
  renderRankPill,
  renderPostPager,
  renderReviewScorecardBanner,
  renderScoreMeter
} from "./templates";

function getSortedOverall(): Airport[] {
  return [...AIRPORTS].sort((a, b) => getOverallScore(b) - getOverallScore(a));
}

export function buildHomePage(): { relPath: string; html: string; title: string; desc: string; keywords: string; cat: string; catLabel: string } {
  const prefix = prefixForPath("index.html");
  const sortedOverall = getSortedOverall();
  const guides = EDITORIAL_ARTICLES.filter((a) => a.section === "guides");
  const blogs = EDITORIAL_ARTICLES.filter((a) => a.section === "blog");
  const glossary = EDITORIAL_ARTICLES.filter((a) => a.section === "glossary");

  const homeFaq = [
    {
      q: "机场推荐怎么选才不容易踩坑？",
      a: "优先选择支持低门槛月付的机场或 VPN 机场，核对节点是否存在 2x/10x 流量倍率，确认兼容 Clash Verge Rev 或 Shadowrocket 等主流开源客户端，并避免一次性购买来路不明的超低价年付套餐。"
    },
    {
      q: "VPN 机场和传统商业 VPN 有什么区别？",
      a: "日常讨论的“机场”通常指基于 Shadowsocks、Trojan、VLESS 等协议的代理订阅服务，支持规则分流（国内直连、海外走节点）；传统商业 VPN 多走全局加密隧道，在复杂跨境网络环境下的稳定连通率通常不如专线机场节点。"
    },
    {
      q: "性价比机场的每 GB 成本应该怎么算？",
      a: "应使用“月付折算价格 ÷（月度标称流量 ÷ 常用节点倍率）”进行核算，且必须把月付、年付和按量不限时流量包分开比较。"
    },
    {
      q: "为什么本站排行榜没有贴出晚高峰测速跑分图？",
      a: "测速跑分受测试地点、宽带运营商与时段影响极大。为避免虚构测试结果，Fastizi.blog 只采用公开可核验的参数与计费规则进行排序，所有尚未经过连续实测的速率数据均明确标注为“尚未核实”。"
    }
  ];

  const topThree = AIRPORTS.slice(0, 3);
  const restBrands = AIRPORTS.slice(3);

  const bodyHtml = `
  <!-- Section 2: Hero (高质感深邃科技渐变门户 + 全球节点分布路由地图) -->
  <section class="hero-portal">
    <div class="container hero-grid">
      <div>
        <span class="hero-eyebrow">2026 中文机场与 VPN 节点独立核验平台</span>
        <h1>机场推荐、梯子推荐与节点选购指南：结构化核验、套餐对比与教程</h1>
        <p class="hero-lead">
          Fastizi.blog 面向需要稳定跨境网络访问的用户，围绕<strong>机场推荐</strong>、<strong>性价比机场</strong>、<strong>梯子推荐</strong>与 <strong>VPN 节点</strong>建立透明参数档案。坚持按纯月付每 GB 成本、IEPL/IPLC 专线架构、协议兼容与地区测速参考给出客观决策依据。
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${prefix}ranking/overall/index.html">查看 #1–#14 综合排行</a>
          <a class="btn btn-emerald" href="${prefix}ranking/value/index.html">性价比每 GB 核算</a>
          <a class="btn btn-hero-outline" href="${prefix}compare/index.html">横向对比矩阵</a>
          <a class="btn btn-hero-outline" href="${prefix}guides/index.html">30 篇客户端教程</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat-box"><strong>14 家</strong><span>建档品牌与优惠码</span></div>
          <div class="hero-stat-box"><strong>100 篇</strong><span>选型与技术指南</span></div>
          <div class="hero-stat-box"><strong>30 篇</strong><span>全平台实操教程</span></div>
          <div class="hero-stat-box"><strong>100%</strong><span>相对路径秒开体验</span></div>
        </div>
        <p class="hero-note">透明核验声明：外部节点抽测参考提取自公开档案（jiediantuijian.shop），未由本站独立实测的数据均明确标注来源与“尚未核实”。</p>
      </div>

      <aside class="spotlight-dock" data-node-map aria-label="全球节点分布与专线路由地图">
        <div class="spotlight-dock-head">
          <h2>全球机场节点分布图</h2>
          <span class="badge badge-info">7 大区域 · 专线互联</span>
        </div>

        <div class="node-map-box">
          <svg class="node-map-svg" viewBox="0 0 420 215" role="img" aria-label="中国大陆 BGP 入口至香港、台湾、日本、韩国、新加坡、美国与欧洲节点路由示意地图">
            <defs>
              <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#34d399"/>
                <stop offset="100%" stop-color="#38bdf8"/>
              </linearGradient>
            </defs>
            <!-- Subtle Grid -->
            <line class="map-grid-line" x1="0" y1="54" x2="420" y2="54"/>
            <line class="map-grid-line" x1="0" y1="108" x2="420" y2="108"/>
            <line class="map-grid-line" x1="0" y1="162" x2="420" y2="162"/>
            <line class="map-grid-line" x1="105" y1="0" x2="105" y2="215"/>
            <line class="map-grid-line" x1="210" y1="0" x2="210" y2="215"/>
            <line class="map-grid-line" x1="315" y1="0" x2="315" y2="215"/>

            <!-- Stylized Continents -->
            <!-- North America -->
            <path class="map-land" d="M22,38 L66,28 L108,36 L118,58 L98,84 L82,98 L68,108 L54,96 L38,76 L24,56 Z"/>
            <!-- South America -->
            <path class="map-land" d="M84,116 L108,124 L120,152 L104,192 L88,186 L78,148 Z"/>
            <!-- Europe -->
            <path class="map-land" d="M180,36 L224,28 L236,52 L218,74 L186,72 L176,54 Z"/>
            <!-- Africa -->
            <path class="map-land" d="M182,82 L222,82 L238,118 L220,166 L196,162 L178,118 Z"/>
            <!-- Asia / China / East Asia -->
            <path class="map-land" d="M236,36 L332,32 L352,58 L338,94 L308,116 L282,118 L254,98 L234,74 Z"/>
            <!-- Oceania -->
            <path class="map-land" d="M318,144 L362,140 L372,174 L334,180 L316,162 Z"/>

            <!-- IEPL / BGP Routing Arcs from CN Entry (296, 86) -->
            <path class="map-arc" d="M296,86 Q298,100 299,105"/> <!-- HK -->
            <path class="map-arc" d="M296,86 Q312,92 316,98"/>  <!-- TW -->
            <path class="map-arc" d="M296,86 Q320,76 326,78"/>  <!-- KR -->
            <path class="map-arc" d="M296,86 Q334,68 346,78"/>  <!-- JP -->
            <path class="map-arc" d="M296,86 Q290,118 294,132"/> <!-- SG -->
            <path class="map-arc" d="M296,86 Q360,34 405,64"/>  <!-- Pacific to US West -->
            <path class="map-arc" d="M4,66 Q30,70 52,72"/>     <!-- US West Entry -->
            <path class="map-arc" d="M296,86 Q248,44 202,52"/>  <!-- EU -->

            <!-- Origin: CN BGP -->
            <g class="map-node is-origin">
              <circle class="map-pulse" cx="296" cy="86" r="5" style="stroke:#34d399;"/>
              <circle class="dot" cx="296" cy="86" r="4"/>
              <text x="260" y="82">CN 入口</text>
            </g>

            <!-- HK -->
            <g class="map-node is-active" data-region="hk">
              <circle class="map-pulse" cx="299" cy="105" r="4"/>
              <circle class="dot" cx="299" cy="105" r="4.2"/>
              <text x="275" y="116">HK</text>
            </g>
            <!-- TW -->
            <g class="map-node" data-region="tw">
              <circle class="dot" cx="316" cy="98" r="3.6"/>
              <text x="322" y="101">TW</text>
            </g>
            <!-- KR -->
            <g class="map-node" data-region="kr">
              <circle class="dot" cx="326" cy="78" r="3.6"/>
              <text x="321" y="70">KR</text>
            </g>
            <!-- JP -->
            <g class="map-node" data-region="jp">
              <circle class="map-pulse" cx="346" cy="78" r="4"/>
              <circle class="dot" cx="346" cy="78" r="4"/>
              <text x="353" y="81">JP</text>
            </g>
            <!-- SG -->
            <g class="map-node" data-region="sg">
              <circle class="dot" cx="294" cy="132" r="3.8"/>
              <text x="274" y="144">SG</text>
            </g>
            <!-- US -->
            <g class="map-node" data-region="us">
              <circle class="map-pulse" cx="52" cy="72" r="4"/>
              <circle class="dot" cx="52" cy="72" r="4.2"/>
              <text x="59" y="75">US</text>
            </g>
            <!-- EU -->
            <g class="map-node" data-region="eu">
              <circle class="dot" cx="202" cy="52" r="4"/>
              <text x="172" y="45">EU 英/德</text>
            </g>
          </svg>
        </div>

        <div class="map-region-pills" role="group" aria-label="切换节点区域详情">
          <button type="button" class="map-pill is-active" data-region="hk">香港 HK</button>
          <button type="button" class="map-pill" data-region="jp">日本 JP</button>
          <button type="button" class="map-pill" data-region="sg">新加坡 SG</button>
          <button type="button" class="map-pill" data-region="tw">台湾 TW</button>
          <button type="button" class="map-pill" data-region="kr">韩国 KR</button>
          <button type="button" class="map-pill" data-region="us">美国 US</button>
          <button type="button" class="map-pill" data-region="eu">欧洲 EU</button>
        </div>

        <div class="map-readout">
          <strong data-map-title>香港 HK · 14/14 品牌全覆盖（参考延迟 10–22 ms）</strong>
          <span data-map-desc>IEPL/IPLC 主力低延迟入口，适合日常高速浏览与涉外办公。</span>
          <div style="margin-top:0.35rem;">
            <a data-map-link href="${prefix}recommend/stable/index.html">查看稳定节点推荐 →</a>
          </div>
        </div>

        <div style="margin-top:0.85rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
          <a class="btn btn-primary btn-sm" href="${prefix}compare/index.html" style="flex:1;">同屏横向对比</a>
          <a class="btn btn-hero-outline btn-sm" href="${prefix}airport/index.html">全部 14 家档案</a>
        </div>
      </aside>
    </div>
  </section>

  <!-- Section 3: 快速答案（四色顶部图标决策卡） -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div class="section-title-wrap">
          <span class="section-icon" aria-hidden="true">01</span>
          <div>
            <h2>快速答案：下单前先看这 4 条核心决策</h2>
            <p class="section-subtitle">帮初次寻找 VPN 推荐与机场节点的用户在 1 分钟内避开常见陷阱</p>
          </div>
        </div>
      </div>
      <div class="grid grid-4">
        <article class="decision-card">
          <span class="decision-icon">01</span>
          <h3>新手应该如何选择？</h3>
          <p>坚持“先月付 + 通用开源协议（SS/Trojan/VLESS）+ 主流客户端”。首月选用 4.9–24 元月付验证本地宽带体验，满意再续费。</p>
          <a href="${prefix}recommend/beginner/index.html">查看新手专题 →</a>
        </article>
        <article class="decision-card accent-cyan">
          <span class="decision-icon">02</span>
          <h3>哪些因素最值得关注？</h3>
          <p>重点核验线路类型（IEPL/IPLC 专线 vs 中转）、并发设备上限（3–8 台）、欧韩节点覆盖以及 AI/流媒体原生解锁声明。</p>
          <a href="${prefix}blog/how-to-choose-airport/index.html">五个核验维度 →</a>
        </article>
        <article class="decision-card accent-emerald">
          <span class="decision-icon">03</span>
          <h3>如何判断套餐是否划算？</h3>
          <p>用“月付价格 ÷ 实际可用流量”核算每 GB 单价，严格区分纯月付、年付折算（如 7–8 元口径）与不限时按量流量包。</p>
          <a href="${prefix}ranking/value/index.html">查看每 GB 核算 →</a>
        </article>
        <article class="decision-card accent-amber">
          <span class="decision-icon">04</span>
          <h3>购买前应该检查什么？</h3>
          <p>核对专属优惠码与无退款条款、AI（ChatGPT/Claude）地区策略，并常备一套低成本不限时备用订阅防止断网。</p>
          <a href="${prefix}blog/backup-strategy/index.html">主备容灾策略 →</a>
        </article>
      </div>
    </div>
  </section>

  <!-- Section 4: 精选推荐（Top 3 高亮推荐卡 + #4–#14 双栏量化卡片） -->
  <section class="section section-surface">
    <div class="container">
      <div class="section-header">
        <div class="section-title-wrap">
          <span class="section-icon" aria-hidden="true">★</span>
          <div>
            <h2>精选推荐：Top 3 核心首选与全量 14 家核验品牌</h2>
            <p class="section-subtitle">包含参考价、每 GB 单价、协议支持、优惠码及官网直达通道</p>
          </div>
        </div>
        <a class="btn btn-secondary btn-sm" href="${prefix}airport/index.html">进入完整资料库 →</a>
      </div>
      <div class="grid grid-3" style="margin-bottom:1.5rem;">
        ${topThree.map((a, idx) => renderAirportCard(a, prefix, true, idx + 1)).join("\n")}
      </div>
      <h3 style="font-size:1.05rem;margin-bottom:0.85rem;">其余建档品牌快速选购（#4 – #14）</h3>
      <div class="grid grid-2">
        ${restBrands.map((a, idx) => renderCompactBrandCard(a, idx + 4, prefix)).join("\n")}
      </div>
    </div>
  </section>

  <!-- Section 5: 综合排行榜（奖牌徽章 + 可视化评分进度条） -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div class="section-title-wrap">
          <span class="section-icon" aria-hidden="true">#</span>
          <div>
            <h2>综合排行榜（#1–#14 量化维度对比）</h2>
            <p class="section-subtitle">按您指定的品牌顺序列出，并展示公开可核验维度评分（满分 100 分，不含虚构测速）</p>
          </div>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <a class="btn btn-primary btn-sm" href="${prefix}ranking/overall/index.html">综合榜</a>
          <a class="btn btn-secondary btn-sm" href="${prefix}ranking/value/index.html">性价比榜</a>
          <a class="btn btn-secondary btn-sm" href="${prefix}ranking/budget/index.html">低预算榜</a>
          <a class="btn btn-secondary btn-sm" href="${prefix}ranking/stable/index.html">稳定性榜</a>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>排名</th>
              <th>品牌</th>
              <th>月付起步参考</th>
              <th>代表流量</th>
              <th>线路架构</th>
              <th>适合人群</th>
              <th>公开维度分</th>
              <th>操作入口</th>
            </tr>
          </thead>
          <tbody>
            ${sortedOverall
              .map((a, i) => {
                const score = getOverallScore(a);
                return `<tr>
              <td>${renderRankPill(i + 1)}</td>
              <td><strong>${escapeHtml(a.name)}</strong>${a.promoCode ? ` <span class="promo-ticket">券 ${escapeHtml(a.promoCode)}</span>` : ""}<br><small style="color:var(--text-muted);">${escapeHtml(formatStatusText(a.testStatus))}</small></td>
              <td><strong>${escapeHtml(renderMonthlyPriceSummary(a))}</strong></td>
              <td>${escapeHtml(getRepresentativeTraffic(a))}</td>
              <td><span class="badge badge-info">${escapeHtml(a.lineType)}</span></td>
              <td>${escapeHtml(a.suitableFor[0] || "")}</td>
              <td>${renderScoreMeter(score)}</td>
              <td style="white-space:nowrap;"><a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">官网</a> <a class="btn btn-secondary btn-sm" href="${prefix}review/${a.slug}/index.html">评测</a></td>
            </tr>`;
              })
              .join("\n")}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- Section 6: 按需求选择（6 大场景高亮入口卡） -->
  <section class="section section-surface">
    <div class="container">
      <div class="section-header">
        <div class="section-title-wrap">
          <span class="section-icon" aria-hidden="true">❖</span>
          <div>
            <h2>按使用场景选择梯子与机场专题</h2>
            <p class="section-subtitle">快速锁定低预算、纯专线、新手、稳定、AI 或 4K 流媒体方案</p>
          </div>
        </div>
        <a class="btn btn-secondary btn-sm" href="${prefix}recommend/index.html">全部专题 →</a>
      </div>
      <div class="scenario-grid">
        ${RECOMMEND_TOPICS.map(
          (t) => `<a class="scenario-card" href="${prefix}recommend/${t.slug}/index.html">
          <div><span class="badge badge-info">${escapeHtml(t.shortLabel)}</span></div>
          <strong>${escapeHtml(t.name)}</strong>
          <p>${escapeHtml(t.description)}</p>
        </a>`
        ).join("\n")}
      </div>
    </div>
  </section>

  <!-- Section 7: 机场比较（高对比度渐变横幅） -->
  <section class="section">
    <div class="container">
      <div class="compare-banner">
        <div>
          <h2>机场横向比较矩阵工具（支持 2–4 家同屏 PK）</h2>
          <p>自由勾选微风网络、暮光网络、飞猫云、隐形人、飞V 等任意品牌，一屏核对起步价、每 GB 成本、协议栈、并发设备数与优惠码。</p>
        </div>
        <a class="btn btn-hero-outline" href="${prefix}compare/index.html" style="background:#ffffff;color:#1e1b4b;border-color:#ffffff;">立即打开横向对比 →</a>
      </div>
    </div>
  </section>

  <!-- Section 8, 9 & 10: 三栏门户摘要（独立评测 | 客户端教程 | 知识百科） -->
  <section class="section section-surface">
    <div class="container">
      <div class="digest-grid">
        <div class="digest-col">
          <div class="digest-col-head">
            <h2>独立机场评测（14）</h2>
            <a href="${prefix}review/index.html">全部 →</a>
          </div>
          <ul class="digest-list">
            ${AIRPORTS.slice(0, 7)
              .map(
                (a) => `<li>
              <a href="${prefix}review/${a.slug}/index.html">${escapeHtml(a.name)}如何？</a>
              <span class="digest-tag">${escapeHtml(formatStartingPrice(a))}</span>
            </li>`
              )
              .join("\n")}
          </ul>
        </div>

        <div class="digest-col">
          <div class="digest-col-head">
            <h2>客户端教程（${guides.length}）</h2>
            <a href="${prefix}guides/index.html">全部 →</a>
          </div>
          <ul class="digest-list">
            ${guides
              .slice(0, 7)
              .map(
                (g) => `<li>
              <a href="${prefix}guides/${g.slug}/index.html">${escapeHtml(g.h1)}</a>
              <span class="digest-tag">${escapeHtml(g.categoryLabel.split("·")[1]?.trim() || "教程")}</span>
            </li>`
              )
              .join("\n")}
          </ul>
        </div>

        <div class="digest-col">
          <div class="digest-col-head">
            <h2>技术知识百科</h2>
            <a href="${prefix}glossary/index.html">全部 →</a>
          </div>
          <ul class="digest-list">
            ${glossary
              .map(
                (g) => `<li>
              <a href="${prefix}glossary/${g.slug}/index.html">${escapeHtml(g.h1)}</a>
              <span class="digest-tag">${escapeHtml(g.categoryLabel.split("·")[1]?.trim() || "百科")}</span>
            </li>`
              )
              .join("\n")}
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 11: 最新文章（精读卡片组合） -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div class="section-title-wrap">
          <span class="section-icon" aria-hidden="true">✎</span>
          <div>
            <h2>选型指南与深度专题文章（共 ${blogs.length} 篇）</h2>
            <p class="section-subtitle">覆盖避坑防骗、运营商适配、AI 编程防风控、4K 流媒体与 14 品牌横向比较</p>
          </div>
        </div>
        <a class="btn btn-primary btn-sm" href="${prefix}blog/index.html">浏览全部 ${blogs.length} 篇文章 →</a>
      </div>
      <div class="grid grid-3">
        ${blogs
          .slice(0, 6)
          .map(
            (b) => `<article class="card">
          <div class="card-meta">
            <span class="badge badge-info">${escapeHtml(b.categoryLabel)}</span>
            <span>${escapeHtml(b.updatedDate)}</span>
          </div>
          <h3 class="card-title"><a href="${prefix}blog/${b.slug}/index.html">${escapeHtml(b.h1)}</a></h3>
          <p>${escapeHtml(b.description)}</p>
          <a href="${prefix}blog/${b.slug}/index.html" style="margin-top:auto;font-weight:600;">阅读全文 →</a>
        </article>`
          )
          .join("\n")}
      </div>
    </div>
  </section>

  <!-- Section 12: FAQ -->
  <section class="section section-surface">
    <div class="container faq-split">
      <div>
        <h2>常见问题（FAQ）</h2>
        <p class="section-subtitle">围绕机场推荐、VPN 机场节点与性价比每 GB 核算规则的核心问答整理。</p>
        <div style="margin-top:1rem;">
          <a class="btn btn-secondary btn-sm" href="${prefix}editorial-policy/index.html">查看完整编辑核验政策</a>
        </div>
      </div>
      <div class="faq-list">
        ${homeFaq
          .map(
            (f, idx) => `<details class="faq-item"${idx === 0 ? " open" : ""}>
          <summary>${escapeHtml(f.q)}</summary>
          <p>${escapeHtml(f.a)}</p>
        </details>`
          )
          .join("\n")}
      </div>
    </div>
  </section>
  `;

  const title = "2026机场推荐与性价比梯子导航｜VPN机场节点评测与对比 - Fastizi.blog";
  const desc =
    "Fastizi.blog 提供中文机场推荐、VPN 机场节点参数核验、性价比机场每 GB 成本排行、独立评测、横向对比与 Windows/Android/iOS/macOS 全平台教程。";
  const homeKeywords = "机场推荐,机场节点,性价比机场,梯子推荐,vpn,vpn机场,vpn节点,vpn推荐";

  const html = renderPage({
    relFilePath: "index.html",
    title,
    description: desc,
    keywords: homeKeywords,
    activeNav: "home",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Fastizi.blog",
        url: `${SITE_DOMAIN}/`,
        description: desc
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Fastizi.blog",
        url: `${SITE_DOMAIN}/`,
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_DOMAIN}/search/?q={search_term_string}`,
          "query-input": "required name=search_term_string"
        }
      }
    ],
    bodyHtml
  });

  return {
    relPath: "index.html",
    html,
    title,
    desc,
    keywords: "机场推荐,机场节点,性价比机场,梯子推荐,vpn,vpn机场,vpn节点,vpn推荐",
    cat: "home",
    catLabel: "首页"
  };
}

export function buildRecommendPages() {
  const pages: Array<{ relPath: string; html: string; title: string; desc: string; keywords: string; cat: string; catLabel: string }> = [];

  // Hub: recommend/index.html
  {
    const relPath = "recommend/index.html";
    const prefix = prefixForPath(relPath);
    const title = "梯子推荐与按需求机场专题汇总 - Fastizi.blog";
    const desc = "按低预算、高端 IEPL 专线、新手入门、稳定优先、AI 服务与流媒体解锁六大核心场景分类推荐机场与 VPN 节点。";
    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>按使用场景选择梯子与机场推荐专题</h1>
        <p class="hero-lead">不同用途对机场节点的要求差异巨大：日常轻度查阅资料适合低门槛月付，写代码与访问 ChatGPT 看重非港纯净节点，4K 流媒体追剧则看重每 GB 单价。请从下方选择最符合你需求的使用场景。</p>
        <div class="grid grid-3">
          ${RECOMMEND_TOPICS.map(
            (t) => `<article class="card">
            <span class="badge badge-info">${escapeHtml(t.shortLabel)}</span>
            <h2 class="card-title"><a href="${prefix}recommend/${t.slug}/index.html">${escapeHtml(t.name)}</a></h2>
            <p>${escapeHtml(t.quickConclusion)}</p>
            <a class="btn btn-secondary btn-sm" href="${prefix}recommend/${t.slug}/index.html">进入该专题</a>
          </article>`
          ).join("\n")}
        </div>
        <div class="callout" style="margin-top:1.75rem;">
          <strong>下一步建议：</strong>确定场景后，建议前往 <a href="${prefix}ranking/value/index.html">性价比排行榜</a> 核对每 GB 成本，并在 <a href="${prefix}compare/index.html">横向比较工具</a> 中把备选机场放在一起核对条款。
        </div>
      </div>
    </section>`;

    pages.push({
      relPath,
      title,
      desc,
      keywords: "梯子推荐,机场推荐,vpn推荐,按需求选机场",
      cat: "recommend",
      catLabel: "机场推荐",
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        keywords: "梯子推荐,机场推荐,vpn推荐,按需求选机场",
        activeNav: "recommend",
        breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: "机场推荐专题" }],
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Fastizi.blog 机场推荐专题",
            itemListElement: RECOMMEND_TOPICS.map((t, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: t.name,
              url: canonicalUrl(`recommend/${t.slug}/index.html`)
            }))
          }
        ],
        bodyHtml
      })
    });
  }

  // Subtopics
  for (let tIdx = 0; tIdx < RECOMMEND_TOPICS.length; tIdx++) {
    const topic = RECOMMEND_TOPICS[tIdx];
    const prevTopic = RECOMMEND_TOPICS[(tIdx - 1 + RECOMMEND_TOPICS.length) % RECOMMEND_TOPICS.length];
    const nextTopic = RECOMMEND_TOPICS[(tIdx + 1) % RECOMMEND_TOPICS.length];
    const relPath = `recommend/${topic.slug}/index.html`;
    const prefix = prefixForPath(relPath);
    const matched = AIRPORTS.filter((a) => a.categories.includes(topic.slug));
    const related = RECOMMEND_TOPICS.filter((t) => topic.relatedSlugs.includes(t.slug));

    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>${escapeHtml(topic.h1)}</h1>
        <p class="hero-lead">${escapeHtml(topic.intro)}</p>
        <div class="callout">
          <strong>快速结论：</strong>${escapeHtml(topic.quickConclusion.replace(/^结论：/, ""))}
        </div>

        <h2>本专题筛选标准</h2>
        <ul>
          ${topic.selectionCriteria.map((c) => `<li>${escapeHtml(c)}</li>`).join("\n")}
        </ul>

        <h2 style="margin-top:1.75rem;">符合该场景的建档机场</h2>
        <div class="grid grid-2">
          ${matched.map((a) => renderAirportCard(a, prefix)).join("\n")}
        </div>

        <h2 style="margin-top:2rem;">常见疑问（FAQ）</h2>
        <div class="faq-list">
          ${topic.faq
            .map(
              (f) => `<details class="faq-item" open>
            <summary>${escapeHtml(f.q)}</summary>
            <p>${escapeHtml(f.a)}</p>
          </details>`
            )
            .join("\n")}
        </div>

        <div class="card card-muted" style="margin-top:2rem;">
          <h3>相关推荐与延伸工具</h3>
          <ul>
            ${related.map((r) => `<li><a href="${prefix}recommend/${r.slug}/index.html">${escapeHtml(r.name)}</a></li>`).join("")}
            <li><a href="${prefix}ranking/overall/index.html">查看 2026 机场综合排行榜</a></li>
            <li><a href="${prefix}compare/index.html">使用机场横向比较工具对比上述品牌</a></li>
          </ul>
        </div>
        ${renderPostPager(
          { label: "上一推荐专题", title: prevTopic.name, href: `${prefix}recommend/${prevTopic.slug}/index.html` },
          { label: "下一推荐专题", title: nextTopic.name, href: `${prefix}recommend/${nextTopic.slug}/index.html` },
          { label: "返回专题汇总", href: `${prefix}recommend/index.html` },
          `当前专题：第 ${tIdx + 1} / ${RECOMMEND_TOPICS.length} 个场景专题`
        )}
      </div>
    </section>`;

    pages.push({
      relPath,
      title: topic.title,
      desc: topic.description,
      keywords: `${topic.shortLabel},机场推荐,梯子推荐,${topic.name}`,
      cat: "recommend",
      catLabel: "机场推荐",
      html: renderPage({
        relFilePath: relPath,
        title: topic.title,
        description: topic.description,
        keywords: `${topic.shortLabel},机场推荐,梯子推荐,${topic.name}`,
        activeNav: "recommend",
        breadcrumbs: [
          { label: "首页", relPath: "index.html" },
          { label: "机场推荐", relPath: "recommend/index.html" },
          { label: topic.shortLabel }
        ],
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: topic.h1,
            itemListElement: matched.map((a, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: a.name,
              url: canonicalUrl(`review/${a.slug}/index.html`)
            }))
          }
        ],
        bodyHtml
      })
    });
  }

  return pages;
}

export function buildRankingPages() {
  const pages: Array<{ relPath: string; html: string; title: string; desc: string; keywords: string; cat: string; catLabel: string }> = [];

  // Ranking Hub: ranking/index.html
  {
    const relPath = "ranking/index.html";
    const prefix = prefixForPath(relPath);
    const title = "机场排行榜中心：综合榜、性价比榜、低预算与稳定性榜 - Fastizi.blog";
    const desc = "汇总 Fastizi.blog 四大维度机场排行榜，全部采用公开可核验指标与透明每 GB 计算公式。";
    const rankCards = [
      { path: "ranking/overall/index.html", name: "2026 综合排行榜", desc: "依据计费透明度、线路架构、协议兼容与设备政策四项公开维度汇总（满分 100 分）。" },
      { path: "ranking/value/index.html", name: "性价比每 GB 排行榜", desc: "仅纳入已核实月付套餐，按折算月费 ÷ 实际可用流量由低到高排序。" },
      { path: "ranking/budget/index.html", name: "低预算门槛排行榜", desc: "按最低已核实月付起步价格排序，方便控制首月试错成本。" },
      { path: "ranking/stable/index.html", name: "稳定性导向参考榜", desc: "聚焦运营连续性与 IEPL/IPLC/自动换 IP 容灾架构设计。" }
    ];
    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>机场排行榜汇总中心</h1>
        <p class="hero-lead">不同维度决定的排名顺序完全不同。请根据您当前最关注的成本、月付门槛或专线稳定性进入对应榜单。</p>
        <div class="grid grid-2">
          ${rankCards
            .map(
              (c) => `<article class="card">
            <h2 class="card-title"><a href="${prefix}${c.path}">${escapeHtml(c.name)}</a></h2>
            <p>${escapeHtml(c.desc)}</p>
            <a class="btn btn-primary btn-sm" href="${prefix}${c.path}">查看榜单</a>
          </article>`
            )
            .join("\n")}
        </div>
      </div>
    </section>`;
    pages.push({
      relPath,
      title,
      desc,
      keywords: "机场排行榜,性价比机场排行,稳定机场榜单",
      cat: "ranking",
      catLabel: "机场排行",
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        keywords: "机场排行榜,性价比机场排行,稳定机场榜单",
        activeNav: "ranking",
        breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: "排行榜中心" }],
        bodyHtml
      })
    });
  }

  const rankingOrder = [
    { slug: "overall", label: "综合排行榜（100 分制）", path: "ranking/overall/index.html" },
    { slug: "value", label: "性价比每 GB 排行榜", path: "ranking/value/index.html" },
    { slug: "budget", label: "低预算起步价格排行榜", path: "ranking/budget/index.html" },
    { slug: "stable", label: "稳定性导向参考排行榜", path: "ranking/stable/index.html" }
  ];

  const renderRankingPager = (prefix: string, currentSlug: string) => {
    const idx = rankingOrder.findIndex((r) => r.slug === currentSlug);
    const prevR = rankingOrder[(idx - 1 + rankingOrder.length) % rankingOrder.length];
    const nextR = rankingOrder[(idx + 1) % rankingOrder.length];
    return renderPostPager(
      { label: "上一个榜单", title: prevR.label, href: `${prefix}${prevR.path}` },
      { label: "下一个榜单", title: nextR.label, href: `${prefix}${nextR.path}` },
      { label: "排行榜汇总中心", href: `${prefix}ranking/index.html` },
      `第 ${idx + 1} / ${rankingOrder.length} 个榜单`
    );
  };

  // Overall
  {
    const relPath = "ranking/overall/index.html";
    const prefix = prefixForPath(relPath);
    const ranked = getSortedOverall();
    const title = "2026机场综合排行榜：公开维度核验评分 - Fastizi.blog";
    const desc = "基于计费透明度、线路架构、协议兼容与设备政策四项可核验维度的机场综合排行榜，不含虚构测速结果。";

    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>机场综合排行榜（基于公开可核验维度）</h1>
        <p class="section-subtitle">更新时间：${TODAY} · 数据来源：各品牌公开套餐资料与编辑核对记录</p>
        <div class="callout" style="margin-top:1rem;">
          <strong>快速结论：</strong>在当前建档的 14 家品牌中，<strong>微风网络 Breezenet（${getOverallScore(AIRPORTS[0])} 分）</strong>位列综合参考 #1，其次为 <strong>暮光网络（${getOverallScore(AIRPORTS[1])} 分）</strong>、<strong>飞猫云（${getOverallScore(AIRPORTS[2])} 分）</strong>、<strong>无忧（${getOverallScore(AIRPORTS[3])} 分）</strong>与 <strong>灵猫（${getOverallScore(AIRPORTS[4])} 分）</strong>；全部排名按您指定的梯度顺序与公开参数维度核对一致。
        </div>

        <h2>公开排名依据（满分 100 分，不含测速分）</h2>
        <ul>
          <li><strong>计费透明度与月付灵活性（0–25 分）：</strong>是否公开清晰套餐价格、是否支持低风险月付、是否存在隐藏限制。</li>
          <li><strong>公开线路架构与容灾机制（0–25 分）：</strong>是否明确标注 CN2 GIA / BGP / IEPL / IPLC 架构及高可用或换 IP 机制。</li>
          <li><strong>协议与客户端生态（0–25 分）：</strong>是否支持 Clash Verge Rev、Shadowrocket 等开源标准客户端。</li>
          <li><strong>设备并发与解锁说明（0–25 分）：</strong>同时在线设备限制合理性以及 AI/流媒体官方声明覆盖度。</li>
        </ul>

        <h2 style="margin-top:1.5rem;">综合比较表格</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>排名</th>
                <th>品牌</th>
                <th>月付参考起步</th>
                <th>线路类型</th>
                <th>设备策略</th>
                <th>计费分</th>
                <th>架构分</th>
                <th>生态分</th>
                <th>设备解锁分</th>
                <th>总分</th>
                <th>评测</th>
              </tr>
            </thead>
            <tbody>
              ${ranked
                .map((a, idx) => {
                  const s = a.publicDimensionScores;
                  return `<tr>
                <td>${renderRankPill(idx + 1)}</td>
                <td><a href="${prefix}review/${a.slug}/index.html"><strong>${escapeHtml(a.name)}</strong></a>${a.promoCode ? ` <span class="promo-ticket">券 ${escapeHtml(a.promoCode)}</span>` : ""}<br><small>${escapeHtml(formatStatusText(a.testStatus))}</small></td>
                <td>${escapeHtml(renderMonthlyPriceSummary(a))}</td>
                <td><span class="badge badge-info">${escapeHtml(a.lineType)}</span></td>
                <td>${escapeHtml(a.deviceLimit || "尚未核实")}</td>
                <td>${s.billingTransparency}</td>
                <td>${s.architectureStability}</td>
                <td>${s.clientEcosystem}</td>
                <td>${s.deviceAndUnlock}</td>
                <td>${renderScoreMeter(getOverallScore(a))}</td>
                <td style="white-space:nowrap;"><a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">官网</a> <a class="btn btn-secondary btn-sm" href="${prefix}review/${a.slug}/index.html">评测</a></td>
              </tr>`;
                })
                .join("\n")}
            </tbody>
          </table>
        </div>

        <h2 style="margin-top:1.75rem;">各品牌简介与适合人群</h2>
        <div class="grid grid-2">
          ${ranked
            .map(
              (a) => `<article class="card">
            <h3 class="card-title"><a href="${prefix}review/${a.slug}/index.html">${escapeHtml(a.name)}</a></h3>
            <p>${escapeHtml(a.description)}</p>
            <p><strong>适合人群：</strong>${escapeHtml(a.suitableFor.join("、"))}</p>
            <p class="section-subtitle">测速状态：${escapeHtml(a.speedBenchmarkStatus)}</p>
          </article>`
            )
            .join("\n")}
        </div>

        <div class="card card-muted" style="margin-top:1.75rem;">
          <h3>其他维度排行榜与数据来源</h3>
          <ul>
            <li><a href="${prefix}ranking/value/index.html">性价比排行榜（按每 GB 单价实算）</a></li>
            <li><a href="${prefix}ranking/budget/index.html">低预算机场起步价排行榜</a></li>
            <li><a href="${prefix}ranking/stable/index.html">稳定性导向参考排行榜</a></li>
            <li><a href="${prefix}compare/index.html">打开机场横向对比工具</a></li>
          </ul>
          <p class="section-subtitle">数据来源：各品牌公开说明文档与社区参数核对，最近核验：${TODAY}。</p>
        </div>

        ${renderRankingPager(prefix, "overall")}
      </div>
    </section>`;

    pages.push({
      relPath,
      title,
      desc,
      keywords: "机场排行榜,综合机场推荐,vpn机场排名",
      cat: "ranking",
      catLabel: "机场排行",
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        keywords: "机场排行榜,综合机场推荐,vpn机场排名",
        activeNav: "ranking",
        breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: "排行榜", relPath: "ranking/index.html" }, { label: "综合排行榜" }],
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "机场综合排行榜",
            itemListElement: ranked.map((a, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: a.name,
              url: canonicalUrl(`review/${a.slug}/index.html`)
            }))
          }
        ],
        bodyHtml
      })
    });
  }

  // Value Ranking (Strict cost/GB rules from Section 8)
  {
    const relPath = "ranking/value/index.html";
    const prefix = prefixForPath(relPath);
    const title = "性价比机场排行榜：按每GB单价与周期实算对比 - Fastizi.blog";
    const desc = "严格区分月付与年付、折算美元汇率与流量倍率的性价比机场排行榜，未核实或不限时套餐不参与自动排序。";

    const verifiedMonthlyRows = AIRPORTS.flatMap((a) =>
      a.plans
        .filter((p) => p.verified && p.cycle === "monthly")
        .map((p) => ({
          airport: a,
          plan: p,
          monthlyCNY: toMonthlyCNY(p)!,
          costPerGB: calculateCostPerGBCNY(p)!
        }))
    ).sort((a, b) => a.costPerGB - b.costPerGB);

    const excludedAnnualOrQuarterly = AIRPORTS.flatMap((a) =>
      a.plans
        .filter((p) => p.verified && (p.cycle === "annual" || p.cycle === "quarterly"))
        .map((p) => ({
          airport: a,
          plan: p,
          costPerGB: calculateCostPerGBCNY(p)
        }))
    );

    const excludedOneTime = AIRPORTS.flatMap((a) =>
      a.plans
        .filter((p) => p.cycle === "one-time")
        .map((p) => ({ airport: a, plan: p }))
    );

    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>性价比机场排行榜：每 GB 成本透明核算</h1>
        <p class="section-subtitle">更新时间：${TODAY} · 全部建档品牌均以人民币计费</p>
        <div class="callout" style="margin-top:1rem;">
          <strong>快速结论：</strong>仅对比已核实的<strong>纯月付套餐</strong>时，<strong>微风网络 Breezenet 微风进阶版（¥0.036/GB）</strong>、<strong>微风入门版（¥0.040/GB）</strong>、<strong>飞猫云 畅享月付版（¥0.046/GB）</strong>与 <strong>飞V 轻量入门版（¥0.049/GB）</strong>单位流量成本最低；年付折算与不限时流量包已分别单列。
        </div>

        <h2>排名依据与核算规则</h2>
        <ul>
          <li><strong>计算公式：</strong>每 GB 单价 = 月付金额 ÷（套餐流量 ÷ 节点流量倍率）。</li>
          <li><strong>月付与年付严格区分：</strong>主榜仅纳入<strong>已核实的纯月付套餐</strong>（飞猫云与萤火虫的“特惠年付折算”单列于下方长周期参考表），避免年付折价掩盖资金沉淀风险。</li>
          <li><strong>不限时套餐不参与月付排序：</strong>按量不限时流量包（如飞V不限时海量版）单列展示，不进入自动月付排名。</li>
        </ul>

        <h2 style="margin-top:1.5rem;">月付性价比排行榜（按每 GB 单价由低到高）</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>排名</th>
                <th>品牌与套餐</th>
                <th>原价（月付）</th>
                <th>折算人民币/月</th>
                <th>月流量（倍率）</th>
                <th>每 GB 成本</th>
                <th>线路说明</th>
                <th>详情</th>
              </tr>
            </thead>
            <tbody>
              ${verifiedMonthlyRows
                .map(
                  (row, idx) => `<tr>
                <td><strong>#${idx + 1}</strong></td>
                <td><a href="${prefix}review/${row.airport.slug}/index.html"><strong>${escapeHtml(row.airport.name)}</strong></a> · ${escapeHtml(row.plan.name)}</td>
                <td>${escapeHtml(formatPrice(row.plan))}/月</td>
                <td>约 ¥${row.monthlyCNY.toFixed(1)}</td>
                <td>${row.plan.trafficGB} GB（${row.plan.multiplier}x）</td>
                <td><strong>¥${row.costPerGB.toFixed(3)} / GB</strong></td>
                <td>${escapeHtml(row.airport.lineType)}</td>
                <td><a href="${prefix}airport/${row.airport.slug}/index.html">核对参数</a></td>
              </tr>`
                )
                .join("\n")}
            </tbody>
          </table>
        </div>

        <h2 style="margin-top:1.75rem;">季付 / 年付长周期套餐参考（不与月付混排）</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>品牌与套餐</th>
                <th>计费周期</th>
                <th>周期标价</th>
                <th>配额说明</th>
                <th>折合每 GB 参考</th>
                <th>注意事项</th>
              </tr>
            </thead>
            <tbody>
              ${excludedAnnualOrQuarterly
                .map(
                  (item) => `<tr>
                <td><a href="${prefix}review/${item.airport.slug}/index.html">${escapeHtml(item.airport.name)}</a> · ${escapeHtml(item.plan.name)}</td>
                <td>${escapeHtml(formatCycle(item.plan.cycle))}</td>
                <td>${escapeHtml(formatPrice(item.plan))}</td>
                <td>${item.plan.trafficGB} GB（${escapeHtml(item.plan.bandwidthNote)}）</td>
                <td>${item.costPerGB !== null ? `¥${item.costPerGB.toFixed(3)}/GB` : "尚未核实"}</td>
                <td>${escapeHtml(item.plan.note || "长周期需自担运营风险")}</td>
              </tr>`
                )
                .join("\n")}
            </tbody>
          </table>
        </div>

        <h2 style="margin-top:1.75rem;">不限时按量流量包（独立单列，不参与月付排名）</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>品牌与套餐</th>
                <th>计费类型</th>
                <th>买断价格</th>
                <th>总流量配额</th>
                <th>设备并发</th>
                <th>适用说明</th>
              </tr>
            </thead>
            <tbody>
              ${excludedOneTime
                .map(
                  (item) => `<tr>
                <td><a href="${prefix}review/${item.airport.slug}/index.html">${escapeHtml(item.airport.name)}</a> · ${escapeHtml(item.plan.name)}</td>
                <td>不限时按量</td>
                <td>${escapeHtml(formatPrice(item.plan))}</td>
                <td>${item.plan.trafficGB} GB（永久不清零）</td>
                <td>${escapeHtml(item.plan.deviceLimit)}</td>
                <td>${escapeHtml(item.plan.note || item.plan.bandwidthNote)}</td>
              </tr>`
                )
                .join("\n")}
            </tbody>
          </table>
        </div>

        <div class="callout callout-warn" style="margin-top:1.5rem;">
          <strong>周期区分提示：</strong>飞猫云（特惠年付折算 ¥84/年）与萤火虫（特惠年付折算 ¥96/年）均为年付口径，飞V 不限时海量版为一次性流量包，均不与纯月付主榜混排；且所有站外测速指标在未经本站独立实测前仍统一标注为<code>尚未核实</code>。
        </div>

        ${renderRankingPager(prefix, "value")}
      </div>
    </section>`;

    pages.push({
      relPath,
      title,
      desc,
      keywords: "性价比机场,每GB单价,便宜机场对比",
      cat: "ranking",
      catLabel: "机场排行",
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        keywords: "性价比机场,每GB单价,便宜机场对比",
        activeNav: "ranking",
        breadcrumbs: [
          { label: "首页", relPath: "index.html" },
          { label: "排行榜", relPath: "ranking/overall/index.html" },
          { label: "性价比榜" }
        ],
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "性价比机场月付排行榜",
            itemListElement: verifiedMonthlyRows.slice(0, 5).map((r, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `${r.airport.name} - ${r.plan.name}`,
              url: canonicalUrl(`review/${r.airport.slug}/index.html`)
            }))
          }
        ],
        bodyHtml
      })
    });
  }

  // Budget Ranking
  {
    const relPath = "ranking/budget/index.html";
    const prefix = prefixForPath(relPath);
    const title = "低预算机场门槛排行榜：按起步月付排序 - Fastizi.blog";
    const desc = "按最低已核实月付门槛由低到高排序的低预算机场排行榜，帮助预算有限的新手控制首月试错成本。";

    const budgetSorted = AIRPORTS.filter((a) => a.plans.some((p) => p.verified && p.cycle === "monthly"))
      .map((a) => {
        const monthlyPlans = a.plans.filter((p) => p.verified && p.cycle === "monthly");
        const lowest = monthlyPlans.reduce((min, p) => (toMonthlyCNY(p)! < toMonthlyCNY(min)! ? p : min), monthlyPlans[0]);
        return { airport: a, plan: lowest, monthlyCNY: toMonthlyCNY(lowest)! };
      })
      .sort((a, b) => a.monthlyCNY - b.monthlyCNY);

    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>低预算机场起步价格排行榜</h1>
        <p class="section-subtitle">更新时间：${TODAY} · 仅比较已核实的月付入门门槛</p>
        <div class="callout" style="margin-top:1rem;">
          <strong>快速结论：</strong><strong>飞V 轻量入门版（¥4.9/月，100GB）</strong>与 <strong>微风网络 Breezenet 微风入门版（¥8/月，200GB）</strong>是当前纯月付门槛最低的两款产品；16–20 元区间还有飞猫云、萤火虫（Firefly）、无忧、暮光网络、跨界、灵动云与全球云可选。
        </div>
        <h2>低预算月付门槛对比表</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>排名</th>
                <th>品牌</th>
                <th>最低月付套餐</th>
                <th>折合月付</th>
                <th>月流量</th>
                <th>设备限制</th>
                <th>相关专题</th>
              </tr>
            </thead>
            <tbody>
              ${budgetSorted
                .map(
                  (r, i) => `<tr>
                <td><strong>#${i + 1}</strong></td>
                <td><a href="${prefix}review/${r.airport.slug}/index.html"><strong>${escapeHtml(r.airport.name)}</strong></a></td>
                <td>${escapeHtml(r.plan.name)}（${escapeHtml(formatPrice(r.plan))}）</td>
                <td><strong>约 ¥${r.monthlyCNY.toFixed(1)}/月</strong></td>
                <td>${r.plan.trafficGB} GB</td>
                <td>${escapeHtml(r.plan.deviceLimit)}</td>
                <td><a href="${prefix}recommend/budget/index.html">低预算推荐</a></td>
              </tr>`
                )
                .join("\n")}
            </tbody>
          </table>
        </div>

        ${renderRankingPager(prefix, "budget")}
      </div>
    </section>`;

    pages.push({
      relPath,
      title,
      desc,
      keywords: "低预算机场排行,便宜梯子月付,入门机场",
      cat: "ranking",
      catLabel: "机场排行",
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        keywords: "低预算机场排行,便宜梯子月付,入门机场",
        activeNav: "ranking",
        breadcrumbs: [
          { label: "首页", relPath: "index.html" },
          { label: "排行榜", relPath: "ranking/overall/index.html" },
          { label: "低预算榜" }
        ],
        bodyHtml
      })
    });
  }

  // Stable Ranking
  {
    const relPath = "ranking/stable/index.html";
    const prefix = prefixForPath(relPath);
    const title = "稳定性导向机场排行榜：运营年限与专线架构对比 - Fastizi.blog";
    const desc = "依据运营年限、专线/容灾架构（IEPL/IPLC/自动换 IP）及防拥挤分组策略整理的稳定性参考排行榜。";

    const stableSorted = [...AIRPORTS].sort(
      (a, b) => b.publicDimensionScores.architectureStability - a.publicDimensionScores.architectureStability
    );

    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>稳定性导向机场参考排行榜</h1>
        <p class="section-subtitle">更新时间：${TODAY} · 声明：不包含未经验证的晚高峰实时测速数值</p>
        <div class="callout" style="margin-top:1rem;">
          <strong>快速结论：</strong>稳定性取决于“线路冗余架构 + 跨境过境机制”。<strong>隐形人（IEPL 纯专线）</strong>、<strong>闪跃 FlashLeap（IPLC 纯专线）</strong>、<strong>灵猫（IPLC）</strong>与 <strong>跨界（全专线架构）</strong>在公开线路架构分项中表现突出。
        </div>
        <h2>稳定性维度对比表</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>参考位次</th>
                <th>品牌</th>
                <th>成立/运营记录</th>
                <th>核心线路与容灾设计</th>
                <th>架构设计分</th>
                <th>实测状态说明</th>
              </tr>
            </thead>
            <tbody>
              ${stableSorted
                .map(
                  (a, i) => `<tr>
                <td><strong>#${i + 1}</strong></td>
                <td><a href="${prefix}review/${a.slug}/index.html"><strong>${escapeHtml(a.name)}</strong></a></td>
                <td>${escapeHtml(a.foundedYear)}</td>
                <td>${escapeHtml(a.lineType)}</td>
                <td><strong>${a.publicDimensionScores.architectureStability} / 25</strong></td>
                <td>${escapeHtml(a.speedBenchmarkStatus)}</td>
              </tr>`
                )
                .join("\n")}
            </tbody>
          </table>
        </div>
        <p style="margin-top:1.25rem;">延伸阅读：<a href="${prefix}blog/backup-strategy/index.html">为什么老用户习惯配置主备双机场？</a></p>

        ${renderRankingPager(prefix, "stable")}
      </div>
    </section>`;

    pages.push({
      relPath,
      title,
      desc,
      keywords: "稳定机场排行,IEPL专线机场,稳定梯子推荐",
      cat: "ranking",
      catLabel: "机场排行",
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        keywords: "稳定机场排行,IEPL专线机场,稳定梯子推荐",
        activeNav: "ranking",
        breadcrumbs: [
          { label: "首页", relPath: "index.html" },
          { label: "排行榜", relPath: "ranking/overall/index.html" },
          { label: "稳定性榜" }
        ],
        bodyHtml
      })
    });
  }

  return pages;
}

export function buildAirportAndReviewPages() {
  const pages: Array<{ relPath: string; html: string; title: string; desc: string; keywords: string; cat: string; catLabel: string }> = [];

  // Directories: airport/index.html and review/index.html
  {
    const relPath = "airport/index.html";
    const prefix = prefixForPath(relPath);
    const title = "机场资料数据库目录：公开套餐、协议与核验状态 - Fastizi.blog";
    const desc = "集中查阅已建档 VPN 机场的套餐明细、节点地区、支持协议、设备并发限制与资料核验状态。";
    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>机场结构化资料数据库</h1>
        <p class="hero-lead">本资料库统一管理 14 家建档机场的公开套餐、每 GB 折算单价、协议支持、节点机房与优惠码，为推荐专题、排行榜与横向比较工具提供唯一数据源。</p>
        <div class="grid grid-2">
          ${AIRPORTS.map((a, idx) => renderCompactBrandCard(a, idx + 1, prefix)).join("\n")}
        </div>
      </div>
    </section>`;
    pages.push({
      relPath,
      title,
      desc,
      keywords: "机场数据库,机场套餐价格,VPN机场参数",
      cat: "airport",
      catLabel: "机场资料库",
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        keywords: "机场数据库,机场套餐价格,VPN机场参数",
        activeNav: "other",
        breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: "机场资料库" }],
        bodyHtml
      })
    });
  }

  {
    const relPath = "review/index.html";
    const prefix = prefixForPath(relPath);
    const title = "独立机场评测中心：优缺点、适用人群与风险提示 - Fastizi.blog";
    const desc = "阅读各主流机场品牌的 17 项标准化独立评测，清晰区分官方公开资料与尚未核实信息。";
    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>独立机场评测汇总</h1>
        <p class="hero-lead">每篇评测严格遵循标准化模板撰写，区分“官方公开资料”、“编辑整理资料”与“尚未核实资料”，不将商家宣传直接包装为实测结论。</p>
        <div class="grid grid-2">
          ${AIRPORTS.map((a) => renderAirportCard(a, prefix)).join("\n")}
        </div>
      </div>
    </section>`;
    pages.push({
      relPath,
      title,
      desc,
      keywords: "机场评测,VPN机场评价,梯子测评",
      cat: "review",
      catLabel: "独立评测",
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        keywords: "机场评测,VPN机场评价,梯子测评",
        activeNav: "review",
        breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: "独立评测" }],
        bodyHtml
      })
    });
  }

  // Individual Airport Profiles & Reviews
  for (let aIdx = 0; aIdx < AIRPORTS.length; aIdx++) {
    const airport = AIRPORTS[aIdx];
    const editorial = AIRPORT_EDITORIALS[airport.slug];
    const prevAirport = AIRPORTS[(aIdx - 1 + AIRPORTS.length) % AIRPORTS.length];
    const nextAirport = AIRPORTS[(aIdx + 1) % AIRPORTS.length];
    const others = AIRPORTS.filter((x) => x.id !== airport.id).slice(0, 3);
    const matchedTopics = RECOMMEND_TOPICS.filter((t) => airport.categories.includes(t.slug));
    const shortName = airport.name.split(/[（\s]/)[0].trim();
    const bestPlan = getBestVerifiedMonthlyPlan(airport);
    const hkRow = airport.nodeBenchmarks?.find((r) => r.region.includes("香港"));
    const jpRow = airport.nodeBenchmarks?.find((r) => r.region.includes("日本"));
    const planSummaryText = airport.plans
      .map((p) => `${p.name}${formatPrice(p)}/${formatCycle(p.cycle)}(${p.trafficGB}GB)`)
      .join("、");

    // 1. Airport Profile Page (/airport/[slug]/)
    {
      const relPath = `airport/${airport.slug}/index.html`;
      const prefix = prefixForPath(relPath);
      const title = `${airport.name}机场怎么样？套餐价格、流量配额、节点机房与测速档案 - Fastizi.blog`;
      const desc = `${airport.name}（${shortName}）完整参数档案：${airport.lineType}架构，${formatStartingPrice(airport)}起步（${planSummaryText}），覆盖${airport.regions.join("、")}等节点，汇总协议支持、并发数及第三方测速基准数据。`;
      const keywords = `${shortName},${shortName}机场,${airport.name}套餐价格,${airport.name}流量,${airport.name}节点,${airport.name}测速,${airport.lineType}${airport.promoCode ? `,${airport.promoCode}` : ""}`;

      const bodyHtml = `
      <section class="section">
        <div class="container">
          <div class="card-meta" style="margin-bottom:0.5rem;">
            ${formatStatusBadge(airport.testStatus)}
            <span class="badge badge-neutral">公开结构分 ${getOverallScore(airport)}/100</span>
            <span class="badge badge-neutral">最近核验：${escapeHtml(airport.lastVerified || TODAY)}</span>
            ${airport.promoCode ? `<span class="badge badge-success">专属优惠码：${escapeHtml(airport.promoCode)}</span>` : ""}
          </div>
          <h1>${escapeHtml(airport.name)} 机场参数档案：套餐价格、流量与节点测速信息</h1>
          <p class="hero-lead">${escapeHtml(editorial ? `${editorial.positioningTagline}。${airport.description}` : airport.description)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${escapeHtml(airport.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">前往 ${escapeHtml(airport.name)} 官网</a>
            <a class="btn btn-secondary" href="${prefix}review/${airport.slug}/index.html">阅读万字级深度评测（${escapeHtml(shortName)}如何？）</a>
            <a class="btn btn-secondary" href="${prefix}compare/index.html">加入横向对比</a>
          </div>
          <p class="section-subtitle" style="margin-bottom:1.25rem;">推广披露：上述官网直达链接包含推广标识，不会改变本站定价核算或负面注意事项展示。</p>

          <h2>一、核心基础规格与技术生态</h2>
          <div class="table-wrap">
            <table>
              <tbody>
                <tr><th>线路架构</th><td>${escapeHtml(airport.lineType)}</td></tr>
                <tr><th>资料来源记录</th><td>${escapeHtml(airport.foundedYear)}</td></tr>
                <tr><th>参考起步价</th><td>${escapeHtml(formatStartingPrice(airport))}</td></tr>
                <tr><th>支持协议</th><td>${escapeHtml(airport.protocols.join(" / "))}</td></tr>
                <tr><th>推荐开源/兼容客户端</th><td>${escapeHtml(airport.clients.join("、"))}</td></tr>
                <tr><th>覆盖地区</th><td>${escapeHtml(airport.regions.join("、"))}（共 ${airport.regions.length} 大核心区）</td></tr>
                <tr><th>在线设备策略</th><td>${escapeHtml(airport.deviceLimit || "尚未核实")}</td></tr>
                <tr><th>支付与结算通道</th><td>${escapeHtml(airport.paymentMethods.join("、"))}</td></tr>
                <tr><th>参考优惠码</th><td>${airport.promoCode ? `<code>${escapeHtml(airport.promoCode)}</code>` : "暂无公开优惠码"}</td></tr>
                <tr><th>AI 与流媒体档案支持</th><td>${escapeHtml([...(airport.aiSupport || []), ...(airport.streamingSupport || [])].join("；"))}</td></tr>
                <tr><th>测速状态说明</th><td>${escapeHtml(airport.speedBenchmarkStatus)}</td></tr>
              </tbody>
            </table>
          </div>

          <h2 style="margin-top:1.75rem;">二、套餐明细、每 GB 折算与选购解析</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>周期</th>
                  <th>公开参考价</th>
                  <th>配额流量</th>
                  <th>倍率</th>
                  <th>每 GB 折算</th>
                  <th>并发设备</th>
                  <th>核验状态</th>
                  <th>备注</th>
                </tr>
              </thead>
              <tbody>
                ${airport.plans
                  .map((p) => {
                    const cost = calculateCostPerGBCNY(p);
                    return `<tr>
                  <td><strong>${escapeHtml(p.name)}</strong></td>
                  <td>${escapeHtml(formatCycle(p.cycle))}</td>
                  <td>${escapeHtml(formatPrice(p))}</td>
                  <td>${p.trafficGB > 0 ? `${p.trafficGB} GB` : "尚未核实"}</td>
                  <td>${p.multiplier}x</td>
                  <td>${cost !== null ? `约 ¥${cost.toFixed(3)}/GB` : "不适用 / 未核实"}</td>
                  <td>${escapeHtml(p.deviceLimit)}</td>
                  <td>${p.verified ? "已核对公开数据" : "尚未核实"}</td>
                  <td>${escapeHtml(p.note || p.bandwidthNote)}</td>
                </tr>`;
                  })
                  .join("\n")}
              </tbody>
            </table>
          </div>
          ${
            editorial
              ? `<div class="card card-muted" style="margin-top:1rem;">
            <h3>${escapeHtml(shortName)} 套餐档位精准解读</h3>
            <ul>
              ${editorial.planGuide.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>
          </div>`
              : ""
          }

          <h2 style="margin-top:1.75rem;">三、全球节点机房与第三方抽测基准数据</h2>
          ${renderNodeBenchmarksTable(airport)}
          ${
            editorial
              ? `<div class="carrier-grid">
            <div class="carrier-card"><strong>中国电信宽带适配</strong>${escapeHtml(editorial.carrierTuning.telecom)}</div>
            <div class="carrier-card"><strong>中国联通宽带适配</strong>${escapeHtml(editorial.carrierTuning.unicom)}</div>
            <div class="carrier-card"><strong>移动 / 高校校园网调优</strong>${escapeHtml(editorial.carrierTuning.mobileAndCampus)}</div>
          </div>`
              : ""
          }

          ${
            editorial
              ? `<h2 style="margin-top:1.75rem;">四、分场景推荐配置剧本</h2>
          <div class="scenario-grid">
            ${editorial.scenarios
              .map(
                (sc) => `<div class="scenario-card">
              <h3>${escapeHtml(sc.title)}</h3>
              <div class="scenario-meta">${escapeHtml(sc.planName)}</div>
              <p style="font-size:0.88rem;margin:0;"><strong>节点配置：</strong>${escapeHtml(sc.nodeStrategy)}</p>
              <p style="font-size:0.88rem;color:var(--text-secondary);margin:0;">${escapeHtml(sc.advice)}</p>
            </div>`
              )
              .join("\n")}
          </div>

          <h2 style="margin-top:1.5rem;">五、优势、短板与入坑核查清单</h2>
          <div class="pros-cons">
            <div class="pros-box">
              <strong>核心亮点档案</strong>
              <ul>${editorial.deepAdvantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            </div>
            <div class="cons-box">
              <strong>局限与使用注意事项</strong>
              <ul>${editorial.deepDisadvantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            </div>
          </div>
          <div class="callout callout-warn" style="margin-top:1rem;">
            <strong>下单前 4 项核对提醒：</strong>
            <ul style="margin:0.4rem 0 0 1.1rem;">${editorial.deepCautions.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
          </div>`
              : ""
          }

          <div class="card card-muted" style="margin-top:1.5rem;">
            <h3>数据来源、延伸评测与更新记录</h3>
            <ul>
              ${airport.sources.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
              <li>深度文章入口：<a href="${prefix}review/${airport.slug}/index.html">${escapeHtml(airport.name)} 完整评测（优缺点分析、同类横比与 FAQ 问答）</a></li>
            </ul>
            <p class="section-subtitle">档案维护人：Fastizi.blog 编辑整理 · 最后核验日期：${escapeHtml(airport.lastVerified || TODAY)}</p>
          </div>
          ${renderPostPager(
            { label: "上一家品牌档案", title: prevAirport.name, href: `${prefix}airport/${prevAirport.slug}/index.html` },
            { label: "下一家品牌档案", title: nextAirport.name, href: `${prefix}airport/${nextAirport.slug}/index.html` },
            { label: "返回机场资料库", href: `${prefix}airport/index.html` },
            `当前档案：#${aIdx + 1} / ${AIRPORTS.length} 家品牌`
          )}
        </div>
      </section>`;

      pages.push({
        relPath,
        title,
        desc,
        keywords,
        cat: "airport",
        catLabel: "机场档案",
        html: renderPage({
          relFilePath: relPath,
          title,
          description: desc,
          keywords,
          activeNav: "other",
          breadcrumbs: [
            { label: "首页", relPath: "index.html" },
            { label: "资料库", relPath: "airport/index.html" },
            { label: airport.name }
          ],
          bodyHtml
        })
      });
    }

    // 2. Independent Review Page (/review/[slug]/) — ALL 17 Section 10 items + Full TDK + Benchmarks!
    {
      const relPath = `review/${airport.slug}/index.html`;
      const prefix = prefixForPath(relPath);
      const title = `${shortName}如何？2026${airport.name}机场评测：套餐价格、流量与节点测速分析 - Fastizi.blog`;
      const benchmarkSnippet = hkRow
        ? `第三方档案参考香港节点约${hkRow.ping}、峰值${hkRow.peakDownload}`
        : `提供多地区主流节点`;
      const desc = `${shortName}如何、好用吗？本文深度解析${airport.name}机场${airport.lineType}架构，汇总${planSummaryText}，${benchmarkSnippet}，拆解${airport.protocols.join("/")}协议支持、ChatGPT与Netflix解锁表现及购买注意事项。`;
      const keywords = `${shortName}如何,${shortName}机场,${airport.name}评测,${airport.name}套餐价格,${airport.name}流量,${airport.name}节点测速,${airport.protocols.join(",")}`;
      const oneLineVerdict = bestPlan
        ? `${airport.name} 主打 ${airport.lineType}，已核实纯月付最低约 ¥${bestPlan.costPerGB.toFixed(3)}/GB（${bestPlan.plan.name}，${formatPrice(bestPlan.plan)}/${bestPlan.plan.trafficGB}GB），适合 ${airport.suitableFor[0]}；第三方参考香港延迟 ${hkRow?.ping || "尚未核实"}（本站未独立实测）。`
        : `${airport.name} 主打 ${airport.lineType}，覆盖 ${airport.regions.length} 大核心地区，目前部分实时价格与实际测速表现仍标记为尚未核实。`;

      const bodyHtml = `
      <div class="container">
        <div class="article-layout">
          <article class="article-body">
            <div class="card-meta" style="margin-bottom:0.65rem;">
              ${formatStatusBadge(airport.testStatus)}
              <span class="badge badge-neutral">公开结构分 ${getOverallScore(airport)}/100</span>
              ${airport.promoCode ? `<span class="badge badge-success">优惠码：${escapeHtml(airport.promoCode)}</span>` : ""}
            </div>
            <h1>${escapeHtml(shortName)}如何？${escapeHtml(airport.name)} 套餐价格、流量与节点测速深度评测</h1>

            <div class="article-meta">
              <span><strong>资料性质：</strong>公开档案整理 + 第三方基准引用</span>
              <span><strong>本站实测：</strong>尚未执行本地独立复测</span>
              <span><strong>最后核验日期：</strong>${escapeHtml(airport.lastVerified || TODAY)}</span>
            </div>

            <div class="callout">
              <strong>一句话结论（专业评估）：</strong>${escapeHtml(oneLineVerdict)}
            </div>

            ${renderReviewScorecardBanner(airport)}

            <div class="hero-actions" style="margin-bottom:1.25rem;">
              <a class="btn btn-primary" href="${escapeHtml(airport.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">前往 ${escapeHtml(airport.name)} 官网注册/购买</a>
              <a class="btn btn-secondary" href="${prefix}airport/${airport.slug}/index.html">查看完整参数档案</a>
              <a class="btn btn-secondary" href="${prefix}compare/index.html">对比其他机场</a>
            </div>

            <h2 id="intro">一、品牌定位、背景特征与技术架构深度解析</h2>
            ${
              editorial
                ? `<p class="section-subtitle" style="font-size:0.98rem;color:var(--primary);font-weight:700;margin-bottom:0.85rem;">定位总结：${escapeHtml(editorial.positioningTagline)}</p>
            ${editorial.brandOverview.map((para) => `<p>${escapeHtml(para)}</p>`).join("\n            ")}`
                : `<p>${escapeHtml(airport.description)}</p>`
            }
            <ul>
              <li><strong>线路传输类型：</strong>${escapeHtml(airport.lineType)}（支持协议：${escapeHtml(airport.protocols.join("、"))}）</li>
              <li><strong>资料归档记录：</strong>${escapeHtml(airport.foundedYear)}</li>
              <li><strong>设备并发策略：</strong>${escapeHtml(airport.deviceLimit || "以官网控制台为准")}</li>
              ${airport.promoCode ? `<li><strong>专属参考优惠码：</strong><code>${escapeHtml(airport.promoCode)}</code>（请在官方结算页面输入核验实时折扣）</li>` : ""}
              <li><strong>官网注册入口（含推广链接）：</strong><a href="${escapeHtml(airport.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">${escapeHtml(airport.affiliateUrl)}</a></li>
            </ul>

            <h2 id="plans">二、全系套餐价格、流量配额与选购阶梯建议</h2>
            <p>选购时务必区分计费周期（纯月付、年付折算与不限时按量）。以下为 ${escapeHtml(airport.name)} 当前收录的官方档位核算结果：</p>
            <div class="table-wrap" style="margin-bottom:1.15rem;">
              <table>
                <thead>
                  <tr>
                    <th>套餐名称</th>
                    <th>周期</th>
                    <th>参考价格</th>
                    <th>月/总流量（倍率）</th>
                    <th>折合每 GB</th>
                    <th>并发限制</th>
                    <th>备注</th>
                  </tr>
                </thead>
                <tbody>
                  ${airport.plans
                    .map((p) => {
                      const cost = calculateCostPerGBCNY(p);
                      return `<tr>
                    <td><strong>${escapeHtml(p.name)}</strong></td>
                    <td>${escapeHtml(formatCycle(p.cycle))}</td>
                    <td>${escapeHtml(formatPrice(p))}</td>
                    <td>${p.trafficGB > 0 ? `${p.trafficGB} GB（${p.multiplier}x）` : "尚未核实"}</td>
                    <td>${cost !== null ? `约 ¥${cost.toFixed(3)}/GB` : "一次性/按量单列"}</td>
                    <td>${escapeHtml(p.deviceLimit)}</td>
                    <td>${escapeHtml(p.note || p.bandwidthNote)}</td>
                  </tr>`;
                    })
                    .join("\n")}
                </tbody>
              </table>
            </div>
            ${
              editorial
                ? `<div class="card card-muted" style="margin-bottom:1.35rem;">
              <strong>逐档位选购决策拆解：</strong>
              <ul style="margin-top:0.45rem;margin-bottom:0;">
                ${editorial.planGuide.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>`
                : ""
            }

            <h2 id="network">三、全球节点机房、基准档案与三网宽带适配指南</h2>
            <p><strong>覆盖地区：</strong>${escapeHtml(airport.regions.join("、"))}（共 ${airport.regions.length} 大主力区域）。</p>
            ${
              hkRow && jpRow
                ? `<p>从外部 2026-11-26 千兆对称宽带 20:30–22:30 晚高峰抽测档案数据看，其香港节点参考延迟约 <strong>${escapeHtml(hkRow.ping)}</strong>（峰值参考 ${escapeHtml(hkRow.peakDownload)}、YouTube 4K 参考 ${escapeHtml(hkRow.youtube4k)}），日本节点参考延迟约 <strong>${escapeHtml(jpRow.ping)}</strong>（峰值参考 ${escapeHtml(jpRow.peakDownload)}）。以下为各区域完整机房与指标参考：</p>`
                : ""
            }
            ${renderNodeBenchmarksTable(airport)}
            ${
              editorial
                ? `${editorial.networkNotes.map((para) => `<p>${escapeHtml(para)}</p>`).join("\n            ")}
            <h3>电信 / 联通 / 移动与校园网调优建议</h3>
            <div class="carrier-grid">
              <div class="carrier-card"><strong>中国电信宽带建议</strong>${escapeHtml(editorial.carrierTuning.telecom)}</div>
              <div class="carrier-card"><strong>中国联通宽带建议</strong>${escapeHtml(editorial.carrierTuning.unicom)}</div>
              <div class="carrier-card"><strong>中国移动与校园内网建议</strong>${escapeHtml(editorial.carrierTuning.mobileAndCampus)}</div>
            </div>`
                : ""
            }

            <h2 id="clients">四、协议栈特点、客户端兼容与配套教程</h2>
            <p><strong>官方支持协议：</strong>${escapeHtml(airport.protocols.join("、"))}；<strong>推荐适配客户端：</strong>${escapeHtml(airport.clients.join("、"))}。</p>
            <p>日常桌面端建议开启规则分流（Rule Mode）避免国内常用网站及网盘流量误耗配额；开发者与 IDE/终端需求可搭配 <a href="${prefix}guides/clash-verge-tun-mode/index.html">TUN 虚拟网卡配置</a> 接管 CLI 进程。以下为针对 ${escapeHtml(shortName)} 最匹配的实操教程：</p>
            ${
              editorial
                ? `<ul>
              ${editorial.recommendedGuides.map((g) => `<li><a href="${prefix}${escapeHtml(g.path)}/index.html">${escapeHtml(g.label)}</a></li>`).join("")}
            </ul>`
                : ""
            }

            <h2 id="unlock">五、AI 服务风控隔离与 4K 流媒体实战策略</h2>
            <ul>
              <li><strong>AI 服务支持（公开档案声明）：</strong>${escapeHtml((airport.aiSupport || ["尚未核实"]).join("；"))}</li>
              <li><strong>流媒体解锁（公开档案声明）：</strong>${escapeHtml((airport.streamingSupport || ["尚未核实"]).join("；"))}</li>
            </ul>
            ${
              editorial
                ? editorial.aiAndStreamingGuide.map((para) => `<p>${escapeHtml(para)}</p>`).join("\n            ")
                : ""
            }

            ${
              editorial
                ? `<h2 id="scenarios">六、三大典型真实使用场景配置剧本</h2>
            <div class="scenario-grid">
              ${editorial.scenarios
                .map(
                  (sc) => `<div class="scenario-card">
                <h3>${escapeHtml(sc.title)}</h3>
                <div class="scenario-meta">${escapeHtml(sc.planName)}</div>
                <p style="font-size:0.88rem;margin:0;"><strong>分流与选点：</strong>${escapeHtml(sc.nodeStrategy)}</p>
                <p style="font-size:0.88rem;color:var(--text-secondary);margin:0;">${escapeHtml(sc.advice)}</p>
              </div>`
                )
                .join("\n")}
            </div>`
                : ""
            }

            <h2 id="compare-others">七、同梯队竞品一对一取舍对比</h2>
            ${
              editorial
                ? `<p>${escapeHtml(editorial.peerComparison.summary)}</p>
            <div class="rival-grid">
              ${editorial.peerComparison.rivals
                .map((rv) => {
                  const partner = AIRPORTS.find((x) => x.slug === rv.slug);
                  if (!partner) return "";
                  return `<div class="rival-card">
                <div class="rival-card-head">
                  <a href="${prefix}review/${partner.slug}/index.html"><strong>${escapeHtml(partner.name)}</strong></a>
                  <span class="badge badge-info">${escapeHtml(formatStartingPrice(partner))}</span>
                </div>
                <p style="margin:0;color:var(--text-secondary);">${escapeHtml(rv.comparison)}</p>
              </div>`;
                })
                .join("\n")}
            </div>`
                : `<p>如果你想把 ${escapeHtml(airport.name)} 与其他品牌并排比较，请直接打开 <a href="${prefix}compare/index.html">机场横向对比工具</a>：</p>
            <ul>${others.map((o) => `<li><a href="${prefix}review/${o.slug}/index.html">${escapeHtml(o.name)} 深度评测</a>（${escapeHtml(formatStartingPrice(o))}）</li>`).join("")}</ul>`
            }
            <p>需要同屏对比参数表格？<a class="btn btn-secondary btn-sm" href="${prefix}compare/index.html">打开机场横向对比工具 →</a></p>

            <h2 id="pros-cons">八、客观优势、短板局限、适用人群与避坑提示</h2>
            <div class="pros-cons" style="margin-bottom:1.15rem;">
              <div class="pros-box">
                <strong>核心优势分析</strong>
                <ul>${(editorial ? editorial.deepAdvantages : airport.advantages).map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              </div>
              <div class="cons-box">
                <strong>短板与潜在局限</strong>
                <ul>${(editorial ? editorial.deepDisadvantages : airport.disadvantages).map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              </div>
            </div>
            <p><strong>精准匹配人群：</strong>${escapeHtml(airport.suitableFor.join("；"))}。</p>
            <div class="callout callout-warn" style="margin-bottom:1.35rem;">
              <strong>下单与日常使用必看注意事项：</strong>
              <ul style="margin:0.45rem 0 0 1.15rem;">
                ${(editorial ? editorial.deepCautions : airport.cautions).map((x) => `<li>${escapeHtml(x)}</li>`).join("")}
              </ul>
            </div>

            <h2 id="faq">九、${escapeHtml(shortName)}高频购买疑问解答（FAQ）</h2>
            <div class="faq-list" style="margin-bottom:1.5rem;">
              ${
                editorial
                  ? editorial.customFaqs
                      .map(
                        (f, i) => `<details class="faq-item"${i === 0 ? " open" : ""}>
                <summary>${escapeHtml(f.q)}</summary>
                <p>${escapeHtml(f.a)}</p>
              </details>`
                      )
                      .join("\n              ")
                  : `<details class="faq-item" open>
                <summary>${escapeHtml(airport.name)} 整体表现如何？新手值得入手吗？</summary>
                <p>${escapeHtml(oneLineVerdict)}</p>
              </details>`
              }
            </div>

            <h2 id="sources">十、数据来源、推广披露与最后核验日期</h2>
            <ul>${airport.sources.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
            <p><strong>推广披露：</strong>本文包含跳转至 ${escapeHtml(airport.name)} 的推广链接；所有优缺点提示、短板指摘与单价核算规则均独立撰写，与商业推广费率完全隔离。<strong>最后核验日期：</strong>${escapeHtml(airport.lastVerified || TODAY)}。</p>
            ${renderPostPager(
              { label: "上一家评测", title: `${prevAirport.name}如何？`, href: `${prefix}review/${prevAirport.slug}/index.html` },
              { label: "下一家评测", title: `${nextAirport.name}如何？`, href: `${prefix}review/${nextAirport.slug}/index.html` },
              { label: "返回评测中心", href: `${prefix}review/index.html` },
              `当前评测：#${aIdx + 1} / ${AIRPORTS.length} 家品牌`
            )}
          </article>

          <aside class="sidebar">
            <div class="sidebar-box">
              <h3>深度评测目录</h3>
              <ul>
                <li><a href="#intro">一、品牌定位与技术架构</a></li>
                <li><a href="#plans">二、套餐价格与选购拆解</a></li>
                <li><a href="#network">三、节点基准与三网适配</a></li>
                <li><a href="#clients">四、协议、客户端与教程</a></li>
                <li><a href="#unlock">五、AI 风控与流媒体实战</a></li>
                <li><a href="#scenarios">六、三大真实使用剧本</a></li>
                <li><a href="#compare-others">七、同梯队竞品取舍对比</a></li>
                <li><a href="#pros-cons">八、优势、短板与避坑清单</a></li>
                <li><a href="#faq">九、常见疑问深度 FAQ</a></li>
                <li><a href="#sources">十、数据来源与披露</a></li>
              </ul>
            </div>
            <div class="sidebar-box">
              <h3>适用专题与相邻评测</h3>
              <ul>
                <li><a href="${prefix}review/${nextAirport.slug}/index.html">下一家：${escapeHtml(nextAirport.name)}评测 →</a></li>
                ${matchedTopics.map((t) => `<li><a href="${prefix}recommend/${t.slug}/index.html">${escapeHtml(t.name)}</a></li>`).join("")}
              </ul>
            </div>
            <div class="sidebar-box">
              <h3>快速行动与辅助指南</h3>
              <ul>
                <li><a href="${escapeHtml(airport.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">前往 ${escapeHtml(shortName)} 官网</a></li>
                <li><a href="${prefix}airport/${airport.slug}/index.html">${escapeHtml(shortName)} 参数档案</a></li>
                <li><a href="${prefix}compare/index.html">横向比较工具</a></li>
                <li><a href="${prefix}ranking/overall/index.html">综合排行榜</a></li>
                <li><a href="${prefix}ranking/value/index.html">性价比每 GB 榜</a></li>
                ${editorial ? editorial.recommendedGuides.map((g) => `<li><a href="${prefix}${escapeHtml(g.path)}/index.html">${escapeHtml(g.label)}</a></li>`).join("") : ""}
              </ul>
            </div>
          </aside>
        </div>
      </div>`;

      pages.push({
        relPath,
        title,
        desc,
        keywords,
        cat: "review",
        catLabel: "独立评测",
        html: renderPage({
          relFilePath: relPath,
          title,
          description: desc,
          keywords,
          activeNav: "review",
          ogType: "article",
          breadcrumbs: [
            { label: "首页", relPath: "index.html" },
            { label: "机场评测", relPath: "review/index.html" },
            { label: `${shortName}如何？` }
          ],
          schemas: [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: `${shortName}如何？${airport.name} 套餐价格、流量与节点测速深度评测`,
              description: desc,
              datePublished: airport.lastVerified || TODAY,
              dateModified: airport.lastVerified || TODAY,
              author: { "@type": "Organization", name: "Fastizi.blog" },
              mainEntityOfPage: canonicalUrl(relPath)
            }
          ],
          bodyHtml
        })
      });
    }
  }

  return pages;
}

export function buildComparePage() {
  const relPath = "compare/index.html";
  const prefix = prefixForPath(relPath);
  const title = "机场横向对比工具：价格、每GB成本、协议与解锁一屏比较 - Fastizi.blog";
  const desc = "在线对比 2–4 家机场或 VPN 机场的套餐价格、月付流量、每 GB 成本、线路协议、设备限制与 AI/流媒体支持情况。";

  const defaults = AIRPORTS.slice(0, 3);

  const staticFallbackTable = `
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>比较维度</th>
          ${defaults.map((a) => `<th>${escapeHtml(a.name)}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        <tr><th>核心线路</th>${defaults.map((a) => `<td>${escapeHtml(a.lineType)}</td>`).join("")}</tr>
        <tr><th>起步参考价</th>${defaults.map((a) => `<td><strong>${escapeHtml(formatStartingPrice(a))}</strong></td>`).join("")}</tr>
        <tr><th>代表月付流量</th>${defaults.map((a) => `<td>${escapeHtml(getRepresentativeTraffic(a))}</td>`).join("")}</tr>
        <tr><th>每 GB 成本</th>${defaults
          .map((a) => {
            const best = getBestVerifiedMonthlyPlan(a);
            return `<td>${best ? `约 ¥${best.costPerGB.toFixed(3)}/GB（${escapeHtml(best.plan.name)}）` : "尚未核实"}</td>`;
          })
          .join("")}</tr>
        <tr><th>支持协议</th>${defaults.map((a) => `<td>${escapeHtml(a.protocols.join(" / "))}</td>`).join("")}</tr>
        <tr><th>设备限制</th>${defaults.map((a) => `<td>${escapeHtml(a.deviceLimit || "尚未核实")}</td>`).join("")}</tr>
        <tr><th>详细评测</th>${defaults.map((a) => `<td><a href="${prefix}review/${a.slug}/index.html">查看评测</a></td>`).join("")}</tr>
      </tbody>
    </table>
  </div>`;

  const bodyHtml = `
  <section class="section">
    <div class="container">
      <h1>机场横向比较工具（支持 2–4 家同屏对比）</h1>
      <p class="hero-lead">所有对比维度均直接读取自统一机场资料库（<code>src/data/airports.ts</code>）。你可以增减候选品牌，快速核对月付成本、协议差异与限制条款。</p>

      <div class="control-bar">
        <label for="compare-add-select" class="sr-only">选择要加入对比的机场</label>
        <select id="compare-add-select" class="select">
          <option value="">选择要加入对比的机场...</option>
        </select>
        <button id="compare-add-btn" type="button" class="btn btn-primary btn-sm">添加到对比</button>
        <button id="compare-reset-btn" type="button" class="btn btn-secondary btn-sm">恢复默认对比</button>
        <span id="compare-status" class="section-subtitle">默认展示前 3 家已核实品牌</span>
      </div>

      <div id="compare-app">
        ${staticFallbackTable}
      </div>

      <div class="card card-muted" style="margin-top:1.75rem;">
        <h3>对比指标说明</h3>
        <ul>
          <li>美元套餐按 1 USD ≈ ${USD_TO_CNY_REF} CNY 进行参考折算，实时汇率以支付渠道扣款为准。</li>
          <li>每 GB 成本仅基于“已核实的月付套餐”自动核算，不包含不限时按量包与未核实档位。</li>
          <li>更多排行榜请查看 <a href="${prefix}ranking/overall/index.html">综合排行榜</a> 与 <a href="${prefix}ranking/value/index.html">性价比排行榜</a>。</li>
        </ul>
      </div>
    </div>
  </section>`;

  return {
    relPath,
    title,
    desc,
    keywords: "机场对比,机场比较工具,性价比机场对比",
    cat: "compare",
    catLabel: "横向对比",
    html: renderPage({
      relFilePath: relPath,
      title,
      description: desc,
      keywords: "机场对比,机场比较工具,性价比机场对比",
      activeNav: "compare",
      breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: "机场横向比较" }],
      extraScripts: ["js/airports-data.js", "js/compare.js"],
      bodyHtml
    })
  };
}

export function buildEditorialPages() {
  const pages: Array<{ relPath: string; html: string; title: string; desc: string; keywords: string; cat: string; catLabel: string }> = [];

  const hubs: Array<{
    section: EditorialArticle["section"];
    title: string;
    desc: string;
    h1: string;
    lead: string;
    nav: "guides" | "blog" | "other";
    catLabel: string;
  }> = [
    {
      section: "guides",
      title: "VPN与代理客户端新手使用教程中心（全平台） - Fastizi.blog",
      desc: "涵盖 Windows、Android、iOS（Shadowrocket）、macOS 主流代理客户端下载、订阅导入与常见故障排查教程。",
      h1: "全平台 VPN 与代理客户端使用教程中心",
      lead: "从安装正版开源客户端到导入机场订阅、开启规则分流与排查订阅报错，按你的设备平台选择对应教程即可快速上手。",
      nav: "guides",
      catLabel: "使用教程"
    },
    {
      section: "blog",
      title: "选型指南与避坑博客文章列表 - Fastizi.blog",
      desc: "围绕新手选机场、每 GB 成本计算、VPN 机场差异、AI 节点防风控与主备容灾搭配的原创深度文章。",
      h1: "机场选型指南与深度专题文章",
      lead: "所有文章围绕用户真实搜索意图撰写，坚持先给结论、再拆解技术原理与可验证依据，拒绝拼凑洗稿。",
      nav: "blog",
      catLabel: "博客文章"
    },
    {
      section: "glossary",
      title: "机场与代理技术知识百科（术语表） - Fastizi.blog",
      desc: "系统解释 IEPL/IPLC 专线、CN2 GIA、AS9929、Shadowsocks/Trojan/Reality/Hysteria 2、流量倍率与原生 IP 等专业术语。",
      h1: "机场节点与代理网络知识百科",
      lead: "读懂机场详情页里的专业参数：线路简称、协议代号、倍率扣费与 IP 类型不再一头雾水。",
      nav: "other",
      catLabel: "知识百科"
    }
  ];

  for (const hub of hubs) {
    const relPath = `${hub.section}/index.html`;
    const prefix = prefixForPath(relPath);
    const list = EDITORIAL_ARTICLES.filter((a) => a.section === hub.section);

    // 按栏目或平台聚合展示，配合左侧固定分类栏 + 紧凑列表流（彻底告别重复大卡片墙）
    const groups = new Map<string, EditorialArticle[]>();
    for (const item of list) {
      const parts = item.categoryLabel.split("·").map((s) => s.trim());
      const groupKey = hub.section === "guides" && parts[1] ? parts[1] : parts[0];
      if (!groups.has(groupKey)) groups.set(groupKey, []);
      groups.get(groupKey)!.push(item);
    }

    const sidebarHtml = `<aside class="hub-sidebar">
      <h2>分类导航（共 ${list.length} 篇）</h2>
      <ul class="hub-cat-list">
        ${[...groups.entries()]
          .map(([gName, gItems], idx) => `<li><a href="#group-${idx}"><span>${escapeHtml(gName)}</span><span>${gItems.length}</span></a></li>`)
          .join("\n")}
      </ul>
      <div style="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid var(--border);">
        <a class="btn btn-primary btn-sm" href="${prefix}search/index.html" style="width:100%;">站内关键词检索</a>
      </div>
    </aside>`;

    const groupedHtml = [...groups.entries()]
      .map(
        ([gName, gItems], idx) => `
      <div id="group-${idx}" style="margin-bottom:2rem;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid var(--primary);padding-bottom:0.45rem;margin-bottom:0.85rem;">
          <h2 style="margin:0;font-size:1.22rem;">${escapeHtml(gName)}（${gItems.length} 篇）</h2>
          <a href="#top" style="font-size:0.82rem;">↑ 返回顶部导航</a>
        </div>
        <div class="grid grid-2">
          ${gItems
            .map(
              (a) => `<article class="card">
            <div class="card-meta">
              <span class="badge badge-info">${escapeHtml(a.categoryLabel)}</span>
              <span>更新于 ${escapeHtml(a.updatedDate)}</span>
            </div>
            <h3 class="card-title"><a href="${prefix}${a.section}/${a.slug}/index.html">${escapeHtml(a.h1)}</a></h3>
            <p>${escapeHtml(a.directAnswer)}</p>
            <a class="btn btn-secondary btn-sm" href="${prefix}${a.section}/${a.slug}/index.html" style="margin-top:auto;align-self:flex-start;">阅读全文 →</a>
          </article>`
            )
            .join("\n")}
        </div>
      </div>`
      )
      .join("\n");

    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>${escapeHtml(hub.h1)}</h1>
        <p class="hero-lead">${escapeHtml(hub.lead)}</p>
        <div class="hub-layout">
          ${sidebarHtml}
          <div>${groupedHtml}</div>
        </div>
      </div>
    </section>`;

    pages.push({
      relPath,
      title: hub.title,
      desc: hub.desc,
      keywords: `${hub.catLabel},机场教程,机场百科`,
      cat: hub.section,
      catLabel: hub.catLabel,
      html: renderPage({
        relFilePath: relPath,
        title: hub.title,
        description: hub.desc,
        keywords: `${hub.catLabel},机场教程,机场百科`,
        activeNav: hub.nav,
        breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: hub.catLabel }],
        bodyHtml
      })
    });
  }

  const sectionGroups: Record<EditorialArticle["section"], EditorialArticle[]> = {
    guides: EDITORIAL_ARTICLES.filter((a) => a.section === "guides"),
    blog: EDITORIAL_ARTICLES.filter((a) => a.section === "blog"),
    glossary: EDITORIAL_ARTICLES.filter((a) => a.section === "glossary")
  };

  for (const art of EDITORIAL_ARTICLES) {
    const groupList = sectionGroups[art.section];
    const artIdx = groupList.findIndex((x) => x.slug === art.slug);
    const prevArt = groupList[(artIdx - 1 + groupList.length) % groupList.length];
    const nextArt = groupList[(artIdx + 1) % groupList.length];
    const artCatPrefix = art.categoryLabel.split("·")[0].trim();
    const sameCluster = groupList
      .filter((x) => x.slug !== art.slug && x.slug !== prevArt.slug && x.slug !== nextArt.slug)
      .sort((a, b) => {
        const aMatch = a.categoryLabel.startsWith(artCatPrefix) ? 0 : 1;
        const bMatch = b.categoryLabel.startsWith(artCatPrefix) ? 0 : 1;
        return aMatch - bMatch;
      })
      .slice(0, 4);

    const relPath = `${art.section}/${art.slug}/index.html`;
    const prefix = prefixForPath(relPath);
    const navMap = { guides: "guides", blog: "blog", glossary: "other" } as const;
    const hubTitleMap = { guides: "使用教程", blog: "博客文章", glossary: "知识百科" } as const;
    const prevLabel = art.section === "glossary" ? "上一词条" : "上一篇";
    const nextLabel = art.section === "glossary" ? "下一词条" : "下一篇";

    const bodyHtml = `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <span class="badge badge-info" style="margin-bottom:0.65rem;">${escapeHtml(art.categoryLabel)}</span>
          <h1>${escapeHtml(art.h1)}</h1>
          <div class="article-meta">
            <span><strong>发布日期：</strong>${escapeHtml(art.publishedDate)}</span>
            <span><strong>更新日期：</strong>${escapeHtml(art.updatedDate)}</span>
            <span><strong>编辑：</strong>Fastizi.blog</span>
          </div>

          <div class="callout">
            <strong>直接结论：</strong>${escapeHtml(art.directAnswer)}
          </div>

          ${art.sections
            .map(
              (sec) => `
          <h2 id="${escapeHtml(sec.id)}">${escapeHtml(sec.heading)}</h2>
          ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n")}
          ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}`
            )
            .join("\n")}

          ${
            art.faq && art.faq.length
              ? `<h2>常见问题</h2>
          <div class="faq-list" style="margin-bottom:1.25rem;">
            ${art.faq
              .map(
                (f) => `<details class="faq-item" open>
              <summary>${escapeHtml(f.q)}</summary>
              <p>${escapeHtml(f.a)}</p>
            </details>`
              )
              .join("\n")}
          </div>`
              : ""
          }

          <h2>参考资料来源</h2>
          <ul>${art.sources.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>

          <div class="card card-muted" style="margin-top:1.5rem;">
            <h3>相关延伸阅读与同栏目推荐</h3>
            <ul>
              ${art.relatedLinks.map((l) => `<li><a href="${prefix}${l.path}">${escapeHtml(l.label)}</a></li>`).join("")}
              ${sameCluster.map((c) => `<li><a href="${prefix}${c.section}/${c.slug}/index.html">${escapeHtml(c.h1)}</a>（${escapeHtml(c.categoryLabel)}）</li>`).join("")}
            </ul>
          </div>

          ${renderPostPager(
            { label: prevLabel, title: prevArt.h1, href: `${prefix}${prevArt.section}/${prevArt.slug}/index.html` },
            { label: nextLabel, title: nextArt.h1, href: `${prefix}${nextArt.section}/${nextArt.slug}/index.html` },
            { label: `返回${hubTitleMap[art.section]}目录`, href: `${prefix}${art.section}/index.html` },
            `当前阅读：${hubTitleMap[art.section]} 第 ${artIdx + 1} / ${groupList.length} 篇`
          )}
        </article>

        <aside class="sidebar">
          <div class="sidebar-box">
            <h3>下一篇直达</h3>
            <p style="font-size:0.88rem;margin-bottom:0.55rem;"><a href="${prefix}${nextArt.section}/${nextArt.slug}/index.html"><strong>${escapeHtml(nextArt.h1)} →</strong></a></p>
            <span class="badge badge-info">${escapeHtml(nextArt.categoryLabel)}</span>
          </div>
          <div class="sidebar-box">
            <h3>文章目录</h3>
            <ul>
              ${art.sections.map((s) => `<li><a href="#${escapeHtml(s.id)}">${escapeHtml(s.heading)}</a></li>`).join("")}
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>同栏目相关内容</h3>
            <ul>
              ${sameCluster.map((c) => `<li><a href="${prefix}${c.section}/${c.slug}/index.html">${escapeHtml(c.h1)}</a></li>`).join("")}
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>核心专题</h3>
            <ul>
              <li><a href="${prefix}recommend/beginner/index.html">新手入门机场推荐</a></li>
              <li><a href="${prefix}ranking/overall/index.html">2026 综合排行榜</a></li>
              <li><a href="${prefix}ranking/value/index.html">性价比每 GB 排行榜</a></li>
              <li><a href="${prefix}compare/index.html">机场横向对比工具</a></li>
              <li><a href="${prefix}guides/index.html">全平台客户端教程</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>`;

    const schemaType = art.section === "blog" ? "BlogPosting" : "Article";
    pages.push({
      relPath,
      title: art.title,
      desc: art.description,
      keywords: `${art.h1},${art.categoryLabel}`,
      cat: art.section,
      catLabel: hubTitleMap[art.section],
      html: renderPage({
        relFilePath: relPath,
        title: art.title,
        description: art.description,
        keywords: `${art.h1},${art.categoryLabel},Fastizi.blog`,
        activeNav: navMap[art.section],
        ogType: "article",
        breadcrumbs: [
          { label: "首页", relPath: "index.html" },
          { label: hubTitleMap[art.section], relPath: `${art.section}/index.html` },
          { label: art.h1 }
        ],
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": schemaType,
            headline: art.h1,
            description: art.description,
            datePublished: art.publishedDate,
            dateModified: art.updatedDate,
            author: { "@type": "Organization", name: "Fastizi.blog" },
            mainEntityOfPage: canonicalUrl(relPath)
          }
        ],
        bodyHtml
      })
    });
  }

  return pages;
}

export function buildTrustAndUtilityPages() {
  const pages: Array<{ relPath: string; html: string; title: string; desc: string; keywords: string; cat: string; catLabel: string; noindex?: boolean }> = [];

  const trustDefs: Array<{
    slug: string;
    title: string;
    desc: string;
    h1: string;
    sections: Array<{ heading: string; body: string[] }>;
  }> = [
    {
      slug: "about",
      title: "关于我们 - Fastizi.blog",
      desc: "了解 Fastizi.blog 的定位、结构化机场数据库建设目标以及公开信息核验原则。",
      h1: "关于 Fastizi.blog",
      sections: [
        {
          heading: "站点定位",
          body: [
            "Fastizi.blog 是一个以中文网络工具与跨境代理技术科普、机场参数核验和全平台客户端教程为核心内容的静态资讯站。",
            "我们致力于帮助普通用户在信息繁杂的市场中，以结构化、可复核的方式对比价格、流量倍率、协议兼容性与使用风险。"
          ]
        },
        {
          heading: "我们的原则（不虚构原则）",
          body: [
            "本站不虚构评测团队规模，不编造“十年资深测试实验室”履历，也不伪造任何测速跑分截图。",
            "所有尚未经过实时核验或受用户本地宽带影响极大的指标，均明确标明为“尚未核实”。"
          ]
        }
      ]
    },
    {
      slug: "editorial-policy",
      title: "编辑政策与评分规则说明 - Fastizi.blog",
      desc: "公开说明 Fastizi.blog 的内容来源、机场推荐标准、排行榜计算公式、更新机制与商业推广披露准则。",
      h1: "编辑政策、推荐标准与排名依据",
      sections: [
        {
          heading: "1. 内容来源与分类标注",
          body: [
            "本站所有机场档案均明确区分三类来源：官方公开资料（官网套餐、服务条款）、编辑结构化整理（折算每 GB 单价与客户端适配梳理），以及尚未核实资料（如当前晚高峰速率、临时促销库存）。",
            "绝不允许将商家的官方宣传口径直接描述为本站实测结果。"
          ]
        },
        {
          heading: "2. 推荐标准与排行榜计算依据",
          body: [
            "综合排行榜仅依据计费透明度、公开线路架构、协议生态与设备/解锁公开策略四项可核验维度加总，严禁编造测速评分。",
            "性价比排行榜按“月付折算价格 ÷（月度流量 ÷ 倍率）”自动核算；年付、季付与不限时套餐不混入月付主榜，未核实套餐不参与自动排序。"
          ]
        },
        {
          heading: "3. 商业合作与联盟推广披露",
          body: [
            "网站运营未来可能包含部分服务商的联盟推广链接（Affiliate Links）。即使引入推广合作，品牌收录资格、缺点提示、尚未核实标注与每 GB 计算规则均独立执行，不接受付费篡改负面注意事项或虚构排名。"
          ]
        },
        {
          heading: "4. 更新与纠错机制",
          body: [
            "机场行业套餐与域名变化较快。每份档案均标注最近核验日期；如发现某品牌变更定价或停止运营，欢迎通过联系页面提交依据，编辑核对后将第一时间修正并更新日期。"
          ]
        }
      ]
    },
    {
      slug: "contact",
      title: "联络我们：官方 Gmail 与 Telegram 合作/勘误通道 - Fastizi.blog",
      desc: "Fastizi.blog 官方联络中心：提供 Gmail（xintangtang888@gmail.com）与 Telegram（@xintangtang）商务合作、品牌收录与内容勘误渠道。",
      h1: "联络我们：商务合作、机场收录与内容勘误",
      sections: [
        {
          heading: "1. 商务合作与机场收录咨询",
          body: [
            "欢迎机场服务商、工具开发者及技术社区作者与 Fastizi.blog 建立合作。如希望申请收录进入机场资料库、提交最新套餐变动、优惠码核对或页面勘误，请直接通过下方官方 Gmail 或 Telegram 渠道联系运营编辑团队。",
            "为维护评测中立性与排名透明准则，本站所有收录品牌均须提供可核验的公开套餐、倍率与并发限制参数；不接受付费修改客观局限标注或虚构测速数值。"
          ]
        },
        {
          heading: "2. 资料纠错与链接反馈",
          body: [
            "若发现文章中的节点价格、套餐流量倍率、教程客户端版本或外部链接失效，请通过 Telegram 或电子邮件附上目标页面 URL 与截图说明，我们在核对后会第一时间更新文档并刷新最后核验日期。",
            "项目公开代码与 Issue 反馈仓库：https://github.com/tangtang856/fastizi.blog"
          ]
        }
      ]
    },
    {
      slug: "privacy-policy",
      title: "隐私政策 - Fastizi.blog",
      desc: "Fastizi.blog 隐私政策：静态网站访问机制、本地交互数据处理说明与第三方链接提示。",
      h1: "隐私政策",
      sections: [
        {
          heading: "数据收集说明",
          body: [
            "Fastizi.blog 为纯静态 HTML 内容网站，不提供用户注册登录，不要求输入个人身份证件、手机号或支付凭证。",
            "站内搜索与机场横向比较工具均完全在您的浏览器本地内存运行，不会向本站服务器上传您的搜索关键词或对比选择记录。"
          ]
        },
        {
          heading: "服务器基础日志与第三方外链",
          body: [
            "网站托管服务商（如 Cloudflare Pages）可能基于安全防护和基础访问统计处理常规 HTTP 请求元数据（如 IP 与访问时间戳）。",
            "点击站外第三方官网链接后，受目标网站的隐私条款约束，请在访问第三方网站时注意核验域名安全性。"
          ]
        }
      ]
    },
    {
      slug: "disclaimer",
      title: "免责声明 - Fastizi.blog",
      desc: "Fastizi.blog 免责声明：技术科普性质、信息时效性局限以及合法合规使用提醒。",
      h1: "免责声明",
      sections: [
        {
          heading: "内容参考性质",
          body: [
            "Fastizi.blog 所刊载的代理软件教程、网络架构科普及第三方机场资料整理，仅用于跨境网络技术研究与信息对比参考，不构成对任何第三方服务的担保或诱导购买承诺。"
          ]
        },
        {
          heading: "第三方风险与合规义务",
          body: [
            "第三方机场服务的价格、可用性及域名存在随时变动甚至停运风险，请务必遵循月付试错原则并自行承担消费决策责任。",
            "请遵守所在国家与地区的法律法规，切勿将任何网络工具用于违法违规用途。"
          ]
        }
      ]
    }
  ];

  for (const item of trustDefs) {
    const relPath = `${item.slug}/index.html`;
    const contactExtraHtml =
      item.slug === "contact"
        ? `
          <div class="callout" style="margin:1rem 0 1.35rem;">
            <strong>官方即时联络渠道：</strong>点击下方专属按钮可直接发送 Gmail 邮件或发起 Telegram 私信对话（工作日 24 小时内响应处理）。
          </div>
          <div class="grid grid-2" style="margin-bottom:1.5rem;">
            <div class="card">
              <div class="contact-channel-info">
                <span class="contact-icon contact-icon-gmail" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <div>
                  <div class="contact-channel-label">Gmail 官方电子邮箱</div>
                  <div class="contact-channel-val" style="font-size:1rem;">xintangtang888@gmail.com</div>
                </div>
              </div>
              <p style="font-size:0.88rem;color:var(--text-secondary);">适用于品牌商务洽谈、完整资料打包投递、内容版权或长文参数纠错。</p>
              <div class="contact-channel-actions">
                <a class="btn-channel btn-gmail" href="mailto:xintangtang888@gmail.com">发送 Gmail 邮件</a>
                <button class="btn-copy" type="button" data-copy-text="xintangtang888@gmail.com">复制邮箱</button>
              </div>
            </div>
            <div class="card">
              <div class="contact-channel-info">
                <span class="contact-icon contact-icon-tg" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </span>
                <div>
                  <div class="contact-channel-label">Telegram 官方即时联络</div>
                  <div class="contact-channel-val" style="font-size:1rem;">@xintangtang</div>
                </div>
              </div>
              <p style="font-size:0.88rem;color:var(--text-secondary);">适用于快速沟通推广合作、节点与优惠码临时变更通知及紧急纠错反馈。</p>
              <div class="contact-channel-actions">
                <a class="btn-channel btn-tg" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">打开 Telegram (@xintangtang)</a>
                <button class="btn-copy" type="button" data-copy-text="@xintangtang">复制账号</button>
              </div>
            </div>
          </div>`
        : "";
    const bodyHtml = `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <h1>${escapeHtml(item.h1)}</h1>
          <div class="article-meta"><span>最近更新：${TODAY}</span><span>适用域名：fastizi.blog</span></div>
          ${contactExtraHtml}
          ${item.sections
            .map(
              (s) => `<h2>${escapeHtml(s.heading)}</h2>${s.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n")}`
            )
            .join("\n")}
        </article>
        <aside class="sidebar">
          <div class="sidebar-box">
            <h3>合规与站点信息</h3>
            <ul>
              <li><a href="../editorial-policy/index.html">编辑政策与排名规则</a></li>
              <li><a href="../about/index.html">关于我们</a></li>
              <li><a href="../contact/index.html">联系方式</a></li>
              <li><a href="../privacy-policy/index.html">隐私政策</a></li>
              <li><a href="../disclaimer/index.html">免责声明</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>`;

    pages.push({
      relPath,
      title: item.title,
      desc: item.desc,
      keywords: `${item.h1},Fastizi.blog`,
      cat: "trust",
      catLabel: "站点说明",
      html: renderPage({
        relFilePath: relPath,
        title: item.title,
        description: item.desc,
        keywords: `${item.h1},Fastizi.blog`,
        activeNav: "other",
        breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: item.h1 }],
        bodyHtml
      })
    });
  }

  // Search Page (noindex, follow; works offline via js/search-index.js)
  {
    const relPath = "search/index.html";
    const title = "站内搜索：快速检索机场评测、教程与百科 - Fastizi.blog";
    const desc = "在 Fastizi.blog 站内快速检索机场推荐专题、品牌评测、每 GB 排行、客户端教程与知识百科。";
    const bodyHtml = `
    <section class="section">
      <div class="container">
        <h1>站内搜索</h1>
        <p class="hero-lead">输入关键词即时检索机场评测、选型文章、使用教程与百科词条（本地零延迟运行）。</p>
        <div class="control-bar">
          <label for="search-input" class="sr-only">搜索关键词</label>
          <input id="search-input" class="input" type="search" placeholder="输入关键词，例如：微风网络、隐形人、飞V、性价比、Clash、IPLC...">
          <label for="search-category" class="sr-only">按栏目筛选</label>
          <select id="search-category" class="select">
            <option value="all">全部栏目</option>
            <option value="recommend">机场推荐专题</option>
            <option value="ranking">排行榜</option>
            <option value="review">独立评测</option>
            <option value="airport">资料档案</option>
            <option value="guides">使用教程</option>
            <option value="blog">博客文章</option>
            <option value="glossary">知识百科</option>
          </select>
        </div>
        <p id="search-count" class="section-subtitle" style="margin-bottom:1rem;"></p>
        <div id="search-results">
          <p>正在加载站内索引...</p>
        </div>
      </div>
    </section>`;

    pages.push({
      relPath,
      title,
      desc,
      keywords: "站内搜索,Fastizi.blog",
      cat: "utility",
      catLabel: "搜索",
      noindex: true,
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        activeNav: "other",
        noindex: true,
        breadcrumbs: [{ label: "首页", relPath: "index.html" }, { label: "站内搜索" }],
        extraScripts: ["js/search-index.js", "js/search.js"],
        bodyHtml
      })
    });
  }

  // 404 Page (noindex, excluded from sitemap)
  {
    const relPath = "404.html";
    const title = "页面未找到 (404) - Fastizi.blog";
    const desc = "您访问的页面可能已移动或不存在，请返回 Fastizi.blog 首页或使用站内搜索查找所需机场资讯。";
    const bodyHtml = `
    <section class="section">
      <div class="container">
        <div class="empty-state">
          <h1>404 · 页面未找到</h1>
          <p>抱歉，您访问的页面不存在或路径已调整。您可以返回首页、浏览排行榜或前往站内搜索。</p>
          <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;margin-top:1rem;">
            <a class="btn btn-primary" href="index.html">返回首页</a>
            <a class="btn btn-secondary" href="ranking/overall/index.html">综合排行榜</a>
            <a class="btn btn-secondary" href="search/index.html">站内搜索</a>
          </div>
        </div>
      </div>
    </section>`;

    pages.push({
      relPath,
      title,
      desc,
      keywords: "404",
      cat: "utility",
      catLabel: "404",
      noindex: true,
      html: renderPage({
        relFilePath: relPath,
        title,
        description: desc,
        activeNav: "other",
        noindex: true,
        bodyHtml
      })
    });
  }

  return pages;
}
