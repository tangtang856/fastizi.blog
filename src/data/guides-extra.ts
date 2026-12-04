import type { EditorialArticle } from "./editorial";

const TODAY = "2026-12-04";

export const EXTRA_GUIDES: EditorialArticle[] = [
  {
    section: "guides",
    slug: "v2rayn-setup",
    title: "Windows v2rayN 安装与机场订阅配置完整教程 - Fastizi.blog",
    description: "Windows 系统使用开源客户端 v2rayN 导入机场订阅、切换 Xray/Sing-box 内核与启用路由分流的图文指南。",
    h1: "Windows v2rayN 客户端安装与机场订阅配置教程",
    categoryLabel: "使用教程 · Windows",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "v2rayN 是 Windows 平台轻量且功能强大的开源代理客户端，原生支持 Xray-core 与 Sing-box 双核心。从 GitHub 下载带有内核的完整压缩包解压后，在“订阅分组”添加机场订阅链接并更新，即可在底部开启系统代理或 Tun 模式。",
    sections: [
      {
        id: "download-v2rayn",
        heading: "一、下载含核心的 v2rayN 版本",
        paragraphs: ["前往 v2rayN 官方 GitHub Release 页面下载带 Core 的完整包（如 v2rayN-windows-64-With-Core.zip），若只下载纯界面包会提示找不到 Xray 或 Sing-box 内核。", "解压至非系统盘纯英文路径文件夹（如 D:\\Tools\\v2rayN），避免权限或中文路径问题。"]
      },
      {
        id: "subscribe-v2rayn",
        heading: "二、导入机场订阅与选择内核",
        paragraphs: ["点击顶部菜单“订阅分组 -> 订阅分组设置 -> 添加”，填入备注与机场后台复制的通用订阅地址。", "若机场节点包含 Hysteria 2 或 VLESS Reality，建议在“参数设置 -> 核心类型设置”中确认核心匹配，点击“更新全部订阅（不通过代理）”。"]
      },
      {
        id: "system-proxy-v2rayn",
        heading: "三、开启绕过大陆路由与系统代理",
        paragraphs: ["将底部“路由”切换为“绕过大陆（Whitelist）”，防止访问国内站点也消耗机场流量；接着将“系统代理”切换为“自动配置系统代理”。"]
      }
    ],
    sources: ["v2rayN 开源项目文档", "Xray-core / Sing-box 路由配置规范"],
    relatedLinks: [
      { label: "Windows Clash Verge Rev 教程", path: "guides/windows/index.html" },
      { label: "主流代理协议解析", path: "glossary/protocols/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "clash-verge-tun-mode",
    title: "Clash Verge Rev 开启 TUN 虚拟网卡模式教程（接管游戏与终端） - Fastizi.blog",
    description: "讲解 Clash Verge Rev 安装服务模式（Service Mode）与开启 TUN 虚拟网卡模式接管命令行、桌面客户端与游戏流量的完整步骤。",
    h1: "Clash Verge Rev 开启 TUN 模式（虚拟网卡全局接管）教程",
    categoryLabel: "使用教程 · Windows",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "普通系统代理仅对浏览器及少数遵循 HTTP 代理的应用生效；开启 TUN 虚拟网卡模式后，系统所有 TCP/UDP 流量（包括命令行终端、Docker、桌面端游戏和部分不走系统代理的软件）都会被统一交由 Mihomo 内核规则分流。",
    sections: [
      {
        id: "install-service",
        heading: "一、安装并激活服务模式（Service Mode）",
        paragraphs: ["在 Windows 下启用 TUN 模式需要管理员权限。打开 Clash Verge Rev“设置”，找到“服务模式（Service Mode）”点击右侧小盾牌安装系统服务。", "安装完成后重启一次客户端，确认服务状态变为“已安装且运行中”。"]
      },
      {
        id: "enable-tun",
        heading: "二、开启 TUN 模式并关闭系统代理",
        paragraphs: ["在“设置”中打开“TUN 模式”开关，并将“系统代理”保持关闭状态即可避免重复代理环路。", "若开启 TUN 后出现国内 DNS 解析缓慢，检查覆写配置中的 DNS 模式是否启用了 fake-ip 与国内直连 DNS 分流。"]
      }
    ],
    sources: ["Clash Verge Rev Service Mode 官方说明", "Mihomo TUN 栈技术文档"],
    relatedLinks: [
      { label: "Windows Clash Verge Rev 基础教程", path: "guides/windows/index.html" },
      { label: "macOS 终端代理配置", path: "guides/macos-terminal-proxy/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "windows-bypass-lan",
    title: "Windows 开梯子后无法访问内网OA或路由器后台怎么办？绕过局域网设置 - Fastizi.blog",
    description: "解决开启代理后内网系统、NAS、公司 OA 或 192.168 路由器管理页无法打开的绕过局域网配置方法。",
    h1: "Windows 开启代理后无法访问局域网/公司内网解决教程",
    categoryLabel: "使用教程 · Windows",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "开启代理后内网或公司系统打不开，通常是因为系统代理绕过列表缺失内网网段，或者 TUN 模式下规则未放行私有 IP（10.0.0.0/8、172.16.0.0/12、192.168.0.0/16）及公司内部后缀域名。",
    sections: [
      {
        id: "bypass-list",
        heading: "一、检查系统代理绕过（Bypass）列表",
        paragraphs: ["在 Clash Verge Rev“设置 -> 系统代理设置”中勾选“使用默认绕过列表”，并手动追加公司内网域名后缀（例如 *.corp.local;10.*;192.168.*）。"]
      },
      {
        id: "tun-route",
        heading: "二、TUN 模式下配置私有网段直连",
        paragraphs: ["确保规则首行包含 `GEOIP,PRIVATE,DIRECT` 或 `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve`，避免 DNS 劫持到 Fake-IP 导致无法命中本地局域网路由。"]
      }
    ],
    sources: ["RFC 1918 私有网络地址规范", "Mihomo 规则匹配顺序文档"],
    relatedLinks: [
      { label: "TUN 虚拟网卡开启教程", path: "guides/clash-verge-tun-mode/index.html" },
      { label: "代理分流规则科普", path: "blog/clash-rule-vs-global/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "windows-system-proxy-fix",
    title: "Windows 关闭梯子后浏览器彻底断网怎么修复？代理残留清理指南 - Fastizi.blog",
    description: "彻底修复 Windows 异常退出代理软件或蓝屏重启后，系统代理端口未恢复导致 Edge/Chrome 无法上网的问题。",
    h1: "Windows 退出客户端后浏览器断网（代理残留）修复教程",
    categoryLabel: "使用教程 · Windows",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "如果非正常关闭代理软件（如强制杀进程或直接关机），Windows 注册表中的系统代理地址（如 127.0.0.1:7897）不会被自动清除，导致浏览器仍尝试向已关闭端口发请求。只需在 Windows 网络设置中关闭“使用代理服务器”即可瞬间恢复。",
    sections: [
      {
        id: "manual-reset",
        heading: "一、在 Windows 设置中手动关闭代理开关",
        paragraphs: ["按 Win+I 打开系统设置 -> 网络和 Internet -> 代理 -> 手动设置代理 -> 点击“设置”并将“使用代理服务器”拨回“关”，随后点击保存。"]
      },
      {
        id: "cmd-reset",
        heading: "二、命令行一键清理 WinHTTP 代理残留",
        paragraphs: ["若部分桌面应用仍提示连接本地端口失败，以管理员身份运行终端执行 `netsh winhttp reset proxy` 并刷新 DNS 缓存 `ipconfig /flushdns`。"]
      }
    ],
    sources: ["Microsoft Windows 代理设置与 WinHTTP 文档"],
    relatedLinks: [
      { label: "订阅导入常见报错排查", path: "guides/subscription-import/index.html" },
      { label: "Windows Clash 基础教程", path: "guides/windows/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "sing-box-windows",
    title: "Windows Sing-box 客户端基础入门：轻量级下一代代理核心指南 - Fastizi.blog",
    description: "介绍 Windows 平台使用 Sing-box 原生内核或图形前端（如 Nekoray/SFI）配置现代协议机场订阅的方法。",
    h1: "Windows Sing-box 客户端基础配置与订阅转换入门",
    categoryLabel: "使用教程 · Windows",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Sing-box 是目前主流的高性能通用代理平台，原生支持 Shadowsocks、Trojan、VLESS Reality、Hysteria 2 与 TUIC。若你的机场未直接提供 Sing-box JSON 订阅，可通过支持 Sing-box 格式的客户端前端（如 Clash Verge Rev 内置 Mihomo 或兼容前端）直接托管配置。",
    sections: [
      {
        id: "singbox-pros",
        heading: "一、Sing-box 核心的特点与优势",
        paragraphs: ["相比早期单一内核，Sing-box 采用 Go 语言重构了路由、DNS 与 TUN 栈，对 QUIC 类高速协议（Hysteria 2 / TUIC）的调度效率更高，内存占用也更可控。"]
      },
      {
        id: "config-import",
        heading: "二、如何获取并导入 Sing-box 配置",
        paragraphs: ["先检查所选机场控制台是否直接提供“Sing-box 订阅链接”；如仅提供 Clash YAML 或通用订阅，可在本地客户端（例如 NekoBox / v2rayN 启用 Sing-box 核心）自动解析节点信息，避免把订阅链接上传到不信任的第三方在线转换站。"]
      }
    ],
    sources: ["sing-box 官方手册", "安全订阅本地解析建议"],
    relatedLinks: [
      { label: "本地订阅转换安全指南", path: "guides/subscription-converter-safe/index.html" },
      { label: "Windows v2rayN 教程", path: "guides/v2rayn-setup/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "clash-verge-macos-rule",
    title: "macOS Clash Verge Rev 规则分流与开机自启优化设置 - Fastizi.blog",
    description: "macOS 平台配置 Clash Verge Rev 的默认规则分流、菜单栏状态显示与低功耗后台运行优化技巧。",
    h1: "macOS Clash Verge Rev 分流规则与菜单栏优化教程",
    categoryLabel: "使用教程 · macOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在 macOS 上完成 Clash Verge Rev 基础安装后，建议开启“开机自启”、“静默启动（仅菜单栏图标）”以及规则（Rule）模式，并将机场订阅设为每 24 小时自动更新，以实现无感日常使用。",
    sections: [
      {
        id: "startup-mac",
        heading: "一、设置静默自启与菜单栏显示",
        paragraphs: ["打开“设置 -> Clash 设置 / 系统设置”，开启“开机自启”与“静默启动”，这样重启 Mac 后无需手动打开窗口，直接在顶部菜单栏即可切换节点地区。"]
      },
      {
        id: "profile-update",
        heading: "二、设置订阅定时自动更新",
        paragraphs: ["在“订阅”页右键你的机场配置 -> 编辑信息，将“更新间隔”设为 1440 分钟（每天更新一次），确保机场新增或维护节点能自动同步。"]
      }
    ],
    sources: ["Clash Verge Rev macOS 用户手册"],
    relatedLinks: [
      { label: "macOS 基础安装教程", path: "guides/macos/index.html" },
      { label: "macOS 终端代理配置", path: "guides/macos-terminal-proxy/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "surge-macos-intro",
    title: "macOS Surge 高级网络调试与机场托管配置入门教程 - Fastizi.blog",
    description: "面向 Mac 开发者与进阶用户介绍 Surge for Mac 的托管订阅导入、增强模式（Enhanced Mode）与流量抓包基础。",
    h1: "macOS Surge 客户端托管订阅与增强模式入门教程",
    categoryLabel: "使用教程 · macOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Surge for Mac 是苹果生态下历史悠久的商业级网络调试与代理工具（付费授权）。支持机场提供的 Surge 托管配置 URL 导入，并可通过 Enhanced Mode 无缝接管虚拟网卡与底层终端流量。",
    sections: [
      {
        id: "surge-import",
        heading: "一、从机场后台获取 Surge 托管配置",
        paragraphs: ["若机场控制台提供 Surge 专用订阅（Managed Config），复制该 URL 后在 Surge 菜单栏选择“Profile -> Install from URL”，导入后即可自动同步节点组与策略。"]
      },
      {
        id: "surge-enhanced",
        heading: "二、系统代理与增强模式切换",
        paragraphs: ["日常浏览仅勾选“Set as System Proxy”即可；当使用 Docker、终端工具或需要接管全局 DNS 请求时，再开启“Enhanced Mode”。"]
      }
    ],
    sources: ["Surge Official Documentation"],
    relatedLinks: [
      { label: "macOS Clash Verge Rev 教程", path: "guides/macos/index.html" },
      { label: "iOS Shadowrocket 教程", path: "guides/ios/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "macos-terminal-proxy",
    title: "macOS 终端 Git、Homebrew、npm 与 curl 走梯子代理配置教程 - Fastizi.blog",
    description: "手把手教你在 Mac 终端（zsh/bash）配置临时与快捷别名代理命令，解决 git clone、brew install 与 npm 卡死问题。",
    h1: "macOS 终端命令行（Git / Brew / npm）配置代理教程",
    categoryLabel: "使用教程 · macOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "macOS 系统代理默认不会自动注入终端环境变量。最简单的做法是在代理客户端复制本地端口环境变量命令（例如 `export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897`），或写入 `~/.zshrc` 为其设置按需开启的快捷别名。",
    sections: [
      {
        id: "zsh-alias",
        heading: "一、在 ~/.zshrc 添加一键开关别名",
        paragraphs: ["不建议永久写死全局终端代理，否则连接内网仓库时会报错。推荐在 `~/.zshrc` 增加 `proxy_on` 与 `proxy_off` 两个函数别名，随用随开。"]
      },
      {
        id: "git-ssh",
        heading: "二、Git SSH 22 端口走代理技巧",
        paragraphs: ["HTTP 环境变量仅对 `https://` 协议仓库有效；若使用 `git@github.com:` SSH 协议，需要在 `~/.ssh/config` 中配合 `nc -X 5 -x 127.0.0.1:7897 %h %p` 配置 `ProxyCommand`，或在客户端开启 TUN 模式。"]
      }
    ],
    sources: ["OpenSSH ProxyCommand 规范", "Git & Homebrew 代理环境变量文档"],
    relatedLinks: [
      { label: "VS Code & Git 开发者代理指南", path: "blog/terminal-git-npm-proxy/index.html" },
      { label: "macOS Gatekeeper 安全提示处理", path: "guides/macos-apple-silicon-gatekeeper/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "macos-apple-silicon-gatekeeper",
    title: "macOS 提示“无法验证开发者”或“应用已损坏”怎么安全处理？ - Fastizi.blog",
    description: "解释 macOS Gatekeeper 拦截未公证开源代理软件的原因，以及区分安全放行与危险破解包的校验方法。",
    h1: "macOS 安装开源代理客户端提示“已损坏”安全处理教程",
    categoryLabel: "使用教程 · macOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "从 GitHub 下载的开源代理软件常因开发者未购买苹果每年 $99 的公证证书而触发 Gatekeeper 拦截。前提是必须确认文件直接来自官方开源仓库并核对过 SHA256 校验值，随后方可在“系统设置 -> 隐私与安全性”点击“仍要打开”。",
    sections: [
      {
        id: "verify-source",
        heading: "一、放行前先核验文件来源与 SHA256",
        paragraphs: ["切勿对来路不明网盘下载的安装包直接解除隔离属性。请先在终端运行 `shasum -a 256 文件路径`，并与 GitHub Release 页面公布的哈希值比对一致。"]
      },
      {
        id: "gatekeeper-step",
        heading: "二、通过系统设置或 xattr 安全放行",
        paragraphs: ["优先在“隐私与安全性”页面点击“仍要打开”；若系统提示文件已损坏无法移动至废纸篓，在核实哈希无误后可执行 `xattr -cr /Applications/Clash\\ Verge.app` 清除下载隔离标记。"]
      }
    ],
    sources: ["Apple macOS Gatekeeper 与公证机制文档"],
    relatedLinks: [
      { label: "开源客户端校验指南", path: "blog/opensource-client-checksum/index.html" },
      { label: "macOS 基础安装教程", path: "guides/macos/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "shadowrocket-rules",
    title: "iOS Shadowrocket（小火箭）分流规则配置教程：国内直连与 AI 专用分组 - Fastizi.blog",
    description: "教你在 iPhone 小火箭中配置规则分流、避免国内 App 消耗流量，以及单独为 ChatGPT/Claude 指定非香港节点。",
    h1: "iOS Shadowrocket（小火箭）规则分流与 AI 分组教程",
    categoryLabel: "使用教程 · iOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Shadowrocket 默认安装后如不配置分流规则，或将全局路由选为“代理”，会导致微信、淘宝、国内视频也走机场流量。将“全局路由”保持在“配置”，并启用内置或可靠开源分流规则集，即可实现国内外自动分流与 AI 精准指定地区。",
    sections: [
      {
        id: "config-tab",
        heading: "一、启用内置默认规则或远程规则配置",
        paragraphs: ["点击小火箭底部“配置”页签，可使用内置 `default.conf` 配合远程规则，或选用信誉良好的开源分流配置下载应用。", "切勿从未知个人博客随意导入陌生远程配置，防止配置内夹带恶意 DNS 劫持或广告注入规则。"]
      },
      {
        id: "ai-rule-ios",
        heading: "二、为 OpenAI / Claude 单独绑定日本或新加坡节点",
        paragraphs: ["在“配置 -> 编辑配置 -> 规则”中添加 `DOMAIN-SUFFIX,openai.com` 与 `DOMAIN-SUFFIX,anthropic.com`，策略选择“节点”并绑定稳定的非香港区域节点，防止切换香港节点时账号受阻。"]
      }
    ],
    sources: ["Shadowrocket 规则语法基础手册"],
    relatedLinks: [
      { label: "iOS 小火箭基础安装教程", path: "guides/ios/index.html" },
      { label: "AI 服务专用机场推荐", path: "recommend/ai/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "shadowrocket-dns-leak",
    title: "iOS Shadowrocket 开启代理后依然有 DNS 泄露或定位异常怎么排查？ - Fastizi.blog",
    description: "解析 iPhone 上 Shadowrocket 的 DNS 解析设置、DoH/DoT 加密开启及本地直连分流避免泄露的方法。",
    h1: "iOS Shadowrocket DNS 设置与防泄露排查教程",
    categoryLabel: "使用教程 · iOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "在 Shadowrocket 中进入“设置 -> DNS”，如果将系统 DNS 保留为运营商默认地址且规则配置不当，访问部分海外站点的解析请求可能先在本地泄露。开启客户端内置加密 DNS（如 DoH）并配合规则分流可显著改善隐私与解析准确率。",
    sections: [
      {
        id: "dns-settings",
        heading: "一、配置分流 DNS 与加密上游",
        paragraphs: ["在 Shadowrocket“设置 -> DNS”中保留国内解析走阿里/腾讯 DoH，海外解析交由节点远程解析（Proxy DNS）完成，兼顾国内 CDN 就近接入与海外防污染。"]
      },
      {
        id: "location-check",
        heading: "二、排查 App 定位与 WebRTC 影响",
        paragraphs: ["部分海外流媒体或社交 App 会读取手机 GPS 权限、系统语言或 SIM 卡 MCC 代码，而不仅仅是 IP 地址。开启代理后若仍提示地区限制，请同时检查 App 定位权限是否设为“永不”。"]
      }
    ],
    sources: ["DNS over HTTPS (RFC 8484) 规范", "Shadowrocket DNS 选项说明"],
    relatedLinks: [
      { label: "Shadowrocket 分流教程", path: "guides/shadowrocket-rules/index.html" },
      { label: "浏览器 WebRTC 泄露排查", path: "blog/webrtc-ip-leak-check/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "stash-ios-guide",
    title: "iOS Stash 客户端安装与 Clash 订阅无缝导入教程 - Fastizi.blog",
    description: "介绍兼容 Clash YAML 语法的 iOS 端付费代理客户端 Stash 的基础界面、订阅导入与规则覆写用法。",
    h1: "iOS Stash 客户端（原生兼容 Clash 订阅）配置教程",
    categoryLabel: "使用教程 · iOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "如果你习惯了桌面端 Clash 的 YAML 规则与策略组写法，iOS 端可使用 Stash。它是专为苹果生态打造的 Clash 规则兼容客户端，支持直接粘贴机场提供的 Clash 订阅链接而无需手动转换格式。",
    sections: [
      {
        id: "stash-import",
        heading: "一、直接导入机场 Clash YAML 订阅",
        paragraphs: ["在外区 App Store 获取 Stash 后，点击“配置 -> 从 URL 下载”，直接填入机场控制台复制的 Clash 订阅地址即可保留与电脑端完全一致的策略组划分。"]
      },
      {
        id: "stash-override",
        heading: "二、利用覆写（Override）调整分流",
        paragraphs: ["Stash 支持挂载轻量级覆写脚本或模块，方便你在不修改原订阅的情况下追加自定义直连域名或屏蔽规则。"]
      }
    ],
    sources: ["Stash iOS 官方文档"],
    relatedLinks: [
      { label: "iOS 小火箭基础教程", path: "guides/ios/index.html" },
      { label: "iOS Loon 客户端教程", path: "guides/loon-ios-guide/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "loon-ios-guide",
    title: "iOS Loon 客户端使用入门：插件系统与机场订阅导入步骤 - Fastizi.blog",
    description: "介绍 iOS 平台高颜值轻量网络工具 Loon 的基本使用方法、节点测速与常用基础插件管理。",
    h1: "iOS Loon 客户端安装与订阅配置入门教程",
    categoryLabel: "使用教程 · iOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Loon 是一款界面直观、功能均衡的 iOS 代理工具（外区 App Store 买断制）。它支持直接添加机场订阅、配置多策略组分流，并提供可视化插件管理界面，比传统文本编辑更加易用。",
    sections: [
      {
        id: "loon-sub",
        heading: "一、添加机场节点订阅",
        paragraphs: ["打开 Loon 底部“配置 -> 节点 -> 订阅”，点击右上角加号粘贴机场提供的订阅地址，开启自动更新并拉取节点列表。"]
      },
      {
        id: "loon-routing",
        heading: "二、切换运行模式为“分流”",
        paragraphs: ["在首页选择“分流模式”而非“全局代理”，并在策略组中按需指定常规浏览节点与 AI/流媒体专用节点。"]
      }
    ],
    sources: ["Loon Official Manual"],
    relatedLinks: [
      { label: "iOS Stash 配置教程", path: "guides/stash-ios-guide/index.html" },
      { label: "iOS Quantumult X 入门", path: "guides/quantumult-x-intro/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "quantumult-x-intro",
    title: "iOS Quantumult X（圈X）基础配置教程：从零导入机场订阅 - Fastizi.blog",
    description: "详解苹果生态进阶代理软件 Quantumult X（俗称圈X）的节点资源导入、策略图标切换与基础分流启用方法。",
    h1: "iOS Quantumult X（圈X）机场订阅导入与基础入门",
    categoryLabel: "使用教程 · iOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Quantumult X（圈X）以高度可定制与精致交互闻名，但初始空白配置略显复杂。新手在“设置 -> 节点 -> 资源”粘贴机场订阅后，建议先确保“分流 -> 规则”具备基础国内外判断条目，再开启右上角总开关。",
    sections: [
      {
        id: "qx-sub",
        heading: "一、导入节点订阅资源",
        paragraphs: ["点击右下角风车图标进入设置 -> 节点 -> 资源 -> 右上角加号，填入标签与机场提供的 Quantumult X 或通用订阅 URL，勾选“资源解析器”以确保兼容多种协议格式。"]
      },
      {
        id: "qx-mode",
        heading: "二、切换右下角分流模式",
        paragraphs: ["长按右下角主图标可快捷切换“全部直连”、“规则分流”或“全部代理”，日常请保持“规则分流”状态。"]
      }
    ],
    sources: ["Quantumult X 公开配置参考手册"],
    relatedLinks: [
      { label: "iOS 小火箭教程", path: "guides/ios/index.html" },
      { label: "主流代理协议解析", path: "glossary/protocols/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "ios-apple-id-safety",
    title: "iPhone 下载小火箭外区 Apple ID 安全指南：严防锁机风险 - Fastizi.blog",
    description: "详细说明注册或使用非国区 Apple ID 购买 Shadowrocket 时的账号安全铁律，远离共享账号被锁风险。",
    h1: "iOS 使用外区 Apple ID 安全注意事项与防锁机教程",
    categoryLabel: "使用教程 · iOS",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "使用外区 Apple ID 下载 Shadowrocket 等工具时，绝对禁止在手机系统“设置”最顶部的 iCloud 区域登录他人提供的账号！一旦对方开启“查找我的 iPhone”并远程抹除锁定，设备将直接变砖。",
    sections: [
      {
        id: "appstore-only",
        heading: "一、只在 App Store 内切换账号",
        paragraphs: ["正确操作路径：打开蓝色图标的“App Store”，点击右上角头像滑到最底部退出登录，随后仅在 App Store 界面登录外区账号，下载完成后立刻切回自己的国区 ID。"]
      },
      {
        id: "register-own",
        heading: "二、建议自行注册专属美区账号",
        paragraphs: ["通过苹果官网自行注册免付款方式的美区 Apple ID，配合正规渠道购买的美区礼品卡自行买断软件，不仅日后更新应用不求人，隐私与设备安全也完全掌握在自己手中。"]
      }
    ],
    sources: ["Apple 官方 Apple ID 与激活锁安全说明"],
    relatedLinks: [
      { label: "iOS 小火箭使用教程", path: "guides/ios/index.html" },
      { label: "新手入门机场推荐", path: "recommend/beginner/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "v2rayng-setup",
    title: "Android 安卓 v2rayNG 安装与机场订阅使用教程 - Fastizi.blog",
    description: "安卓端老牌轻量开源客户端 v2rayNG 的下载、导入机场订阅、开启绕过大陆及故障排查步骤。",
    h1: "Android v2rayNG 客户端安装与机场订阅配置教程",
    categoryLabel: "使用教程 · Android",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "v2rayNG 是 Android 平台极其轻巧稳定的开源代理工具（支持 Xray 内核）。安装 APK 后，点击左上角菜单 -> 订阅分组设置添加机场通用订阅 URL，更新订阅并选中节点，点击右下角启动按钮即可。",
    sections: [
      {
        id: "v2rayng-install",
        heading: "一、选择正确的 CPU 架构安装包",
        paragraphs: ["前往 v2rayNG GitHub Release 页面，现代安卓手机一般下载 `arm64-v8a` 版本，若不确定架构可直接选择 `universal` 通用包。"]
      },
      {
        id: "v2rayng-route",
        heading: "二、设置预定义绕过大陆规则",
        paragraphs: ["进入“设置 -> 路由设置 -> 预定义规则”，选择“绕过局域网及大陆地址（Bypass LAN and Mainland）”，随后返回首页先执行一次“真连接测试”再选择延迟正常的节点连接。"]
      }
    ],
    sources: ["v2rayNG GitHub 官方项目文档"],
    relatedLinks: [
      { label: "Android Clash Meta 教程", path: "guides/android/index.html" },
      { label: "Android NekoBox 教程", path: "guides/nekobox-android/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "nekobox-android",
    title: "Android NekoBox for Android 安装配置教程（支持 Sing-box 内核） - Fastizi.blog",
    description: "介绍安卓端基于 Sing-box 的开源全协议代理软件 NekoBox（NB4A）的下载、订阅导入与协议兼容技巧。",
    h1: "Android NekoBox 客户端安装与全协议配置教程",
    categoryLabel: "使用教程 · Android",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "NekoBox for Android（NB4A）内置 Sing-box 内核，支持 Shadowsocks、Trojan、VLESS Reality、Hysteria 2 与 TUIC 等几乎全部新旧协议。如果你的机场采用 Hysteria 2 等新协议而旧客户端报错，切换 NekoBox 是理想解决方案。",
    sections: [
      {
        id: "nb4a-sub",
        heading: "一、新建分组并导入订阅",
        paragraphs: ["打开软件点击左上角菜单 -> 分组 -> 右上角新建分组，分组类型选择“订阅”，粘贴机场通用订阅链接后保存并点击“更新”。"]
      },
      {
        id: "nb4a-route",
        heading: "二、开启分流与域名策略",
        paragraphs: ["在“设置 -> 路由设置”中启用“绕过局域网”与“绕过中国大陆”，在“DNS 设置”保持默认分流方案即可满足日常绝大多数使用场景。"]
      }
    ],
    sources: ["NekoBoxForAndroid 开源文档"],
    relatedLinks: [
      { label: "Android v2rayNG 教程", path: "guides/v2rayng-setup/index.html" },
      { label: "主流代理协议解析", path: "glossary/protocols/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "android-per-app-proxy",
    title: "安卓手机怎么让国内银行与外卖 App 不走梯子？分应用代理设置教程 - Fastizi.blog",
    description: "教你利用 Clash Meta for Android 与 v2rayNG 的访问控制/分应用代理功能，彻底解决开代理后国内软件变慢问题。",
    h1: "Android 分应用代理（仅海外 App 走梯子）设置教程",
    categoryLabel: "使用教程 · Android",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Android 系统独有的 VpnService 接口允许代理软件按 App 颗粒度精准放行。在 Clash Meta for Android 或 v2rayNG 中开启“绕行模式（黑名单）”勾选国内银行、网购与视频软件，或者开启“仅代理模式（白名单）”只勾选海外 App，即可彻底隔离国内应用。",
    sections: [
      {
        id: "cmfa-access",
        heading: "一、在 Clash Meta for Android 中设置访问控制",
        paragraphs: ["进入软件“设置 -> 网络 -> 访问控制”，将模式改为“仅允许已选应用（白名单）”或“不允许已选应用（黑名单）”，建议一般用户选用“不允许已选应用”，把微信、支付宝、银行、美团、高德等常用国产软件勾选排除。"]
      },
      {
        id: "v2rayng-access",
        heading: "二、在 v2rayNG 中启用分应用代理",
        paragraphs: ["打开“设置 -> 分应用代理”，勾选开启后选择绕过模式，把国内大流量影音或内网 App 移出代理通道，既省流量又避免风控弹窗。"]
      }
    ],
    sources: ["Android VpnService.Builder API 文档"],
    relatedLinks: [
      { label: "Android Clash Meta 基础教程", path: "guides/android/index.html" },
      { label: "Android 后台保活指南", path: "guides/android-battery-keepalive/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "android-battery-keepalive",
    title: "安卓锁屏几分钟梯子就断连怎么办？手机后台保活完整设置 - Fastizi.blog",
    description: "针对小米 HyperOS、华为鸿蒙、OPPO ColorOS 与 vivo OriginOS 的省电杀后台机制，提供代理客户端锁屏保活方法。",
    h1: "Android 客户端锁屏断连与后台保活设置教程",
    categoryLabel: "使用教程 · Android",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "国产安卓 ROM 为延长续航，会在锁屏 3–5 分钟后强制清理后台服务或冻结网络套接字。只需将 Clash Meta / v2rayNG 设置为“后台卡片加锁”+“电池无限制”+“允许自启动”，即可有效解决锁屏断连问题。",
    sections: [
      {
        id: "lock-card",
        heading: "一、三步完成 ROM 后台白名单",
        paragraphs: ["1. 打开多任务切换视图，长按或下拉代理客户端卡片将其“锁定”；2. 长按桌面图标进入应用信息 -> 省电策略 -> 设为“无限制”；3. 在应用权限中允许“后台弹出界面”与“自启动”。"]
      },
      {
        id: "always-on-vpn",
        heading: "二、结合系统“始终开启的 VPN”选项",
        paragraphs: ["在手机“系统设置 -> 更多连接 -> VPN”中找到对应客户端右侧齿轮，可酌情开启“始终开启的 VPN”（注意日常不用时记得关闭该选项以省电）。"]
      }
    ],
    sources: ["Android Doze 省电机制与常见国产 ROM 后台管理说明"],
    relatedLinks: [
      { label: "Android 分应用代理设置", path: "guides/android-per-app-proxy/index.html" },
      { label: "Android 电视盒子安装教程", path: "guides/android-tv-proxy/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "android-tv-proxy",
    title: "Android TV / 谷歌电视盒子安装代理客户端看 YouTube 4K 教程 - Fastizi.blog",
    description: "教你在安卓电视、小米盒子或 Shield TV 上安装适配遥控器操作的代理客户端并导入机场订阅。",
    h1: "Android TV 电视盒子安装与遥控器配置代理教程",
    categoryLabel: "使用教程 · Android",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "电视盒子（Android TV）屏幕横屏且依赖遥控器方向键，手机版软件往往难以点击按钮。可使用支持 TV 界面的 Clash Meta for Android（或搭配鼠标遥控 App）导入订阅，若家中已配备旁路由则电视无需单独装软件。",
    sections: [
      {
        id: "tv-sideload",
        heading: "一、U 盘或局域网传输安装 APK",
        paragraphs: ["将兼容 Android TV 的客户端 APK 拷入 U 盘或通过局域网传输工具安装至电视盒；若页面按钮无法用方向键选中，可临时接一个无线鼠标完成订阅粘贴。"]
      },
      {
        id: "tv-traffic-warn",
        heading: "二、电视端 4K 流量消耗提醒",
        paragraphs: ["大屏电视默认常以 4K 60fps 播放 YouTube 或 Netflix，每小时流量消耗高达 7–15GB；建议配合大流量月付套餐（如微风网络 200–500GB 或飞猫云 350GB）使用。"]
      }
    ],
    sources: ["Android TV 开发适配规范", "主流 4K 流媒体码率标准"],
    relatedLinks: [
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" },
      { label: "OpenWrt 软路由 OpenClash 教程", path: "guides/openwrt-openclash/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "openwrt-openclash",
    title: "OpenWrt 软路由 OpenClash 插件入门：全屋设备无感分流配置 - Fastizi.blog",
    description: "讲解 OpenWrt 路由器端部署 OpenClash 的基础模式选择（Fake-IP vs Redir-Host）、订阅导入与防止网关环路技巧。",
    h1: "OpenWrt 软路由 OpenClash 基础配置与防踩坑教程",
    categoryLabel: "使用教程 · 路由器",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "OpenClash 让你无需在 PS5、Switch、电视或手机上逐一安装软件，只需在软路由统一导入机场订阅即可实现全家 Wi-Fi 自动分流。新手推荐优先使用 Fake-IP（增强）模式，并确保旁路由网关与主路由不发生 DHCP 冲突。",
    sections: [
      {
        id: "openclash-sub",
        heading: "一、导入机场订阅与选择内核",
        paragraphs: ["进入 OpenClash 后台“配置订阅 -> 添加”，填入机场提供的 Clash 订阅链接；在“插件设置 -> 版本更新”中确保已安装 Mihomo（Meta）内核以兼容新协议。"]
      },
      {
        id: "openclash-lan",
        heading: "二、旁路由接入与手机端断流排查",
        paragraphs: ["使用单臂旁路由架构时，建议关闭旁路由的 DHCP 服务（或由主路由下发旁路由 IP 作为网关与 DNS），避免苹果设备唤醒时因异步路由导致网页首包延迟高。"]
      }
    ],
    sources: ["OpenClash 官方 Wiki"],
    relatedLinks: [
      { label: "OpenWrt PassWall 入门教程", path: "guides/openwrt-passwall/index.html" },
      { label: "Fake-IP 与 Redir-Host 差异", path: "blog/fake-ip-vs-redir-host/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "openwrt-passwall",
    title: "OpenWrt PassWall 插件配置机场订阅教程（轻量高效之选） - Fastizi.blog",
    description: "对比 OpenClash，介绍性能开销更低的 OpenWrt 代理插件 PassWall 的节点订阅导入、分流设置与故障排查。",
    h1: "OpenWrt 路由器 PassWall 插件配置与订阅导入教程",
    categoryLabel: "使用教程 · 路由器",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "相比界面庞大的 OpenClash，PassWall 在低配置硬路由或入门级 ARM 软路由上内存占用更低、启动更快。只需在“节点订阅”添加机场通用链接并更新，然后在“基本设置”选择主节点并开启“中国列表以外”过滤模式即可。",
    sections: [
      {
        id: "pw-sub",
        heading: "一、添加机场订阅与协议内核匹配",
        paragraphs: ["在 PassWall“节点订阅 -> 添加”中粘贴机场通用 Base64 订阅地址；如果机场包含 Hysteria 2 或 Reality 节点，请确保固件内已打包对应的 Xray 与 Hysteria 二进制内核。"]
      },
      {
        id: "pw-mode",
        heading: "二、TCP/UDP 转发与 DNS 防污染设置",
        paragraphs: ["将“TCP 代理模式”设为“中国列表以外”，DNS 保持默认分流或启用 ChinaDNS-NG 防止国内站点解析出境外 IP 导致下载慢。"]
      }
    ],
    sources: ["OpenWrt PassWall 开源社区文档"],
    relatedLinks: [
      { label: "OpenWrt OpenClash 教程", path: "guides/openwrt-openclash/index.html" },
      { label: "家用路由器与客户端对比", path: "blog/router-vs-client-proxy/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "linux-mihomo-cli",
    title: "Linux 桌面与服务器配置 Mihomo (Clash Meta) 命令行教程 - Fastizi.blog",
    description: "针对 Ubuntu、Debian 与 Arch Linux 终端环境，部署 Mihomo 二进制内核、systemd 守护进程与 Web 面板控制。",
    h1: "Linux 系统部署 Mihomo 命令行代理与 systemd 服务教程",
    categoryLabel: "使用教程 · Linux",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "Linux 服务器或无桌面环境可以直接下载 Mihomo 单二进制文件，将机场 Clash 配置文件下载保存为 `config.yaml`，配合 `systemd` 后台常驻并通过 `external-controller` 端口使用浏览器面板切换节点。",
    sections: [
      {
        id: "linux-install",
        heading: "一、下载二进制文件与配置文件",
        paragraphs: ["从 Mihomo GitHub Release 下载匹配架构（amd64/arm64）的可执行文件并赋予执行权限 `chmod +x mihomo`，放入 `/usr/local/bin/mihomo`。"]
      },
      {
        id: "linux-systemd",
        heading: "二、注册 systemd 服务并设置终端变量",
        paragraphs: ["创建 `/etc/systemd/system/mihomo.service` 指定 `-d /etc/mihomo` 启动参数，执行 `systemctl enable --now mihomo`，随后在当前 shell 配置 `http_proxy=http://127.0.0.1:7890` 即可加速 Docker 与包管理器。"]
      }
    ],
    sources: ["Mihomo 官方 Linux 部署文档"],
    relatedLinks: [
      { label: "macOS 终端代理配置", path: "guides/macos-terminal-proxy/index.html" },
      { label: "开源客户端校验指南", path: "blog/opensource-client-checksum/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "subscription-converter-safe",
    title: "机场订阅转换安全指南：不要把订阅链接发给来路不明的在线转换站 - Fastizi.blog",
    description: "揭示第三方公共订阅转换 API 泄露订阅令牌与被盗用流量的风险，教你优先使用本地客户端解析或自建后端。",
    h1: "机场订阅转换安全警告与本地化替代方案教程",
    categoryLabel: "使用教程 · 安全",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "你的机场订阅链接本身就是包含身份令牌的最高权限凭证。如果把原始订阅 URL 直接提交给网上未知来源的“免费在线订阅转换”，运营方会直接获取你的节点密码并消耗你的套餐流量。应优先使用客户端原生兼容格式或自建本地转换器。",
    sections: [
      {
        id: "sub-risk",
        heading: "一、为什么第三方订阅转换站存在风险？",
        paragraphs: ["在线转换接口必须先向机场服务器拉取你的全部明文节点配置，然后再生成目标 YAML 或规则文件。恶意站点可以记录日志并盗刷你的流量，甚至导致你因多 IP 异常登录被机场封号。"]
      },
      {
        id: "safe-way",
        heading: "二、零风险替代方案",
        paragraphs: ["1. 直接从机场后台复制目标客户端专属格式；2. 使用 Clash Verge Rev、Stash 或 Shadowrocket 等原生支持多协议与内置覆写规则的现代客户端；3. 确需转换时用 Docker 在自己电脑本地运行 `subconverter`。"]
      }
    ],
    sources: ["代理订阅安全最佳实践", "Subconverter 本地容器部署文档"],
    relatedLinks: [
      { label: "订阅链接安全与令牌重置", path: "blog/subscription-link-security/index.html" },
      { label: "订阅导入报错排查", path: "guides/subscription-import/index.html" }
    ]
  },
  {
    section: "guides",
    slug: "client-url-test-vs-select",
    title: "Clash 节点组选自动测速（url-test）还是手动选择（select）？实战指南 - Fastizi.blog",
    description: "深入分析代理客户端中自动选择（url-test）、故障转移（fallback）与手动选择（select）策略组的适用场景与 AI 防封禁忌。",
    h1: "代理客户端策略组选择指南：自动测速 vs 手动固定",
    categoryLabel: "使用教程 · 进阶",
    publishedDate: TODAY,
    updatedDate: TODAY,
    directAnswer: "日常一般网页浏览或视频可使用自动测速（url-test），但使用 ChatGPT、Claude、PayPal、海外银行或跨境电商店铺时，务必切换为手动选择（select）并固定在单一地区节点，避免自动跳线引发风控封号。",
    sections: [
      {
        id: "url-test-limit",
        heading: "一、自动测速为什么容易引发风控？",
        paragraphs: ["url-test 默认每隔数分钟向测试地址发起一次延时探测，只要日本节点和新加坡节点波动差超过阈值（如 50ms），你的出口国家就会悄然切换，目标网站风控系统会判定账号存在异地劫持风险。"]
      },
      {
        id: "group-best",
        heading: "二、推荐的分流分组策略",
        paragraphs: ["将“AI 服务”与“支付金融”规则组设置为手动选择，固定一个低风控的美国或日本节点；将“常规代理”和“流媒体”组保留自动测速或负载均衡，兼顾顺滑与安全。"]
      }
    ],
    sources: ["Mihomo Proxy Group 策略组规范"],
    relatedLinks: [
      { label: "AI 专用节点防风控指南", path: "blog/ai-unlock-guide/index.html" },
      { label: "AI 服务专用机场推荐", path: "recommend/ai/index.html" }
    ]
  }
];
