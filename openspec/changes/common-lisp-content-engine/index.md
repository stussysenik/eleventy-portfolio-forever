# Common Lisp Content Engine — Portfolio as S-Expression

## Goal

Use Common Lisp (with Coalton types) as a **thinking tool and content compiler** for the Eleventy portfolio. The user writes content as s-expressions at the REPL; the system interrogates, validates, and enforces precision; output is valid `.md` files with frontmatter that feed into the existing Eleventy pipeline.

This is not a static site generator. This is a **content discovery engine** — CL cures the user's tendency to digress by forcing every thought into a parent-child hierarchy, providing interactive feedback, and rejecting unfocused content via Coalton type constraints.

## Philosophy

| Principle | Implementation |
|---|---|
| **Lisp as Thinking Tool** | REPL-driven content authoring. No blank `.md` file. Every section is composed interactively, evaluated immediately, and previewed. |
| **Structure Before Style** | S-expressions force nesting and hierarchy. Every thought has a parent. No rambling paragraphs — only composable, labeled units. |
| **Machine as Editor** | Functions interrogate the user. `(describe-project 'foo)` prompts for name, summary, tags, links. The machine asks questions; the user answers. No dodging. |
| **Types as Guardrails** | Coalton types define what a valid portfolio *is*. A project without a summary doesn't type-check. The compiler catches inconsistency before content is written. |
| **Single Source of Truth** | CL is the canonical content source. All `.md` files in `content/` are generated output. Never hand-edit generated content. |
| **Fun as Side-Effect** | The CL project itself is a demonstration of skill. The portfolio's content engine is itself portfolio-worthy. |

## Architecture — Three Tiers

### Tier A: Inline Script (`scripts/content.lisp`)

Location: `/eleventy-portfolio-forever/scripts/content.lisp`

A single CL file loaded via SLIME. Contains macros, interrogation functions, and markdown emitters. Quick, dirty, functional.

**What it does:**
- `(compose :about)` → prompts at REPL for name, bio, location, taglines → writes `content/cv.md`
- `(compose :project "foo-compiler")` → prompts for each field → updates `_data/works.js` or writes a project MD
- `(compose :section :hero)` → interrogates for heading, body, keywords → renders to markdown
- `(preview)` → calls `bun run build` and shows result
- `(export-all)` → generates all content .md files from in-memory content database

**How it fits:** The user opens SLIME from inside the Eleventy project directory, loads `content.lisp`, and composes content interactively. The generated markdown is committed to git. This is the **minimum viable thinking tool**.

### Tier B: Standalone ASDF System (`common-lisp-portfolio-forever`)

Location: `/Desktop/common-lisp-portfolio-forever/`

A proper Common Lisp project with ASDF, packages, tests, and Coalton integration.

```
common-lisp-portfolio-forever/
├── common-lisp-portfolio-forever.asd
├── src/
│   ├── packages.lisp           # Package definitions
│   ├── types/                   # Coalton type definitions
│   │   ├── portfolio.coal       # Core portfolio types
│   │   ├── project.coal         # Project/work types
│   │   ├── person.coal          # Profile, CV types
│   │   └── section.coal         # Page section types
│   ├── interrogate/             # REPL interrogation functions
│   │   ├── profile.lisp         # (describe-profile)
│   │   ├── project.lisp         # (describe-project)
│   │   ├── skill.lisp           # (describe-skill)
│   │   └── section.lisp         # (compose-section)
│   ├── emit/                    # Markdown generators
│   │   ├── markdown.lisp        # Generic MD emitter
│   │   ├── frontmatter.lisp     # Eleventy frontmatter emitter
│   │   └── data.lisp            # _data/*.js emitters
│   ├── validate/                # Validation logic
│   │   ├── consistency.lisp     # Cross-page consistency checks
│   │   └── completeness.lisp    # Required-field checks
│   └── cli.lisp                 # Command-line interface
├── tests/
│   ├── test-types.lisp          # Type validation tests
│   ├── test-emit.lisp           # Output correctness tests
│   └── test-interrogate.lisp    # Interrogation flow tests
├── content/                     # Generated .md output (mirrors Eleventy content/)
│   ├── cv.md
│   ├── works.md
│   ├── process.md
│   └── ...
└── docs/
    └── repl-workflow.md         # How to use the REPL for content authoring
```

