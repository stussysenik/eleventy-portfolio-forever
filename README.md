---
title: Project README
nav: false
permalink: false
---

# Eleventy Portfolio Forever

[View Live Site](https://eleventy-portfolio-forever.vercel.app)

A minimal, human-ergonomic portfolio built with [Eleventy](https://www.11ty.dev/) and [Bun](https://bun.sh/).

## Layout Overview

The site uses a responsive sidebar-main architecture designed for clarity and technical focus.

| Desktop Layout | Mobile Layout |
| :--- | :--- |
| ![Desktop Layout](./desktop-layout.png) | ![Mobile Layout](./mobile-works.png) |

---

## Table of Contents

- [Why this exists](#why-this-exists)
- [Principles](#principles)
- [Installation](#installation)
- [Usage](#usage)
- [Project structure](#project-structure)
- [Adding content](#adding-content)
- [Browser-based editing (CMS)](#browser-based-editing-cms)
- [Commands](#commands)
- [Deployment](#deployment)
- [License](#license)

---

## Why this exists

Most portfolio frameworks ship with build steps, CSS preprocessors, JavaScript bundlers, and a mountain of config. This project pushes back on all of that. It exists because:

1. **Writing should be easy.** A blog post should be a Markdown file, not a component.
2. **Styling should be understandable.** One CSS file, fluid tokens, layout primitives. No Tailwind, no Sass, no PostCSS pipeline.
3. **Hot reload should cover everything.** Edit a data file, a template, or a stylesheet — the change appears instantly.
4. **The site should feel personal.** Switch the entire typeface (Inter, Rubik, Graffiti, Helvetica, Verdana, Arial) and watch the UI shell transform.

This is a portfolio for humans, not for build tools.

---

## Principles

| Principle | How it's applied |
|---|---|
| **One file for CSS** | `assets/style.css` contains fluid tokens, layout primitives, and all component styles. No preprocessors. |
| **Fluid everything** | Type and spacing scale via `clamp()`. Zero media queries. |
| **Layout primitives** | `.stack`, `.cluster`, `.center`, `.box`, `.split` — compose them like LEGO. |
| **Markdown for content** | Blog posts, about pages, etc. are `.md` files with YAML front matter. |
| **Nunjucks for structure** | Layouts and pages that loop over data use `.njk`. |
| **JS for data** | `_data/*.js` exports plain arrays/objects. Edit data, it renders everywhere. |
| **No frameworks** | No React, no Vue, no Tailwind. Just HTML, CSS, and a static site generator. |

---

## Installation

Requires [Bun](https://bun.sh/).

```bash
# Clone
git clone <repo-url>
cd eleventy-portfolio-forever

# Install dependencies
bun install
```

That's it. One command.

---

## Usage

```bash
# Start dev server with live reload
bun run dev

# Or pick an explicit port if 3000 is busy
PORT=4321 bun run dev

# Build for production
bun run build

# Serve the built site without watching
bun run serve

# Clean build output
bun run clean

# Debug mode (verbose)
bun run debug

# Check for broken internal links
bun run check
```

The dev server targets `http://localhost:3000` by default. If that port is already in use, `bun run dev` now fails fast instead of silently switching ports. Use `PORT=4321 bun run dev` to pick another port explicitly.

---

## Project Structure

```
.
├── assets/
│   └── style.css              # One CSS file — fluid tokens + primitives
│
├── _data/                     # Global data (available in all templates)
│   ├── profile.js             # Name, bio, location, availability
│   ├── navigation.json        # Explicit navbar order for visible pages
│   ├── works.js               # Project entries
│   ├── talks.js               # Talks + interviews
│   ├── skills.js              # Skills matrix
│   ├── tools.js               # Tools list
│   ├── social.js              # Social links
│   └── gallery.js             # Gallery items
│
├── _includes/layouts/
│   ├── base.njk               # Base chrome — nav, footer, theme/font switchers
│   ├── page.njk               # Generic standalone page layout
│   ├── blog-index.njk         # Blog landing page with auto post list
│   ├── works-index.njk        # Works landing page with auto work list
│   └── post.njk               # Blog post layout
│
├── index.njk                  # Homepage only
├── 1.md                       # Standalone page, visible in nav via nav: true
├── 2.md                       # Standalone page, visible in nav via nav: true
├── test.md                    # Blog landing page via title preset
├── blog/
│   └── hello-world/index.md   # Blog post
│
├── eleventy.config.js         # Eleventy configuration
├── package.json               # Bun scripts + dependencies
└── scripts/                   # Scaffolding utilities
    ├── new-post.ts
    ├── new-work.ts
    ├── new-page.ts
    └── check-links.ts
```

---

## Adding Content

### New blog post

```bash
bun run new:post "My Post Title"
```

Creates `blog/my-post-title/index.md` with front matter. Add `--draft` to hide it from builds.

### New work/project

```bash
bun run new:work "Project Name"
```

Appends a new entry to `_data/works.js`. Appears on the homepage and works page instantly. This is the fastest way to "bang out" new projects without dealing with manual boilerplate.

### Layout & Containers

The main content for every page is consistently rendered within this container:
`document.querySelector("body > div.layout-root > div > main > div")`

This maps to the `.center-wide.box-m` primitive in `base.njk`, ensuring a standardized visual rhythm across the site.

### Styling & Synchronization

To maintain a "Single Source of Truth":
- Use `{% entryList works.works %}` for the standard list view (matches homepage styling).
- Use `{% worksTable %}` if you need a detailed tabular view with a dedicated links column.
- All rendering logic is centralized in `eleventy.config.js` shortcodes.

### New page

```bash
bun run new:page "Page Title"
```

Creates a new top-level `.md` page using a slug filename and shows it in the navbar by default.
You do not write an order number in the page file anymore.

### How pages map to URLs

- `index.njk` is the homepage and renders `/`.
- A top-level Markdown file can be named anything, including `1.md` or `27.md`.
- For top-level Markdown pages, the filename becomes the default URL slug.
- Example: `lab.md` renders `/lab/` even if the title changes.
- Some titles can have special behavior from `_data/settings.js -> PAGE_TITLE_PRESETS`.
- Example: `title: Blog` can automatically map to `blog-index.njk` and `/blog/`.
- A folder page like `blog/hello-world/index.md` renders `/blog/hello-world/`.

### How the navbar works

- The navbar is generated from any page with `nav: true` in front matter.
- The navbar label comes from `title`.
- The left-to-right order lives in `_data/navigation.json` and uses the page filename slug by default.
- New nav pages that are not listed there fall to the end automatically.
- If a page should exist but stay out of the navbar, set `nav: false`.
- Visible page `title` values must be unique or Eleventy will fail with a page-validation error.
- The workflow is: create the page first, then drag it into place in `/admin` -> `Navbar Order`.

Example:

```md
---
title: Services
nav: true
---
```

No `navOrder` field is needed.

```json
{
  "navbarPageOrder": [
    { "page": "works" },
    { "page": "services" },
    { "page": "contact" }
  ]
}
```

For normal top-level pages, `layout: page.njk` is inferred automatically. Only use an explicit layout when the page is a special case such as `blog-index.njk`, `works-index.njk`, or `post.njk`.

If you want to change what generic pages use by default, edit `_data/settings.js` and update `DEFAULT_PAGE_LAYOUT`.

If you want special title-based shortcuts like `Blog -> blog-index.njk`, edit `_data/settings.js` and update `PAGE_TITLE_PRESETS`.

### Editing from `/admin`

- Top-level nav pages can be created directly in Decap CMS.
- Navbar position is managed in the `/admin` Navigation section by dragging one ordered list instead of editing page-by-page numbers.
- Blog posts use `layout: post.njk` and are fully editable in Decap CMS.

### Edit existing data

Open any file in `_data/` and edit the exported arrays/objects. Changes live-reload in dev mode.

---

## Browser-based editing (CMS)

For on-the-go editing straight from the browser, this site includes **[Decap CMS](https://decapcms.org/)** at `/admin`.

### Why Decap CMS?

- **No database required** — it edits the actual Markdown files in your Git repo.
- **Zero runtime cost** — the CMS is just static files; your site stays 100% static.
- **Works from anywhere** — open `yoursite.com/admin`, log in with GitHub, write a post, hit publish. Decap commits the file and your host rebuilds the site automatically.
- **Drafts & reviews** — editorial workflow lets you save drafts and publish when ready.

### Setup (one-time)

1. **Create a GitHub OAuth App**
   - Go to **GitHub Settings → Developer settings → OAuth Apps → New OAuth App**
   - **Application name**: anything (e.g. "Portfolio CMS")
   - **Homepage URL**: your site URL (e.g. `https://eleventy-portfolio-forever.vercel.app`)
   - **Authorization callback URL**: `https://api.netlify.com/auth/done`
   - Click **Register application**
   - Copy the **Client ID**

2. **Authorize with Netlify's OAuth gateway**
   - Visit `https://api.netlify.com/auth/done?provider=github&site_id=your-client-id`
   - Or simply go to `yoursite.com/admin` and click "Login with GitHub" — the OAuth flow will guide you through it.

> **Note:** You do not need a Netlify account or Netlify hosting. The `api.netlify.com` endpoint is a free public OAuth gateway that Decap CMS uses to authenticate with GitHub.

### Using the CMS

- Navigate to `yoursite.com/admin`
- Log in with GitHub
- Create or edit blog posts and pages
- Save drafts or publish — changes are committed directly to the repo
- Your host (Vercel/Netlify) will auto-deploy on every commit

---

## Commands

| Command | What it does |
|---|---|
| `bun run dev` | Start dev server with live reload on `:3000` and fail if that port is occupied |
| `bun run verify:live-output` | Prove deleted pages do not survive in `_site/` |
| `bun run build` | Static build to `_site/` |
| `bun run serve` | Serve `_site/` without watching |
| `bun run clean` | Delete `_site/` |
| `bun run debug` | Verbose Eleventy output |
| `bun run check` | Scan for broken internal links |
| `bun run new:post "Title"` | Scaffold a blog post |
| `bun run new:post "Title" --draft` | Scaffold a hidden draft |
| `bun run new:work "Name"` | Add a work entry |
| `bun run new:page "Title"` | Create a top-level page |

---

## Deployment

This site is built as static HTML and can be deployed anywhere.

> **Note:** GitHub Pages does not support private repositories on free plans. Use Vercel or Netlify for private repo deploys.

**Vercel** (recommended for private repos):
```bash
# Install Vercel CLI
bun add -g vercel

# Login (one-time)
vercel login

# Deploy
vercel --prod
```

**Netlify:**
```bash
# Install Netlify CLI
bun add -g netlify-cli

# Login (one-time)
netlify login

# Deploy
netlify deploy --prod --dir=_site
```

**GitHub Pages** (requires public repo or Pro plan):
Push to a repository and enable Pages from the `gh-pages` branch, or use a GitHub Action to build and deploy.

**Any static host:**
Run `bun run build` and upload the `_site/` directory.

---

## License

MIT — do what you want.
