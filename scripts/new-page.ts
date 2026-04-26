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
layout: page.njk
title: ${title}
nav: true
navOrder: 5
---

Write your content here.
`;

writeFileSync(filePath, content);
console.log(`✅ Created ${filePath}`);
console.log(`   URL: /${slug}/`);
console.log(`   Navbar: included automatically via title + nav: true`);
