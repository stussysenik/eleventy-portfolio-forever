#!/usr/bin/env bun
/**
 * new-post.ts
 * Scaffold a new blog post with front matter.
 *
 * Usage:
 *   bun run new:post "My Post Title"
 *   bun run new:post "My Post Title" --draft
 */

import { mkdirSync, writeFileSync, existsSync } from "fs";
import path from "path";

const args = process.argv.slice(2);
const title = args.find((a) => !a.startsWith("--")) || "Untitled";
const isDraft = args.includes("--draft");

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const today = new Date().toISOString().split("T")[0];
const dir = path.join("blog", slug);
const filePath = path.join(dir, "index.md");

if (existsSync(filePath)) {
  console.error(`❌ Already exists: ${filePath}`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });

const content = `---
layout: base.njk
title: ${title}
date: ${today}
${isDraft ? "draft: true\n" : ""}---

# ${title}

Write your post here. Markdown is fully supported.

- Lists
- **Bold** and *italic*
- [Links](/)
- \`inline code\`

> Blockquotes too.
`;

writeFileSync(filePath, content);
console.log(`✅ Created ${filePath}`);
console.log(`   URL: /blog/${slug}/`);
