import { BLOG_CLUSTERS_A } from "./blog-clusters-a";
import { BLOG_CLUSTERS_B } from "./blog-clusters-b";
import { EXTRA_GUIDES } from "./guides-extra";

export interface RecommendTopic {
  slug: "budget" | "premium" | "beginner" | "stable" | "ai" | "streaming";
  name: string;
  shortLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  quickConclusion: string;
  selectionCriteria: string[];
  faq: Array<{ q: string; a: string }>;
  relatedSlugs: string[];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EditorialArticle {
  section: "guides" | "blog" | "glossary";
  slug: string;
  title: string;
  description: string;
  h1: string;
  categoryLabel: string;
  publishedDate: string;
  updatedDate: string;
  directAnswer: string;
  sections: ArticleSection[];
  sources: string[];
  relatedLinks: Array<{ label: string; path: string }>;
  faq?: Array<{ q: string; a: string }>;
}

export const RECOMMEND_TOPICS: RecommendTopic[] = [
  {
    slug: "budget",
    name: "低预算与高性价比机场推荐",
    shortLabel: "低预算",
    title: "低预算便宜机场推荐：低门槛月付方案对比 - Fastizi.blog",
    description:
      "整理低预算与高性价比机场推荐方案，聚焦月付门槛、实际可用流量与每 GB 成本核算，避免低价年付踩坑。",
    h1: "低预算与低门槛月付机场推荐",
    intro:
      "低预算选择梯子或 VPN 机场的核心不是只看最低标价，而是同时核对“是否支持月付”、“流量倍率是否为 1x”以及“突发跑路风险”。本专题筛选目前公开资料较透明、适合学生党或轻量日常使用的入门方案。",
    quickConclusion:
      "结论：低预算月付用户可优先关注飞V轻量入门版（¥4.9/月，100GB）、微风网络 Breezenet（¥8/月，200GB）与飞猫云畅享月付版（¥16/月，350GB）；预算约 20 元可考虑无忧（¥19/月，100GB IPLC）或萤火虫（Firefly）标准月付版（¥16/月，160GB）。",
    selectionCriteria: [
      "优先选择支持按月购买的套餐，拒绝不经测试直接购入超低价年付套餐。",
      "核对节点是否存在 2x、5x 或 10x 流量倍率，避免实际可用流量缩水。",
      "尽量选择配备备用容灾机制或老牌运营主体，降低失联成本。"
    ],
    faq: [
      {
        q: "十几元一年的超低价机场值得买吗？",
        a: "极低年付套餐通常存在节点严重超售、晚高峰无法连接或运营周期极短的问题。与其一次性支付低价年费，不如选择 20–40 元/月的可控月付方案进行验证。"
      },
      {
        q: "不限时按量流量包算低预算方案吗？",
        a: "适合每月仅使用几 GB 的极轻度用户或作为备用线路，但不应将其每 GB 单价直接与按月重置的订阅套餐混为一谈。"
      }
    ],
    relatedSlugs: ["beginner", "stable"]
  },
  {
    slug: "premium",
    name: "高端 IEPL / IPLC 专线机场推荐",
    shortLabel: "高端专线",
    title: "高端IEPL/IPLC专线机场推荐：低延迟主力方案 - Fastizi.blog",
    description:
      "面向开发者、远程办公与重度用户的 IEPL/IPLC 专线机场推荐，对比专线架构、分组限速策略与多国节点覆盖。",
    h1: "高端 IEPL / IPLC 专线机场推荐",
    intro:
      "对于依赖稳定跨国访问、远程开发、视频会议或敏感时期抗波动能力的用户，公网直连或普通中转往往难以满足要求。IEPL 与 IPLC 内网专线由于过境阶段不走公网拥堵路由，是高端主力机场的核心基础设施。",
    quickConclusion:
      "结论：看重 IEPL 纯专线与多设备并发可关注隐形人（5–8 台，支持 Hysteria 2）；看重 IPLC 纯专线架构可评估闪跃 FlashLeap 与灵猫；需要高并发或英德欧洲专线节点可考虑浪网 WaveNet 与梯子云 LadderCloud。",
    selectionCriteria: [
      "核实线路是否明确标注 IEPL / IPLC 内网过境或专线加速架构。",
      "关注单组人数管控、在线 IP 并发限制与突发带宽限制策略。",
      "区分高价套餐是否附带冷门国家或原生家宽等实际刚需资源，避免为用不上的节点溢价买单。"
    ],
    faq: [
      {
        q: "IEPL 和普通 BGP 中转在实际使用中差在哪里？",
        a: "两者在国内均通过优质入口接入，但过境段 IEPL 走独立国际专线通道，通常在晚高峰或特殊网络波动期更具抗干扰优势，但单位流量成本也明显更高。"
      }
    ],
    relatedSlugs: ["stable", "ai"]
  },
  {
    slug: "beginner",
    name: "新手入门机场推荐",
    shortLabel: "新手入门",
    title: "新手入门梯子与机场推荐：客户端简单、支持月付方案 - Fastizi.blog",
    description:
      "专为首次接触机场与代理客户端的新手整理：重点考察客户端兼容性、一键订阅便利度、月付试错成本与基础避坑清单。",
    h1: "新手入门机场推荐与购买避坑指南",
    intro:
      "新手首次选购机场或梯子，最容易卡在“不知道用什么客户端”、“直接买了年付却不适配本地宽带”以及“误入仿冒钓鱼站”。本专题从客户端易用性与试错成本两个维度整理入门方案。",
    quickConclusion:
      "结论：新手请坚持“先月付 + 通用协议（Shadowsocks / Trojan）+ 主流客户端（Clash Verge Rev / Shadowrocket）”三原则，先花一个月确认本地电信/联通/移动宽带体验。",
    selectionCriteria: [
      "协议尽量选择已被 Clash、Shadowrocket 等主流客户端原生支持的通用协议。",
      "初次下单优先选择月付或低门槛短期套餐，避免一次性高额沉淀。",
      "核对官网支持中文工单或基础教程文档，降低配置门槛。"
    ],
    faq: [
      {
        q: "机场和手机应用商店里的免费 VPN 有什么区别？",
        a: "免费 VPN 往往存在带宽极低、隐私记录不透明或频繁断连的问题；正规机场通常基于开源代理协议，由用户配合 Clash 或 Shadowrocket 自主掌控分流规则。"
      }
    ],
    relatedSlugs: ["budget", "ai"]
  },
  {
    slug: "stable",
    name: "稳定优先型机场节点推荐",
    shortLabel: "稳定优先",
    title: "稳定机场节点推荐：BGP中转与IEPL专线线路对比 - Fastizi.blog",
    description:
      "围绕长期可用性、运营年限与容灾机制梳理稳定优先型机场节点推荐，提供主备双机场搭配建议。",
    h1: "稳定优先型机场节点推荐与线路核验",
    intro:
      "“稳定”在机场领域包含两层含义：一是服务商自身运营连续性（不易跑路或长期失联），二是网络链路在晚高峰与骨干网波动下的连通率。任何单一机场都无法承诺 100% 永不波动，但合理筛选架构能显著降低断网概率。",
    quickConclusion:
      "结论：隐形人（IEPL 纯专线）、闪跃 FlashLeap（IPLC 纯专线）、灵猫与跨界在专线架构层面完整度较高；入门容灾可搭配飞V提供的 ¥29/200GB 不限时流量包。建议采用“1 个主力专线 + 1 个备用按量/低价月付机场”。",
    selectionCriteria: [
      "优先考察服务商公开运营年限（建议 3 年以上可查记录）及基础设施背景。",
      "确认是否具备多入口 BGP 负载、自动换 IP 或多线热备机制。",
      "本站未对各品牌做 24 小时实时测速监控，所有稳定性分析基于公开架构与长期社区可查记录，实时延迟状态标记为尚未核实。"
    ],
    faq: [
      {
        q: "为什么没有任何机场敢保证 100% 永不掉线？",
        a: "跨境代理同时受到国内运营商出口、国际海底光缆、GFW 策略升级与上游机房波动影响，因此成熟用户都会采用主备双订阅容灾方案。"
      }
    ],
    relatedSlugs: ["premium", "budget"]
  },
  {
    slug: "ai",
    name: "AI 服务专用机场推荐",
    shortLabel: "AI 服务",
    title: "ChatGPT与Claude AI专用机场推荐：节点解锁核验 - Fastizi.blog",
    description:
      "针对 ChatGPT、Claude、Gemini 与 Cursor 等 AI 工具的机场节点推荐，解析 IP 纯净度要求与香港节点限制。",
    h1: "AI 服务（ChatGPT / Claude / Gemini）专用机场推荐",
    intro:
      "使用 ChatGPT、Claude 或海外 AI 编程工具时，最常见的问题并不是速度慢，而是频繁遭遇 Access Denied、人机验证或账号风控。核心原因在于出口 IP 是否位于支持地区以及 IP 历史污染度。",
    quickConclusion:
      "结论：使用 AI 服务务必避开受 OpenAI/Anthropic 地域限制的香港节点，优先选择日本、新加坡、台湾或美国节点。微风网络 Breezenet、隐形人、浪网 WaveNet 与暮光网络等在公开档案中均声明支持 ChatGPT 与 Claude 访问。",
    selectionCriteria: [
      "确认机场提供新加坡、日本、美国或台湾等非受限地区节点，切勿长期使用默认香港节点直连 AI。",
      "关注机场是否声明落地 IP 干净度或提供专供 AI 的落地路由。",
      "使用代理客户端规则分流时，将 OpenAI / Anthropic / Google AI 相关域名固定绑定到同一低风控地区节点，避免 IP 频繁跨国跳转触发封号。"
    ],
    faq: [
      {
        q: "为什么连上了梯子还是打不开 Claude 或 ChatGPT？",
        a: "最常见原因是当前选中的节点为香港地区（不受支持），或多人共用同一出口 IP 触发 Cloudflare 临时拦截。切换至日本/新加坡/美国节点并清理浏览器 Cookie 通常可排查。"
      }
    ],
    relatedSlugs: ["streaming", "premium"]
  },
  {
    slug: "streaming",
    name: "流媒体解锁机场推荐",
    shortLabel: "流媒体",
    title: "Netflix与Disney+流媒体解锁机场推荐 - Fastizi.blog",
    description:
      "针对 Netflix、Disney+、YouTube 4K 与动画疯等流媒体解锁需求的机场推荐与流量规划建议。",
    h1: "流媒体解锁机场推荐：Netflix 与 Disney+ 兼容整理",
    intro:
      "流媒体观影对节点的要求集中在两点：一是落地 IP 能否正常解锁目标平台非自制剧（如 Netflix 原生地区库、Disney+、HBO），二是套餐月流量是否足够支撑高清/4K 视频播放消耗。",
    quickConclusion:
      "结论：重度 4K 追剧用户请重点对比每月流量额度与每 GB 成本；微风网络 Breezenet（200GB–500GB）、飞猫云（350GB）、闪跃 FlashLeap（150GB–360GB）与隐形人（144GB–350GB）均在公开档案中声明支持 Netflix 4K 与 Disney+，具体单节点实时解锁状态建议结合客户端验证。",
    selectionCriteria: [
      "按观影分辨率估算流量：1080P 视频约消耗 1.5–3 GB/小时，4K 视频可达 7–15 GB/小时。",
      "确认服务商是否将高消耗流媒体节点设为多倍倍率（如 2x），以免流量快速耗尽。",
      "对 TikTok 有强需求的用户需注意，部分机场明确提示 TikTok 需配合拔卡或特定全局策略，且不保证所有节点稳定。"
    ],
    faq: [
      {
        q: "为什么 Netflix 只能看自制剧看不到当地热门片库？",
        a: "说明当前节点 IP 被 Netflix 识别为数据中心代理 IP，仅开放全球自制剧版权库；需要切换标注解锁或原生 IP 的节点。"
      }
    ],
    relatedSlugs: ["ai", "budget"]
  }
];

const CORE_EDITORIAL_ARTICLES: EditorialArticle[] = [
  // ================= GUIDES (5) =================
  {
    section: "guides",
    slug: "windows",
    title: "Windows电脑梯子教程：Clash Verge Rev安装与订阅导入 - Fastizi.blog",
    description: "Windows 10/11 使用 Clash Verge Rev 与 v2rayN 配置机场订阅的完整图文步骤教程，含 TUN 模式与分流说明。",
    h1: "Windows 客户端使用教程（Clash Verge Rev / v2rayN）",
    categoryLabel: "使用教程 · Windows",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "Windows 用户目前最推荐安装开源免费的 Clash Verge Rev（基于 Mihomo / Clash Meta 内核），支持 Shadowsocks、Trojan、VLESS Reality 与 Hysteria 2 等现代协议。下载安装包后，只需复制机场后台的 Clash 订阅链接并在“订阅”页导入，即可开启系统代理使用。",
    sections: [
      {
        id: "download",
        heading: "一、获取正版客户端",
        paragraphs: [
          "请务必从 GitHub 官方开源仓库下载 Clash Verge Rev，切勿通过不明百度网盘或搜索引擎广告下载被篡改的第三方打包版。",
          "如果机场仅提供 VMess / VLESS 单节点或传统链接，也可搭配开源客户端 v2rayN 使用。"
        ],
        bullets: [
          "系统要求：Windows 10 / Windows 11（64 位建议选择 x64 安装包）。",
          "若电脑同时运行其他安全软件，首次安装时可能需要放行网络内核权限。"
        ]
      },
      {
        id: "import",
        heading: "二、导入机场订阅链接",
        paragraphs: [
          "登录你所选机场的用户控制台，找到“一键导入 Clash”或“复制 Clash 订阅链接”按钮。",
          "打开 Clash Verge Rev 左侧的“订阅（Profiles）”菜单，将完整 HTTPS 订阅链接粘贴到顶部输入框，点击“导入（Import）”并选中刚导入的配置文件。"
        ]
      },
      {
        id: "proxy-mode",
        heading: "三、开启系统代理与规则分流",
        paragraphs: [
          "在“代理（Proxies）”页中选择延迟较低或符合你需求的地区节点（如新加坡、日本、美国等），建议保持“规则（Rule）”模式。",
          "前往“设置（Settings）”打开“系统代理（System Proxy）”开关即可。如需让终端命令行、游戏或桌面客户端一并走代理，可安装服务模式并开启虚拟网卡（TUN 模式）。"
        ]
      }
    ],
    sources: ["Clash Verge Rev 开源项目文档", "Mihomo (Clash.Meta) 内核公开配置规范"],
    relatedLinks: [
      { label: "订阅导入常见报错排查", path: "guides/subscription-import/index.html" },
      { label: "新手入门机场推荐", path: "recommend/beginner/index.html" },
      { label: "主流协议原理解析", path: "glossary/protocols/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "android",
    title: "Android安卓手机梯子教程：Clash Meta安装配置指南 - Fastizi.blog",
    description: "Android 手机端安装 Clash Meta for Android 与 v2rayNG 的步骤详解，包括订阅更新、分流应用与后台保活设置。",
    h1: "Android 安卓客户端安装与订阅配置教程",
    categoryLabel: "使用教程 · Android",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "Android 手机推荐使用 Clash Meta for Android（简称 CMFA）或 v2rayNG。安装 APK 后导入机场提供的 Clash 订阅地址，开启配置并点击“已停止 -> 启动”，系统提示创建 VPN 连接后点击确定即可全机科学上网。",
    sections: [
      {
        id: "install",
        heading: "一、选择兼容的安卓 APK",
        paragraphs: [
          "传统原版 Clash for Android 已停止维护，且不支持 Hysteria 2 与 Reality 等新协议。建议直接选用 Clash Meta for Android（通用架构选 universal，现代手机通常为 arm64-v8a）。",
          "部分国产手机系统在安装 GitHub 下载的 APK 时会提示风险提示，核对发布仓库签名一致后按流程授权安装即可。"
        ]
      },
      {
        id: "config",
        heading: "二、导入配置与开启分流",
        paragraphs: [
          "打开软件点击“配置 -> 新配置 -> 从 URL 导入”，填入名称并粘贴机场提供的订阅地址，建议设置自动更新间隔（如 1440 分钟即每天更新一次）。",
          "保存配置并在“配置”列表勾选启用它，返回首页点击大按钮启动，在“代理”分组中选择目标国家节点。"
        ]
      },
      {
        id: "battery",
        heading: "三、安卓后台保活与分应用代理",
        paragraphs: [
          "国内手机系统的省电策略经常会在锁屏后杀掉代理后台。建议在手机系统设置中将代理客户端设为“允许后台运行 / 无限制电池优化”。",
          "若部分国内网银或政务 App 无法在代理环境下加载，可在“设置 -> 网络 -> 访问控制”中配置白名单或黑名单模式。"
        ]
      }
    ],
    sources: ["ClashMetaForAndroid 开源文档", "Android VpnService 系统权限机制说明"],
    relatedLinks: [
      { label: "订阅链接导入与报错排查", path: "guides/subscription-import/index.html" },
      { label: "低预算性价比机场推荐", path: "recommend/budget/index.html" },
      { label: "什么是流量倍率与审计", path: "glossary/traffic-multiplier/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "ios",
    title: "iOS小火箭Shadowrocket教程：外区ID与节点导入步骤 - Fastizi.blog",
    description: "iPhone 与 iPad 配置 Shadowrocket（小火箭）的完整步骤说明，包含美区 Apple ID 注意事项、订阅导入与防隐私风险提示。",
    h1: "iOS 苹果客户端（Shadowrocket）使用教程",
    categoryLabel: "使用教程 · iOS",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "中国区 App Store 已下架所有合规代理客户端，iOS 用户需要准备一个非国区（如美区、港区或台区）Apple ID，在 App Store 购买并下载 Shadowrocket（约 $2.99 一次性买断），随后复制机场订阅链接并在小火箭中“添加订阅”即可使用。",
    sections: [
      {
        id: "apple-id",
        heading: "一、安全使用外区 Apple ID 的注意事项",
        paragraphs: [
          "切勿在手机系统的“设置 -> iCloud”顶层登录陌生人提供的共享 Apple ID，否则存在设备被远程锁死（激活锁）的高危风险。",
          "正确做法是：仅打开 App Store，退出当前账号并登录外区 Apple ID 下载软件，下载完毕后即可切回自己的国区账号。"
        ],
        bullets: [
          "最安全方式是自行注册一个属于自己的美区 Apple ID，并通过正规渠道充值礼品卡自行买断 Shadowrocket。",
          "iOS 端除了 Shadowrocket，进阶用户还可了解 Quantumult X、Loon 与 Surge。"
        ]
      },
      {
        id: "import-ios",
        heading: "二、导入机场订阅与连通性测试",
        paragraphs: [
          "进入机场网站后点击“一键导入 Shadowrocket”或手动复制订阅 URL。打开小火箭点击右上角“+”，类型选择“Subscribe”，粘贴 URL 并保存。",
          "点击“连通性测试”确认节点延迟正常后，打开顶部总开关（首次开启需输入锁屏密码以添加 VPN 描述文件）。"
        ]
      },
      {
        id: "routing",
        heading: "三、全局路由建议选择“配置”",
        paragraphs: [
          "小火箭首页“全局路由”建议设置为“配置（Config）”而非“代理（Proxy）”，这样国内网站如微信、淘宝走直连不消耗机场流量，海外站点自动走节点。"
        ]
      }
    ],
    sources: ["Apple App Store 外区账号安全实践", "Shadowrocket 官方基础手册"],
    relatedLinks: [
      { label: "AI 服务（ChatGPT）机场推荐", path: "recommend/ai/index.html" },
      { label: "订阅导入与常见报错排查", path: "guides/subscription-import/index.html" },
      { label: "原生 IP 与家宽节点科普", path: "glossary/native-ip/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "macos",
    title: "macOS苹果电脑梯子教程：Clash Verge Rev系统代理设置 - Fastizi.blog",
    description: "MacBook / iMac (Apple Silicon 与 Intel) 配置 Clash Verge Rev 与 Surge 的实操指南，含终端环境变量设置。",
    h1: "macOS 客户端安装与系统代理配置教程",
    categoryLabel: "使用教程 · macOS",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "macOS（包含 M1/M2/M3/M4 芯片与 Intel Mac）用户可免费使用 Clash Verge Rev，注意下载时区分 Apple Silicon（aarch64/arm64）与 Intel（x64）版本。导入机场订阅并开启系统代理后，浏览器即可正常访问海外站点；开发场景建议同时开启 TUN 或在终端配置代理环境变量。",
    sections: [
      {
        id: "chip-check",
        heading: "一、核对 Mac 芯片架构并解决安全提示",
        paragraphs: [
          "点击屏幕左上角苹果图标 -> 关于本机，M 系列芯片下载 aarch64（arm64）版本，老款 Intel 芯片下载 x64 版本。",
          "由于开源应用可能未经过苹果公证签名，首次打开若提示“已损坏”或“无法验证开发者”，可在系统设置 -> 隐私与安全性中点击“仍要打开”，或在检查校验和后通过终端移除隔离属性。"
        ]
      },
      {
        id: "terminal",
        heading: "二、开发者终端代理说明",
        paragraphs: [
          "macOS 的系统代理默认仅对 Safari、Chrome 等遵守系统设置的图形应用生效。命令行工具（如 git、curl、npm、Homebrew）若需走代理，可直接在客户端复制本地代理端口导出命令（例如 HTTP 7897 端口），或在 Clash Verge Rev 中启用 TUN 模式统一接管。"
        ]
      }
    ],
    sources: ["Clash Verge Rev macOS 发布说明", "macOS Gatekeeper 安全机制文档"],
    relatedLinks: [
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
      { label: "高端 IEPL 专线机场推荐", path: "recommend/premium/index.html" },
      { label: "主流代理协议解析", path: "glossary/protocols/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "subscription-import",
    title: "机场订阅链接怎么导入？常见拉取失败排查指南 - Fastizi.blog",
    description: "解决机场订阅下载失败、节点全部超时、格式不识别与本地时间误差等常见客户端报错的完整排查手册。",
    h1: "机场订阅链接导入方法与常见报错排查",
    categoryLabel: "使用教程 · 排障",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "机场订阅导入失败的 80% 原因集中在：订阅链接复制不完整、本地网络拦截了机场面板域名、客户端版本过旧不支持新协议，或系统时间与标准时间偏差超过 90 秒（导致 VMess/Trojan 握手失败）。",
    sections: [
      {
        id: "check-url",
        heading: "一、排查订阅链接与客户端兼容性",
        paragraphs: [
          "确认你复制的订阅格式与客户端匹配：Clash 系客户端需要 YAML/Clash 专用订阅格式，Shadowrocket 通常兼容通用 Base64 与 Clash 格式。",
          "若客户端提示 Failed to fetch 或超时，往往是因为国内网络对机场订阅域名进行了 SNI 阻断，可在机场后台尝试更换“备用订阅域名”或使用支持订阅转换/内置拉取代理的工具。"
        ]
      },
      {
        id: "time-sync",
        heading: "二、校对系统时间与关闭冲突软件",
        paragraphs: [
          "使用 VMess 或部分 TLS 节点时，若电脑或手机的系统时间与北京时间误差超过 1–2 分钟，会出现节点延迟显示正常但网页打不开的情况，请在系统设置中开启“自动同步时间”。",
          "切勿同时开启两个 VPN 或网络加速器（例如边开公司 VPN 或游戏加速器边开代理客户端），多套虚拟网卡会互相抢占路由表导致彻底断网。"
        ]
      }
    ],
    sources: ["代理客户端常见排障社区手册", "TLS / VMess 时间戳校验规范"],
    relatedLinks: [
      { label: "Windows Clash 教程", path: "guides/windows/index.html" },
      { label: "Android Clash Meta 教程", path: "guides/android/index.html" },
      { label: "新手入门机场推荐", path: "recommend/beginner/index.html" }
    ]
  },

  // ================= BLOG GUIDES (5) =================
  {
    section: "blog",
    slug: "how-to-choose-airport",
    title: "新手怎么选机场不踩坑？五个核验维度与月付原则 - Fastizi.blog",
    description: "总结新手挑选靠谱 VPN 机场与梯子的五个实战核验标准：月付门槛、线路架构、每 GB 成本、服务条款与容灾策略。",
    h1: "新手如何选择靠谱机场？五个核心判断维度",
    categoryLabel: "选型指南",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "挑选靠谱机场的核心原则只有三句话：先看是否支持低成本月付试错、再算清包含倍率在内的真实每 GB 单价、最后核对是否符合自己的主用途（普通浏览、AI 办公或流媒体）。切忌只听信群聊宣传就直接买大额年付。",
    sections: [
      {
        id: "dim-1",
        heading: "维度一：月付可试错性与资金风险控制",
        paragraphs: [
          "机场服务属于跨境网络灰区，任何商家都存在不可抗力波动或停运风险。新用户第一单应坚持只买月付（或极低成本季度包），在自己日常使用的宽带和移动网络下实测 2–4 周后再决定是否续费。"
        ]
      },
      {
        id: "dim-2",
        heading: "维度二：分清直连、BGP 中转与 IEPL 专线",
        paragraphs: [
          "直连机场成本低但在晚高峰极易受到运营商出口拥堵影响；BGP 中转通过国内入口转发，性价比平衡；IEPL/IPLC 专线过境独立，适合对稳定性和低延迟有硬需求的场景。"
        ]
      },
      {
        id: "dim-3",
        heading: "维度三：协议与多端兼容性",
        paragraphs: [
          "确保服务商提供标准订阅并兼容 Clash Meta（Mihomo）、Shadowrocket 等主流开源软件，不要轻易安装来路不明、要求过多系统权限的闭源“专用客户端”。"
        ]
      },
      {
        id: "dim-4",
        heading: "维度四：核对隐藏限制（设备数、倍率与退款政策）",
        paragraphs: [
          "下单前务必查看服务条款中“在线设备/IP 限制数量”、“高倍率节点说明”以及“无退款规则”。例如部分机场标注不限设备但严禁公开分享，触发风控会直接封号。"
        ]
      }
    ],
    sources: ["Fastizi.blog 编辑部机场评估框架", "公开服务条款核对清单"],
    relatedLinks: [
      { label: "机场综合排行榜", path: "ranking/overall/index.html" },
      { label: "机场横向比较工具", path: "compare/index.html" },
      { label: "如何计算每 GB 成本", path: "blog/cost-per-gb-guide/index.html" }
    ],
    faq: [
      {
        q: "为什么不建议看网上的“跑分测速截图”买机场？",
        a: "测速结果强烈依赖测试者所在的城市、运营商、测试时段与是否使用专线宽带，单次截图极易失真甚至被精选美化，应以公开结构指标与本人月付实测为准。"
      }
    ]
  },
  {
    section: "blog",
    slug: "cost-per-gb-guide",
    title: "机场每GB单价怎么算？警惕流量倍率与年付陷阱 - Fastizi.blog",
    description: "深入拆解性价比机场的真实流量单价计算公式：月付折算、流量倍率折损与不限时套餐的正确对比方法。",
    h1: "如何正确计算性价比机场的每 GB 流量成本",
    categoryLabel: "选型指南",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "计算机场真实每 GB 成本的公式是：真实每 GB 单价 = 折算月付费用 ÷（月度标称流量 ÷ 常用节点流量倍率）。仅比较官网标出的“包月价格”或“总流量”很容易被高倍率节点和年付捆绑误导。",
    sections: [
      {
        id: "multiplier-trap",
        heading: "一、警惕“高流量低价 + 高倍率节点”",
        paragraphs: [
          "如果某套餐标称每月 500GB、价格 20 元，表面看似每 GB 仅 0.04 元；但如果其主力稳定专线全部设定为 2x 或 5x 倍率，那么实际可用专线流量分别只有 250GB 和 100GB，真实单价立刻翻倍甚至翻五倍。",
          "例如部分机场将特殊高速节点或冷门专线设定为 2x 或 5x 倍率，若误用来长期刷 4K 高码率视频，后台会按实际消费的数倍扣除套餐流量。"
        ]
      },
      {
        id: "cycle-compare",
        heading: "二、月付、年付、不限时不能混为一谈",
        paragraphs: [
          "年付套餐通常看起来折合月费便宜 20%–30%，但它将长达 12 个月的运营风险一次性转嫁给了消费者。",
          "而不限时按量流量包（例如飞V提供的 ¥29/200GB 不限时流量包）本质是买断长期备用的流量池，不能当作“月付 200GB”参与常规月费性价比排名。"
        ]
      }
    ],
    sources: ["Fastizi.blog 性价比核算规则说明", "各公开品牌套餐参数样本"],
    relatedLinks: [
      { label: "性价比机场排行榜", path: "ranking/value/index.html" },
      { label: "什么是流量倍率", path: "glossary/traffic-multiplier/index.html" },
      { label: "低预算机场推荐", path: "recommend/budget/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "vpn-vs-airport",
    title: "VPN机场与传统商业VPN有什么区别？怎么选更实用 - Fastizi.blog",
    description: "客观对比国内俗称的 VPN 机场（SS/Trojan/Reality 代理）与海外传统商业 VPN 在协议、连接率、客户端与隐私上的差异。",
    h1: "VPN 机场与传统商业 VPN 核心差异解析",
    categoryLabel: "概念与选型",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "在中文语境中，“VPN 机场”通常指基于 Shadowsocks、Trojan、VLESS 等轻量加密代理协议、配合分流规则使用的代理订阅服务；而海外传统商业 VPN（基于 WireGuard/OpenVPN）虽注重商业合规与隐私审计，但在特定高压网络环境下往往更易被特征识别并断连。",
    sections: [
      {
        id: "protocol-diff",
        heading: "一、底层协议与抗干扰设计不同",
        paragraphs: [
          "传统商业 VPN 设计初衷是构建跨国企业加密隧道或防止公共 Wi-Fi 窃听，其 WireGuard 与 OpenVPN 握手特征明显，在严格深度包检测（DPI）网络下很容易无法建立连接。",
          "机场广泛采用的 Trojan、VLESS Reality 及 IEPL 专线机制，或伪装成标准 HTTPS 流量，或走企业内网专线通道，因此跨境连通率通常更高。"
        ]
      },
      {
        id: "split-routing",
        heading: "二、分流体验与流量计费差异",
        paragraphs: [
          "传统 VPN 多数是全局隧道接管所有流量（往往不限流量但速度受直连瓶颈限制），访问国内网站时反而需要来回切换开关。",
          "机场配合 Clash 或 Shadowrocket 使用“规则分流（Rule）”，国内直连、海外自动走节点，兼顾国内网速与海外响应速度，但大多数机场按月度流量配额计费。"
        ]
      }
    ],
    sources: ["代理协议与传统 VPN 架构公开技术资料"],
    relatedLinks: [
      { label: "全平台客户端教程中心", path: "guides/index.html" },
      { label: "IEPL 与 IPLC 专线解析", path: "glossary/iepl-iplc/index.html" },
      { label: "新手入门机场推荐", path: "recommend/beginner/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "ai-unlock-guide",
    title: "使用ChatGPT与Claude总是提示拒绝访问？AI节点选择指南 - Fastizi.blog",
    description: "系统分析 ChatGPT、Claude 与 Gemini 风控原因，教你通过地区筛选、IP 纯净度与规则绑定稳定使用 AI 服务。",
    h1: "使用 AI 服务时为什么总被风控？节点挑选指南",
    categoryLabel: "场景指南 · AI",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "使用 ChatGPT、Claude 或 Gemini 遇到报错，通常由三大原因引起：一是误用了受地域限制的香港或俄罗斯节点；二是机场节点出口 IP 被大量共用导致触发 Cloudflare 拦截；三是开启了自动测速切换（url-test）导致同一账号在几分钟内横跨多个国家登录。",
    sections: [
      {
        id: "region-rule",
        heading: "一、确认地区白名单，避开香港直连",
        paragraphs: [
          "OpenAI 与 Anthropic 官方并未对香港地区开放服务。尽管部分机场通过“香港入口 + 海外落地解锁”的方式在后台做了中转，但一旦落地失效就会立即弹出不可用提示。最稳妥的方法是直接在客户端手动指定日本、新加坡或美国节点。"
        ]
      },
      {
        id: "sticky-node",
        heading: "二、不要对 AI 规则组使用频繁切换的自动测速",
        paragraphs: [
          "Clash 的 url-test 自动选择组会在节点延迟轻微波动时把你的请求从日本切到新加坡再切到美国。对 Claude 这类风控敏感的服务而言，短时间频繁变换国家出口极易直接封禁账号。",
          "正确做法是在分流规则中为 AI 域名单独建组，使用“手动选择（select）”固定绑定一到两个稳定节点。"
        ]
      }
    ],
    sources: ["OpenAI / Anthropic 公开地区支持列表", "Clash 分流规则配置指南"],
    relatedLinks: [
      { label: "AI 服务专用机场推荐", path: "recommend/ai/index.html" },
      { label: "原生 IP 与广播 IP 区别", path: "glossary/native-ip/index.html" },
      { label: "隐形人独立评测", path: "review/yinxingren/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "backup-strategy",
    title: "为什么老用户总是主备双机场？高可用梯子容灾策略说明 - Fastizi.blog",
    description: "解析跨境网络环境下的主备双机场搭配方案：如何用主力专线加低成本按量备用实现全年高可用连接。",
    h1: "为什么老用户习惯配置主备双机场？",
    categoryLabel: "进阶技巧",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "没有任何一家机场能做到全年 365 天 0 分钟波动。通过“1 个主力稳定专线机场 + 1 个不同技术架构的低成本备用机场/按量包”组合，可以在主力机场临时维护或上游受阻时 5 秒内无缝切换，避免关键工作或会议中断。",
    sections: [
      {
        id: "different-infra",
        heading: "一、主备机场尽量避免同质化架构",
        paragraphs: [
          "如果主力机场是 IEPL/IPLC 专线（如隐形人或闪跃 FlashLeap），备用机场最好选择不同架构或提供不限时流量包的服务（如飞V不限时按量包或微风网络 Breezenet 月付），防止同一路由故障同时影响两套订阅。"
        ]
      },
      {
        id: "cost-control",
        heading: "二、控制备用成本的实用做法",
        paragraphs: [
          "备用订阅不必购买高价大流量月付套餐，可以选择按量不限时流量包或低价轻量年包，平时仅保留在客户端列表中定期更新订阅，需要时再手动切换。"
        ]
      }
    ],
    sources: ["高可用网络冗余设计原则", "社区主流主备方案经验总结"],
    relatedLinks: [
      { label: "稳定优先型机场推荐", path: "recommend/stable/index.html" },
      { label: "飞V独立评测（含不限时方案）", path: "review/feiv/index.html" },
      { label: "机场横向比较工具", path: "compare/index.html" }
    ]
  },

  // ================= GLOSSARY (5) =================
  {
    section: "glossary",
    slug: "iepl-iplc",
    title: "IEPL与IPLC专线节点是什么？VPN节点线路原理详解 - Fastizi.blog",
    description: "通俗解释机场参数中常见的 IEPL、IPLC 国际专线与普通公网中转、直连线路之间的原理差异与成本区别。",
    h1: "IEPL 与 IPLC 专线：机场节点底层线路解析",
    categoryLabel: "知识百科 · 线路",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "IPLC（国际私用出租线路）与 IEPL（国际以太网专线）是运营商向企业提供的跨境点对点内网传输通道。在机场架构中，使用这类专线意味着跨境一段不经过公共互联网拥堵网关，因此延迟更稳、抗封锁能力显著强于公网直连，但带宽采购成本也明显更高。",
    sections: [
      {
        id: "iplc-vs-iepl",
        heading: "IPLC 与 IEPL 的基本概念差异",
        paragraphs: [
          "从电信工程角度看，IPLC 传统上指基于 TDM 的专线电路，而 IEPL 是基于以太网分组交换的升级专线形态。但在消费级代理机场宣传语境下，两者通常都泛指“国内入口 -> 企业内网跨境传输 -> 境外落地出口”的专线架构。"
        ]
      },
      {
        id: "real-vs-fake",
        heading: "如何理性看待商家宣传的“全线 IEPL”",
        paragraphs: [
          "真正的跨境专线按 Mbps 计费价格昂贵，单月仅几十 GB 带宽成本就远高于普通 VPS。如果遇到每月只需几元却宣称“无限流量全线 IEPL 专线”的商家，通常存在夸大宣传或极限超售的嫌疑。"
        ]
      }
    ],
    sources: ["电信国际专线（IPLC/IEPL）公开基础定义"],
    relatedLinks: [
      { label: "高端 IEPL 专线机场推荐", path: "recommend/premium/index.html" },
      { label: "CN2 GIA 与 AS9929 线路百科", path: "glossary/cn2-gia/index.html" },
      { label: "稳定优先型机场推荐", path: "recommend/stable/index.html" }
    ]
  },
  {
    section: "glossary",
    slug: "cn2-gia",
    title: "CN2 GIA与AS9929是什么意思？直连优化线路科普 - Fastizi.blog",
    description: "解析中国电信 CN2 GIA、中国联通 AS9929 以及中国移动 CMI 等常见跨境优化线路的特点与适用人群。",
    h1: "CN2 GIA 与 AS9929：三大运营商优化线路百科",
    categoryLabel: "知识百科 · 线路",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "CN2 GIA（电信精品网）、AS9929（联通精品网）和 CMI（移动国际优化方向）指的是经过三大运营商优先级更高的骨干网络路由。在不使用中转服务器的情况下，优化直连线路可以大幅改善晚高峰普通公网（如 163 骨干网）丢包卡顿的问题。",
    sections: [
      {
        id: "cn2-details",
        heading: "一、电信 CN2 GT 与 CN2 GIA 的区别",
        paragraphs: [
          "CN2 分为普通版 GT（Global Transit）和高端版 GIA（Global Internet Access）。其中 GIA 在国内与国际段均走独立的 59.43 路由节点，负载更轻、晚高峰丢包率显著更低，常用于跨境直连优化方案。"
        ]
      },
      {
        id: "isp-match",
        heading: "二、不同宽带用户如何对号入座",
        paragraphs: [
          "电信宽带用户最看重 CN2 GIA 或国内 BGP 中转；联通宽带直连 AS9929（如伦敦联通优化线路）和日本软银往往性价比极高；移动宽带国际出口带宽特征不同，在新加坡与香港 CMI 方向常常具备天然低延迟优势。"
        ]
      }
    ],
    sources: ["AS 号段与运营商骨干路由公开技术资料"],
    relatedLinks: [
      { label: "微风网络 Breezenet 资料档案", path: "airport/breezenet/index.html" },
      { label: "IEPL 与 IPLC 专线百科", path: "glossary/iepl-iplc/index.html" },
      { label: "机场综合排行榜", path: "ranking/overall/index.html" }
    ]
  },
  {
    section: "glossary",
    slug: "protocols",
    title: "SS、Trojan、VLESS Reality与Hysteria 2协议有什么区别 - Fastizi.blog",
    description: "对比 Shadowsocks、Trojan、VLESS+Reality 和 Hysteria 2 四大主流机场代理协议的加密原理、伪装特性与客户端支持。",
    h1: "主流代理协议解析：Shadowsocks、Trojan、Reality 与 Hysteria 2",
    categoryLabel: "知识百科 · 协议",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "如果在 IEPL/IPLC 专线上使用，Shadowsocks (SS) 因开销低、延迟小依然是各大老牌专线机场的主力；而在公网直连环境下，基于 TLS 伪装的 Trojan、VLESS + Reality 以及基于 QUIC 拥塞控制的 Hysteria 2 具有更强的抗封锁与高丢包环境提速能力。",
    sections: [
      {
        id: "protocol-table",
        heading: "主流协议核心特点对比",
        paragraphs: [
          "Shadowsocks (SS)：轻量化加密代理，专线场景下性能极佳；但在公网直连场景若无额外混淆，早期版本较易被特征识别。",
          "Trojan：模拟标准 HTTPS (TLS 443) 流量特征，兼容几乎所有现代客户端（如飞V、萤火虫、跨界、灵动云均支持该协议）。",
          "VLESS + Reality：Xray 内核引入的去指纹伪装技术，无需自备域名证书即可借用高信誉目标站 TLS 特征，适合公网直连。",
          "Hysteria 2：基于 UDP/QUIC 协议并自带激进拥塞控制算法，适合高延迟高丢包宽带直连提速，但部分地区运营商对 UDP 存在 QoS 限速。"
        ]
      }
    ],
    sources: ["Xray-core / Mihomo / Hysteria 官方开源技术文档"],
    relatedLinks: [
      { label: "Windows Clash Verge Rev 教程", path: "guides/windows/index.html" },
      { label: "Android Clash Meta 教程", path: "guides/android/index.html" },
      { label: "微风网络 Breezenet 独立评测", path: "review/breezenet/index.html" }
    ]
  },
  {
    section: "glossary",
    slug: "traffic-multiplier",
    title: "机场流量倍率是什么意思？1x与2x倍率扣费逻辑 - Fastizi.blog",
    description: "详解机场节点标注的 0.5x、1x、2x、10x 流量倍率计费规则，以及常见的金融/BT/政治审计规则常识。",
    h1: "机场流量倍率与流媒体审计规则说明",
    categoryLabel: "知识百科 · 计费",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "流量倍率决定了使用某个节点时后台扣除套餐流量的比例。比如在 2x 倍率节点下观看一个 1GB 的视频，面板后台会扣除你 2GB 的套餐流量；而在 0.5x 倍率节点下则只扣除 0.5GB。倍率通常是为了平衡昂贵专线与冷门节点成本。",
    sections: [
      {
        id: "audit-rules",
        heading: "什么是机场“审计规则”？",
        paragraphs: [
          "为了避免上游机房因版权投诉（DMCA）、垃圾邮件发送或高危安全扫描而被连带封停，几乎所有正规机场都会在节点服务端配置审计屏蔽规则。",
          "常见被屏蔽的行为包括：BT/PT 磁力下载、邮件 SMTP 25 端口、内网扫描攻击，以及部分涉及法律合规限制的高风险站点。日常正常网页浏览与合法软件开发一般不会受影响。"
        ]
      }
    ],
    sources: ["主流机场面板（Xboard / V2Board）公开倍率计费逻辑"],
    relatedLinks: [
      { label: "如何计算每 GB 流量成本", path: "blog/cost-per-gb-guide/index.html" },
      { label: "性价比机场排行榜", path: "ranking/value/index.html" },
      { label: "订阅导入与排障指南", path: "guides/subscription-import/index.html" }
    ]
  },
  {
    section: "glossary",
    slug: "native-ip",
    title: "原生IP、广播IP与家宽节点有什么区别？ - Fastizi.blog",
    description: "科普机场节点说明中常见的原生 IP、广播 IP、机房商宽与住宅家宽 IP 差异，理解它们对流媒体和 AI 解锁的意义。",
    h1: "原生 IP、广播 IP 与家宽节点基础科普",
    categoryLabel: "知识百科 · IP 质量",
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    directAnswer:
      "原生 IP 指 IP 注册归属地与服务器实际物理机房位置一致的 IP；广播 IP 则是服务商将他国 IP 段通过 BGP 路由广播到本地机房使用。对需要解锁当地流媒体、跨境电商账号或使用高敏感度 AI 服务来说，原生 IP 或住宅家宽 IP 的通过率通常远高于普通机房广播 IP。",
    sections: [
      {
        id: "ip-types",
        heading: "三类常见出口 IP 对比",
        paragraphs: [
          "机房原生 IP：注册地与物理机房一致，但 ASN 类型仍属于数据中心（IDC），适合常规流媒体解锁。",
          "广播 IP：IP 数据库查询可能在某国，但地理测距与风控数据库可能将其识别为跨区异常，部分地区流媒体或银行风控系统会拒绝服务。",
          "住宅/家宽 IP（ISP）：由当地居民宽带运营商分配的 IP，风控信誉最高，常用于跨境社媒运营或严格平台注册，但带宽通常较小且价格昂贵。"
        ]
      }
    ],
    sources: ["BGP IP 广播机制与 ASN 分类基础资料"],
    relatedLinks: [
      { label: "AI 服务专用机场推荐", path: "recommend/ai/index.html" },
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" },
      { label: "隐形人独立评测", path: "review/yinxingren/index.html" }
    ]
  }
];

export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  ...CORE_EDITORIAL_ARTICLES,
  ...EXTRA_GUIDES,
  ...BLOG_CLUSTERS_A,
  ...BLOG_CLUSTERS_B
];