**What it does:**
- Full ASDF system loadable via Quicklisp
- Coalton types enforce content structure at compile time
- 5am or lisp-unit test suite validates output correctness
- CLI entry point for CI: `ros run -- --export --target ../eleventy-portfolio-forever/content/`
- REPL is the primary interface for interactive content authoring

**How it fits:** This is the **proper engineering artifact**. It lives alongside the Eleventy project, generates content into a mirrored `content/` directory (or directly into the Eleventy `content/`), and is itself a portfolio piece demonstrating CL/Coalton mastery.

### Tier C: Coalton Type System

Location: `src/types/` in Tier B

Coalton types define what a valid portfolio *is* before any content is written. The type system prevents the user from shipping incomplete or inconsistent content.

```coalton
;; Core types

(define-type Person
  (Person String          ;; name
          String          ;; short-bio
          (Optional String) ;; long-bio  
          String          ;; location
          (List Tagline)  ;; taglines
          Boolean         ;; available
          String))        ;; email

(define-type Tagline
  (Tagline String String)) ;; language, text

(define-type Project
  (Project String           ;; slug/id
          String            ;; title
          String            ;; summary (required, no empty!)
          (List Tag)        ;; tags
          (List Link)       ;; links
          String            ;; category
          Integer           ;; year
          Integer           ;; month
          (Optional String) ;; featured-color
          Boolean))         ;; wip?

(define-type Tag String)    ;; Non-empty string — no empty tags
(define-type Link
  (Link String String))     ;; label, url

(define-type Section
  (Section String           ;; heading
          (List Content)    ;; body content
          (List Tag)))      ;; keywords

(define-type Content
  (Paragraph String)
  (BulletList (List String))
  (CodeBlock String String) ;; language, code
  (Media MediaRef))

(define-type MediaRef
  (MuxVideo String String)       ;; playback-id, aspect
  (CloudinaryImage String String)) ;; src, aspect

(define-type Portfolio
  (Portfolio Person
            (List Project)
            (List Skill)
            (List Section)
            (List Talk)
            (List Recommendation)))

;; Validation functions

(declare validate-portfolio (Portfolio -> (List ValidationError)))
(define (validate-portfolio p)
  ;; Returns empty list if valid, otherwise list of errors
  ...)

(declare is-complete? (Portfolio -> Boolean))
(define (is-complete? p)
  ;; Every required field present, no empty strings
  ...)
```

**What it enforces:**
- No empty strings anywhere (type system rejects)
- Required fields can't be omitted (type constructor requires all fields)
- Tags are non-empty (type alias with runtime check)
- Links have both label and URL
- Every project has a summary (not optional in the type)

**How it fits:** Before the user writes content, they define the types. The types ARE the content spec. Invalid content doesn't compile. The type checker is the first line of defense against digression and incompleteness.

## Content Flow

```
REPL Session:
  CL-USER> (ql:quickload :common-lisp-portfolio-forever)
  CL-USER> (portfolio:describe-profile)
  
  Name: Stüssy Senik
  Short bio: [type your short bio]
  Location: NYC / PRAGUE
  Available? (y/n): y
  Tagline 1 (de): Design Engineer · Creative
  Tagline 2 (ja): クリエイティブ・テクノロジスト
  Tagline 3 (press Enter to finish): 
  
  Profile saved. Type (portfolio:preview :profile) to see output.

  CL-USER> (portfolio:describe-project "foo-compiler")
  
  Title: Foo Compiler
  Summary: A Coalton-to-WASM compiler targeting minimal runtime
  Tags (space-separated): languages compilers types coalton wasm
  Category: compilers
  Year: 2026
  Month: 4
  Featured color (optional): electric-green
  WIP? (y/n): y
  Link 1 label: GitHub
  Link 1 url: https://github.com/senik/foo
  Link 2 (press Enter to finish):
  
  Project saved. Type (portfolio:preview :project "foo-compiler") to see output.

  CL-USER> (portfolio:check-consistency)
  WARNING: Project "foo-compiler" has tag "types" but no Coalton type definition exists.
  WARNING: Skill "layout-engines" is referenced by project "spatial-runtime" but not defined.
  2 warnings found. Type (portfolio:fix) to enter fix mode.

  CL-USER> (portfolio:export-all)
  Generating content/works.md ... done
  Generating content/cv.md ... done
  Generating content/process.md ... done
  Generating content/likes.md ... done
  Generating content/lab.md ... done
  Generating content/talks.md ... done
  Generating content/books.md ... done
  Generating content/recommendations.md ... done
  Generating _data/profile.js ... done
  Generating _data/works.js ... done
  Generating _data/skills.js ... done
  Generating _data/tools.js ... done
  Generating _data/talks.js ... done
  All content exported to ../eleventy-portfolio-forever/content/
  Run 'bun run build' to build the site.

  CL-USER> (portfolio:version)
  Portfolio Edition: 02
  Export timestamp: 2026-05-08T14:30:00Z
  Projects: 11 | Skills: 8 | Pages: 12 | Warnings: 0
```

