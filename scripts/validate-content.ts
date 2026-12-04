import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports";
import { collectHtmlFiles } from "./lib/fs-walk";

const ROOT = process.cwd();

function main(): void {
  const files = collectHtmlFiles(ROOT);
  const errors: string[] = [];

  // 1. Validate airport database records
  for (const a of AIRPORTS) {
    if (!a.id || !a.name || !a.slug || !a.affiliateUrl.startsWith("https://") || !a.lastVerified || a.sources.length === 0) {
      errors.push(`Airport record incomplete or missing affiliateUrl: ${a.id || "unknown"}`);
    }
    if (a.testStatus !== "tested" && !a.speedBenchmarkStatus.includes("尚未核实")) {
      errors.push(`Airport ${a.id} has testStatus=${a.testStatus} without explicit 尚未核实 speed notice`);
    }
  }

  // 2. Validate HTML pages are non-blank, contain no placeholders, and contain zero removed old brands
  const removedOldBrandPattern = /Just My Socks|just-my-socks|WgetCloud|wgetcloud|tag-internet|青云梯|qingyunti|Gatern|gatern/i;
  for (const rel of files) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const mainMatch = html.match(/<main>([\s\S]*?)<\/main>/i);
    const textContent = (mainMatch ? mainMatch[1] : html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

    const isUtility = rel === "404.html" || rel === "search/index.html";
    const minLen = isUtility ? 50 : 150;
    if (textContent.length < minLen) {
      errors.push(`Page content too short / near-blank (${textContent.length} chars): ${rel}`);
    }

    if (/TODO|TBD|Lorem ipsum|占位符/i.test(textContent)) {
      errors.push(`Found placeholder text in ${rel}`);
    }

    if (removedOldBrandPattern.test(html)) {
      errors.push(`Found leftover removed old brand reference in ${rel}`);
    }
  }

  // 3. Validate ranking/value excludes annual and one-time plans from main pure-monthly table
  const valueHtml = fs.readFileSync(path.join(ROOT, "ranking/value/index.html"), "utf8");
  const mainTableMatch = valueHtml.match(/月付性价比排行榜[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/);
  if (!mainTableMatch) {
    errors.push("Could not find main monthly table in ranking/value/index.html");
  } else if (mainTableMatch[1].includes("不限时海量版") || mainTableMatch[1].includes("特惠年付折算")) {
    errors.push("Non-monthly (annual/one-time) plan appeared in pure-monthly ranking main table");
  }

  // 4. Validate review pages contain all core verification & source sections
  for (const a of AIRPORTS) {
    const revPath = path.join(ROOT, `review/${a.slug}/index.html`);
    if (!fs.existsSync(revPath)) {
      errors.push(`Missing review page for ${a.slug}`);
      continue;
    }
    const revHtml = fs.readFileSync(revPath, "utf8");
    for (const marker of ["一句话结论", "官方公开资料", "尚未核实", "最后核验日期"]) {
      if (!revHtml.includes(marker)) {
        errors.push(`Review page review/${a.slug}/index.html missing required marker: ${marker}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[FAIL] validate-content found ${errors.length} issue(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  console.log(`[PASS] validate-content verified ${AIRPORTS.length} airport profiles and ${files.length} HTML pages.`);
}

main();
