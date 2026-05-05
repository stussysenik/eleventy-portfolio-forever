#!/usr/bin/env bun

import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const rootDir = process.cwd();
const engineDir = join(rootDir, "layout-engine");
const pkgDir = join(engineDir, "pkg");
const assetsDir = join(rootDir, "assets");

// 1. Build Rust → Wasm via wasm-pack
console.log("[wasm] Building layout-engine...");
const buildResult = spawnSync("wasm-pack", ["build", "--target", "web", "--out-dir", "pkg"], {
  cwd: engineDir,
  stdio: "inherit",
});

if (buildResult.status !== 0) {
  console.error("[wasm] Build failed");
  process.exit(1);
}

// 2. Copy output to assets/ for Eleventy passthrough
if (!existsSync(assetsDir)) {
  mkdirSync(assetsDir, { recursive: true });
}

const wasmFiles = [
  "layout_engine_bg.wasm",
  "layout_engine_bg.wasm.d.ts",
  "layout_engine.js",
  "layout_engine.d.ts",
];

for (const file of wasmFiles) {
  const src = join(pkgDir, file);
  const dest = join(assetsDir, file);
  if (existsSync(src)) {
    cpSync(src, dest);
    console.log(`[wasm] Copied ${file} → assets/`);
  }
}

console.log("[wasm] Done.");
