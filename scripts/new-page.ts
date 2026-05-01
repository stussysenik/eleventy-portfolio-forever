#!/usr/bin/env bun
/**
 * new-page.ts
 * Scaffold a new top-level page using a slug filename.
 *
 * Usage:
 *   bun run new:page "Page Title"
 */

import { existsSync, writeFileSync } from "node:fs";
import { slugifyTitle } from "./page-metadata.js";

const args = process.argv.slice(2);
const title = args[0] || "Untitled";
const baseSlug = slugifyTitle(title) || "untitled";

let fileSlug = baseSlug;
let suffix = 2;
while (existsSync(`${fileSlug}.md`)) {
  fileSlug = `${baseSlug}-${suffix}`;
  suffix += 1;
}

const filePath = `${fileSlug}.md`;

const content = `---
title: ${title}
nav: true
---

Write your content here.
`;

writeFileSync(filePath, content);
console.log(`✅ Created ${filePath}`);
console.log("   Layout: inferred automatically for top-level Markdown pages");
console.log("   Change the default in _data/settings.js -> DEFAULT_PAGE_LAYOUT");
console.log("   URL: inferred automatically from the filename");
console.log("   Navbar: visible by default; reorder in _data/navigation.json or /admin");
