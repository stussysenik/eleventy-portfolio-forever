#!/usr/bin/env bun
/**
 * new-page.ts
 * Scaffold a new top-level page.
 *
 * Usage:
 *   bun run new:page "Page Title"
 */

import { writeFileSync, existsSync } from "fs";
import path from "path";

const args = process.argv.slice(2);
const title = args[0] || "Untitled";

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const filePath = `${slug}.md`;

if (existsSync(filePath)) {
  console.error(`❌ Already exists: ${filePath}`);
  process.exit(1);
}

const content = `---
layout: base.njk
title: ${title}
---

# ${title}

Write your content here.
`;

writeFileSync(filePath, content);
console.log(`✅ Created ${filePath}`);
console.log(`   URL: /${slug}/`);
console.log(`   Add <a href=\"/${slug}/\">${title}</a> to the nav in _includes/layouts/base.njk`);
