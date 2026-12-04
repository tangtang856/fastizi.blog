import fs from "node:fs";
import path from "node:path";
import { collectHtmlFiles } from "./lib/fs-walk";

const ROOT = process.cwd();

interface LinkIssue {
  file: string;
  target: string;
  reason: string;
}

function main(): void {
  const files = collectHtmlFiles(ROOT);
  const issues: LinkIssue[] = [];
  const inboundCounts = new Map<string, number>();

  for (const f of files) {
    inboundCounts.set(f, 0);
  }

  for (const rel of files) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const dir = path.dirname(rel);

    // Check href and src attributes in HTML markup (excluding <link rel="canonical">, og:url, and JSON-LD)
    const tagAttrMatches = [...html.matchAll(/<(?:a|link|script|img)\b[^>]*?\b(href|src)="([^"]+)"/gi)];

    for (const m of tagAttrMatches) {
      const fullTag = m[0];
      const attr = m[1];
      const val = m[2];

      if (/rel="canonical"/i.test(fullTag)) continue;
      if (val.startsWith("http://") || val.startsWith("https://") || val.startsWith("mailto:") || val.startsWith("#")) {
        continue;
      }

      // Enforce strict relative path rule (no leading "/")
      if (val.startsWith("/")) {
        issues.push({ file: rel, target: val, reason: `Forbidden root-absolute ${attr} starting with "/"` });
        continue;
      }

      const cleanTarget = val.split("#")[0].split("?")[0];
      if (!cleanTarget) continue;

      const resolved = path.normalize(path.join(dir === "." ? "" : dir, cleanTarget)).replace(/\\/g, "/");
      const fullTargetPath = path.join(ROOT, resolved);

      if (!fs.existsSync(fullTargetPath)) {
        issues.push({ file: rel, target: val, reason: `Broken relative link -> ${resolved}` });
        continue;
      }

      if (fs.statSync(fullTargetPath).isDirectory()) {
        issues.push({
          file: rel,
          target: val,
          reason: `Points to directory instead of explicit index.html (breaks file:// protocol)`
        });
        continue;
      }

      if (inboundCounts.has(resolved) && resolved !== rel) {
        inboundCounts.set(resolved, (inboundCounts.get(resolved) || 0) + 1);
      }
    }

    // Ensure every detail page & sub-ranking includes sequential next/prev pager navigation
    const needsPager =
      /^(blog|guides|glossary|review|airport|recommend)\/[^/]+\/index\.html$/.test(rel) ||
      /^ranking\/(overall|value|budget|stable)\/index\.html$/.test(rel);
    if (needsPager) {
      if (!html.includes('class="post-pager"') || !html.includes('class="pager-card pager-next"')) {
        issues.push({ file: rel, target: ".post-pager", reason: "Missing sequential prev/next pager navigation" });
      }
    }
  }

  // Check for orphan pages (excluding index.html and 404.html)
  for (const [page, count] of inboundCounts.entries()) {
    if (page === "index.html" || page === "404.html") continue;
    if (count === 0) {
      issues.push({ file: page, target: page, reason: "Orphan page with 0 inbound internal links" });
    }
  }

  if (issues.length > 0) {
    console.error(`[FAIL] check-links found ${issues.length} issue(s):`);
    for (const i of issues) console.error(`  - ${i.file} (${i.target}): ${i.reason}`);
    process.exit(1);
  }

  console.log(`[PASS] check-links verified all relative paths, zero leading "/", zero broken links, and zero orphans across ${files.length} HTML files.`);
}

main();
