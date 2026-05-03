# High-Fidelity Design System & Constraint Engine

## Goal
Implement a mathematically driven, highest-fidelity generative design system across the workspace. This includes upgrading to the OKLCH color space for perceptual uniformity, utilizing a Cassowary-inspired constraint-based layout engine leveraging the golden ratio and perfect fourth. The aesthetic must reflect a Pentagram/Collins generative white-label portfolio brand system—brutalist, minimal, and content-rich by default. This involves "functional visual reactive programming" where negative spaces and gaps are calculated logic rather than arbitrary values, ensuring all elements remain visible and proportionally correct without overflow. Finally, full templates (CV, blog, reading sections) must be integrated and cross-hyperlinked, featuring a rigorous footnote system by default.

## Context & Rationale
- **Functional Visual Reactive Programming & Rust Layout Engine:** Layouts behave like equations evaluated by a highly performant 2D physics-like Rust layout engine working alongside CSS Grid. Both **positive content areas** and **negative spaces/gaps** are computationally derived using Cassowary constraint logic to maintain visual tension and readability. This drives the Brutalist minimal aesthetic where content dictates form, and absolutely all spacing (positive bounds, negative gaps) has an underlying strict mathematical logic rather than arbitrary pixels.
- **Color Fidelity (OKLCH):** The web is moving to wide-gamut displays (P3). Standard HEX/RGB colors lack perceptual uniformity (equal lightness across hues) and cannot express the full vibrancy of modern screens. OKLCH guarantees consistent lightness and opens up ~30-50% more colors, ensuring enterprise-ready accessibility and premium "Stüssy/dcal" aesthetic quality.
- **Typographic & Spatial Constraints:** Hardcoded pixel values (`px`) break fluidity and require arbitrary media queries. Using mathematically derived ratios (Perfect Fourth for typography, Golden Ratio for spacing/layout) ensures the system feels fundamentally "correct" and proportionate at any viewport without manual intervention.
- **Content-First Media & Overflow Prevention:** Images, video, and figures should default to `width: fit-content; max-width: 100%;` to respect their intrinsic resolution. Constraint-based negative spacing ensures these elements do not break mobile responsiveness or overflow their layout boundaries.
- **High-Bitrate Video:** Media delivery needs to support premium quality without repository bloat (as outlined in `MEDIA_AND_ADMIN.md`).

## Implementation Checklist

### 1. Typography Constraints (Perfect Fourth)
- [x] Remove fluid `clamp()` pixels and hardcoded values.
- [x] Implement `var(--type-ratio): 1.333;`.
- [x] Generate `--text-*` scale mathematically from a fluid `--base-size`.
- [x] Implement `var(--weight-ratio): 1.15;`.
- [x] Generate `--weight-*` scale mathematically from a fluid `--base-weight`.
- [x] Update variable font imports (Inter, JetBrains, Rubik) to support full weight ranges (`100..900`).
- [x] Replace all hardcoded `font-weight: 400/500/600/700` with data-driven `--weight-*` variables globally.

### 2. Spacing & Layout Constraints (Golden Ratio)
- [x] Implement `var(--golden-ratio): 1.618034;`.
- [x] Generate `--space-*` scale mathematically from `--base-space`.
- [x] Replace hardcoded component widths (e.g., sidebar `260px`, grid columns `300px`, `500px`) with `calc(var(--base-size) * var(--golden-ratio) * ...)` derivations.
- [x] Update aspect ratios (`.aspect-16-9` and galleries) to respect the golden ratio rather than hardcoded `16/9` or `4/3`.
- [x] Derive `--measure` variations using the golden ratio and type ratio to manage optimal line lengths.

### 3. High-Fidelity Color Engine (OKLCH)
- [x] Convert default Light Theme variables to `oklch()` values, targeting precision hues (e.g., hue `285` for cool neutrals, `140` for accent green).
- [x] Convert Dark Theme variables to matching `oklch()` values with adjusted lightness for high contrast.
- [ ] Add `@media (color-gamut: p3)` fallbacks or enhancements if necessary (OKLCH handles degradation gracefully in modern browsers, but explicit P3 boosting can be added for hero elements).

### 4. Media, Responsiveness & Negative Space Logic
- [x] Implement content-first wrapping: `img, video, picture, figure { width: fit-content; max-width: 100%; }`.
- [x] Add precision hover micro-interactions (using golden ratio spacing adjustments) to navigation links.
- [ ] Connect CSS variables to a CSS Grid constraint-based system to ensure all elements remain visible without horizontal overflow on mobile.
- [ ] Enforce negative space logic: ensure spacing (`padding`, `margin`, `gap`) between distinct sections is mathematically derived to create structural tension (Brutalist Minimal aesthetic).

### 5. Content-Rich Templates & Footnotes
- [ ] Create or update full templates (CV, Blog, Works) with deep interlinking to mimic a white-label brand portfolio.
- [ ] Implement a footnote design system in CSS using constraint-based typographic ratios, designed to float or sit rigorously at the bottom of the reading section.
- [ ] Validate that footnote hyperlinking works flawlessly in the Eleventy markdown rendering.

### 6. Architecture & Standards Sync
- [x] Set up a Rust-based layout engine crate (`layout-engine`) with `kasuari` (Cassowary), `taffy` (CSS Grid/Flexbox), and `rapier2d` (2D Physics) dependencies.
- [ ] Verify that high-bitrate video implementations (when added via Cloudinary or Mux as per `MEDIA_AND_ADMIN.md`) respect the new constraint-based wrappers and OKLCH overlays.

## Deferred / Next Steps
- Verify the mobile responsiveness specifically around the new content-first `img` wrapping, as intrinsically wide images might still trigger horizontal scroll if their parents aren't strictly contained.
- Implement explicit Display P3 color boosts for hero assets if the base OKLCH translation isn't vibrant enough on supported devices.
- Connect the CSS constraint engine to the rust-based layout logic mentioned in the feature request (pending workspace setup).