## Interrogation Functions — The Core Loop

Each interrogation function follows this pattern:

```lisp
(defun describe-project (&optional slug)
  "Prompt the user at the REPL for every project field.
   Skip fields that already have values (progressive completion).
   Validate each field as it's entered.
   Return the completed project object."
  ...)
```

**Key design principles for interrogation functions:**
1. **Progressive completion** — if a field already has a value, show it and ask "keep? (y/n/edit)"
2. **Immediate feedback** — after each field, print how it will render
3. **Can't skip** — required fields loop until valid input is given
4. **Restartable** — use CL condition system; `(continue)` to skip, `(abort)` to cancel, `(use-value "x")` to override
5. **Good defaults** — suggest values based on existing data patterns

The user's actual psychology: they digress, overthink, get stuck. The interrogation functions cut through this. They ask one question at a time. The user can't write a rambling paragraph — they're asked for a name, then a summary (max 2 sentences), then tags, and so on. Structure emerges from the prompt flow.

## Validation Layer

### Per-entity validation (Coalton types)
- `Person`: name, short-bio, location, email are required; taglines list is non-empty
- `Project`: slug, title, summary, tags (non-empty), category, year, month are required
- `Section`: heading is required; body content list can be empty (placeholder section)
- `Skill`: name, category are required

