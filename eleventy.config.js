import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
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
  eleventyConfig.on("eleventy.before", () => {
    pruneOrphanedOutput(process.cwd(), path.join(process.cwd(), "_site"));
    validatePageFrontMatter(process.cwd());
  });

  // Pass through: copy files verbatim to _site
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");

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
    return works.filter(w => w.category && w.category.toLowerCase().includes(category.toLowerCase()));
  });

  // Posts collection: all Markdown files in blog/ (flat or folder-based)
  eleventyConfig.addCollection("posts", function(collectionApi) {
    return collectionApi.getFilteredByGlob("blog/**/*.md");
  });

  // Nav pages: explicit nav opt-in, ordered by _data/navigation.json.
  eleventyConfig.addCollection("navPages", function(collectionApi) {
    const explicitOrder = new Map(
      getNavbarPageOrder(process.cwd()).map((pageKey, index) => [pageKey, index]),
    );

    return collectionApi
      .getAll()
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

  // Entry List Shortcode (for Homepage and Lists)
  eleventyConfig.addShortcode("entryList", function(entries) {
    if (!entries || !entries.length) return "";

    const items = entries.map(entry => {
      const date = entry.month 
        ? `${entry.year}.${String(entry.month).padStart(2, '0')}`
        : `${entry.year}`;
      
      let meta = "";
      if (entry.category) meta += `<span class="entry-meta">${entry.category}</span>`;
      if (entry.tools) meta += `<span class="entry-meta">${entry.tools.join(", ")}</span>`;

      let links = "";
      if (entry.links && entry.links.length > 0) {
        links = `<span class="entry-links">` + 
          entry.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`).join("") + 
          `</span>`;
      }

      // If there's a primary link, make the title clickable
      const primaryUrl = (entry.links && entry.links.length > 0) ? entry.links[0].url : null;
      const titleDisplay = primaryUrl 
        ? `<a href="${primaryUrl}" target="_blank" rel="noopener noreferrer" class="entry-title-link">${entry.title}</a>`
        : entry.title;

      return `
        <li class="entry">
          <span class="entry-date">${date}</span>
          <div class="entry-content">
            <span class="entry-title">${titleDisplay}</span>
            ${meta}
            ${links}
          </div>
        </li>`;
    }).join("");

    return `<ul class="entry-list">${items}</ul>`;
  });

  // Works Table Shortcode
  eleventyConfig.addShortcode("worksTable", function() {
    const worksData = this.ctx.works?.works || [];
    if (!worksData.length) return "";

    const rows = worksData.map(entry => {
      const date = entry.month 
        ? `${entry.year}.${String(entry.month).padStart(2, '0')}`
        : `${entry.year}`;
      
      let links = "";
      if (entry.links && entry.links.length > 0) {
        links = entry.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener" style="font-family:var(--font-mono); font-size:var(--text-xs);">${l.label}</a>`).join(", ");
      }
      
      return `
        <tr style="border-bottom: 1px solid var(--color-border-subtle);">
          <td style="padding: var(--space-s) 0; white-space: nowrap;">${date}</td>
          <td style="padding: var(--space-s) 0; font-weight: 500;">${entry.title}</td>
          <td style="padding: var(--space-s) 0;">${entry.category || ""}</td>
          <td style="padding: var(--space-s) 0;">${links}</td>
        </tr>`;
    }).join("");

    return `
      <table class="works-table" style="width: 100%; border-collapse: collapse; margin-top: var(--space-l);">
        <thead>
          <tr style="border-bottom: 1px solid var(--color-border);">
            <th style="text-align: left; padding: var(--space-s) 0;">Date</th>
            <th style="text-align: left; padding: var(--space-s) 0;">Title</th>
            <th style="text-align: left; padding: var(--space-s) 0;">Category</th>
            <th style="text-align: left; padding: var(--space-s) 0;">Links</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>`;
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
