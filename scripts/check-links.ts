#!/usr/bin/env bun
/**
 * check-links.ts
 * Scan built HTML for broken internal links.
 *
 * Usage:
 *   bun run check
 */

import { readdirSync, readFileSync, statSync } from "fs";
import path from "path";

const SITE_DIR = "_site";

function* walk(dir: string): Generator<string> {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const s = statSync(full);
    if (s.isDirectory()) yield* walk(full);
    else yield full;
  }
}

const files = [...walk(SITE_DIR)];
const allPaths = new Set(
  files.map((f) => {
    const rel = "/" + path.relative(SITE_DIR, f).replace(/\\/g, "/");
    if (f.endsWith(".html")) return rel.replace(/index\.html$/, "");
    return rel;
  })
);

const linkRegex = /href="([^"]+)"/g;
const broken: { file: string; link: string }[] = [];

for (const file of files) {
  const content = readFileSync(file, "utf-8");
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    const link = match[1];
    if (link.startsWith("http") || link.startsWith("#") || link.startsWith("mailto:")) continue;
    const withSlash = link.endsWith("/") ? link : link + "/";
    const withoutSlash = link.endsWith("/") ? link.slice(0, -1) : link;
    if (!allPaths.has(link) && !allPaths.has(withSlash) && !allPaths.has(withoutSlash)) {
      broken.push({ file: path.relative(SITE_DIR, file), link });
    }
  }
}

if (broken.length === 0) {
  console.log("✅ No broken internal links found.");
} else {
  console.error(`❌ Found ${broken.length} broken link(s):`);
  for (const b of broken) {
    console.error(`   ${b.file} → ${b.link}`);
  }
  process.exit(1);
}
