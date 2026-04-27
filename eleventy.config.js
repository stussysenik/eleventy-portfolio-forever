import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

function listTemplateFiles(dir, rootDir = dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "_site") {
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

function validatePageFrontMatter(rootDir) {
  const errors = [];
  const navTitleOwners = new Map();
  const files = listTemplateFiles(rootDir);
  const navLayouts = new Set(["page.njk", "blog-index.njk", "works-index.njk"]);

  for (const relativePath of files) {
    const sourcePath = relativePath;
    const absolutePath = path.join(rootDir, relativePath);
    const data = parseFrontMatter(absolutePath);

    if (!data) {
      continue;
    }

    const { title, nav, navOrder, navTitle } = data;
    const layout = data.layout;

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

    if (relativePath === "blog.md" && layout !== "blog-index.njk") {
      errors.push(
        [
          `${sourcePath}`,
          `  input: layout = ${JSON.stringify(layout)}`,
          `  error: the blog index must use blog-index.njk`,
          `  fix: set layout: blog-index.njk`,
        ].join("\n"),
      );
    }

    if (relativePath === "works.md" && layout !== "works-index.njk") {
      errors.push(
        [
          `${sourcePath}`,
          `  input: layout = ${JSON.stringify(layout)}`,
          `  error: the works index must use works-index.njk`,
          `  fix: set layout: works-index.njk`,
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

    if (navOrder !== undefined && nav !== true) {
      errors.push(
        [
          `${sourcePath}`,
          `  input: navOrder = ${JSON.stringify(navOrder)}`,
          `  error: navOrder does nothing unless nav is true`,
          `  fix: either add nav: true or remove navOrder`,
        ].join("\n"),
      );
    }

    if (nav !== true) {
      continue;
    }

    const navKey = String(title).trim().toLowerCase();
    const existingOwner = navTitleOwners.get(navKey);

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

    navTitleOwners.set(navKey, sourcePath);
  }

  if (errors.length > 0) {
    throw new Error(
      [
        "Page validation failed.",
        "",
        "Mental model:",
        "  filename  -> URL",
        "  title     -> page/browser title and navbar label",
        "  nav       -> include page in navbar",
        "  navOrder  -> navbar position",
        "  layout    -> page type contract",
        "",
        "Valid navbar page:",
        "  ---",
        "  layout: page.njk",
        "  title: Test",
        "  nav: true",
        "  navOrder: 5",
        "  ---",
        "",
        "Hidden page:",
        "  ---",
        "  layout: page.njk",
        "  title: Test",
        "  ---",
        "",
        "Problems:",
        errors.join("\n\n"),
      ].join("\n"),
    );
  }
}

export default function(eleventyConfig) {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
  eleventyConfig.on("eleventy.before", () => {
    validatePageFrontMatter(process.cwd());
  });

  // Pass through: copy files verbatim to _site
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");

  // padStart filter for formatting numbers (e.g. 2026.01)
  eleventyConfig.addFilter("padStart", (value, length, char) => {
    return String(value).padStart(length, char || "0");
  });

  // Posts collection: all Markdown files in blog/ (flat or folder-based)
  eleventyConfig.addCollection("posts", function(collectionApi) {
    return collectionApi.getFilteredByGlob("blog/**/*.md");
  });

  // Nav pages: any template that declares navTitle joins the navbar.
  eleventyConfig.addCollection("navPages", function(collectionApi) {
    return collectionApi
      .getAll()
      .filter((item) => item.data.nav === true && item.data.title && item.url && item.url !== "/")
      .sort((a, b) => {
        const orderA = a.data.navOrder ?? 999;
        const orderB = b.data.navOrder ?? 999;
        return orderA - orderB;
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
    permalink: (data) => {
      if (data.draft) return false;
      return data.permalink;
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
