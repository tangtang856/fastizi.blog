export type BillingCycle = "monthly" | "quarterly" | "annual" | "one-time";

export interface Plan {
  name: string;
  price: number;
  currency: "CNY" | "USD";
  cycle: BillingCycle;
  trafficGB: number;
  multiplier: number;
  deviceLimit: string;
  bandwidthNote: string;
  verified: boolean;
  note?: string;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;
  lineType: string;
  foundedYear: string;
  officialUrl?: string;
  affiliateUrl?: string;
  startingPrice?: number;
  currency?: "CNY" | "USD";
  plans: Plan[];
  protocols: string[];
  regions: string[];
  clients: string[];
  deviceLimit?: string;
  paymentMethods: string[];
  aiSupport?: string[];
  streamingSupport?: string[];
  advantages: string[];
  disadvantages: string[];
  suitableFor: string[];
  cautions: string[];
  sources: string[];
  lastVerified?: string;
  testStatus: "tested" | "official-data" | "unverified";
  speedBenchmarkStatus: string;
  categories: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;
  /**
   * 仅基于公开可核验维度的结构化参考得分（不含任何未实测的测速分数）：
   * - billingTransparency: 计费周期与月付门槛透明度 (0-25)
   * - architectureStability: 公开线路架构与容灾机制 (0-25)
   * - clientEcosystem: 协议与客户端兼容性 (0-25)
   * - deviceAndUnlock: 设备并发政策与官方声明解锁范围 (0-25)
   */
  publicDimensionScores: {
    billingTransparency: number;
    architectureStability: number;
    clientEcosystem: number;
    deviceAndUnlock: number;
  };
}

export const USD_TO_CNY_REF = 7.25;

