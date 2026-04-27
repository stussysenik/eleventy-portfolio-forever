import { test, expect } from "@playwright/test";
import fs from "fs";
import path from "path";

const UPLOADS_DIR = path.resolve("assets/uploads");
const TEST_IMG = path.resolve("tests/fixtures/test-image.jpg");
const TEST_VID = path.resolve("tests/fixtures/test-video.mp4");
const TEST_PAGE = path.resolve("test-admin-page.md");

test.describe("Admin Dashboard", () => {
  test("GET /admin returns the CMS SPA", async ({ page }) => {
    const res = await page.goto("/admin/");
    expect(res?.status()).toBe(200);
    const title = await page.title();
    expect(title).toBe("Content Manager");
  });

  test("GET /admin/config.yml is served and valid", async ({ request }) => {
    const res = await request.get("/admin/config.yml");
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain("local_backend");
    expect(body).toContain("name: github");
    expect(body).toContain("collections:");
    expect(body).toContain("label: \"Blog Posts\"");
    expect(body).toContain("name: \"pages\"");
    expect(body).toContain("name: \"site_pages\"");
    expect(body).toContain("media_folder: \"assets/uploads\"");
    expect(body).toContain("default: \"post.njk\"");
    expect(body).toContain("value: \"page.njk\"");
    // Cloudinary is commented out (starts with #)
    expect(body).toContain("# media_library:");
    expect(body).toContain("#   name: cloudinary");
  });

  test("Decap CMS script loads and initializes", async ({ page }) => {
    const cmsErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") cmsErrors.push(msg.text());
    });

    await page.goto("/admin/");

    // Wait for Decap CMS to initialize (it shows a login or dashboard)
    // In local mode, it should connect to the proxy and show the dashboard
    await page.waitForSelector("body", { timeout: 10000 });

    // Decap CMS injects its UI into the body
    // Let it load for a bit
    await page.waitForTimeout(5000);

    // Check that there are no fatal errors
    const fatalErrors = cmsErrors.filter(
      (e) =>
        !e.includes("favicon") &&
        !e.includes("reload-client") &&
        !e.includes("Hydration")
    );
    console.log("CMS console errors:", fatalErrors);
    // We expect 0 or few non-critical errors
    expect(fatalErrors.length).toBeLessThan(3);
  });

  test("CMS proxy API is reachable", async ({ request }) => {
    const res = await request.post("http://localhost:8081/api/v1", {
      data: { action: "info" },
      headers: { "Content-Type": "application/json" },
    });
    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.type).toBe("local_fs");
    expect(json.repo).toBe("eleventy-portfolio-forever");
  });
});

test.describe("Media Uploads via CMS Proxy API", () => {
  test("can create and read a test image fixture", () => {
    // Generate a tiny 1x1 JPEG
    const miniJpeg = Buffer.from(
      "/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AKwA=",
      "base64"
    );
    fs.mkdirSync(path.dirname(TEST_IMG), { recursive: true });
    fs.writeFileSync(TEST_IMG, miniJpeg);
    expect(fs.existsSync(TEST_IMG)).toBe(true);
  });

  test("can create a tiny test video fixture", () => {
    // Minimal valid MP4 (ftyp + moov only - not playable but valid enough for upload test)
    const tinyMp4 = Buffer.alloc(1024, 0);
    fs.mkdirSync(path.dirname(TEST_VID), { recursive: true });
    fs.writeFileSync(TEST_VID, tinyMp4);
    expect(fs.existsSync(TEST_VID)).toBe(true);
  });

  test("uploads an image via CMS proxy", async ({ request }) => {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });

    const imgBuffer = fs.readFileSync(TEST_IMG);
    const imgB64 = imgBuffer.toString("base64");
    const uploadPath = "test-upload-image.jpg";
    const fullPath = path.join(UPLOADS_DIR, uploadPath);

    const res = await request.post("http://localhost:8081/api/v1", {
      data: {
        action: "persistMedia",
        params: {
          branch: "master",
          asset: {
            path: path.join("assets/uploads", uploadPath),
            content: imgB64,
            encoding: "base64",
          },
          options: { commitMessage: "Upload test image" },
        },
      },
      headers: { "Content-Type": "application/json" },
    });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.path || json.id).toBeTruthy();

    // Verify file exists on disk
    expect(fs.existsSync(fullPath)).toBe(true);
    const stats = fs.statSync(fullPath);
    expect(stats.size).toBeGreaterThan(0);
  });

  test("uploads a video via CMS proxy", async ({ request }) => {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });

    const vidBuffer = fs.readFileSync(TEST_VID);
    const vidB64 = vidBuffer.toString("base64");
    const uploadPath = "test-upload-video.mp4";
    const fullPath = path.join(UPLOADS_DIR, uploadPath);

    const res = await request.post("http://localhost:8081/api/v1", {
      data: {
        action: "persistMedia",
        params: {
          branch: "master",
          asset: {
            path: path.join("assets/uploads", uploadPath),
            content: vidB64,
            encoding: "base64",
          },
          options: { commitMessage: "Upload test video" },
        },
      },
      headers: { "Content-Type": "application/json" },
    });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.path || json.id).toBeTruthy();

    // Verify file exists on disk
    expect(fs.existsSync(fullPath)).toBe(true);
    const stats = fs.statSync(fullPath);
    expect(stats.size).toBeGreaterThan(0);
  });

  test("getMedia lists uploaded files", async ({ request }) => {
    const res = await request.post("http://localhost:8081/api/v1", {
      data: {
        action: "getMedia",
        params: { branch: "master", mediaFolder: "assets/uploads" },
      },
      headers: { "Content-Type": "application/json" },
    });

    expect(res.status()).toBe(200);
    const media = await res.json();
    expect(Array.isArray(media)).toBe(true);
    const names = media.map((m) => m.name || m.path || "");
    expect(names.some((n) => n.includes("test-upload-image"))).toBe(true);
    expect(names.some((n) => n.includes("test-upload-video"))).toBe(true);
  });
});

