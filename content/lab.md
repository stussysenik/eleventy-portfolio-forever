---
permalink: /lab/
title: Lab
nav: true
layoutConfig:
  mode: editorial
math: true
---

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Experiments & Research</p>
    <h1>Lab</h1>
  </div>
  <p class="hero-bio">Active research threads: constraint-based layout engines, WebGPU compute shaders, optical typography, and spatial design systems.</p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Active Threads</h2>
  </div>
  <div class="stack stack-m" style="max-width: var(--measure-wide);">
    <div class="card">
      <div class="cluster cluster-s">
        <span class="entry-meta">Rust · Wasm · Cassowary</span>
      </div>
      <h3 class="card-title">Constraint-Based Layout Engine</h3>
      <p class="card-description">Building a deterministic spatial solver that treats the browser as a GPU target. Cassowary linear constraint solving compiled to WebAssembly. Taffy CSS Grid fallback. Rapier 2D physics for reactive layouts.</p>
      <a href="/process" class="button button--secondary" style="display: inline-flex; margin-top: var(--space-s);">View Architecture</a>
    </div>
    <div class="card">
      <div class="cluster cluster-s">
        <span class="entry-meta">WebGPU · GLSL · Compute</span>
      </div>
      <h3 class="card-title">Generative Art with WebGPU Compute Shaders</h3>
      <p class="card-description">Using the GPU's parallel architecture for real-time generative visuals. Signed distance functions, noise fields, and particle systems computed entirely on the GPU.</p>
      <a href="/blog/webgpu-compute/" class="button button--secondary" style="display: inline-flex; margin-top: var(--space-s);">Read Post</a>
    </div>
    <div class="card">
      <div class="cluster cluster-s">
        <span class="entry-meta">Fontdue · Swash · OKLCH</span>
      </div>
      <h3 class="card-title">Optical Typography in the Browser</h3>
      <p class="card-description">Dynamic font weight and tracking computed from container dimensions. Fontdue for Rust-side metrics. OKLCH perceptual color space for guaranteed contrast. No media queries — math-driven fluid scaling.</p>
    </div>
    <div class="card">
      <div class="cluster cluster-s">
        <span class="entry-meta">MoonBit · Wasm · Physics</span>
      </div>
      <h3 class="card-title">Wasm Physics for UI Transitions</h3>
      <p class="card-description">Replacing CSS easing curves with spring physics solvers written in MoonBit and compiled to tiny Wasm. Every element has mass, stiffness, and damping. Interactions feel weighted and intentional.</p>
    </div>
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Research Notes</h2>
  </div>
  <div class="stack stack-m" style="max-width: var(--measure-wide);">
    <div class="entry">
      <span class="entry-date font-mono">2026.04</span>
      <span class="entry-title">
        <a href="/research/layout-engines/" class="entry-title-link">Cassowary vs. Taffy: When to Use Which</a>
      </span>
      <span class="entry-meta">Research</span>
    </div>
    <div class="entry">
      <span class="entry-date font-mono">2026.03</span>
      <span class="entry-title">
        <a href="/research/color-science/" class="entry-title-link">OKLCH and the Death of sRGB</a>
      </span>
      <span class="entry-meta">Research</span>
    </div>
    <div class="entry">
      <span class="entry-date font-mono">2026.02</span>
      <span class="entry-title">
        <a href="/research/typography/" class="entry-title-link">Optical Sizing: Beyond Fluid Typography</a>
      </span>
      <span class="entry-meta">Research</span>
    </div>
  </div>
</section>
