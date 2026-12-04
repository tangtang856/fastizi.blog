// 由 src/data/airports.ts 自动同步生成，勿手动重复维护价格
window.FASTIZI_AIRPORTS = [
  {
    "id": "just-my-socks",
    "name": "Just My Socks",
    "slug": "just-my-socks",
    "lineType": "CN2 GIA / AS9929 / 香港 IPLC 专线",
    "startingPriceText": "$5.88/月起",
    "representativeTraffic": "500GB/月（LA 500）",
    "costPerGBText": "约 ¥0.072/GB（LA 1000）",
    "regions": [
      "美国洛杉矶",
      "英国伦敦",
      "中国香港",
      "日本东京"
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray (VMess)"
    ],
    "deviceLimit": "按套餐区分：入门档 3–5 台，1000GB 档位起不限设备",
    "aiSupport": [
      "官方标注 IPLC HK 支持 ChatGPT / Claude；其余美欧节点视目标风控而定（尚未实测）"
    ],
    "streamingSupport": [
      "原生节点支持部分流媒体，全量流媒体解锁列表尚未核实"
    ],
    "advantages": [
      "搬瓦工官方直接运营，运营稳定性与续存记录透明",
      "支持节点 IP 封锁后自动检测与即时更换，维护省心",
      "LA 1000 档位按美元折算后每 GB 成本较低且不限设备"
    ],
    "disadvantages": [
      "以美元计价，受汇率波动影响",
      "节点地区数量远少于主流多地区中转机场（无东南亚/小众国家全覆盖）",
      "主域名在部分地区直连受限，通常需通过官方镜像站访问"
    ],
    "statusLabel": "官方公开资料（未包含实时测速）",
    "lastVerified": "2026-12-04"
  },
  {
    "id": "wgetcloud",
    "name": "WgetCloud",
    "slug": "wgetcloud",
    "lineType": "多线 BGP 入口 + 专线加速（含自建香港机房）",
    "startingPriceText": "¥69/月起",
    "representativeTraffic": "140GB/月（基础专线（参考月付档））",
    "costPerGBText": "约 ¥0.493/GB（基础专线（参考月付档））",
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡",
      "美国",
      "冷门地区（精品档）"
    ],
    "protocols": [
      "Trojan"
    ],
    "deviceLimit": "限制同时在线公网 IP 数（常规档 3 个，精品档 3–5 个）",
    "aiSupport": [
      "新加坡/日本/美国节点声明支持 ChatGPT（部分香港节点受限）"
    ],
    "streamingSupport": [
      "主流港台日新美节点声明支持 Netflix 与 Disney+"
    ],
    "advantages": [
      "采用严格节点分组机制与动态限速，抑制单一用户占满带宽",
      "主力全面使用 Trojan 协议，抗干扰特征较稳定",
      "提供多档周期递增流量机制"
    ],
    "disadvantages": [
      "起步月费门槛高于平价中转机场，不适合极低预算",
      "部分时期会临时调整或限制月付购买入口（实时库存尚未核实）",
      "基础与优质档均限制同时在线公网 IP 数量（3 个）"
    ],
    "statusLabel": "官方公开资料（未包含实时测速）",
    "lastVerified": "2026-12-04"
  },
  {
    "id": "tag-internet",
    "name": "TAG 机场",
    "slug": "tag-internet",
    "lineType": "IEPL 国际内网专线（含多国家宽/商宽节点）",
    "startingPriceText": "¥99/月起",
    "representativeTraffic": "500GB/月（Silver 个人白银（月付））",
    "costPerGBText": "约 ¥0.198/GB（Silver 个人白银（月付））",
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国",
      "欧洲/南美/东南亚等冷门地区"
    ],
    "protocols": [
      "Shadowsocks (SS)"
    ],
    "deviceLimit": "常规个人套餐限制 10 个在线 IP / 设备",
    "aiSupport": [
      "官方声明支持 ChatGPT、Claude、Gemini 等主流 AI 平台"
    ],
    "streamingSupport": [
      "官方声明支持 Netflix、Disney+、HBO、Hulu（TikTok 部分地区需配合全局模式，不保证 100% 稳定）"
    ],
    "advantages": [
      "冷门国家与原生家宽/商宽节点覆盖面在同业中较少见",
      "IEPL 专线过境在敏感时期连接稳定性表现口碑较好",
      "支持最多 10 个并发在线 IP，对多设备个人用户较宽裕"
    ],
    "disadvantages": [
      "纯月付门槛较高（白银月付参考约 ¥99 起），普通轻度用户成本偏高",
      "严禁分享订阅，风控触发封号且普遍遵循无退款规则",
      "海外 IP（含港澳台）直接访问官网管理后台可能受限"
    ],
    "statusLabel": "官方公开资料（未包含实时测速）",
    "lastVerified": "2026-12-04"
  },
  {
    "id": "qingyunti",
    "name": "青云梯",
    "slug": "qingyunti",
    "lineType": "全系 IPLC 国际内网专线",
    "startingPriceText": "¥25/月起",
    "representativeTraffic": "150GB/月（VIP 1（月付））",
    "costPerGBText": "约 ¥0.142/GB（VIP 3（月付））",
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国等常规主力地区"
    ],
    "protocols": [
      "Shadowsocks (SS)"
    ],
    "deviceLimit": "官方声明全系不限制同时在线设备数量",
    "aiSupport": [
      "官方资料声明对 ChatGPT、Claude、Gemini 等主流 AI 解锁支持较好"
    ],
    "streamingSupport": [
      "声明支持 Netflix、Disney+、YouTube 等常规流媒体"
    ],
    "advantages": [
      "VIP 1 月付 ¥25 起即可获得 150GB IPLC 专线流量，月付性价比突出",
      "全系不限设备连接数，适合手机、电脑、平板多终端自用",
      "月付方案齐全，无需为试用而承担年付风险"
    ],
    "disadvantages": [
      "主要覆盖常规热门地区，冷门小众国家节点不如 TAG 丰富",
      "不限设备不代表允许公开分享订阅，公开传播触发风控将被封号且不退款",
      "具体实时节点负载与晚高峰带宽未经过本站实测验证"
    ],
    "statusLabel": "官方公开资料（未包含实时测速）",
    "lastVerified": "2026-12-04"
  },
  {
    "id": "gatern",
    "name": "Gatern",
    "slug": "gatern",
    "lineType": "BGP 中转 + IPLC 专线",
    "startingPriceText": "¥24/月起",
    "representativeTraffic": "110GB/月（Nano 纳米版（参考月付））",
    "costPerGBText": "尚未核实",
    "regions": [
      "香港",
      "台湾",
      "日本",
      "韩国",
      "新加坡",
      "美国",
      "印度/菲律宾/土耳其/阿根廷/欧洲等 40+ 地区"
    ],
    "protocols": [
      "Shadowsocks (SS)",
      "历史支持 VMess"
    ],
    "deviceLimit": "官方声明不限同时在线设备数量",
    "aiSupport": [
      "部分原生/欧美节点可用于 AI 访问（全节点 AI 解锁率尚未核实）"
    ],
    "streamingSupport": [
      "公开资料声明支持 Netflix、Hulu、HBO、TVB、动画疯等"
    ],
    "advantages": [
      "提供高达 40 余个国家与地区的节点选择，涵盖多国冷门地区",
      "支持不限在线设备数量，并设有不限时按量流量包适合备用",
      "已由早期 VMess 全面升级支持 Shadowsocks 专线接入"
    ],
    "disadvantages": [
      "部分细分套餐档位与即时定价需登录官网后台才可确认，公开资料存在版本差异",
      "国内主域访问可能受屏蔽影响，需通过官方导航或 GitHub 通道获取最新地址"
    ],
    "statusLabel": "尚未核实（仅参考历史公开档案）",
    "lastVerified": "2026-12-04"
  }
];
