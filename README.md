# Eleventy Portfolio Forever

A minimal, human-ergonomic portfolio built with [Eleventy](https://www.11ty.dev/) and [Bun](https://bun.sh/).

**Live:** Deploy via Vercel/Netlify (see [Deployment](#deployment))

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
# Start dev server with hot reload
bun run dev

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

The dev server runs on `http://localhost:3000` by default.

---

## Project Structure

```
.
├── assets/
│   └── style.css              # One CSS file — fluid tokens + primitives
│
├── _data/                     # Global data (available in all templates)
│   ├── profile.js             # Name, bio, location, availability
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
├── works.md                   # Standalone page, auto-added to nav
├── about.md                   # Standalone page, auto-added to nav
├── blog.md                    # Standalone page, auto-added to nav
├── contact.md                 # Standalone page, auto-added to nav
├── blog/
│   └── hello-world.md         # Blog post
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

Appends a new entry to `_data/works.js`. Appears on the homepage and works page instantly.

### New page

```bash
bun run new:page "Page Title"
```

Creates a new top-level `.md` page and adds it to the navbar automatically.

### How pages map to URLs

- `index.njk` is the homepage and renders `/`.
- A top-level Markdown file like `about.md` renders `/about/`.
- A folder page like `blog/hello-world/index.md` renders `/blog/hello-world/`.

### How the navbar works

- The navbar is generated from any page with `nav: true` in front matter.
- The navbar label comes from `title`.
- Use `navOrder` to control the left-to-right order.
- If a page should exist but stay out of the navbar, remove `nav: true`.
- Visible page `title` values must be unique or Eleventy will fail with a page-validation error.

Example:

```md
---
layout: page.njk
title: Services
nav: true
navOrder: 5
---
```

### Editing from `/admin`

- Generic standalone pages use `layout: page.njk` and can be created directly in Decap CMS.
- `works.md` and `blog.md` are special index pages with dedicated layouts, so editors only change intro content in `/admin` and never touch the listing loops.
- Blog posts use `layout: post.njk` and are fully editable in Decap CMS.

### Edit existing data

Open any file in `_data/` and edit the exported arrays/objects. Changes hot-reload in dev mode.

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
| `bun run dev` | Start dev server with HMR on `:3000` |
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
