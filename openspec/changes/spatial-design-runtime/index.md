# Spatial Design Runtime — Digital Garden Portfolio

## Goal

Transform the Eleventy portfolio into a **deterministic spatial design runtime** — a compiler-driven UI where Markdown `.md` files express pure *intent* and a Rust/Wasm constraint engine calculates exact geometry. This is not web development; it is **Algorithmic Spatial Engineering for Documents**.

Every `.md` frontmatter field maps to a constraint. Every coordinate is solved by Cassowary. Every state transition is managed by XState. Nothing is hidden, nothing is hardcoded.

## Philosophy

| Principle | Implementation |
|---|---|
| **Content is Intent, Not Markup** | `.md` frontmatter IS the constraint schema. No values invented by middleware. |
| **The Browser is a GPU Target** | DOM for accessibility/SEO; Rust-solved coordinates for layout. |
| **Performance as Ethical Choice** | Static Eleventy output + Wasm on demand. Zero-JS default unless opted in via `is-land`. |
| **Single Source of Truth** | One `.md` frontmatter → one Zod-validated schema → one protobuf message → one geometry output. |
| **Deterministic** | Same intent + same viewport = same layout. Always. |

---

## Final Tech Stack

| Layer | Technology | Role |
|---|---|---|
| Content | Markdown (.md) + YAML frontmatter | Pure intent, constraint expressions |
| SSG | Eleventy + Nunjucks + is-land | Static HTML shell, partial hydration |
| Logic (TS) | ReScript | Types, geometry math, constraint schema types |
| Logic (alt) | MoonBit | Visual scripting, Wasm shaders, physics |
| State | XState + @xstate/svelte | Hierarchical state machines, actor model |
| Layout | Rust/Wasm: kasuari (Cassowary) + Taffy + Rapier | Constraint solving, grid fallback, physics |
| Text metrics | @chenglou/pretext | DOM-free text measurement, line layout |
| Schema validation | Zod | Runtime validation of .md frontmatter |
| Data interchange | Protocol Buffers (protobuf) | All inter-layer communication |
| Math rendering | KaTeX | Mathematical formula rendering in .md |
| Media (video) | @mux/mux-player | Video streaming with skeleton loading |
| Media (image) | Cloudinary | Image CDN with transformation URLs |
| Graph visualization | PGlite + D3-force or ForceGraph | .md relationship graph in sidebar |
| Motion | GSAP | Timeline choreography between constraint states (Phase 2) |
| Animation | Rive | State-machine interactive assets (Phase 2) |
| Typography | Fontdue + Swash (Rust) | Optical sizing, font metrics (Phase 2) |
| Backend | Convex (deferred) | Auth + real-time sync for blog |
| Hosting | Vercel (static) | Zero server cost, instant deploys |
| Testing | Playwright + Vitest | E2E + unit tests |

---

## Project Structure