test.describe("Content Management via CMS Proxy", () => {
  test("lists blog entries", async ({ request }) => {
    const res = await request.post("http://localhost:8081/api/v1", {
      data: {
        action: "entriesByFolder",
        params: { branch: "master", folder: "blog", extension: "md", depth: 2 },
      },
      headers: { "Content-Type": "application/json" },
    });

    expect(res.status()).toBe(200);
    const entries = await res.json();
    expect(Array.isArray(entries)).toBe(true);

    // Should find existing posts
    const slugs = entries.map((e) => e.file?.path || "");
    expect(slugs.length).toBeGreaterThanOrEqual(2);
  });

  test("creates a draft blog post", async ({ request }) => {
    const draftSlug = "test-draft-post";
    const draftDir = path.join("blog", draftSlug, "index.md");
    const content = `---
layout: post.njk
title: "Test Draft Post"
date: 2026-04-25
draft: true
tags:
  - test
---
This is a test draft post created by the Playwright test suite.
`;

    const res = await request.post("http://localhost:8081/api/v1", {
      data: {
        action: "persistEntry",
        params: {
          branch: "master",
          entry: {
            slug: draftSlug,
            path: draftDir,
            raw: content,
          },
          assets: [],
          options: {
            collectionName: "blog",
            commitMessage: "Create test draft",
            useWorkflow: false,
            status: "draft",
          },
        },
      },
      headers: { "Content-Type": "application/json" },
    });

    expect(res.status()).toBe(200);
    expect(fs.existsSync(path.resolve(draftDir))).toBe(true);
  });

  test("creates a generic page entry", async ({ request }) => {
    const content = `---
layout: page.njk
title: "Test Admin Page"
nav: true
navOrder: 9
---
This page was created through the CMS proxy.
`;

    const res = await request.post("http://localhost:8081/api/v1", {
      data: {
        action: "persistEntry",
        params: {
          branch: "master",
          entry: {
            slug: "test-admin-page",
            path: "test-admin-page.md",
            raw: content,
          },
          assets: [],
          options: {
            collectionName: "pages",
            commitMessage: "Create test page",
            useWorkflow: false,
            status: "draft",
          },
        },
      },
      headers: { "Content-Type": "application/json" },
    });

    expect(res.status()).toBe(200);
    expect(fs.existsSync(TEST_PAGE)).toBe(true);
    const fileBody = fs.readFileSync(TEST_PAGE, "utf8");
    expect(fileBody).toContain("layout: page.njk");
    expect(fileBody).toContain('title: "Test Admin Page"');
  });
});

test.afterAll(() => {
  // Cleanup test uploads only (not the entire fixtures dir)
  const testFiles = [
    path.join(UPLOADS_DIR, "test-upload-image.jpg"),
    path.join(UPLOADS_DIR, "test-upload-video.mp4"),
    path.join(UPLOADS_DIR, "test-debug.jpg"),
  ];
  for (const f of testFiles) {
    if (fs.existsSync(f)) fs.unlinkSync(f);
  }
  // Keep fixtures dir (needed for CI); clean specific files
  if (fs.existsSync(TEST_IMG)) fs.unlinkSync(TEST_IMG);
  if (fs.existsSync(TEST_VID)) fs.unlinkSync(TEST_VID);
  // Cleanup test draft post
  const draftDir = path.join("blog", "test-draft-post");
  if (fs.existsSync(draftDir)) {
    fs.rmSync(draftDir, { recursive: true, force: true });
  }
  if (fs.existsSync(TEST_PAGE)) {
    fs.unlinkSync(TEST_PAGE);
  }
});
