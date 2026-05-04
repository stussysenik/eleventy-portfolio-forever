---
permalink: /examples/showcase/
title: Element Showcase
nav: false
layoutConfig:
  mode: editorial
  columns: 13
  gap: golden
typography:
  optical-sizing: true
math: true
links:
  - works
  - process
  - lab
  - terminal
---

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline font-mono">Reference</p>
    <h1>Element Showcase</h1>
  </div>
  <p class="hero-bio">Every element available in the digital garden. Use this as reference when writing .md content.</p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Typography</h2>
  </div>

  <h1>Heading 1 — The Quick Brown Fox</h1>
  <p>Body text with <strong>bold</strong>, <em>italic</em>, <code>inline code</code>, and <a href="#">links</a>. The golden ratio (1.618) governs all spacing. Maximum line length respects the <code>--measure</code> token, computed from <code>30ch * golden-ratio * type-ratio</code>.</p>

  <h2>Heading 2 — Jumps Over The Lazy Dog</h2>
  <p>This is a longer paragraph designed to test line length constraints and readability at various viewport widths. The fluid type scale uses the Perfect Fourth (1.333) ratio, so each step up is 1.333 times larger than the previous. This creates a mathematically harmonious rhythm that feels correct at any screen size.</p>

  <h3>Heading 3 — Typography That Breathes</h3>
  <p>Spacing between elements follows the golden ratio: <code>--space-s = base-space</code>, <code>--space-m = base-space * 1.618</code>, <code>--space-l = base-space * 1.618²</code>. This creates negative space tension that standard CSS cannot achieve with arbitrary pixel values.</p>

  <h4>Heading 4</h4>
  <h5>Heading 5</h5>
  <h6>Heading 6</h6>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Math (KaTeX)</h2>
  </div>

  <p>Inline math: the golden ratio is $φ = (1 + √5) / 2 ≈ 1.618034$.</p>

  <p>Block math:</p>
  <p>$$∫_0^∞ e^{-x^2} dx = \frac{\sqrt{\pi}}{2}$$</p>

  <p>Cassowary constraint equation:</p>
  <p>$$\min \sum_i w_i \cdot |x_i - d_i| \quad \text{subject to} \quad Ax = b, \; x ≥ 0$$</p>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Code</h2>
  </div>

```typescript
// XState site machine
import { createMachine } from "xstate";

export const siteMachine = createMachine({
  id: "site",
  initial: "boot",
  states: {
    boot: { on: { HYDRATED: "idle" } },
    idle: { on: { LAYOUT_REQUESTED: "solving" } },
    solving: {
      invoke: {
        src: "layoutActor",
        onDone: { target: "idle", actions: "applyGeometry" }
      }
    }
  }
});
```

  <p>Rust constraint solver:</p>

```rust
use kasuari::{Solver, Variable, Strength};

pub fn solve_constraints(width: f64, items: Vec<Item>) -> Vec<Geometry> {
    let mut solver = Solver::new();
    // Each item gets its own position variables
    // Constraints: width >= min, width <= max, aspect preserved, etc.
    // Returns solved { x, y, w, h } for every item
}
```
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Cards</h2>
  </div>
  <div class="stack stack-m" style="max-width: var(--measure-wide);">
    <div class="card">
      <h3 class="card-title">Constraint-Based Layout</h3>
      <p class="card-description">Layout calculated by Cassowary solver in Rust/Wasm. No CSS guesswork — every coordinate is mathematically determined.</p>
      <span class="card-meta">Research · 2026</span>
    </div>
    <div class="card">
      <h3 class="card-title">Optical Typography</h3>
      <p class="card-description">Dynamic font weight and tracking computed from container dimensions. Math-driven, not breakpoint-driven.</p>
      <span class="card-meta">Typography · 2026</span>
    </div>
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Lists</h2>
  </div>

  <h3>Ordered List</h3>
  <ol>
    <li>Research the problem space</li>
    <li>Prototype rapidly with code sketches</li>
    <li>Refine based on constraint solving</li>
    <li>Ship and document the learnings</li>
  </ol>

  <h3>Unordered List</h3>
  <ul>
    <li>All spacing is mathematically derived</li>
    <li>No hardcoded pixel values anywhere</li>
    <li>OKLCH color space for perceptual uniformity</li>
    <li>Content-first wrapping: images respect intrinsic size</li>
  </ul>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Badges & Chips</h2>
  </div>
  <div class="stack stack-m">
    <div class="cluster cluster-s">
      <span class="badge badge--primary">Available</span>
      <span class="badge badge--neutral">Research</span>
      <span class="badge">Draft</span>
    </div>
    <div class="chip-list">
      <span class="chip chip-highlight">Rust</span>
      <span class="chip chip-highlight">WebAssembly</span>
      <span class="chip">Cassowary</span>
      <span class="chip">Taffy</span>
      <span class="chip">OKLCH</span>
      <span class="chip">XState</span>
      <span class="chip">MoonBit</span>
      <span class="chip">ReScript</span>
    </div>
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Buttons</h2>
  </div>
  <div class="cluster cluster-s">
    <a href="#" class="button button--primary">Primary Action</a>
    <a href="#" class="button button--secondary">Secondary</a>
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Entries (Works/Talks Style)</h2>
  </div>
  <ul class="entry-list">
    <li class="entry">
      <span class="entry-date">2026.01</span>
      <div class="entry-content">
        <span class="entry-title">
          <a href="#" class="entry-title-link">Example Project One</a>
        </span>
        <div class="cluster cluster-xs">
          <span class="entry-meta">Design</span>
          <span class="entry-meta">TypeScript</span>
        </div>
        <div class="entry-links">
          <a href="#">live</a><a href="#">source</a>
        </div>
      </div>
    </li>
    <li class="entry">
      <span class="entry-date">2025.12</span>
      <div class="entry-content">
        <span class="entry-title">
          <a href="#" class="entry-title-link">Example Project Two</a>
        </span>
        <div class="cluster cluster-xs">
          <span class="entry-meta">Tool</span>
        </div>
        <div class="entry-links">
          <a href="#">try here</a>
        </div>
      </div>
    </li>
  </ul>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Blockquote</h2>
  </div>
  <blockquote style="border-left: 2px solid var(--accent); padding-left: var(--space-m); margin-left: 0; color: var(--text-secondary);">
    <p>"Content is Intent, Not Markup. The .md file describes what things <em>are</em>. The Rust engine determines <em>how</em> they exist in space. This is the core philosophy of the spatial design runtime."</p>
  </blockquote>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Horizontal Rule</h2>
  </div>
  <p>Above the line.</p>
  <hr>
  <p>Below the line.</p>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Footnote</h2>
  </div>
  <p>This is a statement that requires a citation[^1]. And here is another point[^2].</p>
  <p>The golden ratio appears throughout nature and design[^golden].</p>

  <div class="footnote-definition">
    <p><span class="footnote-definition-label">[^1]:</span> This is the first footnote. It provides additional context without interrupting the reading flow.</p>
    <p><span class="footnote-definition-label">[^2]:</span> Second footnote. Eleventy's markdown-it-footnote plugin handles the bidirectional linking automatically.</p>
    <p><span class="footnote-definition-label">[^golden]:</span> The golden ratio φ = 1.618034 appears in the Fibonacci sequence, the Parthenon, and the spacing between elements on this very page.</p>
  </div>
</section>
