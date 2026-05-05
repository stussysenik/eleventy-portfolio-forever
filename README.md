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
- [Provenance — the four iterations](#provenance--the-four-iterations)
- [Principles](#principles)
- [Architecture decisions](#architecture-decisions)
- [Design methodology](#design-methodology)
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

## Provenance — the four iterations

This isn't the first attempt. It's the fourth. Each iteration taught a lesson the next one answered.

### 1. `portfolio-forever` — The Over-Engineered Novice · Jan 5 – Apr 22, 2026 (~3.5 months)

**Astro + Convex + Sanity + Svelte + Cypress + Jest + Vitest + Storybook + Docker + 5 themes + 9 fonts + 50+ npm scripts**

Every tool that felt "professional" got bolted on. Real-time Convex backend. Sanity editorial preview with draft-mode routing. Hiring command centers with XState + nanostores + ts-pattern + remeda. Keyboard shortcuts. Vim-style command palette. Storybook. Four separate test frameworks. Claude API quota ledger. Docker.

50+ npm scripts. Not one removed.

Commits like `feat: hiring command center with nanostores + xstate + ts-pattern + remeda + CSS modules` and `refactor: vision-check rebuild of /hire page — Emil Kowalski + Jakub Krehel + Rauno standards` tell the story: this was a compulsion, not a portfolio. Every commit added *more*. The site was a technology stress-test with a name on it.

**Lesson:** Complexity is a trap. Tool accumulation is not engineering rigor — it's fear of committing to an opinion. A portfolio with Convex, Sanity, Storybook, Jest, Cypress, and Vitest isn't rigorous. It's terrified.

### 2. `ruby-portfolio-forever` — The Overcorrection · Apr 23 – Apr 30, 2026 (~1 week)

**Rails 8.1 + SQLite + SolidQueue + SolidCache + Kamal**

The pendulum swung hard to "convention over configuration." Lasted one week. Rails 8 for a static content site was like driving a semi-truck to deliver a postcard. Active Record, SolidQueue, background jobs — all for a site with zero server requirements.

**Lesson:** The right tool isn't the one with the most conventions. It's the one whose abstraction ceiling matches the problem's ceiling. Static content → static site generator.

### 3. `quartz-portfolio-forever` — The Right Concept, Wrong Cage · Apr 23 – Apr 30, 2026 (~1 week, concurrent with Ruby)

**Quartz v4 + Obsidian-style digital garden + Decap CMS + Cloudinary**

This was close. Markdown-first. Linked-note graph view. "Digital garden" as the paradigm. But Quartz is Jacky Zhao's aesthetic, not yours. The rendering engine belonged to someone else. You couldn't express the design engineering identity inside someone else's box.

The commit `feat: portfolio content, bun support, and personal branding` is notable — the word "branding" appears. You're starting to realize the site IS the identity.

**Lesson:** Markdown-first is correct. SSG is correct. But the rendering engine must be *yours*.

### 4. `eleventy-portfolio-forever` — The Synthesis · Apr 24 – Present

**Eleventy + Bun → fluid CSS → OKLCH → Cassowary constraints → golden ratio typescale → Svelte islands → Rust/Wasm layout engine → XState → protobuf → 4 OpenSpecs**

For the first time, **technology serves the thesis, not the other way around.**

The progression *within* this repo mirrors the outer arc:

| Date | Shift |
|------|-------|
| Apr 24 | Start: Eleventy + Bun, fluid CSS, "no frameworks" |
| Apr 25–27 | CMS, pages, navigation — getting content in |
| May 1–2 | Sidebar layout, philosophy page, the site takes shape |
| May 3 | **The inflection point:** Cassowary solver, golden ratio typescale, OKLCH, Rust layout engine crate, OpenSpecs begin |
| May 4 | Svelte superset, unified data bridge, architecture crystallizes |
| May 5 | Spatial design runtime OpenSpec, all 13 pages populated, build passes |

On May 3, this stopped being a portfolio and became a design engineering thesis. The OpenSpecs aren't task lists — they're manifestos. "Algorithmic Spatial Engineering for Documents." "Content is Intent, Not Markup." "The Browser is a GPU Target." These aren't technical decisions. They're **positioning statements** about what kind of engineer you are.

The design system *is* the content. OKLCH color science. Golden ratio and perfect fourth typescales — every spacing value, every font size, every gap is mathematically derived. Cassowary constraint solving. The site proves itself.

**Lesson:** Technology should follow vision. 12 days of focused work on the right foundation shipped more than 3.5 months of tool accumulation.

From v0 (Astro + everything) to v4 (Eleventy + purpose) in 3.5 months. The final version took 12 days. You got faster because you got clearer.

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

## Architecture decisions

### Why Eleventy (and not Astro, Zola, or Hugo)

| Generator | Verdict | Why |
|---|---|---|
| **Astro** | Tried and abandoned (v1) | Astro's flexibility enabled tool accumulation. Islands-first architecture pulled toward Svelte/React for everything, even static chrome. Three months of adding, twelve days of removing. |
| **Zola / Hugo** | Wrong ecosystem | Single binary, zero JS. Data is static TOML/YAML. No Vite, no Svelte, no `_data/*.js`, no WASM pipeline, no Decap CMS integration. Building a "design engineering thesis" with GPU-target rendering in a no-JS SSG is fighting the tool. |
| **Eleventy** | Chosen (v4) | Matches the thesis: HTML/CSS/MD are first-class. Zero client JS by default. But — crucially — supports `@11ty/is-land` + Vite + Svelte when you need interactive islands. You opt into complexity, not out of simplicity. |

### Island architecture — when and why

The site uses Svelte 5 islands via `@11ty/is-land` and `@11ty/eleventy-plugin-vite`. This is deliberate, not drift.

**What islands power:**
- WASM spatial layout engine (Cassowary constraint solver, golden-ratio typescale, GPU-accelerated rendering)
- XState-driven interactive widgets (command palette, hiring center, design tokens explorer)
- Protobuf-encoded data bridges and pglite-backed local queries

**What stays static HTML/CSS:**
- Navbar, footer, theme switcher, font switcher
- Blog posts, about pages, work listings
- All content-first, read-only surfaces

The rule: **if it can be HTML, it is HTML.** Islands exist only for computation that requires a runtime — layout engines, state machines, GPU shaders. The README's "no frameworks" principle describes the content layer. The island layer serves the design engineering thesis.

This is not Astro v1's "everything is an island." It's Eleventy's "the island is the exception."

### Who invented islands, and why not just SvelteKit?

"Islands Architecture" was coined by Jason Miller (creator of Preact) in 2020. Astro popularized it as the first framework to ship islands as the default paradigm. `@11ty/is-land` is Eleventy's framework-agnostic implementation — it lazy-loads Svelte/React/Vue components only when they scroll into view (`on:visible`) or the browser goes idle (`on:idle`). No framework lock-in.

**Why not SvelteKit:** SvelteKit is a full application framework — routing, SSR, client hydration across the entire page. For a site where 95% of the surface is static content and 5% is interactive widgets, you pay the framework tax on 100% of the surface. Islands architecture inverts that: pay the framework tax *only* on the 5%.

### When to choose Astro vs Eleventy

| | Choose Astro when | Choose Eleventy when |
|---|---|---|
| **Islands** | Islands are the default paradigm, with first-class multi-framework support (Svelte + React + Vue in one project) | Islands are an escape hatch, not the default. `@11ty/is-land` is bolted on, not baked in |
| **Opinions** | You want Astro's opinions: content collections, file-based routing, image optimization, view transitions | You want zero opinions: you decide file structure, data model, template engine — everything |
| **Complexity budget** | You're okay with a build pipeline, an `.astro` DSL, and framework-specific config | You want one config file; everything else is HTML/CSS/MD/Nunjucks |
| **Content model** | You want a typed content layer (`.astro` content collections with Zod schemas) | You want ad-hoc `_data/*.js` files that export arrays — no schema, no ceremony |
| **Team** | Multiple devs, multiple frameworks, need guardrails | Single dev, personal project, maximum creative control |

The sharpest distinction: Astro gives you a polished island experience but takes opinions. Eleventy gives you nothing — and you bolt on only what your thesis demands. For this project, a "design engineering thesis" where the *absence* of tooling IS the statement, Eleventy wins precisely because it stays out of your way.

---

## Phase 2 Ship Status — May 5, 2026

**26 pages, zero build warnings, 45/53 tests passing (8 CMS proxy failures — needs decap-server).**

| Layer | File | Status |
|---|---|---|
| Proto contract | `layout-engine/proto/layout.proto` | ConstraintBatch → GeometryMap schema |
| Rust Wasm | `layout-engine/src/lib.rs` | `compute_layout()` — Cassowary via kasuari, protobuf serialize/deserialize |
| JS proto | `src/lib/proto.ts` | protobufjs encode/decode, type-safe TS interfaces |
| XState actor | `src/state/actors/layout.actor.ts` | Wasm lifecycle + SOLVE communication |
| State machine | `src/state/site.machine.ts` | `BOOT → HYDRATE → SOLVE → IDLE` with invoke |
| **Layout intent bridge** | `src/lib/intents.ts` | `layoutConfigToIntents()` — frontmatter → ConstraintIntent[] |
| Renderer | `_includes/components/LayoutRenderer.svelte` | GeometryMap → positioned overlay |
| Wiring | `assets/main.js` | Wasm init, resize → SOLVE loop, LayoutRenderer mount |
| Shortcodes | `eleventy.config.js` | `editorial_grid`, `mux_video`, `cloudinary_image` |
| Graph DB | `src/lib/graph-db.ts` | PGlite content graph indexing |
| Build | `scripts/build-wasm.ts` | wasm-pack → assets/ passthrough |

**Pipeline**: `.md frontmatter` → `layoutConfigToIntents()` → `ConstraintBatch (protobuf)` → `Rust/Cassowary` → `GeometryMap (protobuf)` → `LayoutRenderer`

**Phase 3 planned**: MoonBit, Rive, Threlte (Three.js), AccessKit, Convex.

---

## Design methodology

### The golden ratio spacing system

The entire spacing scale is eight values derived from one variable:

```
--space-3xs = base / φ³
--space-2xs = base / φ²
--space-xs  = base / φ
--space-s   = base
--space-m   = base × φ
--space-l   = base × φ²
--space-xl  = base × φ³
--space-2xl = base × φ⁴
--space-3xl = base × φ⁵
```

And `--base-space` is fluid: `clamp(1rem, 0.9rem + 0.45vw, 1.5rem)`. Change the viewport → the entire scale breathes. No media queries, no breakpoints, no manual adjustments.

These eight tokens are consumed by every layout primitive (`.stack`, `.cluster`, `.center`, `.box`, `.split`) and every component — 105 usage sites across one CSS file. At runtime, the Rust/WASM layout engine derives its own base spacing from viewport dimensions and applies φ for horizontal rhythm, perfect fourth (1.333) for vertical rhythm.

The result: spacing is never a decision. It's a position on a scale.

### Build the system, not the page

Most portfolios are built page-by-page — tweak a margin here, adjust a gap there, until it "looks right." This project works the other way:

1. **Define the primitive once.** A `.stack` layout doesn't care if it contains a blog post or a project card. It applies the golden-ratio rhythm and gets out of the way.
2. **Let the math compose.** When every element consumes the same scale, composition becomes inevitable rather than accidental. Two components designed separately will sit together correctly because they share the same spatial language.
3. **Add content, not CSS.** A new blog post is a Markdown file. A new project is an entry in `_data/works.js`. Neither requires touching the stylesheet — the system already knows how to render them.
4. **The CSS file should shrink over time, not grow.** Every new component should be expressible with existing primitives. If it can't, the primitive set is incomplete — extend it, then reuse it everywhere.

This is the CW&T approach applied to software: build the thing that builds the things. The spacing scale, the layout primitives, the constraint solver — they're not features. They're the factory. The content is the output.

### The typographic voice

The typescale uses a **perfect fourth** (1.333), not the golden ratio. Spacing wants dramatic jumps (φ = 1.618); text readability wants gentler steps. A perfect fourth is the smallest consonant interval in music — it feels natural without calling attention to itself.

```
--text-2xs = base / 1.333³          — Labels, metadata, legal
--text-xs  = base / 1.333²          — Captions, footnotes, timestamps
--text-sm  = base / 1.333           — Supporting text, descriptions
--text-base = base                  — Body copy (fluid: clamp)
--text-md  = base × 1.333           — Subheadings, emphasis
--text-lg  = base × 1.333²          — Section headings
--text-xl  = base × 1.333³          — Page headings
--text-2xl = base × 1.333⁴          — Hero titles
--text-3xl = base × 1.333⁵          — Display
```

**Font weights** follow a data-driven progression (1.15): `regular → medium → semibold → bold → black`. All derived from a single `--base-weight: 400`. Five weights, no guesswork.

**Line-height:** body = φ (1.618) — the most readable proportion known. Headings = 1.1 (tight, impactful). Secondary prose = 1.7 (airy, reflective). Every line-height is a deliberate choice, not a browser default.

**Measure (line length):** three widths, all mathematically derived:
```
--measure-narrow = 30ch × φ            (~48ch, for focused reading)
--measure        = narrow × 1.333      (~65ch, for body copy)
--measure-wide   = measure × 1.333     (~86ch, for media-rich layouts)
```

The classic typographic rule: 45–75 characters per line for optimal readability. All three measures land inside or near this range, and they stay there at every viewport because `--base-size` is fluid.

**Letter-spacing (the invisible voice):**
- Root: `+0.04em` — breathing room for body text
- Headings: `-0.03em` — tight, architectural, impactful
- Nav labels: `+0.1em` — legibility at small sizes
- Mono blocks: `+0.02em` to `+0.08em` — machine voice distinct from human voice

**Variable fonts** (Inter 100..900, JetBrains Mono 100..800) enable runtime weight interpolation — the browser can render any weight between thin and black, not just the four you bundled.

**OKLCH color** with "liquid black" and "off-white paper feel" — not stark #000 on #FFF. The text sits on a surface that feels like paper, not a screen.

### Communication design — Berghs, RISD, and text as the most human thing

Two schools shape the design philosophy here:

**Berghs School of Communication (Stockholm):** Concept over decoration. Every visual decision must carry meaning. The typeface choice isn't aesthetic — it's strategic. Inter says "modern, neutral, Swiss-pragmatic." Rubik says "warm, approachable, humanist." The ability to switch between them with one data attribute turns font selection into communication, not styling.

**RISD (Rhode Island School of Design):** Material honesty. Making as thinking. The CSS file is the artifact — not a generated output from a pipeline, but a hand-authored document. The spacing scale isn't imported from a library — it's derived from first principles in the file itself. Form follows meaning, not trend.

**Text is the most human thing.** Before images, before interaction, before sound — text is direct thought transfer between minds. A photograph shows you what something looked like. A paragraph tells you what it meant. This is why the typescale gets its own mathematical system (perfect fourth), why line-height uses φ, why measure is constrained, why letter-spacing is tuned per context. The words are the point. Everything else is framing.

**Visual centers.** The mathematical center of a surface is not where the eye goes. The optical center is slightly above — roughly at φ (61.8% from the bottom). All major content blocks use margin/padding ratios that push toward this natural focal point. Negative space below an element is active, not empty — it frames the content the way a mat frames a print. The `.tension-xl` and `.tension-l` utility classes (lines 1262–1263 in `style.css`) exist specifically to create this gravitational pull — large negative spaces that draw the eye toward the content they surround.

### Future: sound design

Communication is multimodal. Sound will enter the design system as:
- **Ambient texture** — tonal beds that establish the emotional register of a page before a single word is read
- **Rhythmic reinforcement** — scroll-triggered or viewport-driven sonic events that mirror the golden-ratio spacing rhythm
- **Typographic voice** — variable font weight animations paired with frequency shifts, so "bold" has a sonic dimension
- **Spatial audio** — Cassowary-solved positions mapped to stereo panning, making the page layout audible

Same principle as the rest of the system: define the primitive once, derive everything from math, let the content be the output.

---

## Design pressure-test checklist

Before any page, section, or component ships, it should survive these questions. Answer them in a text file, not in CSS. The form follows the answers.

### Intent

| # | Question | Why it matters |
|---|----------|----------------|
| 1 | What should someone *feel* when this loads? (Name 1–2 emotions) | Feeling precedes understanding. If you can't name the emotion, the design has no target. |
| 2 | What single action should they take? | One. Not three. If there's no action, say "read and leave" — that's still an answer. |
| 3 | What does this page say that the homepage doesn't? | Every page must earn its existence. Overlap = delete or merge. |
| 4 | What's the first thing they see? (Not the title — the visual entry point) | The eye lands before it reads. Design that entry point deliberately. |
| 5 | If someone spends 5 seconds here, what should they remember? | The 5-second test. If you can't answer, the page is noise. |

### Structure

| # | Question | Why it matters |
|---|----------|----------------|
| 6 | Is the content negotiable or non-negotiable? | Non-negotiable content drives layout. Negotiable content gets cut if it fights the form. |
| 7 | Does the information hierarchy match the visual hierarchy? | If the third-most-important thing is visually first, the layout is lying. |
| 8 | Where does the eye go after the entry point? (Trace the scan path) | Good composition guides attention. Accidental composition loses it. |
| 9 | Is there negative space doing active work (framing, grouping, tension) or passive work (just empty)? | Active negative space is design. Passive negative space is filler. Delete the filler. |
| 10 | Does this work at 320px, full-screen, and everything between? (No media queries — fluid tokens only) | If it needs a breakpoint, the token system failed. Fix the tokens, not the page. |

### Voice

| # | Question | Why it matters |
|---|----------|----------------|
| 11 | Would you say this out loud to someone you respect? | Writing is conversation at a distance. If it sounds like marketing, rewrite it. |
| 12 | Does the typeface choice carry meaning beyond "looks good"? | Inter = Swiss-pragmatic. Rubik = warm humanist. Graffiti = raw energy. The font *is* the voice. |
| 13 | Is the line-length within 45–75 characters? | Outside this range, reading becomes work. The `--measure` tokens exist for this reason. |
| 14 | Could a single sentence replace this paragraph? | Brevity isn't rudeness — it's respect for attention. |

### System

| # | Question | Why it matters |
|---|----------|----------------|
| 15 | Can this be built with existing layout primitives (`stack`, `cluster`, `center`, `split`, `box`)? | If no, the primitive set is incomplete — extend it, don't add one-off CSS. |
| 16 | Does this use tokens (`--space-*`, `--text-*`, `--chroma-*`) or hardcoded values? | Hardcoded values break the system. Tokens compose. |
| 17 | Will this survive a font switch (Inter → Rubik → Graffiti)? | The design system has 6 fonts. If a layout breaks on font 3, it's fragile. |
| 18 | Will this survive a theme toggle (light → dark)? | Same layout, different chroma. If contrast collapses, the color tokens need adjusting. |

### The 5-minute smoke test

1. Open the page. Wait 5 seconds. Close it. What do you remember?
2. Open it at 320px wide. Scroll. Does anything break, overflow, or feel cramped?
3. Toggle the theme. Toggle the font. Does the page still work?
4. Read the first paragraph out loud. Does it sound like you?
5. Remove half the content. Does the page still communicate the essential thing?

If any answer is "no," fix the design, not the checklist.

---

## Resources for evoking

The emotional register of a page is built, not found. These are the references that shaped the design system here.

### Reading

- **Frank Chimero — _The Shape of Design_** — The book on why design exists: to bridge the gap between what is and what could be. Start here.
- **Matthew Butterick — _Practical Typography_** — Every typographic decision in this system (line-height, measure, letter-spacing, weight progression) traces back to Butterick's web typography rules.
- **Robert Bringhurst — _The Elements of Typographic Style_** — The bible. The golden-ratio typescale and perfect-fourth vertical rhythm are Bringhurst applied to CSS.
- **Ellen Lupton — _Thinking with Type_** — How type *behaves* spatially. The sidebar/body split, the negative-space-as-framing philosophy.
- **Jen Simmons — _Layout Land_ (YouTube)** — Fluid layouts, intrinsic web design, and why media queries are a design smell. The "no breakpoints" principle is Simmons through and through.
- **Andy Bell — _Every Layout_** — The layout primitives (stack, cluster, center, split, box) are adaptations of Bell's compositional CSS methodology.
- **Tobias van Schneider — "On Personal Sites"** — Why a personal site should feel like walking into someone's apartment: the objects, the light, the smell. Not a corporate landing page.
- **Berghs School of Communication — _Strategic Design_ curriculum** — Concept over decoration. Every visual decision carries meaning or it carries nothing.
- **RISD — _Material Honesty_ philosophy** — Making as thinking. The CSS file is the artifact, not a generated output from a pipeline.

### Doing

- **Open DevTools, not Figma.** Change `--base-size`, `--base-space`, `--chroma-*` in the Styles panel. The design system is live — prototype against real content at real viewport sizes.
- **Type first.** Write all the copy before touching a single layout. The words should determine the form. If the form comes first, the words become filler.
- **Remove, don't add.** Every design session should end with less, not more. The `.tension-*` classes exist because deletion creates gravity.
- **Test with real content at 5 viewport widths.** Not placeholder text. Not lorem ipsum. Real names, real dates, real images. Fiction hides layout problems.
- **Switch the font.** If Inter works but Rubik breaks, the layout is fragile. The 6-font system is a stress test for spatial decisions.
- **Switch the theme.** Light → dark → light. If contrast or hierarchy collapses, the color tokens need work.

### References that shaped this project's aesthetic

| Reference | What it contributed |
|---|---|
| **CW&T** (Che-Wei Wang & Taylor Levy) | Build the thing that builds the things. The spacing scale and layout primitives are factories, not features. |
| **Laurel Schwulst** | "My website is a shifting house next to a river of knowledge." A personal site can be a garden, a room, a shelf — not a resume. |
| **Daniel Eatock** | One idea per project. Radical simplicity as a design methodology. |
| **Mindy Seu** | The digital archive as personal expression. Curating is creating. |
| **Bret Victor** | "The humane representation of thought." The browser as a thinking medium, not a consumption medium. |
| **Olia Lialina** | The early web as a creative medium. Hand-authored HTML/CSS as an artistic statement. |
| **Dieter Rams** | Good design is as little design as possible. The 10 principles. |
| **Naoto Fukasawa** | "Super normal" — design that disappears into use. The spacing tokens should never be noticed. |
| **Oki Sato (nendo)** | Finding the small "!" moment in everyday interactions. The font switcher, the theme toggle, the ASCII donut — small surprises that signal "a human made this." |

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
- Use `{{ "{" }}{{ "{" }} entryList(works.works) {{ "}" }}{{ "}" }}` for the standard list view (matches homepage styling).
- All rendering logic is centralized in `_includes/macros.njk` for zero-bundle portability.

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
