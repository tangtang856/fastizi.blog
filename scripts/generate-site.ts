import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports";
import {
  buildAirportAndReviewPages,
  buildComparePage,
  buildEditorialPages,
  buildHomePage,
  buildRankingPages,
  buildRecommendPages,
  buildTrustAndUtilityPages
} from "./lib/pages-builder";
import {
  INDEXNOW_KEY,
  SITE_DOMAIN,
  TODAY,
  canonicalUrl,
  formatStartingPrice,
  formatStatusText,
  getBestVerifiedMonthlyPlan,
  getRepresentativeTraffic
} from "./lib/templates";

const ROOT = process.cwd();

function writeFileEnsureDir(relPath: string, content: string): void {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

interface GeneratedPage {
  relPath: string;
  html: string;
  title: string;
  desc: string;
  keywords: string;
  cat: string;
  catLabel: string;
  noindex?: boolean;
}

function main(): void {
  // 清理生成的动态栏目目录，确保全站与数据源 100% 同步
  for (const dir of ["airport", "review", "guides", "blog", "glossary"]) {
    fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });
  }

  const allPages: GeneratedPage[] = [
    buildHomePage(),
    ...buildRecommendPages(),
    ...buildRankingPages(),
    ...buildAirportAndReviewPages(),
    buildComparePage(),
    ...buildEditorialPages(),
    ...buildTrustAndUtilityPages()
  ];

  // 1. Write all pure HTML pages
  for (const page of allPages) {
    writeFileEnsureDir(page.relPath, page.html);
  }

  // 2. Write js/airports-data.js (single-source sync for compare/index.html)
  const clientAirports = AIRPORTS.map((a) => {
    const best = getBestVerifiedMonthlyPlan(a);
    return {
      id: a.id,
      name: a.name,
      slug: a.slug,
      affiliateUrl: a.affiliateUrl,
      promoCode: a.promoCode || "",
      lineType: a.lineType,
      startingPriceText: formatStartingPrice(a),
      representativeTraffic: getRepresentativeTraffic(a),
      costPerGBText: best ? `约 ¥${best.costPerGB.toFixed(3)}/GB（${best.plan.name}）` : "尚未核实",
      regions: a.regions,
      protocols: a.protocols,
      deviceLimit: a.deviceLimit || "尚未核实",
      aiSupport: a.aiSupport || ["尚未核实"],
      streamingSupport: a.streamingSupport || ["尚未核实"],
      advantages: a.advantages,
      disadvantages: a.disadvantages,
      statusLabel: formatStatusText(a.testStatus),
      lastVerified: a.lastVerified || TODAY
    };
  });
  writeFileEnsureDir(
    "js/airports-data.js",
    `// 由 src/data/airports.ts 自动同步生成，勿手动重复维护价格\nwindow.FASTIZI_AIRPORTS = ${JSON.stringify(clientAirports, null, 2)};\n`
  );

  // 3. Write js/search-index.js (excludes noindex utility pages)
  const searchEntries = allPages
    .filter((p) => !p.noindex)
    .map((p) => ({
      title: p.title.replace(" - 快梯观察", "").replace(" - Fastizi.blog", ""),
      description: p.desc,
      keywords: p.keywords,
      category: p.cat,
      categoryLabel: p.catLabel,
      relPath: p.relPath
    }));
  writeFileEnsureDir(
    "js/search-index.js",
    `// 自动同步的站内搜索索引（兼容 file:// 与 HTTPS）\nwindow.FASTIZI_SEARCH_INDEX = ${JSON.stringify(searchEntries, null, 2)};\n`
  );

  // 4. Write sitemap.xml & sitemap-index.xml (only canonical indexable URLs; excludes 404 and noindex)
  const indexablePages = allPages.filter((p) => !p.noindex);
  const urlEntries = indexablePages
    .map((p) => {
      const loc = canonicalUrl(p.relPath);
      const priority = p.relPath === "index.html" ? "1.0" : p.relPath.split("/").length <= 2 ? "0.8" : "0.7";
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
  writeFileEnsureDir("sitemap.xml", sitemapXml);

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${SITE_DOMAIN}/sitemap.xml</loc>\n    <lastmod>${TODAY}</lastmod>\n  </sitemap>\n</sitemapindex>\n`;
  writeFileEnsureDir("sitemap-index.xml", sitemapIndexXml);

  // 5. Write robots.txt
  const robotsTxt = `User-agent: *\nAllow: /\nDisallow: /search/\n\nSitemap: ${SITE_DOMAIN}/sitemap-index.xml\n`;
  writeFileEnsureDir("robots.txt", robotsTxt);

  // 6. Write IndexNow key verification file
  writeFileEnsureDir(`${INDEXNOW_KEY}.txt`, `${INDEXNOW_KEY}\n`);

  console.log(`Generated ${allPages.length} HTML pages (${indexablePages.length} indexable in sitemap).`);
}

main();
