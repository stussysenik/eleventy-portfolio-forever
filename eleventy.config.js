import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import eleventyVitePlugin from "@11ty/eleventy-plugin-vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import settings from "./_data/settings.js";
import { pruneOrphanedOutput } from "./scripts/output-cleanup.js";
import { inferPageKey, inferPageLayout, inferPageNav, inferPagePermalink, inferPageSlug } from "./scripts/page-metadata.js";

function listTemplateFiles(dir, rootDir = dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === "_site") {
      continue;
    }

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...listTemplateFiles(fullPath, rootDir));
      continue;
    }

    const extension = path.extname(entry.name);
    if (extension === ".md" || extension === ".njk" || extension === ".html") {
      files.push(path.relative(rootDir, fullPath));
    }
  }

  return files;
}

function parseFrontMatter(filePath) {
  const source = readFileSync(filePath, "utf8");
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);

  if (!match) {
    return null;
  }

  const data = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) {
      continue;
    }

    const fieldMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!fieldMatch) {
      continue;
    }

    let [, key, value] = fieldMatch;
    value = value.trim();

    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else if (/^\d+$/.test(value)) {
      value = Number(value);
    } else if (value === "true") {
      value = true;
    } else if (value === "false") {
      value = false;
    }

    data[key] = value;
  }

  return data;
}

function readNavigationConfig(rootDir) {
  const filePath = path.join(rootDir, "_data", "navigation.json");
  const data = JSON.parse(readFileSync(filePath, "utf8"));
  return Array.isArray(data.navbarPageOrder) ? data.navbarPageOrder : [];
}

function getNavbarPageOrder(rootDir) {
  const seen = new Set();

  return readNavigationConfig(rootDir)
    .map((entry) => {
      if (typeof entry === "string") {
        return entry;
      }

      if (entry && typeof entry.page === "string") {
        return entry.page;
      }

      return null;
    })
    .filter((pageKey) => {
      if (!pageKey || seen.has(pageKey)) {
        return false;
      }

      seen.add(pageKey);
      return true;
    });
}

function validatePageFrontMatter(rootDir) {
  const errors = [];
  const navTitleOwners = new Map();
  const navPageKeys = new Map();
  const navbarPageOrder = getNavbarPageOrder(rootDir);
  const files = listTemplateFiles(rootDir);
  const navLayouts = new Set(["page.njk", "blog-index.njk", "works-index.njk"]);

  for (const relativePath of files) {
    const sourcePath = relativePath;
    const absolutePath = path.join(rootDir, relativePath);
    const data = parseFrontMatter(absolutePath);

    if (!data) {
      continue;
    }

    const { title, navOrder, navTitle } = data;
    const layout = inferPageLayout(relativePath, data);
    const nav = inferPageNav(relativePath, data);

    if (relativePath.startsWith("blog/") && relativePath.endsWith(".md") && layout !== "post.njk") {
      errors.push(
        [
          `${sourcePath}`,
          `  input: layout = ${JSON.stringify(layout)}`,
          `  error: blog entries must use post.njk`,
          `  fix: set layout: post.njk`,
        ].join("\n"),
      );
    }

    if (navTitle !== undefined) {
      errors.push(
        [
          `${sourcePath}`,
          `  input: navTitle = ${JSON.stringify(navTitle)}`,
          `  error: navTitle is no longer used`,
          `  fix: remove navTitle and use title for the navbar label`,
        ].join("\n"),
      );
    }

    if (nav === true && !title) {
      errors.push(
        [
          `${sourcePath}`,
          `  input: nav = true`,
          `  error: nav pages require title`,
          `  fix: add title: Page Name`,
        ].join("\n"),
      );
    }

    if (nav === true && layout && !navLayouts.has(layout)) {
      errors.push(
        [
          `${sourcePath}`,
          `  input: layout = ${JSON.stringify(layout)}`,
          `  error: nav pages must use a page-compatible layout`,
          `  fix: use one of page.njk, blog-index.njk, or works-index.njk`,
        ].join("\n"),
      );
    }

    if (navOrder !== undefined) {
      errors.push(
        [
          `${sourcePath}`,
          `  input: navOrder = ${JSON.stringify(navOrder)}`,
          `  error: navOrder is no longer used`,
          `  fix: remove navOrder and manage position in _data/navigation.json`,
        ].join("\n"),
      );
    }

    if (nav !== true) {
      continue;
    }

    const navTitleKey = String(title).trim().toLowerCase();
    const existingOwner = navTitleOwners.get(navTitleKey);

    if (existingOwner) {
      errors.push(
        [
          `${sourcePath}`,
          `  input: title = ${JSON.stringify(title)}`,
          `  error: duplicate navbar title conflicts with ${existingOwner}`,
          `  why: visible navbar labels must be unique`,
          `  fix: rename title or remove nav: true if this page should stay out of the navbar`,
        ].join("\n"),
      );
      continue;
    }

    const pageKey = inferPageSlug(relativePath, data) ?? inferPageKey(relativePath);
    navTitleOwners.set(navTitleKey, sourcePath);
    navPageKeys.set(pageKey, sourcePath);
  }

  if (errors.length > 0) {
    throw new Error(
      [
        "Page validation failed.",
        "",
        "Mental model:",
        "  filename  -> URL and navbar key (for top-level Markdown pages)",
        "  title     -> page/browser title and navbar label",
        "  nav       -> navbar opt-in; set true to show a page, false to hide it",
        "  navigation -> _data/navigation.json controls explicit navbar order",
        "  layout    -> optional for top-level Markdown pages; defaults to page.njk",
        "",
        "Valid navbar page:",
        "  ---",
        "  title: Test",
        "  nav: true",
        "  ---",
        "",
        "Ordered navbar entry:",
        '  { "page": "test" }',
        "",
        "Problems:",
        errors.join("\n\n"),
      ].join("\n"),
    );
  }
}

