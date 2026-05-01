#!/usr/bin/env bun

import { rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { outputFileExists } from "./output-cleanup.js";

const rootDir = process.cwd();
const sourceName = "__live-output-contract__.md";
const sourceFile = path.join(rootDir, sourceName);
const outputFile = path.join(rootDir, "_site", "live-output-contract", "index.html");

function runBuild() {
  const result = spawnSync("bunx", ["@11ty/eleventy"], {
    cwd: rootDir,
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function cleanupSource() {
  rmSync(sourceFile, { force: true });
}

try {
  cleanupSource();

  writeFileSync(
    sourceFile,
    `---
layout: page.njk
title: Live Output Contract
---

This file exists only to verify that deleted source files do not survive in _site.
`,
  );

  runBuild();

  if (!outputFileExists(outputFile)) {
    console.error(`Expected generated output to exist: ${outputFile}`);
    process.exit(1);
  }

  cleanupSource();
  runBuild();

  if (outputFileExists(outputFile)) {
    console.error(`Expected generated output to be removed after source deletion: ${outputFile}`);
    process.exit(1);
  }

  console.log("Live output contract verified.");
} finally {
  cleanupSource();
}
