import fs from "node:fs";
import path from "node:path";

const SITE_HOST = "fastizi.blog";
const SITE_ORIGIN = `https://${SITE_HOST}`;
const DEFAULT_KEY = "f4a9c2e81b7d4039a6e5c1f82d9b4703";
const KEY = process.env.INDEXNOW_KEY || DEFAULT_KEY;
const KEY_LOCATION = `${SITE_ORIGIN}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const CACHE_FILE = path.join(process.cwd(), "docs", ".indexnow-submitted.json");
const LOG_FILE = path.join(process.cwd(), "docs", "indexnow-log.jsonl");

function parseArgs(argv: string[]): { urls: string[]; mode: "changed" | "explicit"; verifyOnly: boolean } {
  const urls: string[] = [];
  let mode: "changed" | "explicit" = "changed";
  let verifyOnly = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--url" && argv[i + 1]) {
      urls.push(argv[++i]);
      mode = "explicit";
    } else if (arg === "--urls" && argv[i + 1]) {
      urls.push(...argv[++i].split(",").map((s) => s.trim()).filter(Boolean));
      mode = "explicit";
    } else if (arg === "--verify-key") {
      verifyOnly = true;
    }
  }
  return { urls, mode, verifyOnly };
}

function verifyKeyFile(): boolean {
  const keyPath = path.join(process.cwd(), `${KEY}.txt`);
  if (!fs.existsSync(keyPath)) {
    console.error(`[FAIL] IndexNow key file missing: ${keyPath}`);
    return false;
  }
  const content = fs.readFileSync(keyPath, "utf8").trim();
  if (content !== KEY) {
    console.error(`[FAIL] IndexNow key file content mismatch. Expected "${KEY}", found "${content}".`);
    return false;
  }
  console.log(`[PASS] IndexNow key file verified: ${KEY}.txt -> ${KEY_LOCATION}`);
  return true;
}

function readSitemapUrls(): string[] {
  const sitemapPath = path.join(process.cwd(), "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) return [];
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  return matches.map((m) => m[1]);
}

function loadSubmittedCache(): Record<string, string> {
  if (!fs.existsSync(CACHE_FILE)) return {};
  try {
    return JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")) as Record<string, string>;
  } catch {
    return {};
  }
}

function saveSubmittedCache(cache: Record<string, string>): void {
  fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), "utf8");
}

function appendLog(entry: Record<string, unknown>): void {
  fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });
  fs.appendFileSync(LOG_FILE, `${JSON.stringify(entry)}\n`, "utf8");
}

async function submitBatchWithRetry(urlList: string[], maxRetries = 2): Promise<{ ok: boolean; status: number; body: string }> {
  const payload = {
    host: SITE_HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList
  };

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const body = await res.text();
      appendLog({
        timestamp: new Date().toISOString(),
        attempt: attempt + 1,
        count: urlList.length,
        status: res.status,
        body: body.slice(0, 300)
      });
      if (res.ok || res.status === 202) {
        return { ok: true, status: res.status, body };
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        return { ok: false, status: res.status, body };
      }
    } catch (err) {
      appendLog({
        timestamp: new Date().toISOString(),
        attempt: attempt + 1,
        count: urlList.length,
        error: String(err)
      });
    }
    if (attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
    }
  }
  return { ok: false, status: 0, body: "Network error or max retries reached" };
}

async function main(): Promise<void> {
  const { urls, mode, verifyOnly } = parseArgs(process.argv.slice(2));
  if (!verifyKeyFile()) process.exit(1);
  if (verifyOnly) return;

  let targetUrls = urls;
  const cache = loadSubmittedCache();

  if (mode === "changed") {
    const sitemapUrls = readSitemapUrls();
    targetUrls = sitemapUrls.filter((u) => !cache[u]);
    if (targetUrls.length === 0) {
      console.log("[INFO] No new/unsubmitted URLs found in sitemap.xml. Skipping indiscriminate full-site submission.");
      return;
    }
    console.log(`[INFO] Found ${targetUrls.length} new/updated URLs to submit (skipping already recorded URLs).`);
  }

  for (const u of targetUrls) {
    if (!u.startsWith(`${SITE_ORIGIN}/`)) {
      console.error(`[FAIL] URL does not belong to ${SITE_ORIGIN}: ${u}`);
      process.exit(1);
    }
  }

  const chunkSize = 100;
  for (let i = 0; i < targetUrls.length; i += chunkSize) {
    const chunk = targetUrls.slice(i, i + chunkSize);
    console.log(`[INFO] Submitting ${chunk.length} URL(s) to IndexNow...`);
    const result = await submitBatchWithRetry(chunk);
    console.log(`[RESULT] HTTP ${result.status} ${result.ok ? "ACCEPTED" : "FAILED"} ${result.body}`);
    if (result.ok) {
      const now = new Date().toISOString();
      for (const u of chunk) cache[u] = now;
      saveSubmittedCache(cache);
      console.log("[NOTE] IndexNow HTTP 200/202 only confirms receipt by IndexNow endpoint; it does NOT guarantee Bing indexing.");
    } else {
      process.exitCode = 1;
    }
  }
}

main();
