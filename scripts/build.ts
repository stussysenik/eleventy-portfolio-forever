#!/usr/bin/env bun

import { rmSync } from "node:fs";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();

rmSync("_site", { recursive: true, force: true });

const result = spawnSync("bunx", ["@11ty/eleventy"], {
  cwd: rootDir,
  stdio: "inherit",
});

process.exit(result.status ?? 1);
