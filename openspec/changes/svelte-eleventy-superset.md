# Svelte-Eleventy Superset Integration

## Goal
Integrate the interactive strengths of Svelte components into the Eleventy-based portfolio while maintaining a strict data-driven "superset" approach. This ensures that the portfolio benefits from high-fidelity interactivity (physics, transitions, reactive state) without losing the SEO, performance, and robustness of static Eleventy generation. We will maintain two versions of core data-driven components—one in Nunjucks (macros) for static reliability and one in Svelte for enhanced interactivity—sharing a single source of truth from `_data/`.

## Core Principles
1. **Interactive Supersets:** Svelte components are treated as "interactive enhancements" of their Nunjucks counterparts. They should render the same data but with added physics, motion, and reactive state.
2. **Data Parity:** Both versions MUST consume the same data from `_data/works.js`, `_data/profile.js`, etc. Data is passed from Eleventy to Svelte via global window objects or script tags in the template.
3. **Design System Adherence:** Both versions MUST strictly follow the `High-Fidelity Design System` mandates: OKLCH color space, Golden Ratio spacing, and Perfect Fourth typography.
4. **Hydration Strategy:** Svelte components mount onto designated placeholders (`#svelte-*`) in the Nunjucks templates. If JS is disabled, the static content (if provided as a fallback) or the layout remains intact.

## Proposed Component Supersets

### 1. The Hero Superset
- **Static (Nunjucks Macro):** Renders name, taglines, bio, and the ASCII donut.
- **Interactive (Svelte):** `Hero.svelte`. Adds the "Liquid Playground" canvas background with physics-based blobs that react to mouse movement, while preserving the core typography and layout.
- **Superset Feature:** Interactive blobs follow the OKLCH brand palette and transition smoothly between pages.

### 2. The Works Superset
- **Static (Nunjucks Macro):** `entryList(works.works)`. Renders a brutalist list of projects with metadata and links.
- **Interactive (Svelte):** `Works.svelte`. Renders the "Playground Grid" with hover-glow effects, spring-physics transforms, and card-based interactivity.
- **Superset Feature:** The Svelte version uses a grid-based layout that complements the Nunjucks list-based layout, allowing users to toggle or view both styles.

## Implementation Plan

### Phase 1: Data Bridge Hardening
- [ ] Ensure all Svelte-ready data in `_data/` is strictly typed and consistent.
- [ ] Refactor `index.njk` to pass a sanitized "Superset Data Object" to Svelte via `window.__SUPERSET_DATA__`.

### Phase 2: Nunjucks Fallbacks (The "Baseline")
- [ ] Implement robust Nunjucks macros in `_includes/macros.njk` that mimic the structure of the Svelte components but without the JS-heavy interactivity.
- [ ] Update `base.njk` and `index.njk` to render these macros as immediate content, with Svelte placeholders nearby.

### Phase 3: Svelte Component Upgrades
- [ ] Update `Hero.svelte` and `Works.svelte` to strictly use the CSS variables defined in `assets/style.css` (OKLCH, Golden Ratio).
- [ ] Implement "Superset" features:
    - `Hero.svelte`: Add a "Constraint Visualizer" mode that shows the underlying golden ratio grid lines on hover.
    - `Works.svelte`: Add a "Physics Sort" where cards drift based on their `year` or `category` when a "liquid" mode is toggled.

### Phase 4: Vercel CLI Integration & Multi-Version Preview
- [ ] Use `vercel deploy` to create preview branches for the "Superset" vs "Baseline" versions.
- [ ] Implement a simple client-side toggle (stored in `localStorage`) to switch between the Static and Interactive versions of the components.

## Success Criteria
- [ ] Zero data duplication: changing `_data/works.js` updates both versions instantly.
- [ ] The "Interactive" version feels like a natural extension of the "Static" version, not a separate site.
- [ ] All components pass the OKLCH wide-gamut color check.
- [ ] Performance: The static version remains fast and SEO-friendly; the Svelte version hydrates without FOUC.
