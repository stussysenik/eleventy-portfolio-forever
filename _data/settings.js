// Feature flags and site settings
// Available in templates as {{ settings.FLAG_NAME }}

export default {
  // Default layout for normal top-level Markdown pages like 1.md, 9.md, 27.md
  // Change this if you want new generic pages to render with a different shell.
  DEFAULT_PAGE_LAYOUT: "page.njk",

  // Special title-based page presets for top-level Markdown pages.
  // Keep this small: only add titles that should get a special layout or route automatically.
  PAGE_TITLE_PRESETS: {
    blog: {
      layout: "blog-index.njk",
      permalink: "/blog/",
    },
    works: {
      layout: "works-index.njk",
      permalink: "/works/",
    },
  },

  // CMS Mode
  // "local"  — use decap-server for OAuth-free local editing (run: bun run cms:local)
  // "github" — use GitHub OAuth for production editing
  CMS_MODE: process.env.CMS_MODE || "github",

  // Media hosting
  // "cloudinary" — use Cloudinary CDN for images/video
  // "repo"       — commit files directly to git repo
  MEDIA_HOST: process.env.MEDIA_HOST || "repo",

  // Editorial workflow
  // true  — drafts require review before publishing
  // false — publish immediately on save
  EDITORIAL_WORKFLOW: process.env.EDITORIAL_WORKFLOW !== "false",

  // Feature Flag: Show Work In Progress
  // Visible in dev by default, hidden in production unless explicitly enabled.
  SHOW_WIP: process.env.SHOW_WIP === "true" || process.env.NODE_ENV === "development",

  // Site URL
  SITE_URL: process.env.SITE_URL || "https://eleventy-portfolio-forever.vercel.app",

  // Cloudinary config (public — safe to expose)
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || "",
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
};