### Cross-entity consistency (CL functions)
- Every tag used in a project must appear in at least one skill
- Every tool listed in projects must appear in tools data
- No duplicate project slugs
- CV dates must be chronological
- Every "wip: true" project must have at least a summary (to ensure it's visible in WIP mode)
- Project summary length: 40-280 characters (warns if outside range)

### Domain rules (CL functions)
- Maximum 3 taglines per profile
- Featured colors must be from defined color palette
- Blog post dates must be valid
- External links must be URLs

## Emit Layer — Markdown Generation

Each entity type generates Eleventy-compatible `.md` files:

```lisp
(defun emit-project-markdown (project &key stream)
  "Generate a works entry in markdown with frontmatter."
  ;; Output:
  ;; ---
  ;; title: Foo Compiler
  ;; year: 2026
  ;; month: 4
  ;; category: compilers
  ;; tags: [languages, compilers, types]
  ;; links:
  ;;   - label: GitHub
  ;;     url: https://github.com/...
  ;; featured: electric-green
  ;; ---
  ;; # Foo Compiler
  ;; A Coalton-to-WASM compiler targeting minimal runtime.
  ...)

(defun emit-profile-js (person &key stream)
  "Generate _data/profile.js"
  ...)

(defun emit-works-js (projects &key stream)
  "Generate _data/works.js"
  ...)
```

The emit layer reconstructs the exact format that the existing Eleventy templates expect (Nunjucks, frontmatter, JS data files). Generated output is **indistinguishable from hand-written content** — the CL pipeline is an authoring tool, not a new format.

## Integration with Eleventy

```
common-lisp-portfolio-forever/     (CL project — the authoring tool)
  │
  │  (export-all) → generates .md and _data/*.js
  ▼
eleventy-portfolio-forever/        (Eleventy project — the SSG)
  ├── content/*.md                 ← generated by CL
  ├── _data/*.js                   ← generated by CL
  └── eleventy.config.js           ← unchanged, reads generated content
  │
  │  bun run build → _site/
  ▼
_site/                             (static HTML)
```

**Workflow:**
1. Open SLIME in the Eleventy project directory
2. `(load "scripts/content.lisp")` — or `(ql:quickload :common-lisp-portfolio-forever)`
3. Use interrogation functions to compose/update content
4. `(portfolio:export-all)` — generates `.md` and `_data/*.js` files
5. `bun run build` — Eleventy reads generated content, produces `_site/`
6. `bun run dev` — preview locally

Optionally, add a `package.json` script:
```json
{
  "scripts": {
    "content:export": "ros run -- --export",
    "content:check": "ros run -- --check",
    "build": "bun run content:export && npx @11ty/eleventy"
  }
}
```

## Implementation Phases

### Phase 0 — Quick Win (30 min)
- [ ] Create `eleventy-portfolio-forever/scripts/content.lisp`
- [ ] Implement `(describe-profile)` — REPL prompts for name, bio, location, taglines
- [ ] Implement `(emit-profile-js)` — generates `_data/profile.js`
- [ ] Manually test: load in SLIME, compose profile, export, build site, verify

### Phase 1 — Core Types (Tier C)
- [ ] Initialize ASDF project at `common-lisp-portfolio-forever/`
- [ ] Define Coalton types: `Person`, `Project`, `Skill`, `Section`, `Tagline`, `Tag`, `Link`, `Portfolio`
- [ ] Write Coalton validation functions: `validate-portfolio`, `is-complete?`
- [ ] Write 5am test: create valid portfolio, assert no validation errors
- [ ] Write 5am test: create portfolio with empty project summary, assert validation error

### Phase 2 — Interrogation Functions (Tier B)
- [ ] Implement `describe-profile` with progressive completion
- [ ] Implement `describe-project` with progressive completion
- [ ] Implement `describe-section` for page content
- [ ] Implement `describe-skill` for skills matrix
- [ ] Implement restart cases for every prompt (abort, continue, use-value)
- [ ] Write tests for interrogation flow

### Phase 3 — Emit Layer (Tier B)
- [ ] Implement generic markdown emitter with frontmatter
- [ ] Implement JS data file emitters (profile.js, works.js, skills.js, tools.js, talks.js)
- [ ] Implement page content emitter (process.md, likes.md, gifts.md, etc.)
- [ ] Implement `export-all` — writes all content to Eleventy `content/` directory
- [ ] Write tests: assert generated markdown is valid and matches expected template format

### Phase 4 — Consistency & CLI (Tier B)
- [ ] Implement `check-consistency` — cross-entity validation
- [ ] Implement `check-completeness` — ensure all required pages have content
- [ ] Implement CLI entry point for CI integration
- [ ] Add `package.json` scripts: `content:export`, `content:check`
- [ ] Write Playwright test: build site after CL export, verify content presence

### Phase 5 — Polish (Tier A extended)
- [ ] Implement `(preview)` — quick preview by shelling out to `bun run build`
- [ ] Implement `(diff)` — show what changed since last export
- [ ] Implement `(version)` — show portfolio edition and stats
- [ ] Implement `(fix)` — interactive fix mode for consistency warnings
- [ ] Document REPL workflow in `docs/repl-workflow.md`

### Phase 6 — Self-Referential Closure
- [ ] The CL portfolio itself becomes a portfolio entry in `_data/works.js`
- [ ] Blog post: "Writing Portfolio Content with Common Lisp and Coalton"
- [ ] The interrogation functions that authored the portfolio are described *in* the portfolio

## Success Criteria

1. **Single REPL session** — user can `(quickload)` and compose all content without leaving SLIME
2. **No empty fields** — Coalton types reject empty strings; interrogation functions loop until valid
3. **Generated output matches existing format** — `.md` files are indistinguishable from hand-written ones
4. **Cross-entity consistency** — no dangling tags, no missing skills, no duplicate slugs
5. **Interactive preview** — `(preview)` shows the current state of the site
6. **Re-entrant** — user can stop mid-composition, restart SLIME, and continue where they left off
7. **Tested** — 5am tests validate types, emit, and interrogation flows
8. **CI-ready** — `ros run -- --check` exits non-zero on validation errors (blocks broken content from deploying)
9. **The tool becomes the content** — the CL content engine is itself a portfolio project demonstrating CL/Coalton mastery

## Open Questions (for grilling continuation)

1. Should the CL project directly write into `eleventy-portfolio-forever/content/` or into a mirrored directory that gets copied?
2. Should `_data/*.js` be generated or hand-maintained? Some users prefer data in JS for Eleventy compatibility.
3. Should the CL system also manage the Obsidian `.obsidian/` config for content graph visualization?
4. Should we use Coalton for ALL types or use CLOS for runtime-flexible entities and Coalton for the stable core?
5. How does the CL system handle the "WIP Mode" feature flag? Should WIP content be included in exports controlled by a CL variable?
