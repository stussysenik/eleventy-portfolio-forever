---
permalink: false
title: Process
nav: false
---
permalink: false

{% from "macros.njk" import asciiDonut with context %}

<div class="reading-mode stack stack-gap">
  <p class="hero-bio">
    My work is driven by <strong>Functional Visual Reactive Programming</strong>. This means layouts are not static arrangements but active equations evaluated in real-time by a constraint-based engine.
  </p>

  <div class="donut-container" style="background: var(--surface);">
    <pre class="font-mono" style="font-size: 10px; line-height: 1.2; color: var(--accent); border: none; padding: var(--space-m); overflow-x: auto;">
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
    </pre>
  </div>

  <section class="stack stack-m">
    <h2>Constraint Logic</h2>
    <p>
      Instead of arbitrary pixel values, every gap and margin is derived from the Golden Ratio and the Perfect Fourth. This creates a spatial tension that feels "correct" to the human eye, regardless of the device.
    </p>
    <p>
      The <code>layout-engine</code> (written in Rust) suggested here operates alongside CSS Grid to ensure that content always dictates the form. If a viewport shrinks, the constraints adjust the negative space first, preserving the integrity of the content until the absolute limit is reached.
    </p>
  </section>

  <section class="stack stack-m">
    <h2>High-Fidelity Color</h2>
    <p>
      We use the <strong>OKLCH</strong> color space to ensure perceptual uniformity. Unlike HSL, where a yellow at 50% lightness looks much brighter than a blue at 50%, OKLCH guarantees that lightness is consistent across the entire spectrum. This allows for enterprise-grade accessibility while pushing the vibrancy boundaries of modern P3 displays.
    </p>
  </section>

  <div class="tension-l"></div>
  
  {{ asciiDonut() }}
</div>
