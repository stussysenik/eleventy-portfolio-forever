---
permalink: /process/
title: Process
nav: true
layoutConfig:
  mode: editorial
---
{% from "macros.njk" import badge with context %}

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Design Engineering Method</p>
    <h1>Process</h1>
  </div>
  <p class="hero-bio">A systematic approach to building at the boundary between engineering precision and creative intuition.</p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">The Cycle</h2>
  </div>

  <pre class="font-mono text-accent" style="font-size: var(--text-xs); line-height: 1.2; background: var(--surface); padding: var(--space-m); overflow-x: auto;">
+------------+       +--------------+       +--------+
&#124;  IMAGINE   &#124; ----> &#124;   RE-THINK   &#124; ----> &#124;  SHIP  &#124;
&#124; gather     &#124;       &#124; compress     &#124;       &#124; verify &#124;
&#124; signal     &#124; <---- &#124; simplify     &#124; <---- &#124; land   &#124;
+------------+       +--------------+       +--------+
        \___________ feedback stays live ___________/
  </pre>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Steps</h2>
  </div>

  <div class="cv-entry stack stack-m">
    <div>
      <span class="entry-date font-mono" style="color: var(--accent);">01</span>
      <h3 class="entry-title">Research & Discovery</h3>
    </div>
    <p class="hero-bio">Deep dive into the problem space. Understand constraints, audit existing solutions, identify opportunities. Frame the real problem before reaching for tools.</p>
    <span class="entry-meta">Output: Brief, Content Map, Constraints</span>
  </div>

  <div class="cv-entry stack stack-m">
    <div>
      <span class="entry-date font-mono" style="color: var(--accent);">02</span>
      <h3 class="entry-title">Prototype & Explore</h3>
    </div>
    <p class="hero-bio">Rapid iteration through code sketches, visual experiments, and technical proof-of-concepts. Build, break, rebuild. Challenge defaults. Split concerns by ownership.</p>
    <span class="entry-meta">Output: Architecture, Content Boundary, Preview Flow</span>
  </div>

  <div class="cv-entry stack stack-m">
    <div>
      <span class="entry-date font-mono" style="color: var(--accent);">03</span>
      <h3 class="entry-title">Refine & Polish</h3>
    </div>
    <p class="hero-bio">Transform rough prototypes into production-ready artifacts. Details matter — optical alignment, sub-pixel precision, constraint relationships.</p>
    <span class="entry-meta">Output: Production Code, Design System, Tests</span>
  </div>

  <div class="cv-entry stack stack-m">
    <div>
      <span class="entry-date font-mono" style="color: var(--accent);">04</span>
      <h3 class="entry-title">Ship & Document</h3>
    </div>
    <p class="hero-bio">Deploy to the world. Verify against reality. Run the actual build, hit the actual pages, keep the testing surface tied to observable behavior. Share the source.</p>
    <span class="entry-meta">Output: Deployed Site, Documentation, Learnings</span>
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Principles</h2>
  </div>
  <div class="stack stack-m">
    <div class="card">
      <h3 class="card-title">Content is Intent, Not Markup</h3>
      <p class="card-description">Markdown files describe <em>what</em> things are. The layout engine determines <em>how</em> they exist in space. Frontmatter IS the constraint schema.</p>
    </div>
    <div class="card">
      <h3 class="card-title">Performance as Ethical Choice</h3>
      <p class="card-description">Zero JavaScript by default. Partial hydration only where needed. Static HTML ships first — interactivity layers on after.</p>
    </div>
    <div class="card">
      <h3 class="card-title">The Browser is a GPU Target</h3>
      <p class="card-description">DOM for accessibility and SEO. Canvas/WebGL where visual precision demands it. Rust/Wasm for heavy math that CSS can't express.</p>
    </div>
  </div>
</section>
