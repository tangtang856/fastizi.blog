import type { EditorialArticle } from "./editorial";

const TODAY = "2026-12-04";

export const BLOG_CLUSTERS_B: EditorialArticle[] = [
  // ================= CLUSTER E: 协议、线路与底层架构 (13) =================
  {
    section: "blog",
    slug: "shadowsocks-aead-2022",
    title: "为什么老牌 IEPL 专线机场至今依然保留 Shadowsocks 协议？ - Fastizi.blog",
    description: "解释 Shadowsocks AEAD / 2022 在专线环境下的低 CPU 开销、极低握手延迟与全客户端兼容性优势。",
    h1: "都有新协议了，为什么专线机场还在主力用 Shadowsocks？",
    categoryLabel: "技术原理 · 协议",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在公网直连环境下，早期 Shadowsocks 因缺乏标准 TLS 握手伪装较易被特征识别；但在 IEPL/IPLC 内网专线或 BGP 加密隧道内部，跨境过境本身不经过公共防火墙检测，此时 Shadowsocks 极轻量的加解密开销、免 TLS 多次往返握手反而能带来更低首包延迟与更高手机续航。",
    sections: [
      { id: "ss-overhead", heading: "一、零额外 TLS 握手的延迟优势", paragraphs: ["Trojan 等 TLS 类协议每次建立新连接都需要完整的 TLS 握手过程；而走内网专线转发的 Shadowsocks 几乎做到了零额外封装冗余。"] },
      { id: "ss-2022", heading: "二、现代 SS-2022 安全性升级", paragraphs: ["新一代 Shadowsocks-2022 引入了更严格的加密规范与时间戳防重放机制，在隐形人、闪跃、无忧、灵猫、跨界与微风网络等服务中均作为核心兼容协议保留。"] }
    ],
    sources: ["SIP022 Shadowsocks 2022 规范", "主流代理协议解析"],
    relatedLinks: [
      { label: "主流协议对比百科", path: "glossary/protocols/index.html" },
      { label: "IEPL 与 IPLC 专线百科", path: "glossary/iepl-iplc/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "trojan-tls-handshake",
    title: "Trojan 协议为什么抗干扰且省心？TLS 443 伪装原理浅析 - Fastizi.blog",
    description: "通俗讲解 Trojan 如何模仿标准 HTTPS 网站流量绕过深度包检测，以及客户端证书校验注意事项。",
    h1: "Trojan 协议工作原理解析：为什么它能像普通网页一样传输？",
    categoryLabel: "技术原理 · 协议",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Trojan 的核心思路是不发明怪异的自定义加密特征，而是让所有流量完全运行在标准 TLS 1.3（443 端口）之内；一旦遇到未授权的探测请求，服务端直接当作普通 Nginx 网站返回正常网页，令审查设备难以与正常 HTTPS 访问区分。",
    sections: [
      { id: "trojan-compat", heading: "一、极佳的客户端与企业网络兼容度", paragraphs: ["在校园网和办公防火墙环境中，Trojan 走标准 443 端口往往比随机端口协议更稳定。目前飞V、萤火虫、跨界、浪网、灵动云、全球云等建档品牌均支持 Trojan。"] },
      { id: "trojan-sni", heading: "二、客户端 skip-cert-verify 提醒", paragraphs: ["正常正规配置应当验证服务端真实 TLS 证书；除非特殊调试，否则不建议盲目在自己编写的规则里开启跳过证书验证。"] }
    ],
    sources: ["Trojan Protocol 开源设计文档"],
    relatedLinks: [
      { label: "公司防火墙 443 端口适配", path: "blog/company-firewall-443/index.html" },
      { label: "跨界独立评测", path: "review/kuajiecloud/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "vless-reality-explained",
    title: "VLESS 与 Reality 技术解析：无需自备证书的下一代伪装协议 - Fastizi.blog",
    description: "深入浅出介绍 Xray 推出的 VLESS + Reality 如何消除 TLS 指纹与自建域名特征，提升公网抗封锁能力。",
    h1: "VLESS 与 Reality 是什么？下一代抗封锁代理技术解读",
    categoryLabel: "技术原理 · 协议",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "VLESS 去掉了早期 VMess 冗余的自带加密封装，专注于轻量高速传输；而 Reality 进一步突破了传统伪装需要自购域名与证书的局限，允许节点在握手阶段动态借用高信誉大型站点的真实 TLS 证书特征，大幅降低了被动与主动探测暴露的概率。",
    sections: [
      { id: "vless-clients", heading: "一、支持 VLESS 的常见客户端", paragraphs: ["使用 VLESS 协议需要选用现代内核客户端（如 Clash Verge Rev 内置 Mihomo、v2rayN、Shadowrocket、Stash 或 NekoBox）；停止更新的老版 Clash for Windows 原版并不支持 VLESS Reality。"] },
      { id: "vless-brands", heading: "二、支持 VLESS 的建档品牌参考", paragraphs: ["微风网络 Breezenet、暮光网络、萤火虫（Firefly）、浪网 WaveNet 与全球云等均在公开参数中标注支持 VLESS 协议。"] }
    ],
    sources: ["Project X Xray-core Reality 技术白皮书"],
    relatedLinks: [
      { label: "支持 VLESS 的机场盘点", path: "blog/vless-protocol-airports/index.html" },
      { label: "Windows v2rayN 教程", path: "guides/v2rayn-setup/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "hysteria2-quic-tuning",
    title: "Hysteria 2 协议凭什么在弱网环境下能跑满宽带？QUIC 拥塞控制科普 - Fastizi.blog",
    description: "解析 Hysteria 2 基于 QUIC 的暴力抗丢包机制与适用场景，同时提醒关注客户端带宽上限设置。",
    h1: "Hysteria 2 为什么能跑出超高带宽？QUIC 传输机制与注意事项",
    categoryLabel: "技术原理 · 协议",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "传统 TCP 在跨境丢包率达到 3% 时吞吐就会断崖下跌；而 Hysteria 2 基于 UDP/QUIC 改写了拥塞控制算法（Brutal），能在一定丢包率下强行按设定带宽发送数据包，因此在高延迟直连宽带上提速明显。但若本地运营商限速 UDP，则需要切回 TCP 协议。",
    sections: [
      { id: "hy2-bw", heading: "一、客户端 up/down 参数别乱填", paragraphs: ["在自行配置 Hysteria 2 时，如果本地宽带只有 100Mbps 却把客户端上行参数填成 1000Mbps，反而会导致大量无效重传触发运营商限速。"] },
      { id: "hy2-support", heading: "二、现代客户端支持情况", paragraphs: ["隐形人已明确支持 Hysteria 2，推荐配合 Clash Verge Rev（Mihomo）、NekoBox、Shadowrocket 或 Sing-box 使用。"] }
    ],
    sources: ["Hysteria 2 官方协议文档"],
    relatedLinks: [
      { label: "UDP QoS 限速排查", path: "blog/mtu-udp-qos-throttling/index.html" },
      { label: "隐形人独立评测", path: "review/yinxingren/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "tuic-v5-overview",
    title: "TUIC v5 协议是什么？与 Hysteria 2 同为 QUIC 协议有何区别 - Fastizi.blog",
    description: "对比 TUIC v5 与 Hysteria 2 在多路复用、0-RTT 握手与标准 BBR 拥塞控制上的设计差异。",
    h1: "TUIC v5 与 Hysteria 2 有何不同？两大新兴 QUIC 协议对比",
    categoryLabel: "技术原理 · 协议",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "TUIC 与 Hysteria 2 均建立在 UDP/QUIC 之上，核心区别在于拥塞控制哲学：Hysteria 2 主打高丢包弱网暴力发包保速率，而 TUIC v5 默认使用相对温和标准的 BBR 拥塞控制并专注于 0-RTT 极速握手与多流并发复用，在本来丢包不高但需要频繁并发请求小资源的场景下表现很顺滑。",
    sections: [
      { id: "quic-compat", heading: "一、对客户端内核的要求一致", paragraphs: ["两者均需 Mihomo (Clash Meta) 或 Sing-box 内核才能正常加载。"] },
      { id: "udp-caveat", heading: "二、共同局限：依赖本地 UDP 畅通", paragraphs: ["如果所处校园网或办公网络完全封杀外网 UDP，所有 QUIC 类协议都无法连通，此时需备选 Trojan 或 VLESS TCP 节点。"] }
    ],
    sources: ["TUIC v5 开源协议说明"],
    relatedLinks: [
      { label: "Hysteria 2 协议解析", path: "blog/hysteria2-quic-tuning/index.html" },
      { label: "Sing-box Windows 教程", path: "guides/sing-box-windows/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "vmess-timestamp-sync",
    title: "V2Ray (VMess) 节点延迟绿灯却打不开网页？90% 是系统时间没同步 - Fastizi.blog",
    description: "解释 VMess 协议强制校验客户端与服务器 UTC 时间差不超过 90 秒的原理与一键校准方法。",
    h1: "节点测速有延迟却完全无法上网？检查电脑手机系统时间误差",
    categoryLabel: "技术排查 · 协议",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "VMess 协议为了防止重放攻击，要求客户端和服务端 UTC 时间偏差不能超过 90 秒。由于 Ping/TCPing 测试只测端口连通性不校验时间戳，所以会出现“测速一片绿但网页打不开”的怪象。将 Windows/Mac/手机开启自动网络同步时间即可瞬间解决。",
    sections: [
      { id: "win-time", heading: "一、Windows 双系统用户最容易中招", paragraphs: ["Mac/Linux 与 Windows 双系统切换时常导致主板硬件时钟差 8 小时，进入 Windows“时间和语言 -> 立即同步”即可校准。"] },
      { id: "modern-sub", heading: "二、新一代协议已取消严格时间绑定", paragraphs: ["Shadowsocks-2022 或 TLS 类协议通常不再完全因几分钟系统时间差彻底拒连，但保持时间准确依然是 HTTPS 证书验证的前提。"] }
    ],
    sources: ["V2Ray VMess 协议规范"],
    relatedLinks: [
      { label: "订阅导入报错排查", path: "guides/subscription-import/index.html" },
      { label: "v2rayN 安装教程", path: "guides/v2rayn-setup/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "iepl-vs-iplc-deep-dive",
    title: "IEPL 与 IPLC 在实际用机场时有多大区别？别被术语绕晕 - Fastizi.blog",
    description: "深入对比运营商二层/三层国际专线架构在消费级机场中的应用实况，帮用户理性看待专线命名。",
    h1: "IEPL 和 IPLC 到底选哪个？普通用户选专线机场的务实视角",
    categoryLabel: "技术原理 · 线路",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在电信企业级业务里，IPLC 偏传统电路租用，IEPL 则是基于以太网的升级国际专线；但在消费级代理市场，两者几乎都代表“国内入口机房走运营商内网专线直通境外机房，跨境不过公网拥堵网关”。普通用户只需关心它是不是真实专线及晚高峰稳定度，不必纠结字面谁更高级。",
    sections: [
      { id: "same-goal", heading: "一、共同解决的核心痛点", paragraphs: ["只要跨境段真正走内网专线（如微风网络、隐形人、闪跃、无忧、灵猫等），都能大幅削弱公网国际出口晚高峰波动与协议特征识别风险。"] },
      { id: "verify-cost", heading: "二、用价格与并发策略交叉验证", paragraphs: ["真正高品质纯专线通常会限制在线设备数（如 4–8 台）且月费很少出现极低不合理年付。"] }
    ],
    sources: ["IEPL / IPLC 专线百科"],
    relatedLinks: [
      { label: "IEPL 与 IPLC 百科词条", path: "glossary/iepl-iplc/index.html" },
      { label: "高端专线机场推荐", path: "recommend/premium/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "bgp-anycast-entry",
    title: "什么是多线 BGP 入口？为什么能同时兼顾电信、联通和移动 - Fastizi.blog",
    description: "解释中转与专线机场前端常见的多线 BGP 机房原理，以及它如何避免单线宽带跨网绕路。",
    h1: "多线 BGP 入口是什么意思？为什么能解决三网跨网卡顿？",
    categoryLabel: "技术原理 · 线路",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "早年单线中转机房如果只接了中国电信线路，联通和移动用户连上去就要跨运营商绕远路。而多线 BGP（边界网关协议）入口机房同时接入电信、联通、移动三条主流线路并动态宣布最优路由，让全国三大宽带用户都能就近高速连上机场入口。",
    sections: [
      { id: "bgp-benefit", heading: "一、对混合宽带家庭尤为重要", paragraphs: ["如果家里用电信宽带、手机用移动 5G，选择具备多线 BGP 入口或双线冗余调度的中转/专线机场，切换网络时无需频繁更换不同线路组。"] },
      { id: "bgp-limits", heading: "二、入口好还要看后半段跨境质量", paragraphs: ["BGP 解决的是“你家到国内入口”这一段；后半段过境依然依赖普通隧道还是 IEPL 专线决定了最终晚高峰抗压上限。"] }
    ],
    sources: ["BGP 多线机房互联原理"],
    relatedLinks: [
      { label: "电信宽带用户选型", path: "blog/china-telecom-routing/index.html" },
      { label: "全球云独立评测", path: "review/quanqiuyun/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "datacenter-vs-isp-ip",
    title: "为什么双 ISP 住宅 IP 比普通机房 IP 更难被 AI 和流媒体封禁？ - Fastizi.blog",
    description: "解析 ASN 数据库如何区分普通 IDC 机房 IP 与住宅/双 ISP 运营商 IP，理解机场落地解锁质量差异。",
    h1: "双 ISP 与原生住宅落地 IP 是什么？为什么对解锁如此重要",
    categoryLabel: "技术原理 · IP",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Netflix、TikTok 与 ChatGPT 后台都接入了第三方 IP 画像库，只要查到你的出口 IP 属于 AWS、DigitalOcean 或常见服务器机房（Hosting/IDC ASN），就会立刻限流或弹验证码；而归属当地居民宽带或商宽运营商（ISP ASN）的“双 ISP”落地 IP 看起来就像正常家庭上网用户，解锁与风控通过率极高。",
    sections: [
      { id: "dual-isp", heading: "一、“双 ISP”指的是什么", paragraphs: ["通常指 IP 在主流数据库（如 IPinfo、MaxMind）中路由广播与注册属性均显示为当地 ISP 家庭宽带/商业宽带运营商，而非单纯的数据中心托管段。"] },
      { id: "cost-tradeoff", heading: "二、为什么双 ISP 节点通常流量不能乱刷", paragraphs: ["原生家宽 IP 资源稀缺且带宽昂贵，机场通常会将其作为后端落地出口，前端仍走专线引入，同时禁止恶意滥用。"] }
    ],
    sources: ["IP ASN 类型分类规范", "原生 IP 百科"],
    relatedLinks: [
      { label: "原生 IP 与家宽节点百科", path: "glossary/native-ip/index.html" },
      { label: "ChatGPT 节点防风控", path: "blog/ai-unlock-guide/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "residential-ip-use-cases",
    title: "普通人看剧用 AI 需要专门高价买独享静态住宅 IP 吗？实话实说 - Fastizi.blog",
    description: "帮普通用户区分“日常机场共享原生节点”与“跨境电商独享静态家宽”的适用边界，避免花冤枉钱。",
    h1: "日常查资料和用 ChatGPT，有必要花高价买独享静态住宅 IP 吗？",
    categoryLabel: "技术原理 · 选型",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "完全没必要。独享静态住宅 IP 单条月费往往在 50–150 元以上且带宽通常只有几十 Mbps，它是给 Amazon 店铺、TikTok 直播或高风控金融号防关联使用的。普通人日常查文献、看 4K 视频与用 AI 工具，选用带良好解锁落地的常规机场（8–30 元档）性价比高出数倍。",
    sections: [
      { id: "who-needs", heading: "一、谁才真正需要独享静态住宅 IP", paragraphs: ["多店铺跨境卖家、严禁共用 IP 历史的海外社媒代运营、远程美区收款高价值主号维护人员。"] },
      { id: "who-doesnt", heading: "二、95% 普通用户的最佳方案", paragraphs: ["使用具备手动固定地区节点的专线机场（如微风网络、隐形人、暮光网络、闪跃等）即可满足日常几乎所有需求。"] }
    ],
    sources: ["跨境代理场景成本对比"],
    relatedLinks: [
      { label: "多账号隔离配置方法", path: "blog/ai-multi-account-isolation/index.html" },
      { label: "机场性价比排行榜", path: "ranking/value/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "cdn-relay-vs-direct",
    title: "Cloudflare CDN 套壳中转与直接国内入口中转差在哪里？ - Fastizi.blog",
    description: "对比自建 Cloudflare Workers/CDN 节点与商业机场国内中转入口在速度与丢包上的本质区别。",
    h1: "为什么自己套 Cloudflare CDN 搭建免费节点晚上依然慢？对比中转机场",
    categoryLabel: "技术原理 · 线路",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "不少教程教人自建节点套一层 Cloudflare CDN 救活被墙 IP，但由于 Cloudflare 免费节点并没有针对中国大陆三网做优化直连，国内访问 CDN 边缘节点本身在晚高峰丢包就高达 10%–20%，因此仅适合作为应急兜底，远远比不上国内多线入口中转或专线机场的速度。",
    sections: [
      { id: "cf-bottleneck", heading: "一、免费 CDN 的瓶颈在第一跳", paragraphs: ["免费版 Anycast IP 会把大陆流量分配到美国西海岸或欧洲绕行，物理绕路加上公网拥堵导致 4K 几乎不可用。"] },
      { id: "airport-value", heading: "二、几元钱入门机场比自建更省心", paragraphs: ["自己租 VPS 加维护域名被墙成本往往每月二三十元以上，远不如直接使用现成优化机场（如飞V ¥4.9/月、微风网络 ¥8/月）省时省钱。"] }
    ],
    sources: ["Cloudflare 免费网络路由特征分析"],
    relatedLinks: [
      { label: "低预算机场排行榜", path: "ranking/budget/index.html" },
      { label: "飞V独立评测", path: "review/feiv/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "websocket-tls-fallback",
    title: "什么是 WebSocket + TLS（WS+TLS）与回落（Fallback）机制？ - Fastizi.blog",
    description: "科普代理协议中常见的 WebSocket 传输层与服务端回落伪装技术，了解老牌稳健架构如何工作。",
    h1: "代理节点参数里的 WS + TLS 是什么意思？稳定伪装机制科普",
    categoryLabel: "技术原理 · 协议",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "WebSocket + TLS（简称 WS+TLS）指代理数据封装在标准浏览器 WebSocket 长连接与 HTTPS TLS 加密隧道之中，外观与实时网页聊天或行情推送页面完全一致；配合服务端 Fallback（回落）机制，未经认证的探测包会被直接转给真实静态网站页面应对审查。",
    sections: [
      { id: "ws-pros", heading: "一、为什么它曾长期流行", paragraphs: ["兼容性极好，能穿越各种严苛的企业 HTTP 代理和反向代理网关（Nginx/Caddy）。"] },
      { id: "ws-mux", heading: "二、现代架构的演进", paragraphs: ["如今纯公网场景正逐步向 VLESS Reality 与 Hysteria 2 演进，以减少额外嵌套延迟并提升高丢包吞吐能力。"] }
    ],
    sources: ["WebSocket RFC 6455 与 Xray Fallback 文档"],
    relatedLinks: [
      { label: "VLESS Reality 技术解析", path: "blog/vless-reality-explained/index.html" },
      { label: "Trojan TLS 原理", path: "blog/trojan-tls-handshake/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "multi-hop-relay-latency",
    title: "机场中转服务器“多跳落地”会让延迟翻倍吗？延迟计算科普 - Fastizi.blog",
    description: "用实际路由跳数解析为什么国内中转加境外落地反而比直连更快、更稳。",
    h1: "中转机场明明多经过了一台服务器，为什么打开网页反而更快？",
    categoryLabel: "技术原理 · 线路",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "虽然中转架构物理上多走了一个国内入口服务器，但“你家 -> 国内入口（10ms，0 丢包） + 国内专线 -> 海外落地（15ms，0 丢包）”总延迟仅 25ms 且一次握手成功；而普通公网直连即使理论直线距离短，遇到 15% 丢包反复 TCP 重传时，网页打开耗时反而会飙升到数秒。",
    sections: [
      { id: "retransmit-cost", heading: "一、丢包重传对体感速度的毁灭性影响", paragraphs: ["建立一次 HTTPS 连接需要多次往返。只要有 5%–10% 随机丢包，每次重传等待就是数百毫秒起步，这才是直连慢的根本原因。"] },
      { id: "relay-unlock", heading: "二、中转 + 原生落地实现双赢", paragraphs: ["入口负责提供稳定快速带宽，海外落地机负责提供干净本地 IP 解锁，两者职责分离是目前主流高端机场的标准设计。"] }
    ],
    sources: ["TCP 拥塞与 RTO 重传机制科普"],
    relatedLinks: [
      { label: "IEPL 与 IPLC 专线百科", path: "glossary/iepl-iplc/index.html" },
      { label: "BGP 多线入口原理", path: "blog/bgp-anycast-entry/index.html" }
    ]
  },

  // ================= CLUSTER F: 客户端规则、分流与安全隐私 (13) =================
  {
    section: "blog",
    slug: "clash-rule-vs-global",
    title: "Clash 的 Rule（规则）、Global（全局）与 Direct（直连）怎么选？ - Fastizi.blog",
    description: "清晰解释客户端三大核心运行模式的区别，指出新手误开 Global 全局模式带来的弊端。",
    h1: "新手必懂：代理客户端 Rule 规则、Global 全局与 Direct 直连区别",
    categoryLabel: "客户端与规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "99% 的日常时间请务必选择 **Rule（规则分流）** 模式：国内网站自动直连不耗流量且极快，海外网站自动走节点。**Global（全局）** 会把微信、淘宝、百度全绕道海外走一圈再回来，不仅国内极慢还白白浪费机场流量；只有极少数怀疑分流规则漏判某个冷门海外域名时，才临时用 Global 排查测试。",
    sections: [
      { id: "mode-3", heading: "一、三种模式适用场景一句话总结", paragraphs: ["Rule（规则）：日常主力默认；Global（全局）：仅用于临时排障或强制全部走单节点；Direct（直连）：相当于临时关闭代理但保留 DNS 分流。"] },
      { id: "global-group", heading: "二、注意 Global 模式下需检查选中的节点", paragraphs: ["切换 Global 后客户端会使用名为 `GLOBAL` 的总组，若里面选成了直连（DIRECT）则等于没开代理。"] }
    ],
    sources: ["Clash / Mihomo 路由模式文档"],
    relatedLinks: [
      { label: "Windows Clash 基础教程", path: "guides/windows/index.html" },
      { label: "Android 分应用代理教程", path: "guides/android-per-app-proxy/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "geosite-geoip-updates",
    title: "用了半年梯子后部分新上线国内站点突然变慢？记得更新 GeoIP/Geosite 库 - Fastizi.blog",
    description: "说明客户端内置地理位置数据库过时带来的分流误判问题，教你设置定期自动更新 Geo 数据库。",
    h1: "为什么半年没更新规则，有些国内新网站也开始跑代理流量了？",
    categoryLabel: "客户端与规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "代理客户端判断一个网站是国内还是海外，依赖定期更新的 `GeoIP`（IP 段库）与 `Geosite`（域名库）。新注册的国内云服务 IP 或新域名若不在旧库中，就会落入兜底规则（MATCH）走了海外代理。在客户端开启每周自动更新 Geo 数据可避免误分流。",
    sections: [
      { id: "update-geo", heading: "一、在 Clash Verge Rev 一键更新 Geo 数据", paragraphs: ["进入 Clash Verge Rev“设置 -> Clash 设置”，找到 GeoIP / Geosite 更新按钮手动点击一次，或启用定时更新规则资源。"] },
      { id: "sub-update", heading: "二、同时保持机场订阅定期同步", paragraphs: ["机场维护的新规则规则集通常也随订阅下发，建议设置每 24 小时自动拉取一次订阅更新。"] }
    ],
    sources: ["Mihomo GeoData 自动更新配置说明"],
    relatedLinks: [
      { label: "macOS 规则与自启优化", path: "guides/clash-verge-macos-rule/index.html" },
      { label: "国内银行 App 直连配置", path: "blog/domestic-bank-direct-rules/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "fake-ip-vs-redir-host",
    title: "DNS 设置选 Fake-IP 还是 Redir-Host？彻底讲清两者原理与利弊 - Fastizi.blog",
    description: "深入浅出对比 Clash 与 OpenClash 中两大 DNS 处理模式在响应速度、内网穿透和游戏兼容性上的区别。",
    h1: "Fake-IP 和 Redir-Host 怎么选？原理差异与常见兼容问题",
    categoryLabel: "客户端与规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Fake-IP 模式在你查询域名时立刻返回一个虚构的 `198.18.x.x` 内网保留 IP 给系统，随后客户端再把原始域名直接交由远程节点解析，从而做到极快网页响应且 0 DNS 泄露；Redir-Host 则在本地真实解析后再按 IP 转发，对某些需要真实 IP 的老式软件或 NAS 内网穿透更友好，但略慢一拍。",
    sections: [
      { id: "fakeip-pros", heading: "一、普通浏览与手机首选 Fake-IP", paragraphs: ["大幅减少本地等待远程 DNS 返回的时间，解决绝大多数跨国解析污染问题，是 Clash Verge Rev 与 OpenClash 默认推荐方案。"] },
      { id: "fakeip-fix", heading: "二、遇到少数内网服务或游戏冲突怎么办", paragraphs: ["当某些公司 VPN 客户端或局域网 NAS 域名被错误分配成 `198.18.x.x` 时，只需将该域名写入 `fake-ip-filter` 跳过列表即可完美兼得速度与兼容。"] }
    ],
    sources: ["Mihomo Fake-IP 机制文档", "RFC 2544 198.18.0.0/15 保留网段"],
    relatedLinks: [
      { label: "OpenClash 基础配置教程", path: "guides/openwrt-openclash/index.html" },
      { label: "DNS 污染科普", path: "blog/dns-pollution-fake-ip/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "domestic-bank-direct-rules",
    title: "开着梯子打开网银、12306 或政务 App 报错？强制直连规则写法 - Fastizi.blog",
    description: "解决银行、税务、社保与票务网站检测到境外代理环境拒绝服务的困扰，提供稳定强制直连配置方法。",
    h1: "开梯子进不去网银或 12306？把国内高风控域名强制直连教程",
    categoryLabel: "客户端与规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "国内各大银行、证券交易、12306 与税务政务系统对非大陆 IP 或代理环境风控极严。虽然常规规则通常已直连它们，但若因规则库更新滞后或域名漏判导致报错，可把相关后缀作为 `DIRECT` 规则置于配置文件最顶部，或在安卓端直接用分应用代理将其移出列表。",
    sections: [
      { id: "bank-top", heading: "一、最快速的临时与永久方案", paragraphs: ["手机端（Android）直接在分应用代理里把银行/政务 App 全部设为绕过；桌面端可在自定义覆写规则最前方增加 `DOMAIN-SUFFIX,12306.cn,DIRECT` 等条目。"] },
      { id: "dns-bank", heading: "二、确认本地 DNS 解析未跑偏", paragraphs: ["确保这些国内域名由国内阿里/腾讯 DoH 解析，而非海外 8.8.8.8，否则部分银行域名无法拿到就近 CDN 节点。"] }
    ],
    sources: ["客户端自定义规则覆写说明"],
    relatedLinks: [
      { label: "Android 分应用代理教程", path: "guides/android-per-app-proxy/index.html" },
      { label: "Windows 绕过内网教程", path: "guides/windows-bypass-lan/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "ad-blocking-rule-pitfalls",
    title: "订阅里自带“去广告规则”反而导致某些网页功能失效？排查与取舍 - Fastizi.blog",
    description: "提醒新手注意过度激进的 Reject 去广告规则可能导致验证码加载不出、统计回调失败或登录按钮无效。",
    h1: "代理配置开启去广告规则后网站登录失败？常见误杀排查",
    categoryLabel: "客户端与规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "不少第三方分流模板内置了上万条 `REJECT` 广告拦截规则。一旦某条规则过于宽泛，就可能误杀网页的谷歌人机验证码（reCAPTCHA）、支付回调脚本或 App 登录统计接口，导致点击登录毫无反应。遇到莫名其妙页面功能坏掉时，可去客户端“连接/日志”中筛选红色 REJECT 记录精准放行。",
    sections: [
      { id: "check-logs", heading: "一、在客户端“日志”与“连接”页揪出被拦截的域名", paragraphs: ["打开 Clash Verge Rev 的“连接（Connections）”实时列表，筛选状态为 Rejected 的请求，如果看到刚点击网站关联的域名被屏蔽，在自定义规则头部把它设为 PROXY 或 DIRECT 即可。"] },
      { id: "browser-ext", heading: "二、更推荐用浏览器扩展去广告", paragraphs: ["相比在网络层一刀切屏蔽域名，浏览器安装轻量开源的 uBlock Origin 能更精细地隐藏页面元素且更少误杀基础功能。"] }
    ],
    sources: ["Clash 连接日志排查方法"],
    relatedLinks: [
      { label: "Stash 覆写规则入门", path: "guides/stash-ios-guide/index.html" },
      { label: "iOS 圈X 入门教程", path: "guides/quantumult-x-intro/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "dns-doh-dot-leak-prevention",
    title: "怎么测试自己当前有没有 DNS 泄露？加密 DNS（DoH/DoT）原理科普 - Fastizi.blog",
    description: "科普明文 UDP 53 端口 DNS 查询被窃听或污染的危害，以及 DoH / DoT 在代理客户端中的正确配置方式。",
    h1: "如何自查 DNS 是否泄露？DoH 与 DoT 加密解析配置科普",
    categoryLabel: "安全与隐私",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "传统 DNS 请求以明文通过 UDP 53 端口传输，本地网络设备能一览无余地看到你正在请求哪个域名。在代理客户端中将国内域名配置为加密 DoH/DoT（如阿里/腾讯加密地址），海外域名统一交由远程代理节点解析，即可通过 `dnsleaktest.com` 等标准工具验证无本地运营商 DNS 出境泄露。",
    sections: [
      { id: "leak-check", heading: "一、看懂 DNS 泄露测试结果", paragraphs: ["在只开启海外代理访问测试站时，如果结果页出现了你当前所在省份的“China Telecom / Unicom / Mobile DNS”，说明海外解析漏到了本地；理想结果应只显示你所选节点国家或公共海外解析服务商。"] },
      { id: "doh-vs-dot", heading: "二、DoH 与 DoT 的选择", paragraphs: ["DoH（HTTPS 443 端口）伪装度高、穿透企业防火墙能力更强，是桌面端与移动端的首选配置格式。"] }
    ],
    sources: ["RFC 8484 (DoH) & RFC 7858 (DoT)"],
    relatedLinks: [
      { label: "Shadowrocket DNS 教程", path: "guides/shadowrocket-dns-leak/index.html" },
      { label: "IPv6 双栈泄露排查", path: "blog/ipv6-dual-stack-pitfalls/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "webrtc-ip-leak-check",
    title: "明明挂了美国节点，为什么网页还是测出了我的真实本地 IP？查查 WebRTC - Fastizi.blog",
    description: "解释浏览器 WebRTC 音视频通信协议如何绕过普通 HTTP 代理暴露内网或真实出口 IP，提供防护办法。",
    h1: "挂了梯子还是暴露真实 IP？浏览器 WebRTC 泄露原理与关闭方法",
    categoryLabel: "安全与隐私",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "WebRTC（网页实时音视频技术）在建立点对点连接时可能会直接通过 UDP 向 STUN 服务器发起直连探测，从而绕开浏览器的常规 HTTP 代理设置暴露你的真实 IP。普通用户使用 TUN 模式接管全局 UDP，或在浏览器内限制 WebRTC 仅使用代理接口即可避免。",
    sections: [
      { id: "tun-prevents", heading: "一、开启 TUN 模式是底层治本方法", paragraphs: ["由于 TUN 接管了整个网卡的所有 TCP 与 UDP 数据包，浏览器即便发起 WebRTC STUN 请求也会被迫走节点出口而不会走真实本地宽带。"] },
      { id: "browser-flag", heading: "二、浏览器端设置限制策略", paragraphs: ["Firefox 可在 `about:config` 将 `media.peerconnection.enabled` 按需调整，Chromium 系浏览器可配合权限控制插件将 WebRTC IP 处理模式设为“仅使用默认公共接口/禁用非代理 UDP”。"] }
    ],
    sources: ["W3C WebRTC ICE/STUN 机制科普"],
    relatedLinks: [
      { label: "Clash Verge TUN 模式教程", path: "guides/clash-verge-tun-mode/index.html" },
      { label: "多账号隔离指南", path: "blog/ai-multi-account-isolation/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "browser-fingerprint-vs-ip",
    title: "海外账号被风控不只看机场 IP！浏览器指纹、时区与语言设置科普 - Fastizi.blog",
    description: "拆解海外金融、AI 与电商平台识别跨区用户的多维特征：IP 地址、浏览器时区、系统语言与 Canvas 指纹。",
    h1: "换了纯净美国节点还被风控？你忽略了时区、语言与浏览器指纹",
    categoryLabel: "安全与隐私",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "许多高安全级别海外站点会同时比对你的“IP 归属地”和“浏览器环境特征”。如果你的 IP 显示在纽约（UTC-5），浏览器系统时区却显示北京（UTC+8）且语言为纯简体中文，风控模型会瞬间识别出跨区代理特征。",
    sections: [
      { id: "basic-hygiene", heading: "一、基础环境一致性检查", paragraphs: ["注册严格限制区域的账号时，尽量确保浏览器常用语言设置包含英文，且不要频繁在一台设备上用同一浏览器窗口来回切换七八个国家的节点登录。"] },
      { id: "no-panic", heading: "二、日常使用无需过度焦虑", paragraphs: ["看 YouTube、查技术资料或常规使用已开通的账号，无需刻意修改电脑时区，只需保持节点稳定不频繁跨国跳区即可。"] }
    ],
    sources: ["浏览器环境风控检测常见维度"],
    relatedLinks: [
      { label: "Claude 封号雷区分析", path: "blog/claude-account-ban-triggers/index.html" },
      { label: "ChatGPT Plus 支付排查", path: "blog/chatgpt-plus-ip-hygiene/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "public-wifi-proxy-safety",
    title: "在机场、咖啡厅或酒店公共 Wi-Fi 使用梯子安全吗？加密传输常识 - Fastizi.blog",
    description: "说明公共开放 Wi-Fi 的中间人监听风险，以及合规加密代理隧道如何保护本地局域网内的明文嗅探。",
    h1: "出差住酒店连公共 Wi-Fi 时开启机场代理能防窃听吗？",
    categoryLabel: "安全与隐私",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "可以起到非常有效的本地防护作用。机场客户端与节点之间建立的是加密传输通道（Shadowsocks AEAD / TLS / Reality），处于同一酒店或咖啡厅公共 Wi-Fi 下的旁观者无法窥探你在加密隧道内传输的域名和内容，不过前提依然是访问 `https://` 网站并核验设备本身安全。",
    sections: [
      { id: "wifi-risk", heading: "一、公共 Wi-Fi 最怕 DNS 劫持与明文嗅探", paragraphs: ["酒店网关经常强制弹出认证页或注入广告脚本，连上后先完成酒店门户认证再打开代理软件即可。"] },
      { id: "mobile-hotspot", heading: "二、重要操作优先切手机 5G 热点", paragraphs: ["涉及高价值银行转账或密码修改时，相比陌生公共 Wi-Fi，直接用自己手机的 5G 网络始终更稳妥。"] }
    ],
    sources: ["公共无线网络安全使用建议"],
    relatedLinks: [
      { label: "如何看待机场无日志", path: "blog/zero-log-vs-audit/index.html" },
      { label: "手机 5G vs Wi-Fi 差异", path: "blog/5g-hotspot-vs-wifi/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "opensource-client-checksum",
    title: "千万别从百度搜“Clash 下载”！正版开源代理软件验证与防毒指南 - Fastizi.blog",
    description: "揭露搜索引擎高仿假客户端网站捆绑木马盗窃钱包与账号的骗局，教用户核对 GitHub 官方源与哈希校验。",
    h1: "警惕山寨 Clash 捆绑木马！开源代理客户端认准官方源与校验方法",
    categoryLabel: "安全与隐私",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "近年来大量假冒“Clash 中文网”通过搜索引擎竞价广告诱导新手下载被植入木马的安装包，专门窃取浏览器密码、微信记录或加密资产。下载任何开源代理软件（Clash Verge Rev、v2rayN、NekoBox）只认准 GitHub 官方仓库 Release 页面，并在安装前核对 SHA256 哈希。",
    sections: [
      { id: "fake-sites", heading: "一、常见假官网特征识别", paragraphs: ["凡是用 `.cc`/`.cn`/`.vip` 等私人域名称为“Clash 官网”且页面充满诱导注册或直接下发带密码压缩包的站点，极高概率存在木马风险。"] },
      { id: "hash-check", heading: "二、Windows / Mac 一句命令验真伪", paragraphs: ["Windows PowerShell 运行 `Get-FileHash 安装包路径 -Algorithm SHA256`；macOS 运行 `shasum -a 256 安装包路径`，逐字核对与 GitHub Release 页一致即可安心安装。"] }
    ],
    sources: ["安全软件供应链验证规范"],
    relatedLinks: [
      { label: "macOS Gatekeeper 安全处理", path: "guides/macos-apple-silicon-gatekeeper/index.html" },
      { label: "全平台使用教程中心", path: "guides/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "split-tunneling-zoom-teams",
    title: "开腾讯会议或 Zoom 视频开会时到底该走代理还是直连？分流优化方案 - Fastizi.blog",
    description: "解决视频会议软件在错误代理策略下画面卡顿掉帧的问题，区分国内会议与跨国会议分流设置。",
    h1: "视频开会怕卡顿掉线？腾讯会议 / Zoom / Teams 代理分流建议",
    categoryLabel: "客户端与规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "参加腾讯会议、飞书、钉钉等国内视频会议时，必须确认它们走 `DIRECT` 直连（否则音频和画面绕道海外一圈延迟暴涨）；而参加跨国团队的 Zoom 或 Google Meet 会议时，如果本地直连跨海丢包严重，则切到稳定的专线节点并锁定手动选择（select），可避免中途断会。",
    sections: [
      { id: "meeting-udp", heading: "一、会议软件依赖实时 UDP 音视频流", paragraphs: ["确保你所选节点支持完整 UDP 转发，并在 1 小时高强度会议期间避免客户端频繁后台自动测速切换节点。"] },
      { id: "keep-simple", heading: "二、国内办公开会最稳做法", paragraphs: ["重要国内汇报会议前可直接切换客户端为直连模式或使用“规则模式”确认腾讯/飞书域名全直连。"] }
    ],
    sources: ["实时音视频 RTC 传输特点"],
    relatedLinks: [
      { label: "策略组手动选择 vs 自动测速", path: "guides/client-url-test-vs-select/index.html" },
      { label: "晚高峰切换技巧", path: "blog/peak-hour-20-23-routing/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "subscription-link-security",
    title: "发现流量莫名其妙少得特别快？一分钟排查订阅令牌泄露并重置链接 - Fastizi.blog",
    description: "教用户判断订阅链接是否泄露、在机场控制台一键重置订阅 Token，并启用客户端密码与设备隔离。",
    h1: "机场流量一夜清空？警惕订阅链接泄露并立即重置订阅地址",
    categoryLabel: "安全与隐私",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "机场订阅链接本质上相当于“免密登录令牌”。如果你曾把订阅链接发到微信聊天、传给过不信任的在线订阅转换网站，或者在公用电脑上留存过客户端配置，对方就能直接拉走你的全部节点并跑光流量。一旦发现异常，应立即登录机场官网点击“重置订阅链接/Reset Subscription”并重新导入。",
    sections: [
      { id: "reset-token", heading: "一、重置订阅后的必要操作", paragraphs: ["在官网后台重置订阅链接后，原有的旧链接会立刻失效；别忘了同步更新你自己手机和电脑客户端上的订阅 URL，否则自己的设备也会断网。"] },
      { id: "prevent-leak", heading: "二、日常防泄露三习惯", paragraphs: ["不用微信/QQ 传输完整订阅链接、不用陌生在线转换器、不在网吧或他人电脑导入个人订阅。"] }
    ],
    sources: ["订阅转换安全指南"],
    relatedLinks: [
      { label: "订阅转换安全指南", path: "guides/subscription-converter-safe/index.html" },
      { label: "钓鱼域名安全核对", path: "blog/phishing-domain-check/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "clash-rule-providers-guide",
    title: "什么是 Clash 规则集（Rule Providers）？如何用少量配置覆盖全网分流 - Fastizi.blog",
    description: "科普现代 Mihomo 配置中的 rule-providers 机制，理解主流机场订阅是如何做到上万条域名自动更新的。",
    h1: "一文读懂 Clash 规则集（Rule Providers）：高效分流的背后机制",
    categoryLabel: "客户端与规则",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "早期配置把几万条域名全硬编码塞进一个 YAML 文件，动辄数 MB 且难以更新。现代 Mihomo 引入了 `rule-providers`，将“国内域名集合”、“AI 集合”、“流媒体集合”拆分成独立小型规则集按周期后台增量拉取，不仅配置清晰可维护，还能大幅减少客户端启动解析内存。",
    sections: [
      { id: "provider-benefits", heading: "一、规则集带来的三大好处", paragraphs: ["更新解耦（不用每次改主配置就能自动同步新网站列表）、体积轻巧、按行为类型（domain/ipcidr/classical）极速匹配查找。"] },
      { id: "user-need", heading: "二、普通用户需要自己写吗？", paragraphs: ["一般不需要手动编写，正规机场下发的托管订阅大多已为您预置完善的分流规则集；只需定期更新订阅即可。"] }
    ],
    sources: ["Mihomo Rule Providers 官方规范"],
    relatedLinks: [
      { label: "GeoIP/Geosite 更新指南", path: "blog/geosite-geoip-updates/index.html" },
      { label: "AI 专用规则组配置", path: "blog/ai-dedicated-rule-group/index.html" }
    ]
  },

  // ================= CLUSTER G: 14 品牌专项对比与价位场景盘点 (21) =================
  {
    section: "blog",
    slug: "breezenet-vs-feiv-budget",
    title: "微风网络 Breezenet vs 飞V 对比：8元与4.9元低预算机场怎么选？ - Fastizi.blog",
    description: "正面对比微风网络 Breezenet（¥8/月）与飞V（¥4.9/月及不限时包）在流量、协议、线路与设备上的核心差异。",
    h1: "微风网络 Breezenet vs 飞V：10 元以内低预算梯子深度对比",
    categoryLabel: "品牌对比",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "如果追求极致的低月付试错或需要“不限时买断流量包做第二备用”，选**飞V**（¥4.9/月 100GB 或 ¥29 不限时 200GB）；如果作为主力使用、看重 IEPL/IPLC 专线架构、200GB 大流量与 VLESS 协议支持，**微风网络 Breezenet**（¥8/月，支持优惠码 `weifeng90`）整体实用度更高。",
    sections: [
      { id: "compare-specs", heading: "一、关键参数并排对照", paragraphs: ["微风网络：IEPL/IPLC 专线，¥8/月起 200GB，4–6 台设备，支持 VLESS/SS/Trojan 与英国节点；飞V：优化线路，¥4.9/月起 100GB（另有 ¥29/200GB 不限时包），3–5 台设备，支持 Trojan/V2Ray。"] },
      { id: "combo-tip", heading: "二、其实两家刚好能组成极低成本主备", paragraphs: ["用微风网络作为日常主力，再买一个飞V的 ¥29 不限时包放在客户端备用，全年容灾成本极低。"] }
    ],
    sources: ["src/data/airports.ts 建档数据"],
    relatedLinks: [
      { label: "微风网络独立评测", path: "review/breezenet/index.html" },
      { label: "飞V独立评测", path: "review/feiv/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "yinxingren-vs-flashleap-premium",
    title: "隐形人 vs 闪跃 FlashLeap 对比：同为 24 元档纯专线怎么选？ - Fastizi.blog",
    description: "对比同为 ¥24/月起步的 IEPL 纯专线代表隐形人与 IPLC 纯专线代表闪跃 FlashLeap 的并发、协议与地区差异。",
    h1: "隐形人 vs 闪跃 FlashLeap：24 元档纯专线机场横向对比",
    categoryLabel: "品牌对比",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "两家同处于 ¥24/月纯净专线区间：如果你设备多（需 5–8 台并发）、想要 Hysteria 2 协议以及英国/韩国节点，选**隐形人**（入门 144GB，优惠码 `yxr888`）；如果常规 4–6 台设备足够且更看重进阶档性价比（¥46 给 360GB）与 Trojan/V2Ray 支持，选**闪跃 FlashLeap**（入门 150GB，优惠码 `shanyue`）。",
    sections: [
      { id: "diff-details", heading: "一、并发与节点覆盖差异", paragraphs: ["隐形人支持 5–8 台设备且覆盖港台日新美英韩 7 大地区；闪跃支持 4–6 台设备，集中于港台日新美 5 大核心区域。"] },
      { id: "price-note", heading: "二、两家均支持优惠码核验", paragraphs: ["隐形人参考优惠码为 `yxr888`，闪跃参考优惠码为 `shanyue`，均建议首单月付验证本地网络表现。"] }
    ],
    sources: ["src/data/airports.ts 建档数据"],
    relatedLinks: [
      { label: "隐形人独立评测", path: "review/yinxingren/index.html" },
      { label: "闪跃 FlashLeap 独立评测", path: "review/flashleap/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "feimaoyun-vs-firefly-compare",
    title: "飞猫云 vs 萤火虫（Firefly）对比：同为 16 元纯月付谁更划算？ - Fastizi.blog",
    description: "从纯月付流量、年付折算门槛、协议支持与地区覆盖角度对比飞猫云与萤火虫（Firefly）。",
    h1: "飞猫云 vs 萤火虫（Firefly）：16 元月付档位实算对比",
    categoryLabel: "品牌对比",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "两家均同时提供“纯月付 ¥16”与“年付折算低价”两套体系，但纯月付性价比差异明显：**飞猫云** ¥16 月付直接提供 350GB 流量（约 ¥0.046/GB）及 6 台并发、含韩国节点；**萤火虫（Firefly）** ¥16 月付为 160GB 流量（¥0.10/GB）及 5 台并发，优势在于原生支持 VLESS 协议。",
    sections: [
      { id: "cycle-compare", heading: "一、注意区分年付折算与纯月付", paragraphs: ["飞猫云特惠年付折合 ¥7/月（150GB/月），萤火虫特惠年付折合 ¥8/月（60GB/月）；无论选哪家，新手第一单都建议先从 ¥16 月付档体验开始。"] },
      { id: "coupon-ref", heading: "二、优惠码核对", paragraphs: ["飞猫云参考优惠码 `flycat888`，萤火虫参考优惠码 `firefly`。"] }
    ],
    sources: ["src/data/airports.ts 建档数据"],
    relatedLinks: [
      { label: "飞猫云独立评测", path: "review/feimaoyun/index.html" },
      { label: "萤火虫独立评测", path: "review/firefly/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "wuyou-vs-lingmao-iplc",
    title: "无忧 vs 灵猫对比：19元与25元两款 IPLC 专线机场如何挑选？ - Fastizi.blog",
    description: "横向对比无忧与灵猫两款主打 IPLC 专线的品牌，分析门槛预算、英国节点需求与 4K 支持声明。",
    h1: "无忧 vs 灵猫：IPLC 专线机场入门预算与规格对比",
    categoryLabel: "品牌对比",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "两家均主打 IPLC 专线并采用 Shadowsocks + V2Ray 协议。**无忧**起步更亲民（¥19/月 100GB，优惠码 `wuyou666`），适合日常办公与轻中度影音；**灵猫**起步 ¥25/月提供更大的 150GB 流量与英国欧洲节点，公开档案明确标注支持 Netflix/YouTube 4K。",
    sections: [
      { id: "quota-diff", heading: "一、月度流量与欧洲区域覆盖对比", paragraphs: ["无忧基础 100GB / 进阶 ¥36 给 260GB；灵猫基础 150GB / 旗舰 ¥48 给 350GB 且多出英国地区。"] },
      { id: "pick-advice", heading: "二、预算决策建议", paragraphs: ["每月流量低于 100GB 且不需要英国节点，无忧性价比较高；有英国节点或经常看 4K 视频则考虑灵猫。"] }
    ],
    sources: ["src/data/airports.ts 建档数据"],
    relatedLinks: [
      { label: "无忧独立评测", path: "review/wuyou/index.html" },
      { label: "灵猫独立评测", path: "review/lingmao/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "muguang-vs-kuajiecloud",
    title: "暮光网络 vs 跨界对比：同为 20 元 120GB 专线，选 VLESS 还是 Trojan？ - Fastizi.blog",
    description: "对比暮光网络与跨界在同样 ¥20/月 120GB 起步规格下，协议栈（VLESS vs Trojan）与欧洲节点的微妙区别。",
    h1: "暮光网络 vs 跨界：同样 20 元 120GB，核心细节差在哪里？",
    categoryLabel: "品牌对比",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "暮光网络与跨界起步完全一致（¥20/月 120GB、4–6 台设备），差异集中在协议偏好、欧洲节点与高阶流量：需要 **VLESS 协议**与**德国节点**，或进阶看中 ¥38/300GB，选**暮光网络**；看重 **Trojan + Shadowsocks** 轻量低功耗组合以及**英国节点**（进阶 ¥42/320GB），选**跨界**。",
    sections: [
      { id: "euro-diff", heading: "一、德国 vs 英国节点差异", paragraphs: ["欧盟合规服务或德语区学术科研偏好德国（暮光网络），英区本地服务或英国高校资源则偏好英国（跨界）。"] },
      { id: "proto-diff", heading: "二、协议适配参考", paragraphs: ["两家均完美兼容 Clash Verge Rev 与 Shadowrocket 等现代开源软件。"] }
    ],
    sources: ["src/data/airports.ts 建档数据"],
    relatedLinks: [
      { label: "暮光网络独立评测", path: "review/muguang/index.html" },
      { label: "跨界独立评测", path: "review/kuajiecloud/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "laddercloud-vs-wavenet",
    title: "梯子云 LadderCloud vs 浪网 WaveNet：25元与30元中高阶方案对比 - Fastizi.blog",
    description: "对比梯子云 LadderCloud 与浪网 WaveNet 在大流量弹性、并发设备上限（6台 vs 8台）与协议上的不同定位。",
    h1: "梯子云 LadderCloud vs 浪网 WaveNet：中高阶大流量与多设备对比",
    categoryLabel: "品牌对比",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "看重极高大流量弹性（最高可扩展至 500GB）与 Shadowsocks/Trojan/V2Ray 通用兼容、¥25 起步预算的，选**梯子云 LadderCloud**；如果拥有 5–8 台设备并发刚需、偏好 VLESS 协议、需要德国+英国双欧洲覆盖或自研客户端优化体验，选**浪网 WaveNet**（¥30/月 150GB 起）。",
    sections: [
      { id: "device-scale", heading: "一、并发上限与协议侧重", paragraphs: ["梯子云限制 4–6 台设备；浪网 WaveNet 放宽到 5–8 台设备并发，并支持 VLESS 与 Trojan 现代加密协议。"] },
      { id: "ai-note", heading: "二、AI 与 4K 声明", paragraphs: ["两家均标注支持 ChatGPT、Claude 及主流 4K 流媒体平台。"] }
    ],
    sources: ["src/data/airports.ts 建档数据"],
    relatedLinks: [
      { label: "梯子云独立评测", path: "review/laddercloud/index.html" },
      { label: "浪网 WaveNet 独立评测", path: "review/wavenet/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "lingdongcloud-vs-quanqiuyun",
    title: "灵动云 vs 全球云对比：20 元入门均衡机场谁的流量更划算？ - Fastizi.blog",
    description: "对比同样 20 元起步的灵动云与全球云在基础月流量（100GB vs 120GB）、进阶档流量（260GB vs 300GB）与优惠码的差异。",
    h1: "灵动云 vs 全球云：20 元均衡档位流量配额与协议对比",
    categoryLabel: "品牌对比",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在同样 ¥20/月起步档下，**全球云**提供 120GB（比灵动云多 20GB），支持 VLESS 与 Trojan 双协议并带有优惠码 `tt88`；**灵动云**起步为 ¥20/100GB（进阶 ¥36/260GB），优势在于同时保留了轻量化 Shadowsocks 与 Trojan 协议支持且配置直观无套路。",
    sections: [
      { id: "quota-compare", heading: "一、两档套餐流量账对比", paragraphs: ["灵动云：¥20/100GB、¥36/260GB；全球云：¥20/120GB、¥38/300GB（折算每 GB 成本略低）。"] },
      { id: "protocol-choice", heading: "二、根据本地网络选协议", paragraphs: ["本地对 VLESS 友好选全球云，习惯 Shadowsocks/Trojan 组合选灵动云。"] }
    ],
    sources: ["src/data/airports.ts 建档数据"],
    relatedLinks: [
      { label: "灵动云独立评测", path: "review/lingdongcloud/index.html" },
      { label: "全球云独立评测", path: "review/quanqiuyun/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "under-10-rmb-airports",
    title: "2026 月付 10 元以内低门槛梯子与机场盘点：学生党极简选择 - Fastizi.blog",
    description: "梳理建档品牌中纯月付低于 10 元以及年付折算低于 10 元/月的低预算机场，明确区分计费周期与适合度。",
    h1: "10 元以内能用的梯子有哪些？纯月付 vs 年付折算实盘整理",
    categoryLabel: "合集盘点",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在目前建档的 14 个品牌中，真正**纯月付低于 10 元**的只有两款：**飞V 轻量入门版（¥4.9/月，100GB）**与**微风网络 Breezenet 微风入门版（¥8/月，200GB）**。此外飞猫云与萤火虫虽有 ¥7–¥8/月宣传口径，但属于年付折算方案，切勿与纯月付混为一谈。",
    sections: [
      { id: "pure-monthly", heading: "一、纯月付 10 元以内重点关注", paragraphs: ["微风网络（¥8/200GB）采用 IEPL/IPLC 专线且支持 VLESS，综合性能上限高；飞V（¥4.9/100GB）门槛最低且可配合 ¥29 不限时包使用。"] },
      { id: "annual-remind", heading: "二、年付折算方案的正确用法", paragraphs: ["如对飞猫云或萤火虫感兴趣，建议先买 ¥16 纯月付测试一个月再决定是否转长周期。"] }
    ],
    sources: ["src/data/airports.ts 月付门槛统计"],
    relatedLinks: [
      { label: "低预算机场排行榜", path: "ranking/budget/index.html" },
      { label: "月付与年付风险对比", path: "blog/monthly-vs-annual-plan/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "tier-15-20-rmb-airports",
    title: "15–20 元黄金性价比档位机场盘点：6 大热门均衡方案对比 - Fastizi.blog",
    description: "横向对比 16–20 元月付区间内的飞猫云、萤火虫、无忧、暮光网络、跨界、灵动云与全球云七款产品。",
    h1: "15–20 元档黄金价位机场全盘点：7 款月付主力怎么挑？",
    categoryLabel: "合集盘点",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "16–20 元是目前大多数日常用户最均衡的月付区间：追求**最大月流量**看飞猫云（¥16 / 350GB）；追求**IPLC 专线**看无忧（¥19 / 100GB，优惠码 `wuyou666`）；追求**欧洲德国/英国节点**看暮光网络（¥20 / 120GB）与跨界（¥20 / 120GB）；追求**Vless/Trojan 平衡中转**看全球云（¥20 / 120GB，优惠码 `tt88`）、萤火虫（¥16 / 160GB）与灵动云（¥20 / 100GB）。",
    sections: [
      { id: "compare-entry", heading: "一、按每 GB 成本快速排序", paragraphs: ["在这一区间内，飞猫云畅享月付版以 ¥0.046/GB 领先，其次为萤火虫标准月付版（¥0.100/GB）与暮光/跨界/全球云（¥0.167/GB）。"] },
      { id: "use-compare-tool", heading: "二、直接用工具同屏核对", paragraphs: ["建议在横向对比工具中把这几款放入同一表格，重点比对是否含欧洲节点与你常使用的协议。"] }
    ],
    sources: ["src/data/airports.ts 14 品牌数据库"],
    relatedLinks: [
      { label: "机场横向比较工具", path: "compare/index.html" },
      { label: "性价比排行榜", path: "ranking/value/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "tier-24-30-rmb-iplc-airports",
    title: "24–30 元纯专线机场盘点：隐形人、闪跃、灵猫、梯子云与浪网对比 - Fastizi.blog",
    description: "全面梳理 24–30 元月付中高端专线与优化档位在设备并发、协议及多国节点上的核心区别。",
    h1: "24–30 元中高阶专线机场对比：5 大主力品牌适用人群划分",
    categoryLabel: "合集盘点",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "24–30 元是追求高稳定性和多终端并发用户的主力价位：要 **IEPL 纯专线 + Hysteria 2 + 5–8 台设备 + 韩国/英国节点**，选隐形人（¥24 / 144GB）；要 **IPLC 纯专线 + 150GB**，看闪跃 FlashLeap（¥24）或灵猫（¥25，含英国）；要 **弹性大流量升级**，看梯子云（¥25 / 125GB）；要 **自研优化 + 英德双区 + 8 台上限**，看浪网 WaveNet（¥30 / 150GB）。",
    sections: [
      { id: "device-diff", heading: "一、设备并发数是关键分水岭", paragraphs: ["隐形人与浪网 WaveNet 均支持 5–8 台设备，而闪跃、灵猫、梯子云常规为 4–6 台设备。"] },
      { id: "no-speed-claim", heading: "二、理性看待测速标注", paragraphs: ["各品牌具体晚高峰表现因本地宽带而异，本站未实测，下单仍建议月付核验。"] }
    ],
    sources: ["src/data/airports.ts 建档数据"],
    relatedLinks: [
      { label: "高端 IEPL/IPLC 推荐专题", path: "recommend/premium/index.html" },
      { label: "稳定性导向排行榜", path: "ranking/stable/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "vless-protocol-airports",
    title: "支持 VLESS 协议的机场合集：兼容 Sing-box 与 Clash Meta 推荐 - Fastizi.blog",
    description: "筛选建档品牌中原生提供 VLESS 协议的 5 家机场，方便偏好现代轻量协议的用户快速锁定目标。",
    h1: "哪些机场支持 VLESS 协议？建档品牌协议支持合集",
    categoryLabel: "技术选型",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在当前建档的 14 家机场中，明确在公开参数中标注支持 **VLESS** 协议的有 5 家：**微风网络 Breezenet**（¥8 起）、**暮光网络**（¥20 起）、**萤火虫（Firefly）**（¥16 纯月付起）、**浪网 WaveNet**（¥30 起）与**全球云**（¥20 起）。",
    sections: [
      { id: "vless-client-check", heading: "一、客户端使用前自检", paragraphs: ["导入支持 VLESS 协议的订阅时，请务必确认使用的是 Clash Verge Rev（Mihomo 内核）、v2rayN、Shadowrocket 最新版、Stash 或 NekoBox。"] },
      { id: "vless-benefits", heading: "二、多协议冗余更加分", paragraphs: ["微风网络同时保留 SS/Trojan，暮光保留 SS，浪网/萤火虫/全球云保留 Trojan，多协议并存方便随时切换避堵。"] }
    ],
    sources: ["src/data/airports.ts 协议字段检索"],
    relatedLinks: [
      { label: "VLESS Reality 技术解析", path: "blog/vless-reality-explained/index.html" },
      { label: "微风网络独立评测", path: "review/breezenet/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "hysteria2-high-concurrency-airports",
    title: "支持 Hysteria 2 协议与 8 台高并发设备的机场有哪些？ - Fastizi.blog",
    description: "重点盘点支持 Hysteria 2 协议以及提供最高 8 台在线并发设备的建档品牌，适合多设备重度玩家。",
    h1: "需要 Hysteria 2 协议或 8 台设备并发？专项机场筛选指南",
    categoryLabel: "技术选型",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在建档品牌中，同时提供 **5–8 台高并发设备**的有**隐形人**与**浪网 WaveNet**，其中**隐形人**更是明确同时支持 Shadowsocks、Trojan 与 **Hysteria 2** 三大协议，非常适合多终端且希望体验 QUIC 弱网加速的用户。",
    sections: [
      { id: "other-6-dev", heading: "二、6 台并发设备的进阶选择", paragraphs: ["如果你 6 台并发就够用，微风网络进阶版、暮光进阶版、飞猫云畅享月付、无忧进阶、灵猫旗舰、闪跃进阶、跨界旗舰、梯子云海量、灵动云畅享与全球云海量版均支持 6 台并发。"] }
    ],
    sources: ["src/data/airports.ts 协议与并发统计"],
    relatedLinks: [
      { label: "Hysteria 2 协议解析", path: "blog/hysteria2-quic-tuning/index.html" },
      { label: "4-6台 vs 5-8台并发对比", path: "blog/device-concurrency-comparison/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "promo-code-brands-summary",
    title: "2026 提供专属优惠码的 6 家机场品牌汇总与下单核验指南 - Fastizi.blog",
    description: "集中整理微风网络、飞猫云、无忧、闪跃 FlashLeap、萤火虫、隐形人与全球云的参考优惠码与适用提示。",
    h1: "有优惠券的机场合集：7 家支持参考优惠码的品牌清单",
    categoryLabel: "合集盘点",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在 14 家建档品牌中，目前共有 7 家在公开档案中记录了参考优惠码：微风网络（`weifeng90`）、飞猫云（`flycat888`）、无忧（`wuyou666`）、闪跃 FlashLeap（`shanyue`）、萤火虫（`firefly`）、隐形人（`yxr888`）与全球云（`tt88`）。请在结账页输入验证实时折后价格。",
    sections: [
      { id: "how-to-apply", heading: "一、结账使用优惠码注意事项", paragraphs: ["注意区分“优惠码是否仅限特定周期（如年付折算包）”以及“是否循环折扣”。如果提示无效，说明该券当前周期活动可能已结束或更换，以官网结算最终显示金额为准。"] },
      { id: "no-coupon-note", heading: "二、无优惠码品牌的定价策略", paragraphs: ["暮光网络、灵猫、跨界、飞V、梯子云、浪网与灵动云采用直供定价（例如飞V轻量月付本身已低至 ¥4.9/月）。"] }
    ],
    sources: ["src/data/airports.ts promoCode 字段"],
    relatedLinks: [
      { label: "续费涨价避坑提醒", path: "blog/renewal-price-check/index.html" },
      { label: "机场资料库目录", path: "airport/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "europe-uk-de-node-airports",
    title: "含英国、德国欧洲节点的机场合集：学术文献与欧洲业务适用 - Fastizi.blog",
    description: "筛选覆盖英国与德国节点的建档机场，满足欧区合规服务、海外高校资源及欧洲电商业务需求。",
    h1: "需要英国或德国节点？覆盖欧洲区的建档机场全整理",
    categoryLabel: "区域筛选",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "不少机场只覆盖港台日新美五区。如果你有欧洲业务或海外学术访问需求，在建档品牌中：**浪网 WaveNet** 同时覆盖英国与德国；**暮光网络**覆盖德国；**微风网络 Breezenet**、**灵猫**、**跨界**、**隐形人**与**梯子云 LadderCloud** 均覆盖英国地区。",
    sections: [
      { id: "eu-latency", heading: "一、欧洲节点正常基准延迟范围", paragraphs: ["中国大陆到法兰克福或伦敦的物理距离跨越亚欧大陆，基准延迟通常在 125–175ms 之间，只要专线不丢包，浏览网页和查阅文献均很顺畅。"] },
      { id: "eu-pick", heading: "二、预算友好型欧洲节点推荐", paragraphs: ["仅需英国节点且看重低成本可选微风网络（¥8 起）；需要德国可选暮光网络（¥20 起）；英德双全选浪网 WaveNet（¥30 起）。"] }
    ],
    sources: ["src/data/airports.ts regions 字段统计"],
    relatedLinks: [
      { label: "浪网 WaveNet 独立评测", path: "review/wavenet/index.html" },
      { label: "暮光网络独立评测", path: "review/muguang/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "korea-node-airports",
    title: "需要韩国首尔节点怎么办？含韩国地区的建档机场整理 - Fastizi.blog",
    description: "整理建档品牌中明确提供韩国节点的服务商，满足韩区游戏、韩流媒体与韩国本地网站访问。",
    h1: "含韩国节点的机场推荐：飞猫云与隐形人对比整理",
    categoryLabel: "区域筛选",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "韩国节点在普通平价机场中并不算标配。目前在 14 个建档品牌中，公开档案明确列出覆盖**韩国**地区的有两家：**飞猫云**（纯月付 ¥16 起 350GB）与**隐形人**（IEPL 纯专线 ¥24 起 144GB）。",
    sections: [
      { id: "kr-usecases", heading: "一、韩国节点的典型适用场景", paragraphs: ["访问韩国 Naver/Coupang/Kakao 服务、观看韩区流媒体或追求除日本之外的另一东北亚低延迟备用路线。"] },
      { id: "kr-pick", heading: "二、两家如何抉择", paragraphs: ["注重极高性价比与大流量选飞猫云（¥16/350GB）；看重 IEPL 纯专线稳定性、多设备并发与 Hysteria 2 支持选隐形人。"] }
    ],
    sources: ["src/data/airports.ts regions 字段"],
    relatedLinks: [
      { label: "飞猫云独立评测", path: "review/feimaoyun/index.html" },
      { label: "隐形人独立评测", path: "review/yinxingren/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "onetime-traffic-pack-guide",
    title: "不限时按量流量包值得买吗？用飞V 29元200GB举例讲清适用人群 - Fastizi.blog",
    description: "解析不限时永久不过期流量包的优缺点，帮极轻度用户与需要备用梯子的老用户节省年度支出。",
    h1: "不限时按量付费机场适合谁？备用容灾与极低频用户的省钱思路",
    categoryLabel: "选型指南 · 套餐",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "不限时按量流量包（例如建档品牌**飞V**提供的 ¥29 / 200GB 不限时海量版）买断后流量不清零、不按月作废。对于平时很少翻墙、每月仅查 2–5GB 资料的极低频用户，或已有主力机场想配第二套“应急备用订阅”的老手，性价比极高；但不适合每天看 4K 视频的重度月度消耗。",
    sections: [
      { id: "onetime-risk", heading: "一、不限时流量包的两项注意事项", paragraphs: ["1. 不限时是指流量本身不到期，依然受机场整体持续运营状况影响，切勿一次性买上千 GB 囤积；2. 不可把不限时买断单价直接混进月付性价比榜。"] },
      { id: "onetime-value", heading: "二、最佳搭档用法", paragraphs: ["放进客户端第二个订阅位置平时关闭更新留着应急，主力万一临时维护 10 秒切过去顶上。"] }
    ],
    sources: ["飞V公开套餐规格", "Fastizi.blog 性价比核算规则"],
    relatedLinks: [
      { label: "飞V独立评测", path: "review/feiv/index.html" },
      { label: "主备双机场容灾策略", path: "blog/backup-strategy/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "device-concurrency-comparison",
    title: "机场 3–5 台、4–6 台与 5–8 台设备并发限制怎么选才不超限？ - Fastizi.blog",
    description: "对照 14 家建档机场的在线并发档位，帮你根据手头手机、电脑、平板与软路由数量挑选合适套餐。",
    h1: "3台、4–6台还是5–8台并发？根据自己设备数选对机场档位",
    categoryLabel: "选型指南 · 设备",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "大多数个人用户主力有 1 台电脑 + 1 部手机（再加 1 台平板），若同时开启家庭 Wi-Fi 与手机 5G，入门 3 台限制（飞V入门、萤火虫年包）偶尔会显得紧张；**4–6 台**（微风、暮光、飞猫云、无忧、灵猫、闪跃、跨界、梯子云、灵动云、全球云）最适合单人全场景；若常借给直系家人或同时挂多台工作电脑，直接看 **5–8 台**（隐形人、浪网 WaveNet）。",
    sections: [
      { id: "same-wifi", heading: "一、同 Wi-Fi 下算几台设备？", paragraphs: ["多数按“同时在线公网 IP 数”风控的机场，在同一个家庭 Wi-Fi 出口下通常只计作 1 个出口 IP，只有移动流量切换和异地登录才会叠加 IP 数。"] },
      { id: "upgrade-tip", heading: "二、进阶版普遍放宽并发", paragraphs: ["多数品牌基础版限 4 台、进阶版放宽到 6 台或 8 台，下单前核对对应档位即可。"] }
    ],
    sources: ["src/data/airports.ts 14 品牌 deviceLimit 统计"],
    relatedLinks: [
      { label: "设备数 vs 在线 IP 数区别", path: "blog/device-limit-vs-ip-limit/index.html" },
      { label: "机场横向比较工具", path: "compare/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "student-budget-combo-2026",
    title: "2026 学生党百元以内一年怎么配梯子？高性价比组合思路 - Fastizi.blog",
    description: "面向预算极其有限的学生群体，分析纯月付可控试错、飞V 不限时包与微风入门版的组合成本。",
    h1: "学生党低预算怎么配梯子？一年控制在百元左右的务实思路",
    categoryLabel: "场景方案 · 预算",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "学生党既想省钱又怕年付跑路踩坑，可以通过“按需月付 + 低价不限时”灵活组合：考试季或赶论文月开一个月微风网络（¥8 / 200GB）或飞V入门版（¥4.9 / 100GB）；平时寒暑假少用时期靠飞V ¥29/200GB 不限时流量包兜底，全年总支出轻松可控在百元内且无长周期被套风险。",
    sections: [
      { id: "campus-note", heading: "一、校园网适配提醒", paragraphs: ["高校查国外文献或上 GitHub 时，记得绕过校内认证页面与知网等已购权限内网库。"] },
      { id: "never-free", heading: "二、不要用来源不明的免费 VPN", paragraphs: ["免费 VPN 往往存在带宽极慢、弹窗广告或隐私数据转卖风险，¥4.9–¥8 档的正规月付远比免费工具安全得多。"] }
    ],
    sources: ["学生群体低成本网络方案总结"],
    relatedLinks: [
      { label: "校园网代理配置教程", path: "blog/campus-network-proxy/index.html" },
      { label: "低预算推荐专题", path: "recommend/budget/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "remote-dev-ai-combo",
    title: "远程开发与 AI 重度生产力用户：主力专线加备用机场怎么搭配？ - Fastizi.blog",
    description: "针对全职依赖 GitHub、Cursor、Claude 与跨国远程会议的开发者，设计高可用主备机场架构方案。",
    h1: "写代码与用 AI 不能断网：开发者主备双机场高可用配置方案",
    categoryLabel: "场景方案 · 开发",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "对靠 AI 编程与境外仓库吃饭的开发者而言，断网半天的机会成本远超几十元月费。推荐组合：**主力选隐形人（¥24/144GB IEPL 纯专线，支持 Hysteria 2 与 5–8 台设备）或闪跃 FlashLeap（¥24/150GB IPLC）** 保障晚高峰稳定；**备用搭配微风网络（¥8/200GB VLESS）或飞V不限时包**，主力维护时一键切换无阻断。",
    sections: [
      { id: "dev-client", heading: "一、客户端配置要点", paragraphs: ["电脑统一使用 Clash Verge Rev 开启 TUN 模式，并把 `openai.com`、`anthropic.com` 与 `github.com` 单独拆组固定手动选择非港节点。"] },
      { id: "dev-budget", heading: "二、总成本可控", paragraphs: ["月度主力加备用组合仅约 ¥30 左右，换来全年极高工作连续性。"] }
    ],
    sources: ["远程开发网络高可用实践"],
    relatedLinks: [
      { label: "Cursor / Copilot 代理设置", path: "blog/cursor-copilot-proxy-setup/index.html" },
      { label: "主备双机场容灾策略", path: "blog/backup-strategy/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "4k-streaming-family-combo",
    title: "客厅电视 + 手机平板看 4K：大流量机场套餐怎么选每 GB 最便宜？ - Fastizi.blog",
    description: "专门针对 4K 视频追剧党，对比微风网络进阶版 500GB 与飞猫云 350GB 的单位流量成本。",
    h1: "天天看 4K 流媒体太费流量？两款高性价比大流量月付方案对比",
    categoryLabel: "场景方案 · 流媒体",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "4K 流媒体用户最怕月底提前断流。在纯月付大流量产品中，**微风网络进阶版（¥18 / 500GB，折合 ¥0.036/GB）**与**飞猫云畅享月付版（¥16 / 350GB，折合 ¥0.046/GB）**单位成本最低，均标注支持 Netflix 与 Disney+，且均支持 6 台并发设备足够客厅加随身端使用。",
    sections: [
      { id: "tv-split", heading: "一、别忘把国内视频软件彻底直连", paragraphs: ["在电视盒子或手机上务必确保国内爱优腾和 B站常规区走直连，免得国内追剧消耗宝贵境外流量。"] },
      { id: "premium-alt", heading: "二、需要纯专线大流量的进阶备选", paragraphs: ["若预算充裕且看重纯 IPLC/IEPL 专线 4K，也可对比闪跃进阶版（¥46 / 360GB）与隐形人主力版（¥48 / 350GB）。"] }
    ],
    sources: ["Fastizi.blog 性价比排行榜实算"],
    relatedLinks: [
      { label: "性价比每 GB 排行榜", path: "ranking/value/index.html" },
      { label: "YouTube 4K 缓冲排查", path: "blog/youtube-4k-buffering-fix/index.html" }
    ]
  },
  {
    section: "blog",
    slug: "how-fastizi-audits-data",
    title: "Fastizi.blog 资料核验方法公开：为什么我们拒绝写虚构测速跑分？ - Fastizi.blog",
    description: "透明说明本站机场数据库如何汇总外部公开参数、区分月付/年付/不限时，并坚持对未实测指标标注尚未核实。",
    h1: "为什么我们不贴假测速截图？Fastizi.blog 机场数据库核验准则",
    categoryLabel: "站点理念",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "网络上有大量网站随便生成几张“1000Mbps 零丢包”假测速图来诱导下单。Fastizi.blog 坚持只展示可追溯的公开套餐价格、流量配额、协议与优惠码，用统一数学公式透明折算每 GB 单价，并在没有执行本地连续实测前把速率数据统一标注为“尚未核实”。",
    sections: [
      { id: "rule-1", heading: "一、月付、年付、按量绝不混排", paragraphs: ["年付低月均价与不限时流量包在排行榜中均严格拆表展示，避免误导新手对真实月付成本的判断。"] },
      { id: "rule-2", heading: "二、推广披露与负面提示独立保留", paragraphs: ["哪怕页面包含推广链接，各品牌的局限与购买前注意事项依然完整保留。"] }
    ],
    sources: ["Fastizi.blog 编辑政策"],
    relatedLinks: [
      { label: "编辑政策完整说明", path: "editorial-policy/index.html" },
      { label: "关于我们", path: "about/index.html" }
    ]
  }
];
