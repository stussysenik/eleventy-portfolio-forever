#!/usr/bin/env bun
/**
 * new-work.ts
 * Scaffold a new work entry and update the data file.
 *
 * Usage:
 *   bun run new:work "Project Name"
 */

import { readFileSync, writeFileSync } from "fs";
import path from "path";

const args = process.argv.slice(2);
const title = args[0] || "Untitled Project";

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth() + 1;

// Read existing works
const worksPath = path.join("_data", "works.js");
let worksContent = readFileSync(worksPath, "utf-8");

// Find the closing of the works array (the last `];`)
const insertIndex = worksContent.lastIndexOf("];");
if (insertIndex === -1) {
  console.error("❌ Could not parse works.js");
  process.exit(1);
}

const newEntry = `  {
    year: ${year},
    month: ${month},
    title: "${title}",
    links: [{ label: "link", url: "#" }],
    category: "technology",
  },
`;

worksContent =
  worksContent.slice(0, insertIndex) + newEntry + worksContent.slice(insertIndex);

writeFileSync(worksPath, worksContent);
console.log(`✅ Added "${title}" to _data/works.js`);
console.log(`   Run \`bun run dev\` to see it live.`);