export default function(eleventyConfig) {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
  
  // Vite Plugin configuration
  eleventyConfig.addPlugin(eleventyVitePlugin, {
    tempFolderName: ".11ty-vite",
    viteOptions: {
      plugins: [svelte()],
      build: {
        mode: "production",
        rollupOptions: {
          output: {
            assetFileNames: "assets/[name].[hash][extname]",
            chunkFileNames: "assets/[name].[hash].js",
            entryFileNames: "assets/[name].[hash].js",
          },
        },
      },
      resolve: {
        alias: {
          "@components": path.resolve(process.cwd(), "_includes/components"),
          "$lib": path.resolve(process.cwd(), "src/lib"),
          "$state": path.resolve(process.cwd(), "src/state"),
        },
      },
    },
  });

  eleventyConfig.on("eleventy.before", () => {
    pruneOrphanedOutput(process.cwd(), path.join(process.cwd(), "_site"));
    validatePageFrontMatter(process.cwd());
  });

  // Pass through: copy files verbatim to _site
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");

  // Shortcodes
  eleventyConfig.addShortcode("editorial_grid", function (group, columns) {
    const cols = columns || 13;
    return `<div class="editorial-grid" data-constraint-group="${group}" data-constraint-cols="${cols}" style="display:grid; grid-template-columns: repeat(${cols}, 1fr); gap: var(--space-m);"></div>`;
  });

  eleventyConfig.addShortcode("mux_video", function (playbackId, aspect) {
    const ratio = (aspect || "16/9").replace("/", "by");
    return `<div class="block--video aspect-${ratio}" data-playback-id="${playbackId}"><is-land on:visible><mux-video-placeholder data-playback-id="${playbackId}"></mux-video-placeholder></is-land></div>`;
  });

  eleventyConfig.addShortcode("cloudinary_image", function (src, aspect, transform) {
    const ratio = (aspect || "4/3").replace("/", "by");
    const url = transform ? `https://res.cloudinary.com/${src}?${transform}` : src;
    return `<figure class="block--image"><img src="${url}" alt="" loading="lazy" class="aspect-${ratio}" style="width:100%; object-fit:cover;"></figure>`;
  });

  // padStart filter for formatting numbers (e.g. 2026.01)
  eleventyConfig.addFilter("padStart", (value, length, char) => {
    return String(value).padStart(length, char || "0");
  });

  // Split string into array
  eleventyConfig.addFilter("split", (str, separator) => {
    if (typeof str !== 'string') return [];
    return str.split(separator);
  });

  // Get last item of array
  eleventyConfig.addFilter("last", (arr) => {
    if (!Array.isArray(arr)) return arr;
    return arr[arr.length - 1];
  });

  // Filter works by category
  eleventyConfig.addFilter("filterByCategory", (works, category) => {
    if (!Array.isArray(works)) return [];
    let filtered = works.filter(w => w.category && w.category.toLowerCase().includes(category.toLowerCase()));
    if (!settings.SHOW_WIP) {
      filtered = filtered.filter(w => !w.wip);
    }
    return filtered;
  });

  // General WIP filter for data arrays
  eleventyConfig.addFilter("excludeWip", (items) => {
    if (!Array.isArray(items)) return items;
    if (settings.SHOW_WIP) return items;
    return items.filter(item => !item.wip);
  });

  // Posts collection: all Markdown files in blog/ (flat or folder-based)
  eleventyConfig.addCollection("posts", function(collectionApi) {
    let posts = collectionApi.getFilteredByGlob("blog/**/*.md");
    if (!settings.SHOW_WIP) {
      posts = posts.filter(item => !item.data.wip);
    }
    return posts;
  });

  // Nav pages: explicit nav opt-in, ordered by _data/navigation.json.
  eleventyConfig.addCollection("navPages", function(collectionApi) {
    const explicitOrder = new Map(
      getNavbarPageOrder(process.cwd()).map((pageKey, index) => [pageKey, index]),
    );

    let items = collectionApi.getAll();
    if (!settings.SHOW_WIP) {
      items = items.filter(item => !item.data.wip);
    }

    return items
      .filter((item) => inferPageNav(item.inputPath, item.data) === true && item.data.title && item.url && item.url !== "/")
      .sort((a, b) => {
        const keyA = inferPageSlug(a.inputPath, a.data) ?? inferPageKey(a.inputPath);
        const keyB = inferPageSlug(b.inputPath, b.data) ?? inferPageKey(b.inputPath);
        const orderA = explicitOrder.get(keyA) ?? Number.MAX_SAFE_INTEGER;
        const orderB = explicitOrder.get(keyB) ?? Number.MAX_SAFE_INTEGER;

        if (orderA !== orderB) {
          return orderA - orderB;
        }

        const titleA = String(a.data.title || "").toLowerCase();
        const titleB = String(b.data.title || "").toLowerCase();
        return titleA.localeCompare(titleB) || a.inputPath.localeCompare(b.inputPath);
      });
  });

  // Format date as YYYY.MM for blog listings
  eleventyConfig.addFilter("formatDate", (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    return `${year}.${month}`;
  });

  // Extract YouTube video ID from URL
  eleventyConfig.addFilter("youtubeId", (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  });

  // Extract Vimeo video ID from URL
  eleventyConfig.addFilter("vimeoId", (url) => {
    if (!url) return null;
    const match = url.match(/vimeo\.com\/(\d+)/);
    return match ? match[1] : null;
  });

  // Check if URL is external video
  eleventyConfig.addFilter("isExternalVideo", (url) => {
    if (!url) return false;
    return url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com') || url.includes('mux.com');
  });

  // Draft support: skip files with draft: true in front matter
  eleventyConfig.addGlobalData("eleventyComputed", {
    layout: (data) => {
      return inferPageLayout(data.page?.inputPath, data);
    },
    nav: (data) => {
      return inferPageNav(data.page?.inputPath, data);
    },
    permalink: (data) => {
      if (data.draft) return false;

      const inferredPermalink = inferPagePermalink(data.page?.inputPath, data);
      return inferredPermalink ?? data.permalink;
    },
  });

  return {
    dir: {
      input: ".",
      includes: "_includes",
      layouts: "_includes/layouts",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
