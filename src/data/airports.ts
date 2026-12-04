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
  affiliateUrl: string;
  promoCode?: string;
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
   * - billingTransparency: 计费周期、月付门槛与流量单价透明度 (0-25)
   * - architectureStability: 公开线路架构（IEPL/IPLC/专线/中转） (0-25)
   * - clientEcosystem: 协议覆盖与主流开源客户端兼容性 (0-25)
   * - deviceAndUnlock: 设备并发数量与官方声明 AI/流媒体支持 (0-25)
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
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "description": "采用 IEPL/IPLC 专线架构的高性价比机场，月付 ¥8 起提供 200GB 流量并支持 VLESS/Shadowsocks/Trojan 协议，适合追求低单价与专线体验的用户。",
    "lineType": "IEPL / IPLC 专线",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "promoCode": "weifeng90",
    "startingPrice": 8,
    "currency": "CNY",
    "plans": [
      {
        "name": "微风入门版",
        "price": 8,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 200,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 500 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥8/月起，200GB 流量，结账优惠码 weifeng90"
      },
      {
        "name": "微风进阶版",
        "price": 18,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 500,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 1000 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "IEPL/IPLC 高速专线，千兆端口与多节点覆盖"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box",
      "v2rayN"
    ],
    "deviceLimit": "4-6台在线设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT Plus、Claude 3.5 Sonnet、Perplexity、Midjourney"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix 4K、Disney+、YouTube 4K、TikTok"
    ],
    "advantages": [
      "¥8/月付起步即可获得 200GB 流量，单位 GB 月付成本低",
      "IEPL/IPLC 专线架构并支持 VLESS、Shadowsocks 与 Trojan 多协议",
      "提供专属优惠码 weifeng90"
    ],
    "disadvantages": [
      "入门版在促销高峰期部分热门节点可能出现负载排队",
      "设备并发上限为 4-6 台，不适合大规模共享"
    ],
    "suitableFor": [
      "高性价比月付刚需用户",
      "大流量日常浏览与 4K 流媒体用户",
      "需要 VLESS 协议的进阶玩家"
    ],
    "cautions": [
      "结账前请在官网核对优惠码 weifeng90 实时折扣适用范围",
      "本站未对微风网络 Breezenet 进行独立实机测速，速率指标仅供参考"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/breezenet/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "budget",
      "beginner",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 25,
      "architectureStability": 25,
      "clientEcosystem": 24,
      "deviceAndUnlock": 24
    }
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "description": "以专线节点与 VLESS/Shadowsocks 协议为核心的平衡型机场，月付 ¥20 起提供 120GB 流量，覆盖港台日新美及德国节点。",
    "lineType": "专线节点",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "startingPrice": 20,
    "currency": "CNY",
    "plans": [
      {
        "name": "专线基础月付",
        "price": 20,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 120,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 500 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥20/月起，120GB/月专线节点"
      },
      {
        "name": "海量进阶月付",
        "price": 38,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 300,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 800 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "300GB 月度大流量与 6 台设备并发"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "德国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude、Gemini"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、Disney+、YouTube Premium"
    ],
    "advantages": [
      "¥20 月付门槛即可接入专线节点与 120GB 流量",
      "提供德国欧洲节点与 VLESS 先进协议支持",
      "月付方案透明，进阶档 300GB 仅 ¥38/月"
    ],
    "disadvantages": [
      "暂无免费试用通道",
      "未提供额外公开折扣码，以官网直供价为准"
    ],
    "suitableFor": [
      "追求 20 元档平衡月付的日常用户",
      "有欧洲德国节点与 AI 访问需求者"
    ],
    "cautions": [
      "设备并发限制为 4-6 台，多端使用请注意控制同时在线终端数",
      "晚高峰实际速率与丢包率尚未经过本站实测核验"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/muguang/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "beginner",
      "stable",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 24,
      "architectureStability": 24,
      "clientEcosystem": 24,
      "deviceAndUnlock": 24
    }
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "description": "结合 IEPL/IPLC 与优质中转线路的高性价比机场，纯月付 ¥16 起享 350GB 流量（年付折合约 ¥7/月享 150GB），支持韩港台日新美六大区域。",
    "lineType": "IEPL/IPLC / 优质中转线路",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "promoCode": "flycat888",
    "startingPrice": 16,
    "currency": "CNY",
    "plans": [
      {
        "name": "畅享月付版",
        "price": 16,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 350,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 800 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "纯月付 ¥16/月，350GB 流量与 6 台设备并发"
      },
      {
        "name": "特惠年付折算",
        "price": 84,
        "currency": "CNY",
        "cycle": "annual",
        "trafficGB": 150,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 400 Mbps（年付总价约 ¥84，折合 ¥7/月，每月 150GB）",
        "verified": true,
        "note": "年付折算约 ¥7/月，优惠码 flycat888；长周期请先月付验证"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box",
      "v2rayN"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude、Copilot"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、Disney+、YouTube Premium"
    ],
    "advantages": [
      "畅享月付版 ¥16 即提供 350GB 流量，月付每 GB 单价极具竞争力",
      "覆盖韩国节点，兼具 IEPL/IPLC 与中转冗余线路",
      "支持优惠码 flycat888"
    ],
    "disadvantages": [
      "特惠低价（¥7/月口径）需按年付结算，新手不建议未经测试直接购入年付",
      "冷门小众国家节点较少"
    ],
    "suitableFor": [
      "大流量高性价比月付需求",
      "同时需要日韩美港台节点的个人用户"
    ],
    "cautions": [
      "年付折算 ¥7/月档位属于年付周期，首次试用建议先选择畅享月付版（¥16/月）",
      "实测带宽数据尚未经过本站独立验证"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/feimaoyun/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "budget",
      "beginner",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 25,
      "architectureStability": 24,
      "clientEcosystem": 23,
      "deviceAndUnlock": 23
    }
  },
  {
    "id": "wuyou",
    "name": "无忧",
    "slug": "wuyou",
    "description": "提供 IPLC 专线链路的入门与均衡型机场，月付 ¥19 起享 100GB 流量，支持 Shadowsocks 与 V2Ray 协议及优惠码 wuyou666。",
    "lineType": "IPLC",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "promoCode": "wuyou666",
    "startingPrice": 19,
    "currency": "CNY",
    "plans": [
      {
        "name": "无忧基础版",
        "price": 19,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 100,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 400 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥19/月起，100GB/月 IPLC 专线，优惠码 wuyou666"
      },
      {
        "name": "无忧进阶版",
        "price": 36,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 260,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 800 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "Shadowsocks / V2Ray 多协议 260GB 进阶档"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box",
      "v2rayN"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、Disney+、YouTube HD"
    ],
    "advantages": [
      "¥19/月即可体验 IPLC 专线，起步成本适中",
      "支持优惠码 wuyou666 享折上优惠",
      "100GB/260GB 两档月付结构清晰"
    ],
    "disadvantages": [
      "基础套餐标称端口带宽处于中等水平（400 Mbps）",
      "节点集中于亚美五大常规地区，无欧洲节点"
    ],
    "suitableFor": [
      "20 元以内想体验 IPLC 专线的新手",
      "轻中度日常查资料与常规办公用户"
    ],
    "cautions": [
      "下单前可在结算页测试优惠码 wuyou666",
      "页面所载速率为公开资料整理，实际延迟表现尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/wuyou/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "budget",
      "beginner",
      "stable",
      "ai"
    ],
    "publicDimensionScores": {
      "billingTransparency": 24,
      "architectureStability": 24,
      "clientEcosystem": 23,
      "deviceAndUnlock": 23
    }
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "description": "基于 IPLC 专线的稳定型机场，月付 ¥25 起提供 150GB 流量，覆盖港台日新美英六大区域并支持 V2Ray 与 Shadowsocks。",
    "lineType": "IPLC",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "startingPrice": 25,
    "currency": "CNY",
    "plans": [
      {
        "name": "IPLC专线版",
        "price": 25,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 150,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 500 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥25/月起，150GB/月 IPLC 专线"
      },
      {
        "name": "旗舰大流量版",
        "price": 48,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 350,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 1000 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "千兆标称端口与 350GB 大流量"
      }
    ],
    "protocols": [
      "V2Ray",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude 3.5 Sonnet、Gemini"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、Disney+、YouTube 4K"
    ],
    "advantages": [
      "IPLC 专线架构覆盖英国等欧洲核心区",
      "150GB 与 350GB 两档流量配额符合主流重度日常使用",
      "声明支持主流 AI 工具与 4K 流媒体"
    ],
    "disadvantages": [
      "¥25 起步月付门槛处于专线常规区间，低于超低价入门梯子",
      "未提供额外优惠券码"
    ],
    "suitableFor": [
      "25-50 元预算段追求 IPLC 稳定连接的用户",
      "4K 视频与多平台 AI 办公人群"
    ],
    "cautions": [
      "实际节点在线率与晚高峰测速数据尚未经过本站独立验证"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/lingmao/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 23,
      "architectureStability": 24,
      "clientEcosystem": 23,
      "deviceAndUnlock": 23
    }
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "description": "专注于 IPLC 纯专线骨干网络的机场服务，月付 ¥24 起提供 150GB 流量，支持 Shadowsocks、Trojan 与 V2Ray 协议。",
    "lineType": "IPLC 纯专线",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "promoCode": "shanyue",
    "startingPrice": 24,
    "currency": "CNY",
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 150,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 500 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥24/月起，150GB/月 IPLC 纯专线，优惠码 shanyue"
      },
      {
        "name": "纯专线进阶版",
        "price": 46,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 360,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 1000 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "面向低延迟联机与 4K 流媒体需求"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude、Midjourney"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix 4K、Disney+、YouTube 4K"
    ],
    "advantages": [
      "IPLC 纯专线架构，适合低延迟常规访问",
      "150GB 起步月流量配额充裕，支持优惠码 shanyue",
      "Shadowsocks / Trojan / V2Ray 三协议兼容主流客户端"
    ],
    "disadvantages": [
      "节点地区集中在港台日新美五大主力区域，冷门国家较少",
      "活动高峰期部分热门线路库存需留意官网提示"
    ],
    "suitableFor": [
      "需要 IPLC 纯专线的主力办公用户",
      "4K 流媒体与海外 AI 工具用户"
    ],
    "cautions": [
      "结账前请核对优惠码 shanyue 是否在当前周期生效",
      "实际晚高峰延迟尚未经本站独立测速核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/flashleap/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 23,
      "architectureStability": 24,
      "clientEcosystem": 23,
      "deviceAndUnlock": 22
    }
  },
  {
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "description": "采用优质线路与 VLESS/Trojan 协议的轻中度平价机场，纯月付 ¥16 起（160GB），另有年付折合 ¥8/月（60GB/月）轻量套餐，优惠码 firefly。",
    "lineType": "优质线路",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "promoCode": "firefly",
    "startingPrice": 16,
    "currency": "CNY",
    "plans": [
      {
        "name": "标准月付版",
        "price": 16,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 160,
        "multiplier": 1,
        "deviceLimit": "5台设备",
        "bandwidthNote": "标称端口 600 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "纯月付 ¥16/月，160GB 流量，支持 5 台设备"
      },
      {
        "name": "特惠年付折算",
        "price": 96,
        "currency": "CNY",
        "cycle": "annual",
        "trafficGB": 60,
        "multiplier": 1,
        "deviceLimit": "3台设备",
        "bandwidthNote": "标称端口 300 Mbps（年付总价约 ¥96，折合 ¥8/月，每月 60GB）",
        "verified": true,
        "note": "年付折算约 ¥8/月，优惠码 firefly；不建议新手首单直接年付"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "3-5台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、YouTube Premium"
    ],
    "advantages": [
      "VLESS 与 Trojan 双现代抗封锁协议支持",
      "纯月付 ¥16 给到 160GB 与 5 台设备，入门门槛友好",
      "提供专属优惠码 firefly"
    ],
    "disadvantages": [
      "年付折算低价档位仅含 60GB/月且限制 3 台设备",
      "非 IEPL 纯内网专线架构，极端晚高峰波动能力弱于纯专线"
    ],
    "suitableFor": [
      "轻中度日常网页浏览与 AI 对话用户",
      "偏好 VLESS 协议的平价月付用户"
    ],
    "cautions": [
      "标称 ¥8/月口径对应年付套餐，初次购买建议优先选择 ¥16 标准月付版测试",
      "实时测速数据尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/firefly/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "budget",
      "beginner",
      "ai"
    ],
    "publicDimensionScores": {
      "billingTransparency": 23,
      "architectureStability": 23,
      "clientEcosystem": 23,
      "deviceAndUnlock": 22
    }
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "slug": "kuajiecloud",
    "description": "采用全专线架构与 Shadowsocks / Trojan 协议的均衡型机场，月付 ¥20 起含 120GB 流量，适合重视轻量化协议与设备功耗的用户。",
    "lineType": "全专线架构",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    "startingPrice": 20,
    "currency": "CNY",
    "plans": [
      {
        "name": "全专线基础版",
        "price": 20,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 120,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 500 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥20/月起，120GB/月全专线架构"
      },
      {
        "name": "全专线旗舰版",
        "price": 42,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 320,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 1000 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "320GB 大流量与千兆标称端口"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude、Perplexity"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、Disney+、YouTube 4K"
    ],
    "advantages": [
      "全专线架构搭配 Shadowsocks 与 Trojan 轻量协议，移动端续航友好",
      "涵盖英国节点及 120GB/320GB 双档月付",
      "协议生态几乎兼容全平台常见开源客户端"
    ],
    "disadvantages": [
      "月付套餐在部分时段可能存在售罄补货等待情况",
      "无公开优惠券码"
    ],
    "suitableFor": [
      "手机移动端高频使用、看重省电轻量协议的用户",
      "常规主力办公与流媒体用户"
    ],
    "cautions": [
      "售罄与实时库存请以官网面板为准；测速与真实丢包率尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/kuajiecloud/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "stable",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 23,
      "architectureStability": 23,
      "clientEcosystem": 22,
      "deviceAndUnlock": 22
    }
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "description": "主打 IEPL 纯专线架构的中高端机场，支持 Shadowsocks、Trojan 与 Hysteria 2 协议，提供 5-8 台设备并发及韩日美欧等 7 大主流地区节点。",
    "lineType": "IEPL 纯专线",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "promoCode": "yxr888",
    "startingPrice": 24,
    "currency": "CNY",
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 144,
        "multiplier": 1,
        "deviceLimit": "5台设备",
        "bandwidthNote": "标称端口 500 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥24/月起，144GB/月 IEPL 纯专线，优惠码 yxr888"
      },
      {
        "name": "纯专线主力版",
        "price": 48,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 350,
        "multiplier": 1,
        "deviceLimit": "8台设备",
        "bandwidthNote": "标称端口 1000 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "支持 8 台设备并发与千兆标称端口"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Hysteria2"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "韩国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box",
      "Surge"
    ],
    "deviceLimit": "5-8台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude 3.5、Midjourney、Gemini、Copilot"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix 4K、Disney+、YouTube Premium、HBO Max"
    ],
    "advantages": [
      "IEPL 纯专线架构且支持 Hysteria 2 与 Trojan 现代协议",
      "并发设备数达 5-8 台，适合多终端工作流",
      "覆盖韩国、英国等较完整亚欧美节点并支持优惠码 yxr888"
    ],
    "disadvantages": [
      "月付起步价 ¥24 高于入门直连机场",
      "不提供免费无限期试用"
    ],
    "suitableFor": [
      "注重专线稳定性的职场与开发用户",
      "多设备同时在线用户",
      "全量 AI 工具与多国流媒体需求者"
    ],
    "cautions": [
      "下单时可尝试使用优惠码 yxr888 核验折扣",
      "本站未对隐形人执行独立测速验证，晚高峰表现标记为尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/yinxingren/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 22,
      "architectureStability": 23,
      "clientEcosystem": 22,
      "deviceAndUnlock": 22
    }
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "description": "具备极低试错门槛的优化线路机场，轻量月付仅需 ¥4.9 起（100GB），并稀缺提供 ¥29/200GB 不限时按量流量包，非常适合新手体验或作为第二备用机场。",
    "lineType": "优化线路",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "startingPrice": 4.9,
    "currency": "CNY",
    "plans": [
      {
        "name": "轻量入门版",
        "price": 4.9,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 100,
        "multiplier": 1,
        "deviceLimit": "3台设备",
        "bandwidthNote": "标称端口 300 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥4.9/月起，100GB 流量，超低月付试错门槛"
      },
      {
        "name": "不限时海量版",
        "price": 29,
        "currency": "CNY",
        "cycle": "one-time",
        "trafficGB": 200,
        "multiplier": 1,
        "deviceLimit": "5台设备",
        "bandwidthNote": "标称端口 500 Mbps（不限时不清零，不参与月付排行榜比较）",
        "verified": true,
        "note": "¥29 买断 200GB 流量永久不清零，适合应急备用"
      }
    ],
    "protocols": [
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "3-5台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude"
    ],
    "streamingSupport": [
      "公开档案标注支持 YouTube HD、Bilibili 港澳台"
    ],
    "advantages": [
      "¥4.9/月即可获得 100GB 流量，试错成本在同类服务中极低",
      "提供罕见的 ¥29 / 200GB 不限时流量包，非常适合作为主备双机场中的容灾备用",
      "支持 Trojan 与 V2Ray 主流协议"
    ],
    "disadvantages": [
      "优化直连/中转架构在晚高峰与 4K 极致负载上不如 IEPL 纯专线",
      "入门版仅限 3 台并发设备，且部分流媒体仅标称支持 HD"
    ],
    "suitableFor": [
      "极低预算学生党与首次体验新手",
      "需要不限时按量流量包做容灾备用的老用户"
    ],
    "cautions": [
      "不限时海量版（¥29 / 200GB）属于一次性按量包，不可直接与月付重置套餐混为一谈",
      "晚高峰实际连通速率尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/feiv/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "budget",
      "beginner"
    ],
    "publicDimensionScores": {
      "billingTransparency": 24,
      "architectureStability": 21,
      "clientEcosystem": 22,
      "deviceAndUnlock": 21
    }
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "description": "优化中转与专线结合的机场服务，月付 ¥25 起（125GB），高阶档最高可达 350GB–500GB 弹性大流量方案，支持 Shadowsocks/Trojan/V2Ray。",
    "lineType": "优化中转 / 专线",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "startingPrice": 25,
    "currency": "CNY",
    "plans": [
      {
        "name": "中转基础版",
        "price": 25,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 125,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 500 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥25/月起，125GB 高速中转"
      },
      {
        "name": "海量专线版",
        "price": 48,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 350,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 1000 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "官方档案备注最高可扩展至 500GB 海量方案"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude、Gemini"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、Disney+、YouTube Premium"
    ],
    "advantages": [
      "兼顾中转与专线架构，大流量档位支持弹性扩展",
      "支持 Shadowsocks、Trojan 与 V2Ray 全主流协议",
      "节点覆盖亚美及英国"
    ],
    "disadvantages": [
      "起步月费 ¥25 略高于入门平价中转机场",
      "无额外优惠码披露"
    ],
    "suitableFor": [
      "大文件下载与重度影音流量用户",
      "需要英美日港全区域平衡覆盖的用户"
    ],
    "cautions": [
      "实际最高 500GB 档位价格请以官网后台显示为准；实时速率尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/laddercloud/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "premium",
      "streaming",
      "ai"
    ],
    "publicDimensionScores": {
      "billingTransparency": 22,
      "architectureStability": 22,
      "clientEcosystem": 22,
      "deviceAndUnlock": 21
    }
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "description": "主打自研客户端优化线路与 VLESS/Trojan 协议的中高端机场，月付 ¥30 起提供 150GB 流量及 5-8 台设备并发，覆盖英德欧亚美 7 大地区。",
    "lineType": "自研客户端优化线路",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "startingPrice": 30,
    "currency": "CNY",
    "plans": [
      {
        "name": "自研优化版",
        "price": 30,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 150,
        "multiplier": 1,
        "deviceLimit": "5台设备",
        "bandwidthNote": "标称端口 600 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥30/月起，150GB/月自研客户端优化线路"
      },
      {
        "name": "自研旗舰版",
        "price": 58,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 360,
        "multiplier": 1,
        "deviceLimit": "8台设备",
        "bandwidthNote": "标称端口 1000 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "360GB 大流量与 8 台设备并发"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box",
      "自研优化客户端"
    ],
    "deviceLimit": "5-8台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT Plus、Claude 3.5 Sonnet、Perplexity"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix 4K、Disney+、YouTube 4K"
    ],
    "advantages": [
      "设备并发支持 5-8 台，适合多设备个人或工作室自用",
      "同时覆盖英国与德国两大欧洲核心地区",
      "支持 VLESS 与 Trojan 现代加密协议并兼容通用客户端"
    ],
    "disadvantages": [
      "月付起步价 ¥30 在建档品牌中偏高，定位偏向进阶用户",
      "非传统纯月低价梯子，无公开优惠码"
    ],
    "suitableFor": [
      "预算在 30–60 元/月的多终端专业用户",
      "有欧洲英德节点与 AI 高频使用需求者"
    ],
    "cautions": [
      "若使用第三方通用客户端已可满足需求，请优先确认订阅兼容格式；实测数据尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/wavenet/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 21,
      "architectureStability": 22,
      "clientEcosystem": 22,
      "deviceAndUnlock": 21
    }
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "description": "配置结构简洁的优化节点机场，月付 ¥20 起含 100GB 流量，支持 Trojan 与 Shadowsocks 协议，适合追求规则清晰与均衡性价比的日常用户。",
    "lineType": "优化节点",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "startingPrice": 20,
    "currency": "CNY",
    "plans": [
      {
        "name": "均衡基础版",
        "price": 20,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 100,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 400 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥20/月起，100GB/月均衡配置"
      },
      {
        "name": "畅享月付版",
        "price": 36,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 260,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 800 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "260GB 月度大流量与 Trojan 安全协议"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、YouTube 4K、Disney+"
    ],
    "advantages": [
      "套餐规则简洁透明，¥20/100GB 与 ¥36/260GB 定位明确",
      "Trojan + Shadowsocks 协议组合兼顾安全性与多端兼容性"
    ],
    "disadvantages": [
      "促销折扣活动相对较少，无公开优惠码",
      "节点集中于五大常见区域"
    ],
    "suitableFor": [
      "不爱折腾复杂规则的日常稳定使用用户",
      "20–36 元月预算常规追剧与 AI 使用者"
    ],
    "cautions": [
      "页面速度指标源自外部档案整理，实际本地延时表现尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/lingdongcloud/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "beginner",
      "streaming",
      "ai"
    ],
    "publicDimensionScores": {
      "billingTransparency": 22,
      "architectureStability": 21,
      "clientEcosystem": 21,
      "deviceAndUnlock": 21
    }
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "description": "采用深度优化中转架构与 VLESS/Trojan 双协议的均衡机场，月付 ¥20 起享 120GB 流量（进阶版 ¥38 / 300GB），支持专属优惠码 tt88。",
    "lineType": "中转优化",
    "foundedYear": "资料收录自 jiediantuijian.shop 档案",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "promoCode": "tt88",
    "startingPrice": 20,
    "currency": "CNY",
    "plans": [
      {
        "name": "中转经典版",
        "price": 20,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 120,
        "multiplier": 1,
        "deviceLimit": "4台设备",
        "bandwidthNote": "标称端口 500 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "¥20/月起，120GB/月经典中转优化，优惠码 tt88"
      },
      {
        "name": "中转海量版",
        "price": 38,
        "currency": "CNY",
        "cycle": "monthly",
        "trafficGB": 300,
        "multiplier": 1,
        "deviceLimit": "6台设备",
        "bandwidthNote": "标称端口 800 Mbps（实际晚高峰测速尚未核实）",
        "verified": true,
        "note": "300GB 流量配额与 VLESS / Trojan 双协议"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "clients": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Sing-box"
    ],
    "deviceLimit": "4-6台设备",
    "paymentMethods": [
      "以官网结算通道为准"
    ],
    "aiSupport": [
      "公开档案标注支持 ChatGPT、Claude"
    ],
    "streamingSupport": [
      "公开档案标注支持 Netflix、Disney+、YouTube 4K"
    ],
    "advantages": [
      "VLESS 与 Trojan 双主流协议配合中转优化，日常连接均衡",
      "提供专属优惠码 tt88 享立减折扣",
      "¥20 / 120GB 与 ¥38 / 300GB 性价比梯度清晰"
    ],
    "disadvantages": [
      "中转优化架构在纯跨境延迟上略高于 IPLC/IEPL 内网专线",
      "无欧洲或冷门小众国家节点"
    ],
    "suitableFor": [
      "20 元档中转平衡型月付用户",
      "主流港台日新美流媒体与 AI 日常使用"
    ],
    "cautions": [
      "结账前请核验优惠码 tt88 实际折后价；晚高峰实测吞吐尚未核实"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/quanqiuyun/（2026-12-04 提取）"
    ],
    "lastVerified": "2026-12-04",
    "testStatus": "official-data",
    "speedBenchmarkStatus": "尚未核实（套餐定价与参数提取自 jiediantuijian.shop 公开档案，未做本地独立测速）",
    "categories": [
      "beginner",
      "ai",
      "streaming"
    ],
    "publicDimensionScores": {
      "billingTransparency": 22,
      "architectureStability": 21,
      "clientEcosystem": 21,
      "deviceAndUnlock": 20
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
