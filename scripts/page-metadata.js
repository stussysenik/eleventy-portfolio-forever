import settings from "../_data/settings.js";

const DEFAULT_PAGE_LAYOUT = settings.DEFAULT_PAGE_LAYOUT || "page.njk";
const PAGE_TITLE_PRESETS = settings.PAGE_TITLE_PRESETS || {};

function normalizeInputPath(inputPath = "") {
  return String(inputPath).replace(/\\/g, "/").replace(/^\.\//, "");
}

export function slugifyTitle(title) {
  return String(title ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getTitlePreset(title) {
  const key = slugifyTitle(title);
  if (!key) {
    return null;
  }

  return PAGE_TITLE_PRESETS[key] || null;
}

export function isTopLevelMarkdownPage(inputPath = "") {
  const normalized = normalizeInputPath(inputPath);

  if (!normalized.endsWith(".md")) {
    return false;
  }

  return !normalized.includes("/");
}

export function inferPageKey(inputPath = "") {
  const normalized = normalizeInputPath(inputPath);
  const fileName = normalized.split("/").pop() || "";
  return fileName.replace(/\.[^.]+$/, "");
}

export function inferPageSlug(inputPath, data = {}) {
  if (typeof data.slug === "string" && data.slug.trim()) {
    return slugifyTitle(data.slug);
  }

  if (!isTopLevelMarkdownPage(inputPath)) {
    return undefined;
  }

  return inferPageKey(inputPath);
}

export function inferPageLayout(inputPath, data = {}) {
  if (data.layout) {
    return data.layout;
  }

  const preset = getTitlePreset(data.title);
  if (preset?.layout) {
    return preset.layout;
  }

  if (isTopLevelMarkdownPage(inputPath)) {
    return DEFAULT_PAGE_LAYOUT;
  }

  // content/*.md pages get default layout (posts have explicit layout: post.njk)
  const normalized = normalizeInputPath(inputPath);
  if (normalized.startsWith("content/") && normalized.endsWith(".md")) {
    return DEFAULT_PAGE_LAYOUT;
  }

  return undefined;
}

export function inferPagePermalink(inputPath, data = {}) {
  if (data.permalink === false) {
    return false;
  }

  if (typeof data.permalink === "string" && data.permalink.trim()) {
    return data.permalink;
  }

  const preset = getTitlePreset(data.title);
  if (preset?.permalink) {
    return preset.permalink;
  }

  if (!isTopLevelMarkdownPage(inputPath)) {
    return undefined;
  }

  const slug = inferPageSlug(inputPath, data);
  if (!slug) {
    return undefined;
  }

  return `/${slug}/`;
}

export function inferPageNav(inputPath, data = {}) {
  if (typeof data.nav === "boolean") {
    return data.nav;
  }
  return false;
}
