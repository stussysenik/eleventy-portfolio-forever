// Feature flags and site settings
// Available in templates as {{ settings.FLAG_NAME }}

export default {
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

  // Site URL
  SITE_URL: process.env.SITE_URL || "https://eleventy-portfolio-forever.vercel.app",

  // Cloudinary config (public — safe to expose)
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || "",
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
};
