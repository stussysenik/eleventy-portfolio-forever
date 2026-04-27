# What Design Engineers, Scientists & Technical Staff Use for Portfolios

A field guide to the tools and workflows used by people who build at the intersection of design, engineering, and research.

---

## The Landscape

| Persona | Typical Stack | Why |
|---------|--------------|-----|
| **Design Engineer** (Vercel, Linear, etc.) | Next.js + MDX + Tailwind + Vercel | Type safety, component-based content, fast deploys |
| **Research Scientist** (MIT, Stanford, etc.) | Jekyll / Hugo + GitHub Pages + LaTeX | Academic templates, free hosting, PDF generation |
| **Indie Creator / MTS** | Eleventy / Astro + Cloudflare / Netlify | Minimal config, fast, stays out of the way |
| **Creative Technologist** | Custom WebGL/Three.js + static site | Portfolio IS the demo — the site showcases the work |
| **UX Researcher** | Notion / Craft + simple landing page | Content-first, storytelling over engineering |

---

## What Peers Actually Use (Real Examples)

### Design Engineers

**Lee Robinson** (Vercel) — [leerob.io](https://leerob.io)
- Next.js App Router + MDX + Tailwind + Vercel
- Content lives in `.mdx` files in the repo
- Uses `next-mdx-remote` for rendering
- Self-hosted, no CMS — edits via Git/VS Code

**Rauno Freiberg** (Vercel / formerly Stripe)
- Custom React site with meticulous animation
- Portfolio as art piece — hand-crafted interactions
- No CMS, everything hardcoded

**Pedro Duarte** (WorkOS)
- Next.js + Radix UI + Stitches
- Clean, typographic, content-light

**Benedikt Werner** (Design Engineer, various)
- Astro + MDX — simpler than Next.js for content sites
- Islands architecture = fast hydration

### Scientists & Researchers

**Academics** (CS / Physics / Biology)
- **Hugo Academic theme** — the default for PhD students
- **Jekyll + GitHub Pages** — zero cost, version controlled
- **Quarto** — RStudio's new publishing system (R + Python + Julia)
- **Obsidian + Quartz** — personal knowledge base → published site

**Research Labs** (e.g., Google Research, Anthropic)
- Custom static sites with BibTeX citation management
- Often Jekyll or Hugo with custom templates
- Papers as first-class content types

**Data Scientists**
- **Jupyter Book** — executable books from Jupyter notebooks
- **Streamlit / Gradio** — for interactive demos (not portfolios)
- **FastPages** (deprecated) → now Quarto or JupyterBook

### Creative Technologists

**Bruno Simon** — [bruno-simon.com](https://bruno-simon.com)
- Portfolio IS a Three.js driving game
- Custom WebGL, no CMS, no framework

**Makio64** (Creative Developer)
- Custom WebGL experiments, each project is a mini-site
- Often self-hosted or on Vercel

**Aristide Benoist**
- Pure HTML/CSS/JS — no build step
- Portfolio as curated gallery of WebGL experiments

### Members of Technical Staff (MTS)

At companies like **Stripe**, **Figma**, **Linear**:
- Often no public portfolio — work speaks through the product
- When they do: simple, content-focused sites
- Next.js or Astro + MDX is the sweet spot
- Emphasis on writing (case studies, engineering blog posts)

---

## CMS Choices in the Wild

| CMS | Used By | Why |
|-----|---------|-----|
| **None (Git + MDX)** | Lee Robinson, most Vercel engineers | Content is code, lives in repo |
| **Sanity** | Larger teams, agencies | Structured content, real-time collaboration |
| **TinaCMS** | Growing indie dev community | Visual editing + Git-backed, no lock-in |
| **Notion (via API)** | Indie hackers, writers | Already writing in Notion, just publish it |
| **Decap CMS** | Minimalists, Eleventy users | Zero backend, edits commit to repo |
| **Contentful** | Enterprises | Scales to large teams, many content types |
| **Strapi** | Self-hosters | Open source, runs anywhere |

---

## Key Insights for Your Stack

### 1. Git-backed is the default

Most design engineers and technical staff keep content in the repo. Why?
- **Version control** — see the history of every edit
- **Portability** — not locked into a CMS vendor
- **Developer workflow** — edit in VS Code, review in PRs
- **Simplicity** — one less service to manage

### 2. MDX over Markdown

MDX (Markdown + JSX) lets you embed React components in content:
```mdx
# My Post

Here's an interactive demo:

<DemoComponent prop="value" />
```

This is why Next.js + MDX dominates among design engineers — your content can include live components, code snippets, interactive visualizations.

### 3. No-JS or Low-JS is gaining ground

Counter-trend: some are pushing back on JavaScript-heavy portfolios:
- **Eleventy** (what you use) — zero client JS by default
- **Astro** — ship zero JS, hydrate only interactive islands
- **Hugo** — Go-based, fastest builds, zero JS

This aligns with your philosophy: the portfolio is content, not an app.

### 4. The "Stack Overflow" portfolio

Scientists and researchers often prioritize:
- **PDF generation** — papers must export to LaTeX/PDF
- **Citation management** — BibTeX integration
- **Math rendering** — KaTeX or MathJax
- **Code highlighting** — syntax highlighting for reproducibility

Tools like **Quarto** and **Jupyter Book** are built for this.

### 5. Visual editing matters for non-technical collaborators

If you're the only editor, Git + Markdown is fine. But if you collaborate with designers, researchers, or writers who don't use Git:
- **TinaCMS** — best visual editing for static sites
- **Decap CMS** — what we've set up; simple, no backend
- **Sanity** — if you need structured, relational content

---

## Recommendations by Use Case

### "I want the simplest possible setup"
**Eleventy + Decap CMS + Cloudinary** (what you have)
- Zero JavaScript on the frontend
- Browser-based editing
- CDN media hosting
- Deploy anywhere

### "I want to embed interactive components in posts"
**Astro + MDX + TinaCMS**
- Islands architecture = fast
- MDX = components in content
- Tina = visual editing

### "I'm a researcher writing papers and code"
**Quarto + GitHub Pages**
- Executable notebooks
- LaTeX/PDF export
- Citation management
- Academic templates

### "I want my portfolio to BE the art"
**Custom WebGL/Three.js + Vercel**
- No framework, no CMS
- Each project is a unique experience
- The site IS the portfolio piece

### "I'm on a team with non-technical editors"
**Next.js + Sanity + Vercel**
- Structured content schemas
- Real-time collaboration
- Preview mode
- Scales to large teams

---

## The Verdict for Your Setup

You're in the **"minimalist design engineer"** camp. Your current stack (Eleventy + Decap + Cloudinary) is exactly what many peers would choose:

| Your Choice | Peer Validation |
|-------------|-----------------|
| Eleventy | Used by Andy Bell, Zach Leatherman, indie devs |
| Decap CMS | Used by Netlify, Smashing Magazine, government sites |
| Cloudinary | Used by ~1M devs, standard for media |
| Custom OAuth | More control, aligns with self-hosted ethos |
| Fluid CSS | Andy Bell's "CUBE CSS", modern CSS primitives |

**What you might add later:**
- **MDX support** if you want components in posts (Eleventy has `@11ty/eleventy-plugin-mdx`)
- **TinaCMS** if you want visual editing (drag blocks, see changes live)
- **Obsidian** integration if you want to draft in a notes app and publish

**What you should NOT add:**
- Next.js — overkill for a content site
- Sanity — introduces complexity you don't need
- A database — breaks the static site contract

---

## Further Reading

- ["The Return of the Personal Website"](https://www.anildash.com/2024/03/03/the-return-of-the-personal-website/) — Anil Dash
- ["The Web's Grain"](https://www.frankchimero.com/blog/2015/the-webs-grain/) — Frank Chimero
- ["This Page is Designed to Last"](https://jeffhuang.com/designed_to_last/) — Jeff Huang
- ["Own Your Web"](https://matthiasott.com/articles/own-your-web) — Matthias Ott
- ["The 250kb Club"](https://250kb.club/) — lightweight websites

---

*Last updated: April 2026*
