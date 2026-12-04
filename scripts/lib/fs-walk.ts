import fs from "node:fs";
import path from "node:path";

const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "scripts", "src", "docs"]);

export function collectHtmlFiles(rootDir: string): string[] {
  const results: string[] = [];

  function walk(dir: string): void {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (IGNORE_DIRS.has(entry.name)) continue;
        walk(path.join(dir, entry.name));
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        results.push(path.relative(rootDir, path.join(dir, entry.name)).replace(/\\/g, "/"));
      }
    }
  }

  walk(rootDir);
  return results.sort();
}
