# 部署与运维指南（GitHub + Cloudflare Pages + 本地双击验证）

## 1. 本地直接打开验证（`file://` 协议）

本项目输出为纯 HTML + 原生 CSS + 轻量原生 JS，所有站内链接与静态资源均严格采用相对路径（无 `/` 根绝对路径）：

1. 在文件管理器中直接双击根目录的 `index.html`（或构建产物 `dist/index.html`）。
2. 验证顶部导航、专题卡片、评测页面、横向对比工具（`compare/index.html`）与站内搜索（`search/index.html`）在 `file://` 协议下均可正常加载样式与相互跳转。

---

## 2. 本地生成、构建与自动化 QA 测试

```bash
# 1. 安装开发测试脚本依赖（仅 tsx 与 typescript，不引入任何前端框架）
npm install

# 2. 若修改了 src/data/airports.ts 或 src/data/editorial.ts，重新生成纯 HTML 页面
npx tsx scripts/generate-site.ts

# 3. 执行纯静态打包构建（输出至 dist/）
npm run build

# 4. 执行全套内容、SEO 与链接测试
npm test
```

---

## 3. Cloudflare Pages 部署配置【需人工登录】

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
2. 选择 GitHub 仓库：`tangtang856/fastizi.blog`（分支：`main`）。
3. 填写构建设置：
   - **Framework preset:** `None`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. 点击 **Save and Deploy** 完成首次发布。

### 绑定正式域名 `fastizi.blog`【需人工登录】

1. 进入该 Pages 项目的 **Custom domains** -> **Set up a custom domain**。
2. 输入 `fastizi.blog` 并按引导完成 DNS CNAME/ALIAS 解析绑定。
3. 建议在 Cloudflare 规则中将 `www.fastizi.blog`（如有使用）301 永久重定向至 `https://fastizi.blog/`，并开启 **Always Use HTTPS**，确保全站统一规范域名与尾部斜杠访问。

---

## 4. 上线后必检清单

1. 访问 `https://fastizi.blog/robots.txt` 与 `https://fastizi.blog/sitemap-index.xml`，确认均返回 `200 OK`。
2. 访问 `https://fastizi.blog/f4a9c2e81b7d4039a6e5c1f82d9b4703.txt`，确认返回纯文本密钥。
3. 使用浏览器无痕模式或 Lighthouse 对首页、评测页和文章页跑一次在线性能与 SEO 审计（确保在正式托管环境下测量实际分数）。
4. 完成 Bing Webmaster Tools 站点验证与 Sitemap 提交后，再运行 `npm run indexnow` 推送首批正式 URL。
