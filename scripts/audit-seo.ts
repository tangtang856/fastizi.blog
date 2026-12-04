import fs from "node:fs";
import path from "node:path";
import { collectHtmlFiles } from "./lib/fs-walk";

const ROOT = process.cwd();
const DOMAIN = "https://fastizi.blog";

interface Issue {
  file: string;
  message: string;
}

function main(): void {
  const files = collectHtmlFiles(ROOT);
  const issues: Issue[] = [];
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();

  for (const rel of files) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");

    // 1. Title check
    const titleMatch = html.match(/<title>(.*?)<\/title>/is);
    if (!titleMatch || !titleMatch[1].trim()) {
      issues.push({ file: rel, message: "Missing or empty <title>" });
    } else {
      const t = titleMatch[1].trim();
      if (titles.has(t)) {
        issues.push({ file: rel, message: `Duplicate <title> with ${titles.get(t)}: ${t}` });
      } else {
        titles.set(t, rel);
      }
    }

    // 2. Meta description check
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      issues.push({ file: rel, message: "Missing or empty meta description" });
    } else {
      const d = descMatch[1].trim();
      if (descriptions.has(d)) {
        issues.push({ file: rel, message: `Duplicate meta description with ${descriptions.get(d)}` });
      } else {
        descriptions.set(d, rel);
      }
    }

    // 2.5 Keywords check on indexable pages
    const kwMatch = html.match(/<meta\s+name="keywords"\s+content="([^"]*)"/i);
    if (rel !== "404.html" && rel !== "search/index.html" && (!kwMatch || !kwMatch[1].trim())) {
      issues.push({ file: rel, message: "Missing or empty meta keywords on indexable page" });
    }

    // 3. Single H1 check
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
    if (h1Matches.length !== 1) {
      issues.push({ file: rel, message: `Expected exactly 1 <h1>, found ${h1Matches.length}` });
    }

    // 4. Canonical & forbidden domain check (in <head> metadata, attributes, and JSON-LD)
    const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    if (!canMatch || !canMatch[1].startsWith(`${DOMAIN}/`)) {
      issues.push({ file: rel, message: `Invalid or missing canonical URL: ${canMatch?.[1] || "none"}` });
    }
    const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
    const headContent = headMatch ? headMatch[1] : "";
    const attrUrls = [...html.matchAll(/\b(?:href|src)="([^"]+)"/gi)].map((m) => m[1]).join(" ");
    if (/localhost|127\.0\.0\.1|example\.com/i.test(`${headContent} ${attrUrls}`)) {
      issues.push({ file: rel, message: "Found forbidden localhost/example domain in head metadata or link attributes" });
    }

    // 5. Robots meta check
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
    const expectedNoindex = rel === "404.html" || rel === "search/index.html";
    if (!robotsMatch) {
      issues.push({ file: rel, message: "Missing robots meta tag" });
    } else if (expectedNoindex && !robotsMatch[1].includes("noindex")) {
      issues.push({ file: rel, message: "Expected noindex on utility/404 page" });
    } else if (!expectedNoindex && robotsMatch[1].includes("noindex")) {
      issues.push({ file: rel, message: "Unexpected noindex on public indexable page" });
    }

    // 6. Unreplaced template variable check
    if (/\{\{[^}]+\}\}/.test(html)) {
      issues.push({ file: rel, message: "Found unreplaced {{...}} placeholder" });
    }

    // 7. JSON-LD Schema validity check
    const schemaMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of schemaMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        if (!parsed["@context"] || !parsed["@type"]) {
          issues.push({ file: rel, message: "JSON-LD missing @context or @type" });
        }
      } catch (err) {
        issues.push({ file: rel, message: `Invalid JSON-LD syntax: ${String(err)}` });
      }
    }
  }

  // 8. Sitemap & robots check
  const sitemapPath = path.join(ROOT, "sitemap.xml");
  const sitemapIndexPath = path.join(ROOT, "sitemap-index.xml");
  const robotsPath = path.join(ROOT, "robots.txt");

  if (!fs.existsSync(sitemapPath) || !fs.existsSync(sitemapIndexPath) || !fs.existsSync(robotsPath)) {
    issues.push({ file: "sitemap/robots", message: "Missing sitemap.xml, sitemap-index.xml, or robots.txt" });
  } else {
    const sitemap = fs.readFileSync(sitemapPath, "utf8");
    const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    if (locs.some((u) => !u.startsWith(`${DOMAIN}/`) || u.includes("404.html") || u.includes("/search/"))) {
      issues.push({ file: "sitemap.xml", message: "Sitemap contains non-domain, 404, or noindex URLs" });
    }
    if (new Set(locs).size !== locs.length) {
      issues.push({ file: "sitemap.xml", message: "Sitemap contains duplicate URLs" });
    }
    const robots = fs.readFileSync(robotsPath, "utf8");
    if (!robots.includes(`Sitemap: ${DOMAIN}/sitemap-index.xml`)) {
      issues.push({ file: "robots.txt", message: "robots.txt missing Sitemap declaration" });
    }
  }

  if (issues.length > 0) {
    console.error(`[FAIL] audit-seo found ${issues.length} issue(s):`);
    for (const i of issues) console.error(`  - ${i.file}: ${i.message}`);
    process.exit(1);
  }

  console.log(`[PASS] audit-seo checked ${files.length} HTML files, sitemaps, schemas, and robots.txt with 0 issues.`);
}

main();