```
content/                          ← ALL .md files (Obsidian-style)
├── index.md                      ← Homepage
├── works.md                      ← /works — live-embedded works ledger
├── cv.md                         ← /cv — detailed CV
├── process.md                    ← /process — design engineering method
├── terminal.md                   ← /terminal — CLI concept
├── lab.md                        ← /lab — experiments
├── likes.md                      ← /likes — interests & influences
├── gifts.md                      ← /gifts — manifesto & gift exchange
├── talks.md                      ← /talks — talks & interviews
├── books.md                      ← /books — reading list
├── recommendations.md            ← /recommendations — movies, music, etc.
├── gallery.md                    ← /gallery — visual archive
├── inspiration.md                ← /inspiration — design references
├── blog/
│   ├── index.md                  ← /blog — blog landing
│   └── hello-world/
│       └── index.md              ← First blog post
├── research/
│   ├── color-science.md
│   ├── layout-engines.md
│   └── typography.md
├── examples/
│   └── showcase.md               ← THE reference — every element listed
└── .obsidian/                    ← Obsidian config for graph view

src/
├── rescript/
│   ├── bsconfig.json
│   ├── Schema.res                ← Constraint schema types
│   ├── Geometry.res              ← Golden ratio, perfect fourth, spacing
│   ├── Layout.res                ← Layout mode definitions + presets
│   └── Proto.res                 ← Protobuf message type definitions
│
├── state/
│   ├── site.machine.ts           ← XState — single orchestrator
│   └── actors/
│       ├── layout.actor.ts       ← Layout solving actor
│       ├── media.actor.ts        ← Media loading actor
│       └── graph.actor.ts        ← Content graph actor
│
├── lib/
│   ├── donut.ts                  ← ASCII donut math engine
│   ├── drag.ts                   ← Svelte drag action
│   ├── cloudinary.ts             ← CDN URL builder
│   ├── mux.ts                    ← Mux API helper
│   ├── pretext.ts                ← @chenglou/pretext wrapper
│   ├── graph.ts                  ← Content graph queries + force layout
│   ├── overrides.ts              ← Staged CMS patch merge pattern
│   ├── viewport-media.ts         ← IntersectionObserver media store
│   └── shims.ts                  ← Browser/router abstraction layer
│
├── components/
│   ├── LayoutRenderer.svelte     ← Calls Wasm, renders coordinates
│   ├── MuxVideo.svelte           ← Video player island
│   ├── AsciiDonut.svelte         ← Draggable easter egg
│   ├── BottomToolbar.svelte      ← OS shell bar
│   ├── ContentGraph.svelte       ← 2D force-directed .md graph
│   ├── WorksLedger.svelte        ← Colored works table
│   ├── KaTeX.svelte              ← Math formula renderer
│   └── Footer.svelte             ← Site footer
│
└── __generated__/                ← Compiled ReScript → JS

layout-engine/                    ← Rust crate
├── src/
│   ├── lib.rs                    ← Wasm bindings + LayoutEngine
│   ├── cassowary.rs              ← Constraint solving
│   ├── taffy.rs                  ← Grid/Flexbox fallback
│   ├── typography.rs             ← Fontdue + Swash (Phase 2)
│   └── proto.rs                  ← Protobuf serialize/deserialize
├── Cargo.toml
├── proto/
│   └── layout.proto              ← Shared protobuf definitions
└── build.sh                      ← Build script → assets/

assets/
├── layout_engine.wasm            ← Built from layout-engine/
├── layout_engine.js              ← Wasm glue code
├── style.css                     ← OKLCH tokens + primitives
└── main.js                       ← Svelte mount + XState init

_data/
├── settings.js                   ← Feature flags, media config
├── profile.js                    ← Name, bio, location, availability
├── navigation.json               ← Explicit navbar order
├── works.js                      ← Project entries
├── talks.js                      ← Talks + interviews
├── skills.js                     ← Skills matrix
├── tools.js                      ← Tools list
├── social.js                     ← Social links
├── gallery.js                    ← Gallery items
├── likes.js                      ← Likes categories
├── books.js                      ← Reading list
├── recommendations.js            ← Movies, music, etc.
└── defaults.js                   ← Layout defaults, typography defaults

_includes/
├── layouts/
│   ├── base.njk                  ← HTML shell + OS toolbar + graph
│   ├── page.njk                  ← Generic page
│   ├── blog-index.njk            ← Blog landing
│   ├── works-index.njk           ← Works landing
│   └── post.njk                  ← Blog post
├── components/                   ← Svelte components (imported by main.js)
├── macros.njk                    ← Nunjucks macros (zero-bundle fallback)
├── blocks.njk                    ← Content block renderer
└── shortcodes/
    ├── editorial.njk             ← {% editorial_grid "group" %}
    ├── mux.njk                   ← {% mux_video playbackId %}
    └── cloudinary.njk            ← {% cloudinary_image src %}
```

---

## Content Pages — Complete Inventory