export const AIRPORTS: Airport[] = [
  {
    id: "just-my-socks",
    name: "Just My Socks",
    slug: "just-my-socks",
    description:
      "搬瓦工（BandwagonHost）官方运营的老牌代理服务，主打 CN2 GIA、日本软银及香港 IPLC 专线，核心特色是 IP 被封后系统自动更换。",
    lineType: "CN2 GIA / AS9929 / 香港 IPLC 专线",
    foundedYear: "2018 年（背靠搬瓦工老牌主机商）",
    officialUrl: "https://justmysocks.net",
    startingPrice: 5.88,
    currency: "USD",
    plans: [
      {
        name: "LA 500",
        price: 5.88,
        currency: "USD",
        cycle: "monthly",
        trafficGB: 500,
        multiplier: 1,
        deviceLimit: "限制 5 台设备",
        bandwidthNote: "公开标称最高 2.5 Gbps 端口（实测带宽尚未核实）",
        verified: true,
        note: "含 CN2 GIA / CN2 GT / 软银混用线路；内置下载专线为 10x 倍率"
      },
      {
        name: "LA 1000",
        price: 9.88,
        currency: "USD",
        cycle: "monthly",
        trafficGB: 1000,
        multiplier: 1,
        deviceLimit: "不限设备数",
        bandwidthNote: "公开标称最高 5 Gbps 端口（实测带宽尚未核实）",
        verified: true,
        note: "性价比主力档位，不限在线设备数"
      },
      {
        name: "London 500",
        price: 6.8,
        currency: "USD",
        cycle: "monthly",
        trafficGB: 500,
        multiplier: 1,
        deviceLimit: "限制 5 台设备",
        bandwidthNote: "公开标称最高 2.5 Gbps（联通 AS9929/10099 优化）",
        verified: true
      },
      {
        name: "HK CMI+NTT 500",
        price: 8.99,
        currency: "USD",
        cycle: "monthly",
        trafficGB: 500,
        multiplier: 1,
        deviceLimit: "限制 5 台设备",
        bandwidthNote: "公开标称 2.5 Gbps（中国移动 CMI 方向优化）",
        verified: true
      },
      {
        name: "JMS IPLC HK 300 V2",
        price: 21.0,
        currency: "USD",
        cycle: "monthly",
        trafficGB: 300,
        multiplier: 1,
        deviceLimit: "限制 3 台设备",
        bandwidthNote: "公开标称 300 Mbps（香港 IPLC 专线）",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray (VMess)"],
    regions: ["美国洛杉矶", "英国伦敦", "中国香港", "日本东京"],
    clients: ["Clash Verge Rev", "Shadowrocket", "v2rayN", "Surge", "Quantumult X"],
    deviceLimit: "按套餐区分：入门档 3–5 台，1000GB 档位起不限设备",
    paymentMethods: ["支付宝", "PayPal", "信用卡"],
    aiSupport: ["官方标注 IPLC HK 支持 ChatGPT / Claude；其余美欧节点视目标风控而定（尚未实测）"],
    streamingSupport: ["原生节点支持部分流媒体，全量流媒体解锁列表尚未核实"],
    advantages: [
      "搬瓦工官方直接运营，运营稳定性与续存记录透明",
      "支持节点 IP 封锁后自动检测与即时更换，维护省心",
      "LA 1000 档位按美元折算后每 GB 成本较低且不限设备"
    ],
    disadvantages: [
      "以美元计价，受汇率波动影响",
      "节点地区数量远少于主流多地区中转机场（无东南亚/小众国家全覆盖）",
      "主域名在部分地区直连受限，通常需通过官方镜像站访问"
    ],
    suitableFor: ["看重服务商长期信誉的个人用户", "大流量月付需求", "中国联通/电信优化直连场景", "主备容灾中的保底机场"],
    cautions: [
      "LA 套餐内置的下载专线节点会按 10x 倍率计费，日常浏览请注意切换常规节点",
      "东京与香港 CN2 GIA 档位月费较高，新手勿误买高价档",
      "本站未对当前晚高峰实际速率做实时测速，速率标称为官方端口上限"
    ],
    sources: [
      "Just My Socks 官方公开套餐说明（justmysocks.net / 公开镜像文档）",
      "社区公开参数整理（2026-12 核对）"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    speedBenchmarkStatus: "尚未核实（仅收录官方公开端口标称与套餐规格）",
    categories: ["budget", "beginner", "stable", "ai"],
    publicDimensionScores: {
      billingTransparency: 24,
      architectureStability: 23,
      clientEcosystem: 20,
      deviceAndUnlock: 19
    }
  },
  {
    id: "wgetcloud",
    name: "WgetCloud",
    slug: "wgetcloud",
    description:
      "前身为 GaCloud，成立于 2021 年的高端 BGP 专线机场。以单组人数上限管控（约 400 人/组）和动态限速机制降低晚高峰拥挤风险。",
    lineType: "多线 BGP 入口 + 专线加速（含自建香港机房）",
    foundedYear: "2021 年",
    officialUrl: "https://wgetcloud.org",
    startingPrice: 69,
    currency: "CNY",
    plans: [
      {
        name: "基础专线（参考月付档）",
        price: 69,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 140,
        multiplier: 1,
        deviceLimit: "限制 3 个公网在线 IP",
        bandwidthNote: "公开参考峰值 200 Mbps（实际晚高峰速率尚未核实）",
        verified: true,
        note: "各渠道披露基础档区间约 ¥69–¥79/月，流量 140–160GB，按较低起步公开参考值收录"
      },
      {
        name: "优质专线（参考月付档）",
        price: 79,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 160,
        multiplier: 1,
        deviceLimit: "限制 3 个公网在线 IP",
        bandwidthNote: "公开参考峰值 300 Mbps（多节点负载均衡）",
        verified: true,
        note: "公开参考区间 ¥79–¥89/月，长周期流量可递增"
      },
      {
        name: "精品专线（参考月付档）",
        price: 89,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 180,
        multiplier: 1,
        deviceLimit: "限制 3–5 个公网在线 IP",
        bandwidthNote: "公开参考峰值 500 Mbps（含冷门与高可用节点）",
        verified: true,
        note: "公开参考区间 ¥89–¥99/月"
      }
    ],
    protocols: ["Trojan"],
    regions: ["中国香港", "中国台湾", "日本", "新加坡", "美国", "冷门地区（精品档）"],
    clients: ["Clash Verge Rev", "Shadowrocket", "Surge", "Quantumult X", "Loon"],
    deviceLimit: "限制同时在线公网 IP 数（常规档 3 个，精品档 3–5 个）",
    paymentMethods: ["支付宝", "微信支付", "USDT"],
    aiSupport: ["新加坡/日本/美国节点声明支持 ChatGPT（部分香港节点受限）"],
    streamingSupport: ["主流港台日新美节点声明支持 Netflix 与 Disney+"],
    advantages: [
      "采用严格节点分组机制与动态限速，抑制单一用户占满带宽",
      "主力全面使用 Trojan 协议，抗干扰特征较稳定",
      "提供多档周期递增流量机制"
    ],
    disadvantages: [
      "起步月费门槛高于平价中转机场，不适合极低预算",
      "部分时期会临时调整或限制月付购买入口（实时库存尚未核实）",
      "基础与优质档均限制同时在线公网 IP 数量（3 个）"
    ],
    suitableFor: ["注重晚高峰稳定性的职场与开发者用户", "需要低拥挤度分组线路的常规用户", "预算相对充足的主力梯子需求"],
    cautions: [
      "仿冒钓鱼域名较多，购买前务必核验官方发布页地址",
      "部分香港节点不保证直连 OpenAI，使用 AI 请优先选择日/新/美节点",
      "当前页面展示为社区与公开渠道参考价，即时促销价与实时可用率尚未核实"
    ],
    sources: [
      "WgetCloud 公开资料与社区档案整理（2026-12 汇总）"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    speedBenchmarkStatus: "尚未核实（仅记录公开峰值带宽说明与分组策略）",
    categories: ["premium", "stable", "ai", "streaming"],
    publicDimensionScores: {
      billingTransparency: 18,
      architectureStability: 23,
      clientEcosystem: 21,
      deviceAndUnlock: 19
    }
  },
  {
    id: "tag-internet",
    name: "TAG 机场",
    slug: "tag-internet",
    description:
      "运营多年的老牌 IEPL 专线机场（TAGInternet），以全球海量冷门国家节点、商宽与家宽原生 IP 资源著称，定位偏中高端。",
    lineType: "IEPL 国际内网专线（含多国家宽/商宽节点）",
    foundedYear: "老牌运营（多年服务记录）",
    officialUrl: "https://tagss.pro",
    startingPrice: 99,
    currency: "CNY",
    plans: [
      {
        name: "Special 特选年付包",
        price: 150,
        currency: "CNY",
        cycle: "annual",
        trafficGB: 200,
        multiplier: 1,
        deviceLimit: "限制 10 个在线 IP/设备",
        bandwidthNote: "年总量 200GB，适合低频备用，不可等同月付套餐对比",
        verified: true,
        note: "公开参考价约 ¥140–¥162/年，非按月重置"
      },
      {
        name: "Bronze 个人青铜（季付）",
        price: 170,
        currency: "CNY",
        cycle: "quarterly",
        trafficGB: 250,
        multiplier: 1,
        deviceLimit: "限制 10 个在线 IP/设备",
        bandwidthNote: "季度内每月 250GB，公开参考约 ¥160–¥185/季",
        verified: true,
        note: "短周期主力入门档"
      },
      {
        name: "Silver 个人白银（月付）",
        price: 99,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 500,
        multiplier: 1,
        deviceLimit: "限制 10 个在线 IP/设备",
        bandwidthNote: "每月 500GB，公开参考约 ¥99–¥114/月",
        verified: true
      },
      {
        name: "Gold 个人黄金（月付）",
        price: 199,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 999,
        multiplier: 1,
        deviceLimit: "限制 10 个在线 IP/设备",
        bandwidthNote: "每月 999GB，公开参考约 ¥190–¥209/月",
        verified: true
      }
    ],
    protocols: ["Shadowsocks (SS)"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国", "欧洲/南美/东南亚等冷门地区"],
    clients: ["Clash Verge Rev", "Shadowrocket", "Surge", "Quantumult X", "专属客户端"],
    deviceLimit: "常规个人套餐限制 10 个在线 IP / 设备",
    paymentMethods: ["支付宝", "微信支付", "USDT"],
    aiSupport: ["官方声明支持 ChatGPT、Claude、Gemini 等主流 AI 平台"],
    streamingSupport: ["官方声明支持 Netflix、Disney+、HBO、Hulu（TikTok 部分地区需配合全局模式，不保证 100% 稳定）"],
    advantages: [
      "冷门国家与原生家宽/商宽节点覆盖面在同业中较少见",
      "IEPL 专线过境在敏感时期连接稳定性表现口碑较好",
      "支持最多 10 个并发在线 IP，对多设备个人用户较宽裕"
    ],
    disadvantages: [
      "纯月付门槛较高（白银月付参考约 ¥99 起），普通轻度用户成本偏高",
      "严禁分享订阅，风控触发封号且普遍遵循无退款规则",
      "海外 IP（含港澳台）直接访问官网管理后台可能受限"
    ],
    suitableFor: ["跨境业务/社媒运营需要冷门地区原生 IP 的用户", "高频使用 AI 与多地区流媒体的中高端用户", "注重多国节点覆盖的重度用户"],
    cautions: [
      "Special 套餐为全年总计 200GB，而非每月 200GB，选购时切勿混淆",
      "严格禁止将订阅链接分享给他人或上传公开平台",
      "当前价格随汇率与活动存在波动区间，实时标价以官网结算页为准（尚未核实今日最新活动价）"
    ],
    sources: [
      "TAG 机场公开服务规则与社区套餐记录（2026-12 汇总）"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    speedBenchmarkStatus: "尚未核实（未进行实时测速跑分）",
    categories: ["premium", "stable", "ai", "streaming"],
    publicDimensionScores: {
      billingTransparency: 20,
      architectureStability: 23,
      clientEcosystem: 21,
      deviceAndUnlock: 23
    }
  },
  {
    id: "qingyunti",
    name: "青云梯",
    slug: "qingyunti",
    description:
      "成立于 2021 年的 IPLC 专线机场（QingYunti，原 V4Speed），主打亲民月付门槛与全系套餐不限制同时在线设备数量。",
    lineType: "全系 IPLC 国际内网专线",
    foundedYear: "2021 年",
    officialUrl: "https://qingyunti.blog",
    startingPrice: 25,
    currency: "CNY",
    plans: [
      {
        name: "年付轻量小包",
        price: 96,
        currency: "CNY",
        cycle: "annual",
        trafficGB: 60,
        multiplier: 1,
        deviceLimit: "不限设备数量",
        bandwidthNote: "每月重置 60GB（仅限年付，折合约 ¥8/月）",
        verified: true,
        note: "仅建议作为轻量备用，新手初次体验建议先看 VIP 1 月付"
      },
      {
        name: "VIP 1（月付）",
        price: 25,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 150,
        multiplier: 1,
        deviceLimit: "不限设备数量",
        bandwidthNote: "每月重置 150GB（IPLC 专线）",
        verified: true
      },
      {
        name: "VIP 2（月付）",
        price: 45,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 300,
        multiplier: 1,
        deviceLimit: "不限设备数量",
        bandwidthNote: "每月重置 300GB（IPLC 专线）",
        verified: true
      },
      {
        name: "VIP 3（月付）",
        price: 85,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 600,
        multiplier: 1,
        deviceLimit: "不限设备数量",
        bandwidthNote: "每月重置 600GB（IPLC 专线）",
        verified: true
      },
      {
        name: "VIP 4（月付）",
        price: 150,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 1000,
        multiplier: 1,
        deviceLimit: "不限设备数量",
        bandwidthNote: "每月重置 1000GB（IPLC 专线）",
        verified: true
      }
    ],
    protocols: ["Shadowsocks (SS)"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国等常规主力地区"],
    clients: ["Clash Verge Rev", "Shadowrocket", "Surge", "Quantumult X", "v2rayN"],
    deviceLimit: "官方声明全系不限制同时在线设备数量",
    paymentMethods: ["支付宝", "微信支付（视实时通道）", "加密货币（以官网结算为准）"],
    aiSupport: ["官方资料声明对 ChatGPT、Claude、Gemini 等主流 AI 解锁支持较好"],
    streamingSupport: ["声明支持 Netflix、Disney+、YouTube 等常规流媒体"],
    advantages: [
      "VIP 1 月付 ¥25 起即可获得 150GB IPLC 专线流量，月付性价比突出",
      "全系不限设备连接数，适合手机、电脑、平板多终端自用",
      "月付方案齐全，无需为试用而承担年付风险"
    ],
    disadvantages: [
      "主要覆盖常规热门地区，冷门小众国家节点不如 TAG 丰富",
      "不限设备不代表允许公开分享订阅，公开传播触发风控将被封号且不退款",
      "具体实时节点负载与晚高峰带宽未经过本站实测验证"
    ],
    suitableFor: ["预算在 25–45 元/月区间的主力用户", "多设备同时在线的个人/家庭自用", "需要 IPLC 专线入门体验的新手"],
    cautions: [
      "不限设备仅限本人多设备自用，严禁转售或公开分享订阅链接",
      "尽管有 ¥96/年小包，仍建议初次购入先选择 VIP 1 月付测试本地宽带兼容性",
      "官方实时节点数与当前晚高峰测速表现尚未核实"
    ],
    sources: [
      "青云梯公开服务条款与社区参考套餐档案（2026-12 汇总）"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    speedBenchmarkStatus: "尚未核实（暂无本站实测测速日志）",
    categories: ["budget", "beginner", "ai", "streaming"],
    publicDimensionScores: {
      billingTransparency: 24,
      architectureStability: 21,
      clientEcosystem: 21,
      deviceAndUnlock: 22
    }
  },
  {
    id: "gatern",
    name: "Gatern",
    slug: "gatern",
    description:
      "前身为 Shuttle / 班机机场，成立于 2020 年左右的 BGP 中转与 IPLC 专线机场，提供覆盖 40+ 国家/地区的节点及按量不限时流量包。",
    lineType: "BGP 中转 + IPLC 专线",
    foundedYear: "2020 年左右",
    officialUrl: "https://gatern.com",
    startingPrice: 24,
    currency: "CNY",
    plans: [
      {
        name: "Nano 纳米版（参考月付）",
        price: 24,
        currency: "CNY",
        cycle: "monthly",
        trafficGB: 110,
        multiplier: 1,
        deviceLimit: "不限在线设备数",
        bandwidthNote: "公开参考 100–120 GB/月（按中位数 110GB 标注参考，具体以官网为准）",
        verified: false,
        note: "多处档案记载约 ¥24/月起，但具体实时档位流量与最新价格需以官网登录后台为准"
      },
      {
        name: "按量不限时流量包",
        price: 0,
        currency: "CNY",
        cycle: "one-time",
        trafficGB: 0,
        multiplier: 1,
        deviceLimit: "不限在线设备数",
        bandwidthNote: "官方提供不限时按量包，但具体在售面额与定价尚未核实",
        verified: false,
        note: "不参与自动每 GB 月付性价比排行"
      }
    ],
    protocols: ["Shadowsocks (SS)", "历史支持 VMess"],
    regions: ["香港", "台湾", "日本", "韩国", "新加坡", "美国", "印度/菲律宾/土耳其/阿根廷/欧洲等 40+ 地区"],
    clients: ["Clash 系列", "v2rayN", "Shadowrocket", "Surge", "Quantumult X", "Loon"],
    deviceLimit: "官方声明不限同时在线设备数量",
    paymentMethods: ["支付宝", "USDT"],
    aiSupport: ["部分原生/欧美节点可用于 AI 访问（全节点 AI 解锁率尚未核实）"],
    streamingSupport: ["公开资料声明支持 Netflix、Hulu、HBO、TVB、动画疯等"],
    advantages: [
      "提供高达 40 余个国家与地区的节点选择，涵盖多国冷门地区",
      "支持不限在线设备数量，并设有不限时按量流量包适合备用",
      "已由早期 VMess 全面升级支持 Shadowsocks 专线接入"
    ],
    disadvantages: [
      "部分细分套餐档位与即时定价需登录官网后台才可确认，公开资料存在版本差异",
      "国内主域访问可能受屏蔽影响，需通过官方导航或 GitHub 通道获取最新地址"
    ],
    suitableFor: ["需要冷门地区节点与按量备用包的用户", "多终端自用不希望受设备数限制的用户"],
    cautions: [
      "Gatern 近期具体在售各档位实时价格与流量细则标记为尚未完全核实（unverified），因此不参与自动性价比排行",
      "按量不限时套餐适合低频备用，选购前请先核对官网当前费率与节点倍率"
    ],
    sources: [
      "Gatern 公开资料与历史社区评测汇总（2026-12 核对）"
    ],
    lastVerified: "2026-12-04",
    testStatus: "unverified",
    speedBenchmarkStatus: "尚未核实（最新档位实时价格与速率待官网后台核验）",
    categories: ["beginner", "streaming"],
    publicDimensionScores: {
      billingTransparency: 16,
      architectureStability: 20,
      clientEcosystem: 21,
      deviceAndUnlock: 20
    }
  }
];

export function toMonthlyCNY(plan: Plan): number | null {
  if (!plan.verified || plan.price <= 0 || plan.trafficGB <= 0) return null;
  const priceCNY = plan.currency === "USD" ? plan.price * USD_TO_CNY_REF : plan.price;
  if (plan.cycle === "monthly") return priceCNY;
  if (plan.cycle === "quarterly") return priceCNY / 3;
  if (plan.cycle === "annual") return priceCNY / 12;
  return null; // one-time 不限时套餐不得当作月付套餐计算
}

export function calculateCostPerGBCNY(plan: Plan): number | null {
  if (!plan.verified || plan.cycle === "one-time" || plan.trafficGB <= 0) return null;
  const monthlyPrice = toMonthlyCNY(plan);
  if (monthlyPrice === null) return null;
  const effectiveGB = plan.trafficGB / (plan.multiplier > 0 ? plan.multiplier : 1);
  return Number((monthlyPrice / effectiveGB).toFixed(3));
}

export function getOverallScore(airport: Airport): number {
  const s = airport.publicDimensionScores;
  return s.billingTransparency + s.architectureStability + s.clientEcosystem + s.deviceAndUnlock;
}
