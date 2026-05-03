#!/usr/bin/env bun
/**
 * new-work.ts
 * Scaffold a new work entry and update the data file.
 *
 * Usage:
 *   bun run new:work "Project Name"
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

/**
 * Smart categorization config
 */
const CATEGORIES = [
  {
    id: "ios",
    label: "iOS/Swift UI/Flutter",
    keywords: ["ios", "swift", "flutter", "mobile", "app"],
    pageTitle: "iOS",
  },
  {
    id: "thinking-tools",
    label: "thinking tools - Next.js/React",
    keywords: ["web", "next", "react", "site", "www", "tool", "clean-writer"],
    pageTitle: "Thinking Tools",
  },
  {
    id: "mechanical",
    label: "mechanical",
    keywords: ["mechanical", "hardware", "material", "alloy", "cooling"],
    pageTitle: "Mechanical",
  },
  {
    id: "free-gifts",
    label: "free gifts",
    keywords: ["gift", "free", "download", "asset", "template", "resource"],
    pageTitle: "Free Gifts",
  },
];

const args = process.argv.slice(2);
let title = "Untitled Project";
let category = "technology";
let categoryId = "";

// Parse flags
const iosFlag = args.includes("--ios");
const categoryFlagIndex = args.indexOf("--category");
let explicitCategory = "";
if (categoryFlagIndex !== -1 && args[categoryFlagIndex + 1]) {
  explicitCategory = args[categoryFlagIndex + 1];
}

// Extract title
const filteredArgs = args.filter((a, i) => {
  if (a === "--ios") return false;
  if (a === "--category") return false;
  if (i > 0 && args[i - 1] === "--category") return false;
  return true;
});

if (filteredArgs.length > 0) {
  title = filteredArgs.join(" ");
}

// Inferred category logic
if (iosFlag) {
  categoryId = "ios";
} else if (explicitCategory) {
  category = explicitCategory;
  // Try to find a matching config for the explicit category
  const match = CATEGORIES.find(
    (c) =>
      c.id === explicitCategory.toLowerCase() ||
      c.label.toLowerCase().includes(explicitCategory.toLowerCase())
  );
  if (match) {
    categoryId = match.id;
    category = match.label;
  }
} else {
  // Auto-detect based on title keywords
  const t = title.toLowerCase();
  const match = CATEGORIES.find((c) =>
    c.keywords.some((kw) => t.includes(kw))
  );
  if (match) {
    categoryId = match.id;
    category = match.label;
  }
}

// If we have a category ID, make sure it has the full label
if (categoryId) {
  const match = CATEGORIES.find((c) => c.id === categoryId);
  if (match) category = match.label;
}

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth() + 1;

// 1. Update works.js
const worksPath = path.join("_data", "works.js");
let worksContent = readFileSync(worksPath, "utf-8");
const insertIndex = worksContent.indexOf("[") + 1;

const newEntry = `
  {
    year: ${year},
    month: ${month},
    title: "${title}",
    links: [{ label: "link", url: "#" }],
    category: "${category}",
  },`;

worksContent =
  worksContent.slice(0, insertIndex) + newEntry + worksContent.slice(insertIndex);
writeFileSync(worksPath, worksContent);
console.log(`✅ Added "${title}" to _data/works.js`);

// 2. Ensure page exists if categoryId is set
if (categoryId) {
  const pagePath = `${categoryId}.md`;
  if (!existsSync(pagePath)) {
    const config = CATEGORIES.find((c) => c.id === categoryId);
    const pageTitle = config ? config.pageTitle : category;
    const pageContent = `---
title: ${pageTitle}
nav: true
---

A collection of ${pageTitle.toLowerCase()}-focused work.

{% set filteredWorks = works.works | filterByCategory("${categoryId}") %}

<div class="section-header" style="margin-top: var(--space-xl);">
  <span class="section-marker">&#9670;</span>
  <h2 class="section-title">${pageTitle} Projects</h2>
  <span class="section-count">{{ filteredWorks.length }}</span>
</div>

{{ entryList(filteredWorks) }}
`;
    writeFileSync(pagePath, pageContent);
    console.log(`✅ Created page: ${pagePath}`);

    // 3. Update navigation.json
    const navPath = path.join("_data", "navigation.json");
    if (existsSync(navPath)) {
      const navData = JSON.parse(readFileSync(navPath, "utf-8"));
      const practice = navData.categories.find((c: any) => c.label === "Practice");
      if (practice && !practice.pages.includes(categoryId)) {
        practice.pages.push(categoryId);
        navData.navbarPageOrder.push({ page: categoryId });
        writeFileSync(navPath, JSON.stringify(navData, null, 2));
        console.log(`✅ Added ${categoryId} to navigation.json`);
      }
    }
  }
}

console.log(`   Run \`bun run dev\` to see it live.`);
