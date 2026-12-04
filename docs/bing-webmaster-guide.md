# Bing Webmaster Tools 操作指南（fastizi.blog）

本文档说明 `https://fastizi.blog/` 上线后在 Bing 站长工具（Bing Webmaster Tools）的完整配置、验证与日常排查步骤。标注为**【需人工登录】**的步骤必须由站点管理员亲自在浏览器完成授权。

---

## 1. 网站验证（Verify Site Ownership）【需人工登录】

1. 打开 [Bing Webmaster Tools](https://www.bing.com/webmasters) 并使用微软账号登录。
2. 点击 **Add a site**，输入正式域名：`https://fastizi.blog`。
3. 推荐验证方式：
   - **方法 A（推荐，Cloudflare 集成）：** 若域名托管在 Cloudflare，可直接通过授权登录一键添加 DNS TXT 验证记录。
   - **方法 B（HTML Meta 标签 / DNS TXT）：** 在域名 DNS 解析面板添加 Bing 提供的 `TXT` 验证记录，等待生效后点击 **Verify**。
   - **注意：** 如需使用文件验证（`BingSiteAuth.xml`），将其放置于项目根目录并同步至 `dist/`，确保 `https://fastizi.blog/BingSiteAuth.xml` 返回 `200 OK`。

---

## 2. 提交 Sitemap

1. 在 Bing Webmaster Tools 左侧菜单进入 **Sitemaps** -> **Submit sitemap**。
2. 提交主索引地址：
   - `https://fastizi.blog/sitemap-index.xml`
   - （可选辅助确认）`https://fastizi.blog/sitemap.xml`
3. 确认状态显示为 **Success**，且发现 URL 数量与当前站点可索引页面数量一致（不包含 `/search/` 与 `404.html`）。
4. 在 `robots.txt` 中已声明：
   ```text
   Sitemap: https://fastizi.blog/sitemap-index.xml
   ```

---

## 3. IndexNow 验证与增量提交

本项目已内置 IndexNow 模块及密钥验证文件：

- Key 值：`f4a9c2e81b7d4039a6e5c1f82d9b4703`
- 在线验证地址：`https://fastizi.blog/f4a9c2e81b7d4039a6e5c1f82d9b4703.txt`

### 上线前本地验证 Key 文件：
```bash
npm run indexnow -- --verify-key
```

### 上线后提交新增或更新的页面：
```bash
# 仅提交未在 docs/.indexnow-submitted.json 记录的新 URL
npm run indexnow

# 提交单篇更新页面
npm run indexnow -- --url https://fastizi.blog/review/just-my-socks/

# 批量提交指定更新列表
npm run indexnow -- --urls "https://fastizi.blog/,https://fastizi.blog/ranking/value/"
```

> **重要提示：** IndexNow 接口返回 `HTTP 200` 或 `202` 仅表示搜索引擎端点已接收推送通知，**不代表 Bing 已经完成索引或给出排名**。切勿在每次构建时无差别重复推送全站所有未变更 URL。

---

## 4. URL Inspection（URL 检查）与上线初检【需人工登录】

1. 在左侧菜单点击 **URL Inspection**。
2. 优先抽检以下核心落地页：
   - `https://fastizi.blog/`
   - `https://fastizi.blog/recommend/budget/`
   - `https://fastizi.blog/ranking/overall/`
   - `https://fastizi.blog/ranking/value/`
   - `https://fastizi.blog/compare/`
3. 使用 **Live URL** 检查页面抓取状态：确认无 CSS/JS 拦截、Canonical 指向自身 `https://fastizi.blog/...`、仅有一个 `<h1>` 且主体文本完整可见（不依赖 JS 渲染正文）。

---

## 5. Search Performance（搜索表现）

上线 2–4 周后，在 **Search Performance** 面板重点跟踪：
- 主攻关键词曝光与点击率（`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn机场`、`vpn推荐`）。
- 核对每个核心关键词实际排名的是否为 `docs/keyword-map.csv` 指定的目标落地页，避免不同页面之间互相抢占同一意图。

---

## 6. Index Coverage（索引覆盖率）

定期查看 **Index Coverage**（或 Site Explorer）：
- 确认 `200 OK` 已索引页面增长趋势正常。
- 确认 `/search/` 与 `404.html` 未被误纳入索引。
- 若发现 `Excluded` 页面（如 Duplicate without user-selected canonical），核对目标页 Canonical 标签和尾部斜杠一致性。

---

## 7. Crawl Issues（抓取问题排查）

在 **Crawl Control / Reports & Data** 中重点检查：
- `4xx / 5xx` 错误：排查是否存在拼写错误的死链。
- `Blocked by robots.txt`：确认未误封锁 `css/style.css`、`js/*.js` 或正文目录。
- 抓取速率限制：纯静态 HTML 页面体积较小，一般无需人工限制抓取速率，保持默认即可。