All pages live in `/content/`. Each page has frontmatter that doubles as constraint schema.

### Existing pages (from current repo)
| File | Route | Title | Status |
|---|---|---|---|
| `index.md` | `/` | Home | Has data |
| `works.md` | `/works/` | Works | Need rich data |
| `cv.md` | `/cv/` | CV | Need rich data |
| `process.md` | `/process/` | Process | Need rich data |
| `terminal.md` | `/terminal/` | Terminal | Need content |
| `lab.md` | `/lab/` | Labs | Placeholder |
| `likes.md` | `/likes/` | Likes | Need data |
| `gifts.md` | `/gifts/` | Gifts | Need data |
| `talks.md` | `/talks/` | Talks | Need data |
| `blog/index.md` | `/blog/` | Blog | Has posts |

### New pages to create
| File | Route | Title | Data from |
|---|---|---|---|
| `books.md` | `/books/` | Books | Reading list |
| `recommendations.md` | `/recommendations/` | Recommendations | Movies, music, tools |
| `examples/showcase.md` | `/examples/showcase/` | Showcase | All element demo |

---

## Rich Content Data — All Pages Populated

### /works — 11 projects with color accents

Each work entry has: year, month, title, links, featured color, category, tools.
Colors mapped via `colorMap`: orange (#F97242), cloud (#EBEBEB), ocean (#BAF1F9), gold (#DAB230), pink (#FFC0CB), electric-green (#39FF14), green (#4CAF50), yellow (#FFEB3B), red (#F44336).

### /cv — Structured CV

**Profile:** Stüssy Senik (legal: Mengxuan Zou) — Creative technologist and design engineer. NYC / Prague.

**Experience (3 entries):**
1. 2024–present: Independent design engineer, Portfolio Forever
2. 2022–2024: Senior product designer / prototyper, Independent collaborations
3. 2019–2022: Creative technologist, Editorial and brand projects

**Disciplines:** Design engineering, Editorial systems, Interactive prototypes, Front-end architecture.

### /process — Design Engineering Method

4-step flow with ASCII diagrams:
1. **Research & Discovery** — Deep dive into problem space
2. **Prototype & Explore** — Rapid iteration, code sketches
3. **Refine & Polish** — Transform prototypes to production
4. **Ship & Document** — Deploy, write, share source

Plus 3-principle framework: IMAGINE (frame the real problem) → RE-THINK (remove the accidental system) → SHIP (verify against reality).

### /terminal — CLI Concept

Interactive terminal page with: fortunes, neofetch-style profile, skills matrix, command palette.

### /likes — Interests & Influences

**5 categories:**
- **Typography:** Klim Type Foundry, Lineto, Optimo, Grilli Type, Pangram Pangram, Dinamo
- **Design:** Are.na, Mymind, Hoverstat.es, Godly, Savee, Siteinspire
- **Engineering:** Vercel, Convex, Svelte, Rust, Clojure, Zig
- **Art & Film:** A24, Criterion, MUBI, NOWNESS, Kino Lorber
- **Reading:** The Atlantic, The New Yorker, Wired, New York Magazine, MIT Technology Review

### /gifts — Manifesto

"Send books, postcards, or art supplies — The Promise: an open exchange of creative energy."

### /talks — Talks & Interviews

**Talks:** "26' season" (2025.12)
**Interviews:** "good things are coming (soon)" (2025.12)

### /books — Reading List (NEW)

Curated books across: design theory, computation, typography, philosophy, science.

### /recommendations — Movies, Music, Tools (NEW)

Personal recommendations: films (A24, Criterion, MUBI, NOWNESS), music (SoundCloud, Wavelength Radio), tools (hardware + software).

### /blog — 3 posts

1. "WebGPU Compute Shaders for Generative Art" (2026-04-10)
2. "Expressiveness in UI: Clojure and Svelte" (2026-03-25)
3. "Digital Minimalism in 2026" (2026-02-15)

---

## Protobuf Schema — Universal Data Contract

File: `layout-engine/proto/layout.proto`

```protobuf
syntax = "proto3";

message ConstraintIntent {
  string id = 1;
  string type = 2;
  float min_width = 3;
  float max_width = 4;
  float aspect_ratio = 5;
  int32 priority = 6;
  string group = 7;
  repeated string constraints = 8;
  TextMetrics text_metrics = 9;
}

message TextMetrics {
  string text = 1;
  string font = 2;
  float measured_width = 3;
  float measured_height = 4;
  int32 line_count = 5;
}

message GeometryMap {
  repeated GeometryEntry entries = 1;
  float viewport_width = 2;
  float viewport_height = 3;
}

message GeometryEntry {
  string id = 1;
  float x = 2;
  float y = 3;
  float w = 4;
  float h = 5;
  int32 z = 6;
}
```

---

## XState Site Machine — Lifecycle

```ts
// States:
BOOT → HYDRATE → VALIDATE → SOLVE → PAINT → IDLE
  │        │          │         │        │
  │        │          │         │        └→ transitions on resize → SOLVE
  │        │          │         └→ calls Rust/Wasm, receives GeometryMap
  │        │          └→ Zod validates frontmatter, ReScript computes defaults
  │        └→ Svelte islands mount via is-land, Convex/static data loaded
  └→ Eleventy ships HTML shell, JS bundle loads

// Actors:
- layoutActor: handles SOLVE state, communicates with Wasm via protobuf
- mediaActor: handles Mux/Cloudinary loading, IntersectionObserver management
- graphActor: handles content graph queries (PGlite), force simulation ticks
```

---

## Example .md — The Showcase Page

File: `content/examples/showcase.md`

```markdown
---
title: Element Showcase
type: reference
layout:
  mode: editorial
  columns: 13
  gap: golden
typography:
  optical-sizing: true
math: true
media:
  - type: mux-video
    playbackId: aBc12345
    aspect: 16/9
    group: hero
    constraints:
      - "video.width == image.width"
  - type: cloudinary-image
    src: photo/collage
    aspect: 4/3
    group: hero
    transform: c_fill,w_800,h_600,g_auto
---

## Shortcodes

{% mux_video "aBc12345" %}
{% cloudinary_image "photo/collage" "4/3" %}
{% editorial_grid "hero" %}
{% katex "E = mc^2" %}

## Math (KaTeX)

Inline: $E = mc^2$

Block:
$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

## Code

```typescript
const layout = await engine.compute(tree, viewport)
```

## Media

### Mux Video
{% mux_video "aBc12345" %}

### Cloudinary Image
{% cloudinary_image "photo/collage" "4/3" %}

## Constraint Layout

{% editorial_grid "hero" %}
```

---

## .md Frontmatter — Full Constraint Schema

Every `.md` file can declare:

```yaml
---
# Page metadata
title: string              # Page/browser title, navbar label
nav: boolean               # Show in navbar
draft: boolean             # Hide from production

# Layout constraints
layout:
  mode: editorial | grid | masonry | paged | canvas | ledger
  columns: number          # Column count (Cassowary enforces)
  gap: golden | perfect-fourth | custom:number
  align: start | center | end

# Typography overrides
typography:
  optical-sizing: boolean  # Fontdue computes tracking/weight dynamically
  min-width: string        # e.g. "35ch"
  max-width: string        # e.g. "65ch"
  scale: golden | perfect-fourth

# Media blocks
media:
  - type: mux-video | cloudinary-image | youtube | vimeo
    playbackId: string     # Mux playback ID
    src: string            # Cloudinary src or URL
    aspect: "16/9" | "4/3" | "1/1" | "3/2" | "9/16"
    group: string          # Cassowary constraint group
    priority: number       # Constraint priority (1 = highest)
    constraints: string[]  # Cassowary equations

# Content graph
graph: boolean             # Show graph in sidebar

# Math
math: boolean              # Enable KaTeX

# Links (for graph edges)
links:
  - string                 # Other .md file slugs
---
```

---

## Data Flow — Unidirectional, Single Source of Truth

```
.md FRONTMATTER (you write)
  │
  ▼ Zod validation
ELEVENTY parses → JSON "ConstraintIntent"
  │
  ▼ ReScript computes geometry defaults
PROTOBUF serialize
  │
  ▼ SharedArrayBuffer to Wasm
XSTATE: BOOT → HYDRATE → VALIDATE → SOLVE → PAINT
  │                                     │
  │  VALIDATE: Zod on frontmatter       │  SOLVE: Rust/Wasman
  │             ReScript defaults       │    ├─ Pretext measures text
  │                                     │    ├─ Cassowary solves constraints
  │                                     │    ├─ Taffy provides grid fallback
  │                                     │    └─ Returns GeometryMap
  │                                     │
  ▼                                     ▼
HTML shell shipped              Svelte islands receive coords
  │                               ├─ LayoutRenderer → transform: translate3d(x, y)
  │                               ├─ MuxVideo → autoplay in viewport
  │                               ├─ ContentGraph → force simulation
  │                               └─ BottomToolbar → theme/font/edition
  ▼
USER SEES CONTENT (zero-JS fallback, then enhanced)
```

---

## Component Architecture

### LayoutRenderer.svelte
- Input: GeometryMap (from Wasm)
- Renders: `<div style="transform: translate3d({x}px, {y}px, {z}px); width: {w}px; height: {h}px">`
- Handles: resize → XState SOLVE → new GeometryMap → GSAP tween (Phase 2)

### MuxVideo.svelte
- Input: playbackId, aspect, accent
- Lazy loads `@mux/mux-player` (dynamic import, no SSR)
- Skeleton loading with shimmer animation
- IntersectionObserver for smart autoplay/pause
- Pattern from reference repo: `import('@mux/mux-player')` in `onMount`

### AsciiDonut.svelte
- Canvas-free ASCII torus renderer (ported from reference)
- Draggable via Svelte `use:makeDraggable` action
- Auto-rotates via `requestAnimationFrame`
- Character palette: `".,-~:;=!*%#@"`

### BottomToolbar.svelte
- Fixed bottom bar, OS aesthetic
- Shows: edition number, current path, theme toggle, font switcher
- Pattern from reference repo

### ContentGraph.svelte
- 2D force-directed graph of .md file connections
- Nodes = .md files (by slug), Edges = `links` frontmatter
- Uses D3-force or ForceGraph library
- Small component, shown in sidebar or on /graph page

### WorksLedger.svelte
- Colorful table with per-work accent colors
- Each row: date, title, category badge, tools, link
- Colors from `colorMap` driven by work's `featured` field

### KaTeX.svelte
- Wraps KaTeX render for math formulas
- Supports inline ($...$) and block ($$...$$)
- Used via shortcode `{% katex "formula" %}`

---

## Patterns from Reference Repo

| Pattern | Source | How ported |
|---|---|---|
| Override/patch system | `overrides.ts` | Merge staged CMS changes on top of canonical data |
| Viewport media store | `viewport-media.ts` | IntersectionObserver, caps: 1 video / 3 GIFs / 1 embed |
| App shims | `shims.ts` | Abstract browser/router/env for cross-context shared code |
| Feature flags | `_data/settings.js` | SHOW_WIP, MEDIA_HOST, CMS_MODE — already exists |
| Colored works | `colorMap` | Per-work accent colors driving row backgrounds |
| Drag action | `drag.ts` | PointerEvents, touch + mouse, setPointerCapture |
| Donut engine | `donut.ts` | Pure math, no canvas, double-angle torus projection |
| Mux skeleton | `MuxVideo.svelte` | Shimmer while loading, dynamic import |
| Toast system | stores | Event queue with auto-dismiss |
| Singleton client | `convex.ts` pattern | One ConvexClient, shared subscriptions (deferred) |

---

## MoonBit Integration — NOW (not deferred)

MoonBit compiles to tiny Wasm. Use for:
1. **Visual scripting layer** — procedural animations, shader uniforms
2. **Physics simulations** — spring solvers, particle systems
3. **Custom constraint solvers** — as alternative/companion to Cassowary

Location: `src/moonbit/main.mbt`

```moonbit
// Example: Physics utilities for Svelte transitions
pub fn spring_value(current: Float, target: Float, velocity: Float, 
                     stiffness: Float, damping: Float) -> Float {
  let force = (target - current) * stiffness
  let damped = velocity * damping
  let acceleration = force - damped
  acceleration
}
```

---

## CSS System — Constraint-Based, No Hardcoded Values

All CSS tokens are computed from 3 base variables:
- `--base-size` (fluid via clamp)
- `--golden-ratio: 1.618034`
- `--type-ratio: 1.333` (Perfect Fourth)

**Everything derives from these:**
- Type scale: `--text-2xs` through `--text-3xl` = `base-size * type-ratio^n`
- Spacing scale: `--space-3xs` through `--space-3xl` = `base-space * golden-ratio^n`
- Measurements: `--measure-narrow`, `--measure`, `--measure-wide` = `30ch * golden * type`
- Gaps: `--gap-x = base-space * golden`, `--gap-y = base-space * type`
- Weights: `--weight-*` = `base-weight * weight-ratio^n`

**Color system:**
- All in OKLCH: `oklch(L C H)` — perceptually uniform
- Accent derived: `oklch(from var(--accent) l c h / alpha)`
- Glassmorphism: `backdrop-filter: blur(12px) saturate(180%)` + semi-transparent borders

**Mobile-first:**
- Default = mobile layout (single column, full-width)
- `@media (min-width: 768px)` — entries get grid layout
- `@media (min-width: 1024px)` — sidebar appears, split layout

---

## Dependencies — Complete Install List

```bash
# Core (already installed)
bun add @11ty/eleventy @11ty/eleventy-plugin-vite svelte @sveltejs/vite-plugin-svelte vite

# State & orchestration (NEW)
bun add xstate @xstate/svelte

# Partial hydration (NEW)
bun add @11ty/is-land

# Schema validation (NEW)
bun add zod

# Data interchange (NEW)
bun add protobufjs

# Text measurement (NEW)
bun add @chenglou/pretext

# Math rendering (NEW)
bun add katex

# Video (NEW)
bun add @mux/mux-player

# Graph visualization (NEW)
bun add d3-force d3-selection

# Content graph DB (NEW) — lightweight, browser-native
bun add @electric-sql/pglite

# Dev
bun add -d playwright @playwright/test vitest

# ReScript (init separately)
# npx rescript init → bsconfig.json in src/rescript/

# MoonBit (init separately)
# moon new src/moonbit → creates main.mbt

# Rust (already has Cargo.toml, just needs wasm-pack)
# cargo install wasm-pack
# Add to Cargo.toml: serde, prost, fontdue

# GSAP (Phase 2 — add but defer use)
bun add gsap
```

---

## Build Pipeline

```bash
# 1. Build Rust → Wasm
bun run build:wasm     # cargo build --target wasm32-unknown-unknown + wasm-bindgen

# 2. Build ReScript → JS
bun run build:rescript # npx rescript build

# 3. Build MoonBit → Wasm
bun run build:moonbit  # moon build --target wasm

# 4. Build Eleventy + Vite
bun run build          # npx @11ty/eleventy + vite builds Svelte

# Output: _site/
#   ├── assets/layout_engine.wasm
#   ├── assets/layout_engine.js
#   ├── assets/main.js (Svelte components + XState + Pretext)
#   └── *.html (Eleventy-generated)
```

---

## Testing Strategy

### Vitest (unit)
- ReScript compiled output: Geometry.res, Schema.res, Layout.res
- Zod schemas: validate .md frontmatter against expected shapes
- Protobuf: serialize/deserialize roundtrip
- Pretext: text measurement accuracy
- Donut engine: computeFrame output format

### Playwright (E2E)
- All pages render without error
- Mobile viewport (375px) — no horizontal overflow
- Theme toggle works (light ↔ dark)
- Font switcher applies
- Navigation sidebar → page transitions
- ASCII donut renders and is draggable
- Content graph shows nodes and edges
- Works ledger shows correct colors
- MuxVideo skeleton appears → video loads
- Links are not broken (link checker)
- Accessibility: focus-ring visible, skip-link works

### Chrome DevTools (manual verification)
- Lighthouse score ≥ 95
- No layout shift (CLS = 0)
- OKLCH colors render correctly
- Is-land: JS only loads when section enters viewport

---

## Implementation Phases

### Phase 1 — Foundation (this session)
- [ ] Write OpenSpec (this file)
- [ ] Install ALL dependencies
- [ ] Create `/content/` directory structure
- [ ] Port all 10+ pages with rich content data
- [ ] Create `content/examples/showcase.md` — reference page
- [ ] Create `_data/books.js`, `_data/recommendations.js`, `_data/likes.js`
- [ ] Wire XState site machine (BOOT → HYDRATE → IDLE)
- [ ] Create Zod validation schemas for frontmatter
- [ ] Port AsciiDonut (donut.ts + drag.ts + AsciiDonut.svelte)
- [ ] Port MuxVideo (MuxVideo.svelte with skeleton)
- [ ] Create BottomToolbar component
- [ ] Create ContentGraph component (2D force graph)
- [ ] Create WorksLedger component (colored table)
- [ ] Create KaTeX component
- [ ] Add `@11ty/is-land` to all component mount points
- [ ] Mobile-first CSS audit — flip breakpoints, ensure no overflow
- [ ] Run build, verify all pages render
- [ ] Playwright smoke tests on all pages

### Phase 2 — Layout Engine
- [ ] Build Rust Wasm pipeline (scripts/build-wasm.ts)
- [ ] Implement Cassowary compute_layout(tree, viewport) → GeometryMap
- [ ] Add protobuf serialization (Rust: prost, JS: protobufjs)
- [ ] Create LayoutRenderer.svelte (calls Wasm, renders coords)
- [ ] Create shortcodes: editorial_grid, mux_video, cloudinary_image
- [ ] Wire XState SOLVE state to Wasm
- [ ] GSAP: tween between constraint states on resize
- [ ] Add Fontdue to Rust crate for optical sizing
- [ ] PGlite: index .md frontmatter links for content graph queries

### Phase 3 — Flair & Polish
- [ ] MoonBit: physics solvers for smooth transitions
- [ ] Rive: interactive state-machine animations
- [ ] Three.js: 3D graph overlay (later)
- [ ] GLSL: custom shader post-processing
- [ ] AccessKit: Rust a11y bridge
- [ ] Convex: auth + real-time sync for blog

---

## Success Criteria

1. `bun run dev` starts a working dev server
2. ALL pages (works, cv, process, terminal, likes, gifts, talks, books, recommendations, lab, gallery, blog, examples/showcase) render with populated content
3. No hardcoded pixel values in CSS — everything derives from `--base-size`, `--golden-ratio`, `--type-ratio`
4. Mobile viewport (375px) shows no horizontal overflow on any page
5. Theme toggle (light ↔ dark) works on all pages
6. ASCII donut renders and is draggable
7. Content graph shows .md connections as a 2D force-directed graph
8. Works ledger shows correct `colorMap` accent colors
9. `is-land` partial hydration: JS only loads for visible islands
10. Lighthouse score ≥ 95 (mobile)
11. Playwright E2E suite passes on all pages
12. Build output is static HTML (zero server required)
13. `.md` frontmatter is the single source of truth for all layout decisions
