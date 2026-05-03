# WIP Feature Flags & Process Refinement

## Goal
Implement a robust, environment-aware "Work in Progress" (WIP) feature flag system. This allows for drafting new "colorful" works, pages, and blog posts without exposing them to production while still allowing them to be previewed in development. Additionally, refine the `/process` page with a high-fidelity ASCII diagram and ensure the CV and portfolio grid reflect the "Light Phone/Sampha" aesthetic (extreme legibility, purposeful negative space).

## Proposed Changes

### 1. Feature Flag Engine (WIP)
- [ ] Add `SHOW_WIP` variable to `_data/settings.js`, defaulting to `process.env.NODE_ENV === 'development'`.
- [ ] Implement a Nunjucks filter or global data check to exclude items with `wip: true` from collections (`posts`, `works`, `navPages`) when `SHOW_WIP` is false.
- [ ] Update `macros.njk` to include a `wipBadge()` macro for marking visible WIP items in dev mode.

### 2. Process Page & ASCII Diagram
- [ ] Populate `process.md` with a "Constraint Engine" ASCII diagram reflecting the functional visual reactive programming flow:
  ```text
  [ Viewport ] ─── suggested ───► [ Solver (Cassowary) ]
                                          │
      ┌───────────────────────────────────┴───────────────────────────────────┐
      ▼                                                                       ▼
  [ Positive Space ]                                                  [ Negative Space ]
  (Content Bounds)                                                    (Gaps & Tension)
      │                                                                       │
      └───────────────────┬───────────────────────────────────────────────────┘
                          ▼
                  [ Taffy (CSS Grid) ] ───► [ Render (P3/OKLCH) ]
  ```
- [ ] Ensure the `/process` page uses the `reading-mode` utility for extreme legibility.

### 3. "Colorful" Portfolio Grid & CV
- [ ] Update `_data/works.js` to include `color` metadata (OKLCH strings) for each work.
- [ ] Refine the homepage grid to use these colors for borders or accents, creating a "vibrant but minimal" aesthetic.
- [ ] Audit `cv.md` for typographic hierarchy and ensure it feels "Light Phone" — zero clutter, high information density.

### 4. Verification
- [ ] Run `bun run build` and verify `_site` output.
- [ ] Check mobile responsiveness and contrast ratios using browser tools.

## Success Criteria
- WIP items are hidden in production builds but visible in dev.
- The `/process` page is a flagship example of the portfolio's philosophy.
- The portfolio grid feels "alive" with color while maintaining brutalist discipline.
