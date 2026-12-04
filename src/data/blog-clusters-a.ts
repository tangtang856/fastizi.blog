import type { EditorialArticle } from "./editorial";

const TODAY = "2026-12-04";

export const BLOG_CLUSTERS_A: EditorialArticle[] = [
  // ================= CLUSTER A: 选购与避坑 (11 new + 4 existing = 15) =================
  {
    section: "blog",
    slug: "monthly-vs-annual-plan",
    title: "买机场选月付还是年付？风险与成本账算清楚 - Fastizi.blog",
    description: "对比机场月付、季付与年付的真实风险收益比，解释为什么新购节点永远应该先从月付开始。",
    h1: "机场买月付还是年付？把资金风险与单价算明白",
    categoryLabel: "选型指南 · 避坑",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "对于任何初次接触的机场服务，都建议首单选择月付。虽然年付折合月均单价通常便宜 20%–50%（如飞猫云畅享月付 ¥16 vs 年付折算约 ¥7/月），但在跨境代理行业一次性预付一年等同于把全部续存与本地宽带不适配风险提前买单。",
    sections: [
      { id: "risk-math", heading: "一、算清“省下的钱”与“承担的风险”", paragraphs: ["假设月付 ¥20、年付 ¥144（省 ¥96），如果某家服务商在第 4 个月停运或你更换宽带后不再顺畅，年付反而比连续月付多损失近一倍本金。"] },
      { id: "when-annual", heading: "二、什么情况下才考虑季付或年付？", paragraphs: ["只有在你本人已用月付连续稳定使用 2–3 个周期以上、确认晚高峰本地电信/联通/移动匹配度良好，且金额控制在可承受范围内时，才考虑升级长周期套餐。"] }
    ],
    sources: ["Fastizi.blog 消费风险控制指南"],
    relatedLinks: [
      { label: "性价比每 GB 排行榜", path: "ranking/value/index.html" },
      { label: "低预算机场推荐", path: "recommend/budget/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "airport-trial-checklist",
    title: "新机场买回来前 48 小时测试清单：别急着评价好坏 - Fastizi.blog",
    description: "提供新购机场后 48 小时内验证连通率、晚高峰稳定性、DNS 分流与 AI/流媒体解锁的标准化自测步骤。",
    h1: "新机场买回来前 48 小时应该测什么？实用核验清单",
    categoryLabel: "选型指南 · 实操",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "白天测速漂亮不代表晚上能用。新购机场后的前 48 小时，重点应在 20:30–23:00 晚高峰时段检验常用节点打开海外网页的首包响应、4K 视频起播缓冲时间，以及目标 AI/流媒体账号是否弹出拦截。",
    sections: [
      { id: "evening-test", heading: "一、黄金晚高峰验证（20:30–23:00）", paragraphs: ["国内三大运营商国际出口通常在晚间 8 点半至 11 点最拥堵。请在自己常用的 Wi-Fi 和手机 5G 环境下分别测试香港、日本、新加坡和美国节点。"] },
      { id: "unlock-verify", heading: "二、目标服务连通性复核", paragraphs: ["用无痕浏览器窗口分别访问你日常刚需网站（如 GitHub、ChatGPT、Claude 或 Netflix），确认不会因为节点 IP 被风控而频繁卡在验证码。"] }
    ],
    sources: ["网络质量日常验收清单"],
    relatedLinks: [
      { label: "新手如何选机场", path: "blog/how-to-choose-airport/index.html" },
      { label: "订阅链接导入排障", path: "guides/subscription-import/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "phishing-domain-check",
    title: "如何识别机场仿冒钓鱼网站？防骗域名核对指南 - Fastizi.blog",
    description: "分析搜索引擎广告与社交媒体中常见的假冒机场官网套路，教你保护账号密码、支付安全与订阅安全。",
    h1: "谨防山寨机场钓鱼站：购买前域名核对安全指南",
    categoryLabel: "选型指南 · 安全",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "不少知名度高的机场常在搜索引擎结果中出现高仿山寨域名（仅差一个字母或后缀不同）。购买前应通过可信发布页、官方公告通道核对跳转地址，切勿在来路不明页面重复使用常用邮箱密码或支付。",
    sections: [
      { id: "clone-signs", heading: "一、钓鱼假站的常见特征", paragraphs: ["山寨站点通常通过关键词竞价排名置顶，页面价格异常便宜或仅支持冷门加密货币/个人收款码，一旦付款后要么下发无效订阅，要么盗取你习惯使用的邮箱与通用密码。"] },
      { id: "safe-habits", heading: "二、安全注册三原则", paragraphs: ["使用独立密码（切勿与银行、微信或主力邮箱同密码）、核对浏览器 HTTPS 证书与官方引导码，初次小额月付验证通过再续费。"] }
    ],
    sources: ["常见网络钓鱼域名特征分析"],
    relatedLinks: [
      { label: "订阅链接安全管理", path: "blog/subscription-link-security/index.html" },
      { label: "机场资料库目录", path: "airport/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "device-limit-vs-ip-limit",
    title: "机场限制“设备数”和限制“在线 IP 数”有什么区别？ - Fastizi.blog",
    description: "解释为什么手机开 Wi-Fi 加流量或公司家里同时挂机容易触发“在线 IP 超限”封禁或断连。",
    h1: "机场限“设备数”还是限“在线 IP 数”？一文搞懂触发机制",
    categoryLabel: "选型指南 · 规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "大多数机场后台无法识别你具体有几台物理设备，实际检测的是“同一时间有多少个不同的公网入口 IP 连接到服务端”。当你在家连 Wi-Fi（1 个 IP）同时外出开 5G（另 1 个 IP）且同事或家人也在共用时，极易瞬间超出 3–4 个的并发限制。",
    sections: [
      { id: "ip-count", heading: "一、为什么自己一个人也会超限？", paragraphs: ["现代路由器和移动网络在切换基站、开启双栈 IPv4/IPv6 或部分客户端开启负载均衡同时连多个节点时，服务端在短时间内可能会统计到多个源 IP。"] },
      { id: "choose-limit", heading: "二、多端用户怎么挑并发档位", paragraphs: ["如果经常电脑+手机+平板同时挂着代理，建议选择明确保留 5–8 台并发设备的方案（如隐形人 5–8 台、浪网 WaveNet 5–8 台或各类进阶档 6 台并发）。"] }
    ],
    sources: ["Xboard / V2Board 在线 IP 检测原理"],
    relatedLinks: [
      { label: "4-6台 vs 5-8台并发对比", path: "blog/device-concurrency-comparison/index.html" },
      { label: "机场横向比较工具", path: "compare/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "shared-subscription-ban-risk",
    title: "为什么绝对不要把机场订阅和陌生人合租或发到群里？ - Fastizi.blog",
    description: "说明公开分享或多人低价拼车机场账号带来的封号清零风险、隐私暴露以及连带审计封停隐患。",
    h1: "机场订阅能不能合租拼车？分享链接的三大隐藏风险",
    categoryLabel: "选型指南 · 合规",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "几乎所有专线机场的服务条款都明令禁止公开转售或多人恶意共用同一条订阅。一旦其中任何一位拼车成员触发了并发 IP 上限、违规 BT 审计或公开扩散订阅，账号会被系统自动永久封禁且不予退款。",
    sections: [
      { id: "privacy-leak", heading: "一、他人行为由原账号承担", paragraphs: ["共用订阅意味着所有人的出口行为都在同一账号审计记录之下。若对方进行批量爬虫、恶意扫描或违规发信，机场往往直接封停整条账号链。"] },
      { id: "cheap-own", heading: "二、低预算完全可以自己独享一条", paragraphs: ["目前入门级月付（如飞V ¥4.9/月、微风网络 ¥8/月）价格已经非常低，完全没必要为了省几块钱去和陌生人拼车承担风险。"] }
    ],
    sources: ["常见专线机场服务条款（ToS）共性规范"],
    relatedLinks: [
      { label: "低预算机场推荐", path: "recommend/budget/index.html" },
      { label: "流量倍率与审计规则", path: "glossary/traffic-multiplier/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "zero-log-vs-audit",
    title: "机场说“无日志”是真的吗？技术视角看流量审计与隐私边界 - Fastizi.blog",
    description: "客观科普代理节点上的流量统计、审计规则与真实隐私保护边界，建立理性的安全认知。",
    h1: "如何理性看待机场的“无日志”宣传与服务端审计？",
    categoryLabel: "选型指南 · 隐私",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "任何按流量计费的机场在技术上都必须记录你的“已消耗字节数”、“实时在线 IP 数”和“触发审计规则的拦截日志”，因此不可能做到绝对的零记录。合理的隐私习惯是：只信任 HTTPS 端到端加密传输，不在代理下进行极高敏感操作，且不存储个人明文隐私。",
    sections: [
      { id: "https-e2e", heading: "一、HTTPS 依然保护着你的正文内容", paragraphs: ["当你通过机场访问 `https://` 网站时，机场服务端只能看到你连接了哪个目标域名或 IP 以及交换了多少字节，无法解密表单密码与聊天正文（前提是不安装任何第三方伪造的根证书）。"] },
      { id: "audit-why", heading: "二、审计屏蔽不等于偷窥正文", paragraphs: ["服务端配置审计列表通常是为了防止 BT 下载与垃圾邮件导致机房服务器被上游拔线封停。"] }
    ],
    sources: ["TLS 1.3 端到端加密与 SNI 原理"],
    relatedLinks: [
      { label: "公共 Wi-Fi 安全使用代理", path: "blog/public-wifi-proxy-safety/index.html" },
      { label: "流量倍率与审计说明", path: "glossary/traffic-multiplier/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "refund-policy-reality",
    title: "为什么绝大多数机场不支持无理由退款？买前必看规则 - Fastizi.blog",
    description: "解释代理订阅服务普遍采用“购买后不退款”行业惯例的原因，以及用户如何用低额月付规避损失。",
    h1: "机场购买后能退款吗？行业规则与低成本避坑方案",
    categoryLabel: "选型指南 · 规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "与常见电商实物不同，数字代理订阅一旦下发即可立刻获取全量节点 IP 与密码，因此绝大多数机场（无论高端 IEPL 专线还是入门中转）均实行“售出后原则上不退款”或仅支持退回账户余额。唯一可靠的自我保护方式是首月只买最低月付档。",
    sections: [
      { id: "why-no-refund", heading: "一、为什么数字节点订阅难退费", paragraphs: ["由于存在订阅被复制保存后申请退款、或者跨境支付通道手续费不可逆等客观原因，商户普遍在服务条款中注明不支持原路退款。"] },
      { id: "how-to-avoid", heading: "二、用可控月付代替“赌退款”", paragraphs: ["不要指望“不好用再找客服退钱”，选择 4.9–24 元档的月付产品先行试用一个月，即便本地网络不合适，损失也完全可控。"] }
    ],
    sources: ["数字订阅行业服务条款共性总结"],
    relatedLinks: [
      { label: "月付与年付风险对比", path: "blog/monthly-vs-annual-plan/index.html" },
      { label: "低预算门槛排行榜", path: "ranking/budget/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "peak-hour-congestion",
    title: "为什么白天飞快晚上 9 点却卡顿？晚高峰国际出口拥堵原理解析 - Fastizi.blog",
    description: "从国内骨干网国际出口带宽、QOS 策略与节点超售三个层面解释晚高峰卡顿成因。",
    h1: "白天秒开晚上卡成 PPT？晚高峰机场卡顿的三大元凶",
    categoryLabel: "技术分析",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "晚上 20:00–23:00 是家庭宽带并发巅峰。如果机场走普通公网直连，会直接撞上运营商国际出口拥塞与 QoS 限速；即便走了中转，若商家过度超售导致入口服务器带宽被打满，同样会集体卡顿丢包。",
    sections: [
      { id: "isp-qos", heading: "一、运营商晚高峰公网出口拥塞", paragraphs: ["普通民用宽带跨海走 163 或普通国际线路时，晚间丢包率可能骤升至 10% 以上，TCP 吞吐会急剧衰减。"] },
      { id: "iepl-help", heading: "二、专线与限流如何缓解晚高峰", paragraphs: ["采用 BGP 多线入口 + IEPL/IPLC 内网专线过境（如隐形人、闪跃 FlashLeap、微风网络 Breezenet 等）可以绕开公网拥堵段，而合理的套餐并发控制也能抑制单用户挤占全员带宽。"] }
    ],
    sources: ["TCP 丢包与跨国骨干网拥塞原理"],
    relatedLinks: [
      { label: "IEPL 与 IPLC 专线百科", path: "glossary/iepl-iplc/index.html" },
      { label: "稳定优先型机场推荐", path: "recommend/stable/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "overselling-signals",
    title: "怎么判断一家机场是不是严重超售？看这五个危险信号 - Fastizi.blog",
    description: "总结低价机场过度超售或即将停运前的常见征兆，帮助用户及时迁移数据与备用订阅。",
    h1: "机场严重超售的五个危险信号：遇到这些情况早做备份",
    categoryLabel: "选型指南 · 避坑",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "机场是否超售并不只看官网吹得多响，如果一家服务长期以低于成本价无限量甩卖年付、晚高峰全线香港日本节点超时、工单长期无人回复且频繁下线维护不发公告，往往就是超售严重或资金链承压的信号。",
    sections: [
      { id: "price-vs-cost", heading: "一、违背基础带宽成本的定价", paragraphs: ["真专线跨境带宽成本极高。如果出现几块钱一年无限流量且宣称全线 IPLC，物理上无法收支平衡，必然伴随极限超售或短期跑路。"] },
      { id: "action-plan", heading: "二、发现信号后的应对方法", paragraphs: ["不要继续加购长周期续费，立刻在客户端配好第二家低成本备用订阅（如不限时流量包），确保关键时刻不失联。"] }
    ],
    sources: ["跨境带宽采购成本常识", "用户容灾迁移建议"],
    relatedLinks: [
      { label: "主备双机场容灾策略", path: "blog/backup-strategy/index.html" },
      { label: "按量不限时备用方案", path: "blog/onetime-traffic-pack-guide/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "renewal-price-check",
    title: "警惕“首月特价、续费翻倍”！购买机场前如何核对长期续费价 - Fastizi.blog",
    description: "提醒用户关注一次性优惠码与循环折扣优惠码的区别，避免次月续费突然涨价。",
    h1: "首月便宜续费贵？下单前看清一次性券与循环优惠码",
    categoryLabel: "选型指南 · 计费",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "机场优惠码通常分为“首单一次性折扣”与“循环永久折扣”。如果你打算长期月付使用，一定要在结账前核对页面是否标注“循环优惠”或确认原价本身是否在自己的预算范围内。",
    sections: [
      { id: "coupon-type", heading: "一、区分两种常见优惠码", paragraphs: ["部分优惠码仅首月立减，第二个月恢复原价；另一些则属于常规循环折扣。下单前查看账单明细里的“下次续费金额”是最直观的判断方法。"] },
      { id: "base-price", heading: "二、以原价为基准做预算评估", paragraphs: ["评估性价比时请直接用常规月付原价核算每 GB 单价（例如微风网络 ¥8/200GB、飞猫云畅享月付 ¥16/350GB），把优惠码当作额外惊喜即可。"] }
    ],
    sources: ["订阅面板计费周期常见规则"],
    relatedLinks: [
      { label: "如何计算每 GB 成本", path: "blog/cost-per-gb-guide/index.html" },
      { label: "提供优惠码的品牌对比", path: "blog/promo-code-brands-summary/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "budget-tier-comparison",
    title: "5元、20元、40元三个价位的机场到底差在哪里？深度拆解 - Fastizi.blog",
    description: "横向对比入门低价档、中端均衡档与高阶专线档在带宽上限、节点质量与并发设备上的真实差异。",
    h1: "月付 5 元、20 元与 40 元档位的机场究竟差在哪里？",
    categoryLabel: "选型指南 · 对比",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "5–10 元档位重在降低试错门槛，满足日常文字查阅与基础视频（如飞V ¥4.9/月、微风网络 ¥8/月）；20 元左右是当前性价比甜点区，多数已接入专线或优化中转（如飞猫云 ¥16、无忧 ¥19、暮光/跨界/全球云 ¥20）；24–48 元以上则侧重纯专线稳定性、更高并发设备数与 4K 宽带裕度。",
    sections: [
      { id: "tier-breakdown", heading: "一、三大价格区间定位对照", paragraphs: ["入门档（<15 元）：适合轻度学生与备用；主流均衡档（15–25 元）：兼顾 100–350GB 流量与稳定协议；高阶档（24–58 元）：适合多设备 5–8 台并发与重度生产力工作流。"] },
      { id: "match-need", heading: "二、不要为不需要的冗余付费", paragraphs: ["如果每月只用 30GB 查资料和用 AI，选 ¥8–¥20 入门档远比盲目买 ¥58 旗舰版划算。"] }
    ],
    sources: ["Fastizi.blog 14 品牌价位带统计"],
    relatedLinks: [
      { label: "15-20元黄金档盘点", path: "blog/tier-15-20-rmb-airports/index.html" },
      { label: "机场横向比较工具", path: "compare/index.html" }
    ]
  },

  // ================= CLUSTER B: 宽带运营商与网络适配 (12) =================
  {
    section: "blog",
    slug: "china-telecom-routing",
    title: "中国电信宽带用户选什么机场线路最稳？163骨干网与专线差异 - Fastizi.blog",
    description: "针对中国电信家庭宽带晚高峰跨境容易丢包的痛点，给出电信用户选节点与线路架构建议。",
    h1: "中国电信宽带用户选机场：为什么容易晚高峰卡顿及应对建议",
    categoryLabel: "网络与运营商",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "中国电信普通民用宽带国际出口走 163 骨干网，晚高峰直连海外普通 VPS 极易发生严重丢包。电信用户选机场时，应优先考虑国内 BGP 多线入口中转或 IEPL/IPLC 专线（过境不经过拥挤公网），尽量避开无优化的纯直连欧美普通节点。",
    sections: [
      { id: "telecom-pain", heading: "一、电信 163 骨干网的晚高峰特征", paragraphs: ["白天电信延迟往往极低，但一到 20:00 后 163 出口拥堵明显。国内入口转专线可以先把流量留在电信省内优质城域网，再走企业级通道出境。"] },
      { id: "telecom-tips", heading: "二、电信用户选节点地区顺序", paragraphs: ["日常优先测香港、台湾与日本节点，其次新加坡；使用 AI 时再切日本、新加坡或美国节点。"] }
    ],
    sources: ["中国电信骨干网路由特征科普"],
    relatedLinks: [
      { label: "CN2 GIA 与 AS9929 百科", path: "glossary/cn2-gia/index.html" },
      { label: "稳定优先型机场推荐", path: "recommend/stable/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "china-unicom-routing",
    title: "中国联通宽带使用梯子与 VPN 节点体验如何？联通用户选型建议 - Fastizi.blog",
    description: "分析中国联通宽带在跨境访问中的天然路由优势，以及联通用户挑选高速机场节点的技巧。",
    h1: "中国联通宽带用户选机场：出口特征与节点搭配指南",
    categoryLabel: "网络与运营商",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在三大运营商中，中国联通普通家用宽带的国际出口负载通常相对温和，对香港、日本软银及欧美方向兼容性较好。联通用户配合 BGP 中转或 IEPL/IPLC 专线（如微风网络、隐形人、闪跃 FlashLeap 等）往往能获得极低抖动的日常体验。",
    sections: [
      { id: "unicom-advantage", heading: "一、联通宽带的跨境连接特点", paragraphs: ["北方及沿海地区联通宽带在直连日本与香港节点时丢包相对较少，而使用国内 BGP 多线入口机场时也能自动就近调度最优路径。"] },
      { id: "unicom-tips", heading: "二、联通用户注意避免的坑", paragraphs: ["即便联通出口较好，也不要迷信纯直连免费节点，遇到特殊网络调整期仍需依靠 Trojan / VLESS 与专线入口保底。"] }
    ],
    sources: ["中国联通国际互联网络公开特性"],
    relatedLinks: [
      { label: "移动用户选机场指南", path: "blog/china-mobile-routing/index.html" },
      { label: "机场综合排行榜", path: "ranking/overall/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "china-mobile-routing",
    title: "中国移动宽带（CMI）用什么机场比较好？移动用户避坑指南 - Fastizi.blog",
    description: "针对中国移动家庭宽带墙中墙、端口阻断较严格的特点，给出移动宽带用户的机场协议与线路建议。",
    h1: "中国移动宽带用户选机场：破解延迟波动与协议兼容问题",
    categoryLabel: "网络与运营商",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "中国移动宽带走 CMI 出口前往香港、新加坡通常直连延迟非常漂亮，但部分省份移动内网 NAT 较深且对非常用 UDP 端口与部分旧协议存在严格限速或阻断。移动用户建议选择多线 BGP 入口中转/专线机场，并优先使用支持 Trojan 或 VLESS TLS 伪装的节点。",
    sections: [
      { id: "mobile-nat", heading: "一、移动大内网 NAT 与端口干扰", paragraphs: ["部分省市移动宽带对非标准 UDP 协议容易触发 QoS 限速。如果发现 Hysteria 2 在移动网络下反而跑不动，请立刻切换回基于 TCP/TLS 的 Trojan 或 VLESS 节点。"] },
      { id: "mobile-nodes", heading: "二、移动宽带优选节点方向", paragraphs: ["香港与新加坡方向在移动网络上通常表现最优；若某些域名在移动宽带打不开，请确认客户端开启了加密 DNS 防止本地解析劫持。"] }
    ],
    sources: ["移动宽带 CMI 跨境路由特性分析"],
    relatedLinks: [
      { label: "MTU 与 UDP 限速排查", path: "blog/mtu-udp-qos-throttling/index.html" },
      { label: "主流协议原理解析", path: "glossary/protocols/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "campus-network-proxy",
    title: "大学校园网环境下怎么稳定连梯子？端口与认证防断连技巧 - Fastizi.blog",
    description: "解决高校校园网 Web 认证、IPv6 免费流量及内网防火墙限制下的代理客户端配置问题。",
    h1: "高校校园网环境用机场教程：认证断网与协议防拦截技巧",
    categoryLabel: "网络与运营商",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "大学校园网通常存在三类干扰：Web 登录认证页面在代理下打不开、教育网出口带宽限制以及部分学校屏蔽非 443 端口。解决方法是先将学校认证网关 IP/域名加入代理绕过列表，并优先选用使用 443 端口的 Trojan 或 VLESS 节点。",
    sections: [
      { id: "campus-auth", heading: "一、先放行校园网认证地址", paragraphs: ["务必把学校登录网关地址（如 `10.x.x.x` 或 `auth.xxx.edu.cn`）加入 Clash 规则的 `DIRECT` 直连与系统代理绕过列表，否则每次掉线重连都会打不开认证页。"] },
      { id: "campus-edu", heading: "二、学术资源尽量直连不消耗流量", paragraphs: ["国内知网（CNKI）、校内图书馆数据库等本身已购买校园 IP 权限，切记通过规则直连访问，不要走海外代理节点导致失去校内下载权限。"] }
    ],
    sources: ["高校校园网网关与 CERNET 路由特点"],
    relatedLinks: [
      { label: "Windows 绕过局域网教程", path: "guides/windows-bypass-lan/index.html" },
      { label: "低预算机场推荐", path: "recommend/budget/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "company-firewall-443",
    title: "公司内网限制严格只能走 443 端口怎么用代理？职场网络适配指南 - Fastizi.blog",
    description: "分析企业内网防火墙仅放行 HTTP/HTTPS (80/443) 端口时，为何普通节点连不上以及如何排查合规端口。",
    h1: "公司办公网防火墙严格封锁端口时，代理节点怎么选？",
    categoryLabel: "网络与运营商",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "许多企业办公网会封锁除 80、443 以外的所有外网端口及所有 UDP 流量。在这种网络下，随机高位端口的 Shadowsocks 节点往往会全部超时；应优先挑选使用标准 TCP 443 端口的 Trojan 或 VLESS TLS 节点。",
    sections: [
      { id: "port-443", heading: "一、为什么 443 端口存活率最高", paragraphs: ["443 是全网所有正常 HTTPS 网页的默认端口，企业防火墙几乎不可能封杀 443。采用 Trojan 或 VLESS+TLS 走 443 端口可以融入常规办公网页流量特征。"] },
      { id: "work-compliance", heading: "二、职场设备合规提醒", paragraphs: ["请在遵守公司 IT 安全管理制度的前提下使用个人设备或合规工作网络，不要试图在受监控的公司内网主机安装未授权软件。"] }
    ],
    sources: ["企业网络出口端口管控常见策略"],
    relatedLinks: [
      { label: "Windows 绕过内网教程", path: "guides/windows-bypass-lan/index.html" },
      { label: "主流协议对比", path: "glossary/protocols/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "5g-hotspot-vs-wifi",
    title: "手机 5G 流量比家里 Wi-Fi 连机场更快？双网表现差异原因分析 - Fastizi.blog",
    description: "解释为什么同一台机场订阅在手机 5G 移动网络与家庭宽带 Wi-Fi 下的延迟和丢包差异显著。",
    h1: "为什么开手机 5G 连梯子顺滑，连家里 Wi-Fi 却转圈？",
    categoryLabel: "网络与运营商",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "这通常是因为你家里宽带（例如电信 163 出口）与手机卡所属运营商（例如联通/移动基站）完全不同，或者家用路由器存在 DNS 污染、老旧光猫性能瓶颈以及局域网信号干扰。",
    sections: [
      { id: "diff-isp", heading: "一、不同运营商出口路由差异", paragraphs: ["很多用户家里拉的是电信宽带，手机卡却是联通或移动。手机 5G 顺畅恰恰说明机场节点到你手机运营商的入口路由更好，可以在家里试试切换机场订阅中标注了其他入口线路的节点。"] },
      { id: "router-bottleneck", heading: "二、排查家庭 Wi-Fi 自身瓶颈", paragraphs: ["如果光猫拨号兼顾路由且连了大量智能家居设备，NAT 表满也会造成网页打不开，建议把光猫改桥接并用独立千兆路由器拨号。"] }
    ],
    sources: ["家庭宽带与移动基站路由对比"],
    relatedLinks: [
      { label: "中国电信宽带选型建议", path: "blog/china-telecom-routing/index.html" },
      { label: "中国移动宽带避坑指南", path: "blog/china-mobile-routing/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "ipv6-dual-stack-pitfalls",
    title: "开启 IPv6 后部分海外网站无法走代理或提示异常怎么排查？ - Fastizi.blog",
    description: "解析家庭宽带与手机 5G 开启 IPv6 双栈后导致的 DNS 泄露、代理内核分流失效问题及解决方法。",
    h1: "宽带开启 IPv6 后代理分流异常或泄露？双栈环境排查指南",
    categoryLabel: "网络与排查",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "当本地网络拥有公网 IPv6 地址但机场节点或客户端未正确接管 IPv6 流量时，浏览器可能直接通过本地 IPv6 访问支持双栈的海外站点（例如 Google/YouTube），导致直连超时或暴露真实 IPv6。在客户端开启 `ipv6: true` 接管或禁用本地 IPv6 透传即可排查。",
    sections: [
      { id: "ipv6-leak", heading: "一、双栈环境下为什么会出现直连超时", paragraphs: ["许多网站同时返回 A（IPv4）与 AAAA（IPv6）解析记录。若规则只匹配了 IPv4 CIDR 而放行了 AAAA 请求，流量就会绕过隧道。"] },
      { id: "ipv6-fix", heading: "二、客户端推荐配置", paragraphs: ["在 Clash/Mihomo 系客户端的 DNS 配置中保持 `ipv6: false`（若你的机场节点落地不支持 IPv6）或确保 TUN 模式正确接管 `inet6` 路由。"] }
    ],
    sources: ["Mihomo IPv6 与 DNS 配置规范"],
    relatedLinks: [
      { label: "DNS 污染与 Fake-IP 解析", path: "blog/dns-pollution-fake-ip/index.html" },
      { label: "iOS Shadowrocket DNS 防泄露", path: "guides/shadowrocket-dns-leak/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "dns-pollution-fake-ip",
    title: "什么是 DNS 污染？为什么梯子连上了有些网站还是打不开 - Fastizi.blog",
    description: "用通俗语言解释国内网络环境下的 DNS 污染原理，以及代理客户端如何通过远程解析和 Fake-IP 解决。",
    h1: "DNS 污染是什么？彻底搞懂代理客户端如何防止解析错误",
    categoryLabel: "网络与技术",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "DNS 就像互联网的电话簿。DNS 污染指你在本地查询海外域名时，被中间网络抢先返回一个错误的虚假 IP 地址，导致浏览器根本连不到真正的海外服务器。现代代理客户端通过把域名直接交给远端节点解析或使用 Fake-IP 机制绕开本地查询，彻底根治这一问题。",
    sections: [
      { id: "remote-dns", heading: "一、远程解析 vs 本地解析", paragraphs: ["不要把代理软件设为“先在本地解析出 IP 再匹配规则”，对于海外域名应直接将域名字符串通过加密隧道发给机场落地服务器由海外 DNS 解析。"] },
      { id: "doh-clean", heading: "二、国内域名同样需要防运营商劫持", paragraphs: ["配合阿里 DoH（`https://dns.alidns.com/dns-query`）或腾讯 DoH 解析国内域名，可以避免部分小宽带商对普通 53 端口 DNS 做广告劫持。"] }
    ],
    sources: ["DNS 污染机制与 RFC 8484 DoH 技术文档"],
    relatedLinks: [
      { label: "Fake-IP 与 Redir-Host 差异", path: "blog/fake-ip-vs-redir-host/index.html" },
      { label: "订阅导入排障指南", path: "guides/subscription-import/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "mtu-udp-qos-throttling",
    title: "Hysteria 2 突然速度暴跌或打不开网页？排查 UDP QoS 限速与 MTU - Fastizi.blog",
    description: "解析国内运营商对大流量 UDP 协议的 QoS 限速策略，教你根据当前网络在 Hysteria 2 与 Trojan/VLESS 间切换。",
    h1: "Hysteria 2 速度断崖下跌？排查运营商 UDP QoS 限速指南",
    categoryLabel: "网络与排查",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Hysteria 2 基于 UDP/QUIC 传输，在普通公网直连丢包严重时提速效果惊人；但部分省份运营商对持续高并发 UDP 流量会触发激进的 QoS 限速或阻断。如遇 UDP 断流，切换为基于 TCP/TLS 的 Trojan 或 VLESS 节点通常即可立刻恢复稳定。",
    sections: [
      { id: "udp-qos", heading: "一、UDP QoS 的典型表现", paragraphs: ["刚连接的前几秒速度很快，几十秒后吞吐掉到几百 KB 甚至完全断开，且只有在同一地区更换 TCP 类协议节点后才恢复正常。"] },
      { id: "client-switch", heading: "二、客户端如何应对", paragraphs: ["选择同时支持多协议的机场（例如隐形人同时支持 Shadowsocks、Trojan 与 Hysteria 2，微风网络支持 VLESS/SS/Trojan），在一个协议受阻时随时切到另一协议。"] }
    ],
    sources: ["运营商 UDP QoS 现象分析", "QUIC 协议传输特征"],
    relatedLinks: [
      { label: "Hysteria 2 协议深度解析", path: "blog/hysteria2-quic-tuning/index.html" },
      { label: "中国移动宽带避坑", path: "blog/china-mobile-routing/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "router-vs-client-proxy",
    title: "用软路由全屋翻墙还是电脑手机各自装客户端？优缺点全对比 - Fastizi.blog",
    description: "对比 OpenWrt 软路由透明代理与终端设备独立安装 Clash/Shadowrocket 的维护成本、灵活性与适用家庭场景。",
    h1: "软路由全屋代理 vs 终端独立装客户端：普通人该选哪种？",
    categoryLabel: "网络与选型",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "对于单身独居、经常带笔记本/手机出门或不懂路由器排障的普通用户，直接在电脑和手机装独立客户端最省心且不限制出门使用；只有家里有 PS5、Switch、Apple TV 或多台电视盒子需要联网时，才值得部署软路由或旁路由。",
    sections: [
      { id: "client-pros", heading: "一、终端客户端的优势", paragraphs: ["随身携带不受家庭 Wi-Fi 局限、不同终端可分别绑定不同地区节点（例如电脑用日本写代码、电视用新加坡看剧）、出现异常可一键关闭不影响同住家人看国内视频。"] },
      { id: "router-pros", heading: "二、软路由的不可替代场景", paragraphs: ["当设备不支持安装代理 App（如游戏主机、智能电视、部分 IoT 设备）或需要节省机场在线并发数（全屋共用 1 个网关出口 IP）时，软路由非常实用。"] }
    ],
    sources: ["家庭网络透明代理架构对比"],
    relatedLinks: [
      { label: "OpenWrt OpenClash 教程", path: "guides/openwrt-openclash/index.html" },
      { label: "OpenWrt PassWall 教程", path: "guides/openwrt-passwall/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "cross-province-exit-differences",
    title: "为什么同一家机场，广东朋友延迟 15ms 北京朋友却要 45ms？ - Fastizi.blog",
    description: "科普国内物理地理距离、骨干网入口城市（沪/粤/京）对香港、日本与美国节点基准延迟的影响。",
    h1: "同一款机场节点，不同城市用户测出的延迟为什么差很多？",
    categoryLabel: "网络科普",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "光速在光纤中的传输速度是固定物理上限。广东用户距离香港仅数十至百余公里，走粤港入口往往只要 10–20ms；而北方用户数据需要先走国内骨干网南下到上海或深圳出口再跨境，基准延迟多出 25–40ms 属于正常物理规律，而非节点故障。",
    sections: [
      { id: "entry-city", heading: "一、国内入口城市与目标落地匹配", paragraphs: ["华南用户连香港/新加坡普遍具备天然物理延迟优势；华东/华北用户连日本与美国西海岸（经过上海/青岛跨太平洋海缆）时延反而可能不输南方。"] },
      { id: "judge-quality", heading: "二、别只盯着 Ping 值毫秒数", paragraphs: ["日常浏览和看 4K 视频时，15ms 与 45ms 在网页打开体感上几乎无区别，真正决定流畅度的是晚高峰丢包率为 0% 以及稳定吞吐带宽。"] }
    ],
    sources: ["光纤传输物理时延与国内三大国际出口布局"],
    relatedLinks: [
      { label: "晚高峰拥堵原理解析", path: "blog/peak-hour-congestion/index.html" },
      { label: "稳定性导向排行榜", path: "ranking/stable/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "peak-hour-20-23-routing",
    title: "晚间 20:00–23:00 如何调整节点策略保持流畅？实用切换技巧 - Fastizi.blog",
    description: "给出晚高峰时段遇到局部节点负载飙升时，如何在日本、新加坡、台湾、香港与冷门节点间灵活避堵的经验。",
    h1: "晚高峰 20:00–23:00 避开拥堵节点的实用切换技巧",
    categoryLabel: "网络与技巧",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "晚高峰 90% 的流量都挤在排名前几位的“香港 01”、“日本 01”等默认低延迟节点上。当你发现默认节点变慢时，手动切到编号靠后的负载分流节点（如香港 05、台湾或新加坡节点）往往能立刻避开拥挤人群。",
    sections: [
      { id: "avoid-first", heading: "一、避开排序最靠前的热门节点", paragraphs: ["自动测速往往把大部分用户同时推向延迟最低的第一批节点，造成局部过载；顺手往下拉选人少的节点通常体验更稳。"] },
      { id: "backup-switch", heading: "二、重要会议前先测试备用节点", paragraphs: ["如果晚间有跨国远程视频会议或直播需求，提前 15 分钟在客户端选中专线低负载节点并锁定手动选择，避免中途自动跳线断音。"] }
    ],
    sources: ["节点负载均衡使用经验总结"],
    relatedLinks: [
      { label: "自动测速 vs 手动选择", path: "guides/client-url-test-vs-select/index.html" },
      { label: "主备双机场容灾策略", path: "blog/backup-strategy/index.html" }
    ]
  },

  // ================= CLUSTER C: AI 工具与海外开发 (13 new + 1 existing = 14) =================
  {
    section: "blog",
    slug: "chatgpt-plus-ip-hygiene",
    title: "订阅 ChatGPT Plus 总是付款失败或被拒？节点 IP 与支付环境排查 - Fastizi.blog",
    description: "分析升级 ChatGPT Plus 时卡在银行卡被拒或风控页面的常见网络原因，提供纯净美/日节点与苹果内购思路。",
    h1: "ChatGPT Plus 支付总被拒？网络节点 IP 纯净度排查指南",
    categoryLabel: "场景指南 · AI",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Stripe 支付风控不仅校验信用卡发卡行地区，还会严查下单时的 IP 地址信誉与账单国家一致性。不要用香港节点或万人共用的高风控数据中心 IP 直接绑卡付款；尽量切换美国原生/双 ISP 落地节点，或通过美区 iOS App Store 礼品卡余额订阅。",
    sections: [
      { id: "stripe-check", heading: "一、为什么网页端绑卡总提示 Your card has been declined", paragraphs: ["如果出口 IP 近期有过大量账号注册或被标记为高风险代理池，Stripe 会直接拒付任何虚拟卡。保持 IP 与账单地址地区一致（如美国节点配美国账单地址）能降低拦截率。"] },
      { id: "ios-iap", heading: "二、最稳妥的替代订阅路径", paragraphs: ["持有外区 Apple ID 的用户，在官方 iOS 版 ChatGPT 内直接走苹果应用内购（礼品卡余额扣款）通常成功率远高于网页端直绑卡。"] }
    ],
    sources: ["Stripe 支付风控常识", "Apple IAP 订阅流程"],
    relatedLinks: [
      { label: "AI 服务专用机场推荐", path: "recommend/ai/index.html" },
      { label: "ChatGPT 节点防风控指南", path: "blog/ai-unlock-guide/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "claude-account-ban-triggers",
    title: "Claude 账号为什么刚注册就被封？三大网络与节点雷区解析 - Fastizi.blog",
    description: "总结 Anthropic Claude 极其严格的账号风控机制，指导开发者通过固定地区节点与干净 IP 降低封号概率。",
    h1: "Claude 动不动就封号？千万别踩这三大机场节点雷区",
    categoryLabel: "场景指南 · AI",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Anthropic 对非支持地区 IP 与频繁跳区的检测比 OpenAI 严格得多。注册与日常使用 Claude 时，绝对要避开：1. 香港节点；2. 开启客户端自动测速导致几小时内日/新/美反复横跳；3. 高度污染的万人免费梯子 IP。",
    sections: [
      { id: "claude-lock", heading: "一、锁定单个非港地区节点", paragraphs: ["为 `anthropic.com` 和 `claude.ai` 建立独立规则组并设为手动选择（select），固定使用一个稳定的美国或日本双 ISP 原生节点（如微风网络 Breezenet、隐形人或浪网 WaveNet 标注支持 Claude 3.5 的节点）。"] },
      { id: "claude-api", heading: "二、重度调用建议配合官方 API", paragraphs: ["若需高频编程调用，使用官方 Console API 或 Cursor/IDE 集成通常比网页端长期挂机抗封能力更强。"] }
    ],
    sources: ["Anthropic 支持地区列表与常见封控反馈总结"],
    relatedLinks: [
      { label: "Claude / Cursor 代理教程", path: "blog/cursor-copilot-proxy-setup/index.html" },
      { label: "AI 专用节点规则组设置", path: "blog/ai-dedicated-rule-group/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "gemini-region-availability",
    title: "Google Gemini 提示“所在地区暂不支持”怎么办？账号与节点双排查 - Fastizi.blog",
    description: "解释为什么挂了美国节点打开 Gemini 仍然提示不可用，教你检查 Google 账号归属地与浏览器路由规则。",
    h1: "挂了节点 Gemini 依然提示地区不受支持？完整排查指南",
    categoryLabel: "场景指南 · AI",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Google Gemini 不仅看当前连接 IP 是否处于日本、新加坡或美国，还会核查你当前登录的 Google 账号关联国家以及浏览器是否缓存了香港 IP 的定位凭证。请先切到美国或日本节点，确认 `gemini.google.com` 命中了代理规则，再清理站点 Cookie 或无痕测试。",
    sections: [
      { id: "google-region", heading: "一、区分 Google 搜索分流与 Gemini 分流", paragraphs: ["部分老旧 Clash 规则可能把 Google 域名前往了香港节点（因为香港能打开 Google 搜索，但打不开 Gemini），检查策略组确保 Google AI 域名指向美/日/新节点。"] },
      { id: "account-country", heading: "二、核查 Google 账号归属地", paragraphs: ["若你的 Google 账号历史付款资料或关联地区被锁定在受限区域，即使切换节点也可能持续报错，此时可在 Google 账号地区修正页核查归属国家。"] }
    ],
    sources: ["Google Gemini 支持国家与地区列表"],
    relatedLinks: [
      { label: "AI 服务专用机场推荐", path: "recommend/ai/index.html" },
      { label: "暮光网络独立评测", path: "review/muguang/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "cursor-copilot-proxy-setup",
    title: "Cursor 与 GitHub Copilot 连接超时怎么办？AI 编程 IDE 代理配置 - Fastizi.blog",
    description: "解决程序员使用 Cursor、GitHub Copilot 与 Windsurf 时补全卡死、登录回调失败的客户端 TUN 与 HTTP2 兼容设置。",
    h1: "Cursor / GitHub Copilot 补全转圈或报错？编程软件代理设置指南",
    categoryLabel: "场景指南 · 开发",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Cursor 与 GitHub Copilot 底层重度依赖流式 HTTP/2 与 gRPC 长连接，部分软件不严格读取系统代理变量，或对代理端口校验严格。最省心的做法是在 Clash Verge Rev 中启用 TUN 模式统一接管，并在软件内关闭不兼容的 HTTP/2 降级选项。",
    sections: [
      { id: "cursor-tun", heading: "一、开启 TUN 模式解决不走代理问题", paragraphs: ["很多 IDE 后台子进程或语言服务器会忽略系统 HTTP 代理，开启虚拟网卡 TUN 模式后可直接从网卡层接管全部编程请求。"] },
      { id: "cursor-node", heading: "二、选对低延迟稳定专线节点", paragraphs: ["代码实时补全对延迟（TTFB）极其敏感，推荐选择日本或新加坡专线节点（如隐形人、闪跃 FlashLeap 或灵猫），并避开香港节点防止 Claude 模型后端被拒。"] }
    ],
    sources: ["Cursor 网络代理官方排障建议", "Clash Verge Rev TUN 文档"],
    relatedLinks: [
      { label: "Clash Verge TUN 模式教程", path: "guides/clash-verge-tun-mode/index.html" },
      { label: "macOS 终端代理配置", path: "guides/macos-terminal-proxy/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "midjourney-discord-proxy",
    title: "使用 Midjourney 与 Discord 提示连接断开或慢怎么设置规则？ - Fastizi.blog",
    description: "针对 Discord WebSocket 语音/图片加载与 Midjourney 出图加载慢，优化节点协议与媒体域名分流。",
    h1: "Midjourney 与 Discord 图片加载慢/频繁断连？代理优化方案",
    categoryLabel: "场景指南 · AI",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Discord 同时使用 WebSocket 长连接、CDN 大图分发和语音 UDP 通道。如果代理节点不稳定或未开启客户端 UDP 转发，就会出现文字发得出去但图片转圈或语音连不上。选用支持完整 UDP 转发的专线节点（如隐形人、闪跃或微风网络）并关闭丢包严重的直连节点可明显改善。",
    sections: [
      { id: "discord-cdn", heading: "一、检查 Discord CDN 域名分流", paragraphs: ["确保 `discordapp.com`、`discord.gg` 与 `discordapp.net` 均归入同一代理策略组，不要把文字 API 和图片 CDN 拆到两个不同国家节点。"] },
      { id: "discord-app", heading: "二、桌面端 Discord 务必开 TUN", paragraphs: ["Windows/Mac 版 Discord 客户端有时对系统代理支持不完整，配合 TUN 模式使用更加稳定。"] }
    ],
    sources: ["Discord 网关与媒体域名架构说明"],
    relatedLinks: [
      { label: "TUN 虚拟网卡教程", path: "guides/clash-verge-tun-mode/index.html" },
      { label: "隐形人独立评测", path: "review/yinxingren/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "perplexity-api-latency",
    title: "Perplexity AI 与海外搜索引擎怎么选节点响应最快？ - Fastizi.blog",
    description: "分析 Perplexity、Kagi 与海外学术搜索工具对节点首包延迟与 Cloudflare 人机验证的敏感度。",
    h1: "Perplexity AI 实时搜索怎么选节点？低延迟与少验证码指南",
    categoryLabel: "场景指南 · AI",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Perplexity 每次提问都会并发抓取海外多个网页并流式输出，因此对节点首包延迟和 IP 通过 Cloudflare 检验的能力要求较高。日本、新加坡与台湾节点通常在亚洲区内响应最快，且配合支持双 ISP/原生落地的线路能减少反复人机验证。",
    sections: [
      { id: "cf-challenge", heading: "一、为什么总跳出 Cloudflare 验证框", paragraphs: ["同一出口 IP 在短时间内并发访问量过大时会触发站点的五秒盾。选择用户并发管控更合理或原生 IP 质量更高的线路，或更换该地区内的另一个备用节点即可。"] },
      { id: "brand-ref", heading: "二、明确声明支持 Perplexity 的建档品牌", paragraphs: ["在当前资料库中，微风网络 Breezenet、跨界与浪网 WaveNet 均在公开档案中标注支持 Perplexity 访问。"] }
    ],
    sources: ["Cloudflare Bot Management 基础机制"],
    relatedLinks: [
      { label: "微风网络独立评测", path: "review/breezenet/index.html" },
      { label: "跨界独立评测", path: "review/kuajiecloud/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "terminal-git-npm-proxy",
    title: "GitHub 拉取代码、npm 与 Docker 镜像下载慢？开发者代理全套配置 - Fastizi.blog",
    description: "汇总 Git、npm、pip、uv、Cargo 与 Docker Desktop 在 Windows/macOS 下正确走本地代理端口的命令配置。",
    h1: "开发者必备：Git / npm / pip / Docker 走本地代理完整配置",
    categoryLabel: "场景指南 · 开发",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "开发环境中只有浏览器走代理是不够的。最省事的做法是开启客户端 TUN 模式，或者针对不同工具配置明确的本地代理端口（例如 Git 设置 `http.proxy`、Docker Desktop 在图形界面 Settings -> Resources -> Proxies 填入本地端口）。",
    sections: [
      { id: "git-npm", heading: "一、常用包管理器代理参数", paragraphs: ["Git HTTPS 可通过 `git config --global http.proxy http://127.0.0.1:7897` 配置（需要直连内网 GitLab 时再配合域名条件配置）；npm 与 pip 则直接读取终端 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量。"] },
      { id: "docker-proxy", heading: "二、Docker 守护进程代理与终端变量不同", paragraphs: ["注意 Linux 下的 Docker pull 由后台 `dockerd` 守护进程发起，不会读取当前终端环境变量，必须写入 systemd drop-in 配置文件或直接在 Docker Desktop 设置。"] }
    ],
    sources: ["Docker Daemon HTTP Proxy 官方配置文档", "Git Config 文档"],
    relatedLinks: [
      { label: "macOS 终端代理教程", path: "guides/macos-terminal-proxy/index.html" },
      { label: "Linux Mihomo 部署教程", path: "guides/linux-mihomo-cli/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "vscode-remote-ssh-proxy",
    title: "VS Code 连接海外服务器卡在 Downloading Server？Remote-SSH 代理技巧 - Fastizi.blog",
    description: "解决 VS Code Remote-SSH 连接境外 VPS 时远程端下载插件或本地 SSH 握手超时的两大方向排查方法。",
    h1: "VS Code Remote-SSH 连海外服务器卡死？双向网络排查指南",
    categoryLabel: "场景指南 · 开发",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Remote-SSH 卡顿分两种情况：如果是本地电脑连不上海外 VPS 的 22 端口，应在本地 `~/.ssh/config` 为该主机配置 SOCKS5 `ProxyCommand` 走机场加速；如果是连上后远程端卡在 Downloading VS Code Server，往往是远程机器自身网络或磁盘 I/O 问题。",
    sections: [
      { id: "ssh-tunnel", heading: "一、让 SSH 连接本身走本地机场代理", paragraphs: ["在 Windows（配合 Git Bash 自带的 `connect.exe`）或 macOS（配合 `nc`）中配置 `ProxyCommand`，把去往境外服务器的 SSH 流量经由机场专线转发，彻底消除高丢包卡死。"] },
      { id: "vscode-local", heading: "二、启用 Local Server Download 兜底", paragraphs: ["可在 VS Code 设置中开启 `remote.SSH.localServerDownload` 为 `always`，先由本机通过代理高速下载服务端压缩包再自动上传至服务器。"] }
    ],
    sources: ["VS Code Remote-SSH 官方配置项说明"],
    relatedLinks: [
      { label: "Git / SSH 终端代理配置", path: "guides/macos-terminal-proxy/index.html" },
      { label: "隐形人独立评测", path: "review/yinxingren/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "huggingface-model-download",
    title: "下载 HuggingFace 大模型权重太消耗机场流量怎么办？省流量实操方案 - Fastizi.blog",
    description: "教 AI 开发者区分轻量 API 代理与数十 GB 模型文件拉取，合理规划机场月度套餐额度避免瞬间耗尽。",
    h1: "拉取 HuggingFace 大模型怎么避免一晚上跑光机场月流量？",
    categoryLabel: "场景指南 · AI",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "一个开源 70B 大模型权重动辄 40–140GB，如果直接走主力 100GB 月付机场下载，半小时就会触发流量耗尽断网。建议对 HuggingFace 大文件选用国内合规镜像加速站，或准备大流量性价比月付档（如微风网络进阶版 500GB、飞猫云 350GB）。",
    sections: [
      { id: "hf-quota", heading: "一、先算流量账再点下载", paragraphs: ["在下载 `git lfs` 或 `huggingface-cli` 大文件前，先看清仓库总体积并与机场后台剩余额度对照。"] },
      { id: "hf-mirror", heading: "二、大文件分流与大流量备选", paragraphs: ["日常写代码和跑 API 用稳定专线，拉取大型权重包可切到大流量低单价月付方案或官方海外云主机中转，避免挤占主力办公流量。"] }
    ],
    sources: ["HuggingFace Hub CLI 环境变量规范"],
    relatedLinks: [
      { label: "性价比每 GB 排行榜", path: "ranking/value/index.html" },
      { label: "微风网络套餐参数", path: "airport/breezenet/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "openai-api-region-check",
    title: "程序调用 OpenAI / Anthropic API 返回 403 Unsupported Country 排查 - Fastizi.blog",
    description: "解决开发者本地运行 Python/Node 脚本调用海外 AI API 时，尽管浏览器能打开官网但终端脚本仍报地区不支持的问题。",
    h1: "浏览器能用 ChatGPT，为什么代码调 API 却报 403 地区不支持？",
    categoryLabel: "场景指南 · 开发",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "90% 的原因是：浏览器读取了系统代理走了日本或美国节点，但你运行 Python/Node 脚本的终端并没有走代理（直连出境或者走到了未开启 TUN 的直连出口）！此外部分 SDK 底层库（如 `httpx` / `undici`）需要显式读取 `HTTPS_PROXY` 环境变量。",
    sections: [
      { id: "env-check", heading: "一、先用 curl 验证终端实际出口 IP", paragraphs: ["在运行代码的同一个终端窗口执行 `curl https://api.ipify.org` 或检查环境变量，确认终端拿到的确实是美国/日本出口 IP 而非本地宽带 IP。"] },
      { id: "sdk-proxy", heading: "二、使用 TUN 模式或显式传入代理", paragraphs: ["如果不确定某个异步 HTTP 库是否自动读取系统环境变量，直接打开客户端 TUN 模式是最彻底的解决方式。"] }
    ],
    sources: ["OpenAI Python SDK 与 HTTPX 代理支持文档"],
    relatedLinks: [
      { label: "TUN 虚拟网卡开启教程", path: "guides/clash-verge-tun-mode/index.html" },
      { label: "开发者代理全套配置", path: "blog/terminal-git-npm-proxy/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "ai-multi-account-isolation",
    title: "多个海外 AI 或跨境工作账号如何用不同节点隔离防关联？ - Fastizi.blog",
    description: "介绍通过独立浏览器配置文件与代理软件分流端口，实现多账号不同地区出口 IP 隔离的实用方法。",
    h1: "多账号防关联实操：如何让不同浏览器配置走不同机场节点？",
    categoryLabel: "场景指南 · 进阶",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "如果在同一个浏览器窗口切换不同地区的海外账号，共享的 Cookie 与同一分钟内频繁更换的节点 IP 很容易触发风控关联。利用 Chrome 独立用户配置文件（Profile）搭配客户端多端口监听器（Listeners），可让 A 窗口固定走日本节点、B 窗口固定走美国节点。",
    sections: [
      { id: "multi-listener", heading: "一、Mihomo 多端口绑定不同节点", paragraphs: ["Mihomo 支持在配置 `listeners` 中额外开启本地端口（如 7891 绑定美国组、7892 绑定日本组），再配合浏览器独立配置文件或代理插件即可实现物理隔离。"] },
      { id: "cookie-isolation", heading: "二、IP 隔离必须配合 Cookie 隔离", paragraphs: ["切换节点前切记配合独立的浏览器容器或 Profile，避免旧账号遗留的指纹存储污染新环境。"] }
    ],
    sources: ["Mihomo Listeners 多入站监听文档"],
    relatedLinks: [
      { label: "浏览器指纹与 IP 关系", path: "blog/browser-fingerprint-vs-ip/index.html" },
      { label: "AI 专用节点防风控", path: "blog/ai-unlock-guide/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "ai-dedicated-rule-group",
    title: "如何编写一份不会把 AI 流量漏到香港节点的 Clash 分流规则？ - Fastizi.blog",
    description: "提供针对 OpenAI、Anthropic、Google Gemini 与 Perplexity 的常见核心域名汇总与规则排序原则。",
    h1: "防误连香港节点：为 AI 工具搭建专属 Clash 分流策略组指南",
    categoryLabel: "场景指南 · 规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Clash 规则采用“自上而下第一条命中即停止”的原则。把 OpenAI、Anthropic、Gemini 与 Perplexity 的专属域名规则放在常规“海外代理”与“香港自动”规则之前，并绑定一个只包含日本、新加坡、台湾和美国节点的手动策略组，就能永久杜绝误连受限节点。",
    sections: [
      { id: "rule-order", heading: "一、规则置顶顺序决定命运", paragraphs: ["即使规则列表末尾写了精准的 AI 规则，如果上方有一条宽泛规则提前命中了同一个域名或 IP 段，AI 规则依然不会生效。务必把专用规则放在最顶部。"] },
      { id: "core-domains", heading: "二、需要重点纳管的核心后缀", paragraphs: ["常规需纳入该组的域名包括 `openai.com`、`chatgpt.com`、`oaistatic.com`、`anthropic.com`、`claude.ai`、`gemini.google.com`、`generativelanguage.googleapis.com` 与 `perplexity.ai`。"] }
    ],
    sources: ["Clash Rule 匹配优先级规范"],
    relatedLinks: [
      { label: "iOS 小火箭规则教程", path: "guides/shadowrocket-rules/index.html" },
      { label: "AI 服务专用机场推荐", path: "recommend/ai/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "ai-workflow-quota-planning",
    title: "只用来写代码和用 ChatGPT，每月到底需要多少机场流量？ - Fastizi.blog",
    description: "精确估算文字对话、代码补全、网页检索与文档上传的月度流量消耗，帮开发者避免盲目买大流量套餐浪费钱。",
    h1: "纯办公写代码 + 用 AI，每月到底需要多少 GB 机场流量？",
    categoryLabel: "场景指南 · 预算",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "文字交互类 AI（ChatGPT、Claude、Cursor 补全与 GitHub 提交）的流量消耗远比大家想象得低：高强度全天使用通常每月也仅消耗 10–30GB。只要不看大量 4K 视频或用代理下载数十 GB 安装包，60–120GB/月的套餐已经绰绰有余。",
    sections: [
      { id: "real-usage", heading: "一、常见开发与 AI 场景流量账", paragraphs: ["全天文字对话与网页文档查阅：约 0.3–1GB/天；视频会议或频繁观看海外技术教学 1080P 视频：约 2–3GB/小时。"] },
      { id: "pick-plan", heading: "二、对应价位推荐思路", paragraphs: ["轻中度办公用户选择 100–150GB 月付套餐（如飞V ¥4.9/100GB、无忧 ¥19/100GB、暮光网络 ¥20/120GB 或隐形人 ¥24/144GB）即可覆盖全月需求。"] }
    ],
    sources: ["日常网页与 API 流量统计常识"],
    relatedLinks: [
      { label: "4K 与 1080P 视频流量计算", path: "blog/streaming-bandwidth-calculator/index.html" },
      { label: "低预算机场排行榜", path: "ranking/budget/index.html" }
    ]
  },

  // ================= CLUSTER D: 流媒体、社交与跨境娱乐 (13) =================
  {
    section: "blog",
    slug: "netflix-originals-vs-full",
    title: "为什么 Netflix 只能看自制剧看不到当地热门影片？IP 解锁原理解析 - Fastizi.blog",
    description: "通俗解释 Netflix 版权检测的三级状态（屏蔽、仅自制剧、全解锁），教你排查当前节点是否真正解锁非自制内容。",
    h1: "Netflix 只能搜到自制剧？非自制剧与全解锁状态鉴别指南",
    categoryLabel: "流媒体 · 解锁",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Netflix 将代理 IP 识别分为三个等级：完全封禁（报错 M7111）、仅开放自制剧（搜不到热门日漫、绝命毒师或当地院线片）以及完整解锁。出现只能看自制剧时，说明节点出口被识别为普通数据中心 IP，需要切到带有原生或双 ISP 落地的节点。",
    sections: [
      { id: "quick-check", heading: "一、3 秒钟自测是否全解锁", paragraphs: ["在 Netflix 搜索栏搜索非自制剧代表作品（例如《绝命毒师 Breaking Bad》或热门日漫），如果列表正常出现且可播放即表示完整解锁；若搜不到仅显示“与以下内容相关的作品”则说明当前仅解锁自制剧。"] },
      { id: "region-lib", heading: "二、港台日新美片库有什么区别", paragraphs: ["新加坡与台湾区常拥有丰富繁中字幕；日本区动漫资源最全；美国区英语原版剧集库最庞大。目前微风网络、隐形人、闪跃、飞猫云与灵猫均标注支持 Netflix 4K。"] }
    ],
    sources: ["Netflix 区域版权检测公开机制"],
    relatedLinks: [
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" },
      { label: "原生 IP 与家宽科普", path: "glossary/native-ip/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "disney-plus-4k-access",
    title: "Disney+ 提示错误代码 83 或无法播放怎么办？地区与客户端排查 - Fastizi.blog",
    description: "汇总 Disney+ 常见地区锁、IPv6 泄漏和代理节点不兼容的解决方法。",
    h1: "Disney+ 打不开或报错 83？节点区域与设备环境排查指南",
    categoryLabel: "流媒体 · 解锁",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Disney+ 对代理 IP 的封控严格程度不亚于 Netflix，报错 83 或页面无限转圈常因当前节点未解锁 Disney+、本地 IPv6 泄漏或旧版客户端未接管媒体域名所致。优先切换标注支持 Disney+ 的香港/新加坡/美国节点并确认全部 `disneyplus.com` 相关域名走同一地区。",
    sections: [
      { id: "disney-regions", heading: "一、选择有中文字幕的热门地区", paragraphs: ["香港、台湾、新加坡节点上的 Disney+ 通常默认带完整繁体/简体中文字幕，体验优于纯英文区。"] },
      { id: "disney-domains", heading: "二、确保关联 CDN 域名不走直连", paragraphs: ["Disney+ 播放依赖 `bamgrid.com` 与 `dssott.com` 等鉴权与视频分发域名，使用标准更新后的规则集可避免视频流和登录接口走向不同国家。"] }
    ],
    sources: ["Disney+ 常见访问故障排查常识"],
    relatedLinks: [
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" },
      { label: "IPv6 双栈泄露排查", path: "blog/ipv6-dual-stack-pitfalls/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "youtube-4k-buffering-fix",
    title: "YouTube 看 4K 卡在 480P 或转圈缓冲？带宽与节点排查技巧 - Fastizi.blog",
    description: "分析 YouTube 4K 60fps 视频所需的最低实际稳定吞吐以及客户端 QUIC 拦截导致的缓冲问题。",
    h1: "YouTube 4K 频繁降画质或转圈？节点带宽与协议排查教程",
    categoryLabel: "流媒体 · 速度",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "流畅播放 YouTube 4K 60fps（VP9/AV1 编码）通常需要稳定的 35–60 Mbps 连续吞吐能力（而非瞬间峰值）。如果白天正常晚上降画质，优先从公网普通节点切至专线节点，或在浏览器/规则中暂时禁用对 YouTube 的 QUIC UDP443 拦截观察对比。",
    sections: [
      { id: "stats-for-nerds", heading: "一、利用“详细统计信息”定位瓶颈", paragraphs: ["在 YouTube 视频画面右键选择“详细统计信息（Stats for nerds）”，观察 `Connection Speed` 实时连接速度。如果持续低于 20000 Kbps，播放 4K 必然卡顿缓冲。"] },
      { id: "youtube-premium", heading: "二、YouTube 无广告与高画质流量提醒", paragraphs: ["4K 60fps 1 小时消耗流量通常在 7–15GB 之间，长期大屏追剧建议搭配 200GB–500GB 的高性价比月付套餐。"] }
    ],
    sources: ["YouTube 编码码率公开参考标准"],
    relatedLinks: [
      { label: "4K 与 1080P 流量消耗计算", path: "blog/streaming-bandwidth-calculator/index.html" },
      { label: "Android TV 盒子教程", path: "guides/android-tv-proxy/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "tiktok-region-lock-guide",
    title: "为什么连上了节点 TikTok 还是黑屏无网络？拔卡与定位逻辑解析 - Fastizi.blog",
    description: "详细拆解 TikTok 手机端极其严苛的 SIM 卡 MCC/MNC 检测、系统语言及节点风控规则。",
    h1: "TikTok 刷不出视频或提示无网络？手机端地区限制深度解析",
    categoryLabel: "流媒体 · 社交",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "TikTok 手机 App 是所有海外社交应用里地区检测最严苛的：它会直接读取手机插入的中国大陆 SIM 卡 MCC（460）信息并直接拒绝连接！因此哪怕梯子本身正常，插着国内卡的手机往往必须拔卡（或关闭国内卡启用纯 Wi-Fi + 境外定位/系统语言），或通过网页版及专门解锁配置访问。",
    sections: [
      { id: "sim-mcc", heading: "一、为什么电脑网页能看，手机 App 黑屏", paragraphs: ["网页版浏览器无法读取手机 SIM 卡运营商代码，只要节点本身支持 TikTok 解锁（如微风网络 Breezenet 等标注支持），浏览器即可正常浏览；而手机原生 App 会读取系统电话框架识别中国大陆卡槽。"] },
      { id: "tiktok-ecom", heading: "二、跨境电商运营额外注意事项", paragraphs: ["若涉及 TikTok Shop 直播或矩阵养号，通常需要极纯净的当地原生静态家宽 IP，消费级机场共享节点主要用于日常刷视频，不建议直接绑定高价值电商主号。"] }
    ],
    sources: ["移动客户端 MCC/MNC 识别机制常识"],
    relatedLinks: [
      { label: "原生 IP 与家宽节点科普", path: "glossary/native-ip/index.html" },
      { label: "微风网络独立评测", path: "review/breezenet/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "bilibili-hk-tw-anime",
    title: "B站港澳台限定番剧怎么看？台湾与香港节点分流配置技巧 - Fastizi.blog",
    description: "解决大陆地区 Bilibili 无法观看港澳台版权番剧的问题，实现普通视频直连、仅港澳台番剧走台/港节点。",
    h1: "Bilibili 港澳台限定番剧怎么解锁？精准分流省流量配置",
    categoryLabel: "流媒体 · 娱乐",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "想要在 B站观看“仅限港澳台地区”的番剧，不需要全站走代理！很多代理规则把 `bilibili.com` 整体直连导致无法解锁。只需把负责区域版权校验与番剧详情接口的相关规则指向台湾或香港节点即可（注：目前飞V等公开档案中已标注支持 Bilibili 港澳台方向）。",
    sections: [
      { id: "bili-rule", heading: "一、为什么默认规则看不了港澳台番剧", paragraphs: ["大多数默认中国规则列表将国内视频站点全部划归 `DIRECT`，所以即便开了梯子也会直接走本地 IP 被判定为大陆地区。"] },
      { id: "tw-vs-hk", heading: "二、台湾节点与香港节点片源差异", paragraphs: ["部分繁中新番仅限台湾或仅限港澳区域开放，在策略组切换“台湾”或“香港”测试片源最为方便。"] }
    ],
    sources: ["流媒体分流规则实践"],
    relatedLinks: [
      { label: "飞V独立评测", path: "review/feiv/index.html" },
      { label: "代理规则 vs 全局对比", path: "blog/clash-rule-vs-global/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "spotify-region-switch",
    title: "Spotify 提示“海外使用满 14 天限制”或无法登录？节点归属处理 - Fastizi.blog",
    description: "解释 Spotify 免费账户的 14 天漫游限制机制，教你匹配账号所在国家节点顺利刷新地区授权。",
    h1: "Spotify 登录报错或 14 天地区过期？节点匹配与换区教程",
    categoryLabel: "流媒体 · 音乐",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Spotify 免费版账户在异地 IP 登录超过 14 天后会暂停播放，要求你切换至与账号注册国一致的节点 IP 登录一次（或在官网修改账户国家归属）；而开通了 Premium 付费会员的账号则不受 14 天漫游限制。",
    sections: [
      { id: "spotify-free", heading: "一、免费用户的 14 天刷新机制", paragraphs: ["如果你的 Spotify 账号地区是日本或美国，当客户端提示漫游过期时，打开机场手动切换到对应的日本或美国节点重新登录一下客户端即可恢复 14 天正常直连听歌。"] },
      { id: "spotify-rule", heading: "二、为 Spotify 节省流量的小技巧", paragraphs: ["音乐码率相对视频很小，但长时间听无损/高音质仍可把 `spotify.com` 单独匹配到固定节点以免乱跳。"] }
    ],
    sources: ["Spotify 官方跨国使用政策说明"],
    relatedLinks: [
      { label: "代理客户端策略组指南", path: "guides/client-url-test-vs-select/index.html" },
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "hbo-max-hulu-access",
    title: "HBO Max 与 Hulu 为什么必须用美国节点？美区流媒体解锁指南 - Fastizi.blog",
    description: "梳理 HBO Max（Max）与 Hulu 对美国出口 IP 的严格地域要求以及美区节点选择要点。",
    h1: "HBO Max 与 Hulu 看不了？美区流媒体机场节点挑选要点",
    categoryLabel: "流媒体 · 解锁",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Hulu 与 Max（原 HBO Max）对非授权国家 IP 极其敏感，亚洲节点几乎全部无法观看其美区独占内容。观看这两大平台必须确保规则组指向支持流媒体解锁的美国节点（例如隐形人档案中明确标注支持 HBO Max 解锁）。",
    sections: [
      { id: "us-latency", heading: "一、美国节点延迟高会影响看视频吗？", paragraphs: ["跨太平洋到美国西海岸的物理延迟通常在 115–150ms，看似比香港高，但视频流有缓冲机制，只要专线带宽稳定（无丢包），看 1080P/4K 依然顺滑流畅。"] },
      { id: "hulu-rule", heading: "二、别让客户端自动切回香港", paragraphs: ["记得在分流配置中把 Hulu 与 HBO/Max 规则单独锁定到美国策略组，切勿放入按最低延迟自动测速的通用海外组里。"] }
    ],
    sources: ["Max / Hulu 支持国家范围"],
    relatedLinks: [
      { label: "隐形人独立评测", path: "review/yinxingren/index.html" },
      { label: "跨省延迟物理规律", path: "blog/cross-province-exit-differences/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "twitch-low-latency-mode",
    title: "看 Twitch 直播 1080P 频繁卡顿转圈？低延迟模式与节点优化 - Fastizi.blog",
    description: "针对海外直播平台 Twitch 实时推流易卡顿问题，提供关闭 Low Latency 与挑选高带宽节点方法。",
    h1: "看 Twitch 高清直播总卡顿？节点调度与播放器设置技巧",
    categoryLabel: "流媒体 · 直播",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "直播不像点播那样可以提前缓存几十秒，一旦网络有几百毫秒抖动就会立刻转圈。看 Twitch 时如果当前节点微卡，可以优先尝试日本或新加坡的专线节点，并在 Twitch 播放器齿轮设置中暂时关闭“低延迟（Low Latency）”增加一点缓冲区。",
    sections: [
      { id: "live-jitter", heading: "一、直播比点播更怕抖动（Jitter）", paragraphs: ["看普通视频只要平均网速够快就行；看实时直播要求抖动和丢包率尽量接近 0，IEPL/IPLC 专线在此场景下优势明显。"] },
      { id: "ad-block", heading: "二、主播区域广告与节点选择", paragraphs: ["不同地区的 Twitch 广告策略略有不同，选择自己常看主播同大区且不卡顿的节点最稳妥。"] }
    ],
    sources: ["Twitch HLS 低延迟直播传输特点"],
    relatedLinks: [
      { label: "稳定性导向排行榜", path: "ranking/stable/index.html" },
      { label: "晚高峰切换技巧", path: "blog/peak-hour-20-23-routing/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "apple-tv-tvos-proxy",
    title: "Apple TV 4K（tvOS）怎么配合机场使用？Shadowrocket/Stash 与旁路由对比 - Fastizi.blog",
    description: "介绍 tvOS 17+ 原生支持 VPN 客户端后，Apple TV 接入机场看 Netflix 4K 与 Apple TV+ 的两种方案。",
    h1: "Apple TV 4K 怎么连梯子看 4K？tvOS 客户端 vs 旁路由对比",
    categoryLabel: "流媒体 · 设备",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "随着 tvOS 17 及以上系统开放网络扩展接口，现在 Apple TV 可以直接在外区 App Store 安装 Stash 或 Shadowrocket 原生 tvOS 客户端扫码导入机场订阅，无需非得折腾软路由！当然，如果家里本来就有 OpenWrt 旁路由，直接把 Apple TV 网关指向旁路由同样稳定。",
    sections: [
      { id: "tvos-app", heading: "一、直接在 Apple TV 装客户端的优点", paragraphs: ["不改动家里任何路由器设置，不影响其他家人设备，并且可以在电视大屏上直接用遥控器切换香港、日本、新加坡或美国节点看不同区片库。"] },
      { id: "tvos-traffic", heading: "二、家庭电视流量估算", paragraphs: ["Apple TV 的杜比视界 + 4K 码率极高，单部电影可能消耗 10–25GB，建议配合 300–500GB 档位使用。"] }
    ],
    sources: ["Apple tvOS 17 Network Extension 开放说明"],
    relatedLinks: [
      { label: "iOS Stash 客户端教程", path: "guides/stash-ios-guide/index.html" },
      { label: "OpenWrt OpenClash 教程", path: "guides/openwrt-openclash/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "gaming-console-nat-proxy",
    title: "PS5 / Switch / Xbox 怎么通过电脑或软路由共享机场节点？ - Fastizi.blog",
    description: "区分游戏主机“联机加速”与“游戏下载/商店访问”，说明机场梯子适合什么主机场景与 NAT 类型影响。",
    h1: "PS5 / Switch 能直接用机场梯子加速吗？局域网共享与限制说明",
    categoryLabel: "流媒体 · 游戏",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "机场主要解决的是 PS5/Switch 商店打开慢、系统更新与数字版游戏下载加速问题（可以通过电脑代理软件开启“允许局域网连接”或借助 OpenWrt 软路由转发实现）。但对于要求 NAT Type A/B 与严格低丢包的跨国联机竞技游戏，专线机场虽然延迟较低，专业游戏加速器或支持 Fullcone NAT 的协议仍更有针对性。",
    sections: [
      { id: "lan-share", heading: "一、Windows/Mac 一键共享给主机", paragraphs: ["在 Clash Verge Rev“设置”中打开“允许局域网连接（Allow LAN）”，查出电脑局域网 IP（如 192.168.1.5）与端口（7897），在 Switch 网络设置中把代理服务器填入该 IP 和端口，即可秒加速 eShop 商店与更新包下载。"] },
      { id: "nat-type", heading: "二、主机联机 NAT 限制提醒", paragraphs: ["HTTP 代理共享无法代理游戏 UDP P2P 联机流量，若需改善联机 NAT 类型需要走软路由透明代理且节点需支持 UDP Fullcone 转发。"] }
    ],
    sources: ["主机局域网 HTTP 代理共享机制", "UDP NAT 类型科普"],
    relatedLinks: [
      { label: "OpenWrt PassWall 教程", path: "guides/openwrt-passwall/index.html" },
      { label: "闪跃 FlashLeap 独立评测", path: "review/flashleap/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "streaming-bandwidth-calculator",
    title: "看 1080P 和 4K 视频一小时到底跑多少流量？精确对照表 - Fastizi.blog",
    description: "量化统计 YouTube、Netflix、Disney+ 在 720P、1080P、4K 画质下的真实流量消耗，帮你选对机场套餐。",
    h1: "100GB 月流量够看多久 4K？各大画质真实流量消耗对照",
    categoryLabel: "流媒体 · 预算",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "普通 1080P 在线视频每小时约消耗 1.5–3GB 流量，而 4K 60fps（含 HDR）每小时可消耗 7–15GB。这意味着 100GB 套餐每天看 1 小时 1080P 可以撑满整月，但如果天天用大屏看 4K，一周左右就可能把 100GB 用完。",
    sections: [
      { id: "bitrate-list", heading: "一、常见画质每小时消耗估算", paragraphs: ["720P：约 0.7–1.2 GB/小时；1080P：约 1.5–3.0 GB/小时；YouTube 4K：约 7–12 GB/小时；Netflix 4K HDR：约 7–10 GB/小时。"] },
      { id: "recommend-quota", heading: "二、追剧党如何匹配套餐", paragraphs: ["重度追剧用户可直接选择微风网络进阶版（¥18 / 500GB）、飞猫云畅享月付版（¥16 / 350GB）、闪跃进阶版（¥46 / 360GB）或梯子云海量版（¥48 / 350GB）。"] }
    ],
    sources: ["主流视频平台码率公开标准"],
    relatedLinks: [
      { label: "性价比每 GB 排行榜", path: "ranking/value/index.html" },
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "family-streaming-quota",
    title: "一家多口共用一条机场追剧，选购时怎么避开设备数与流量瓶颈？ - Fastizi.blog",
    description: "面向家庭多手机、平板与电视同时使用机场的场景，说明并发设备数、分流省流与高流量套餐规划。",
    h1: "家庭多设备共用机场：如何兼顾设备并发限制与 4K 流量配额？",
    categoryLabel: "流媒体 · 规划",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "家庭共用时，家里所有设备连同一个 Wi-Fi 出口公网 IP 只占 1 个外网 IP，但只要有人带手机出门开 5G，就会立即增加独立并发 IP 计数。建议家庭场景优先选择并发上限 5–8 台的进阶方案，并把国内爱奇艺/腾讯视频彻底排除在代理规则之外。",
    sections: [
      { id: "save-quota", heading: "一、分流规则正确能省一半以上流量", paragraphs: ["确保家里老人小孩看国内抖音、B站国内版、央视网时完全走直连，切勿全局代理。"] },
      { id: "high-concurrency", heading: "二、优选 5–8 台并发与 300GB+ 套餐", paragraphs: ["例如隐形人（5–8 台设备）、浪网 WaveNet（5–8 台设备）或各品牌 300–500GB 进阶月付版，更适合多终端同时在线。"] }
    ],
    sources: ["家庭网络流量分配经验总结"],
    relatedLinks: [
      { label: "限制设备数 vs 限制 IP 数", path: "blog/device-limit-vs-ip-limit/index.html" },
      { label: "4-6台 vs 5-8台并发对比", path: "blog/device-concurrency-comparison/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "podcast-audio-proxy",
    title: "听海外播客、YouTube Music 与有声书怎么配置低功耗极简分流？ - Fastizi.blog",
    description: "分享仅需访问音频流、播客 RSS 与音乐平台用户的极简轻量化机场使用与省电思路。",
    h1: "只听海外播客与音乐？极简低流量、低功耗梯子配置建议",
    categoryLabel: "流媒体 · 技巧",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "纯音频流（Spotify、Apple Podcasts 外区播客、YouTube Music 后台音频）每小时消耗流量通常只有 50–150MB。这类用户完全不需要高价大流量专线，用轻量协议（Shadowsocks / Trojan）配合入门月付或按量不限时流量包就能用半年以上。",
    sections: [
      { id: "battery-save", heading: "一、手机端音频场景如何更省电", paragraphs: ["在安卓或 iOS 使用轻量化 Shadowsocks / Trojan 协议（相比频繁握手加解密的重型配置）对手机续航更友好，配合分应用代理仅放行音乐与播客 App 即可。"] },
      { id: "quota-fit", heading: "二、预算极简选择", paragraphs: ["每月仅需几 GB 音频流量的用户可优先看飞V轻量入门版（¥4.9/月 100GB）或不限时海量版（¥29 买断 200GB）。"] }
    ],
    sources: ["主流音频流码率估算"],
    relatedLinks: [
      { label: "Android 分应用代理教程", path: "guides/android-per-app-proxy/index.html" },
      { label: "按量不限时流量包指南", path: "blog/onetime-traffic-pack-guide/index.html" }
    ]
  }
];
