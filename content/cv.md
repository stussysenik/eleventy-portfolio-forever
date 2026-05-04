---
permalink: /cv/
title: CV
nav: true
layoutConfig:
  mode: editorial
---
{% from "macros.njk" import badge with context %}

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Design Engineer & Creative Technologist</p>
    <h1>CV</h1>
  </div>
  <p class="hero-bio">Building at the intersection of engineering, creative production, and design — from code to camera.</p>
  <p class="hero-meta cluster cluster-s">
    <span>NYC / PRAGUE · Remote-friendly</span>
    {{ badge("Available for projects", "primary") }}
  </p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Experience</h2>
  </div>

  <div class="cv-entry stack stack-m">
    <div>
      <span class="entry-date font-mono">2024–Present</span>
      <h3 class="entry-title">Independent Design Engineer</h3>
      <span class="entry-meta">Portfolio Forever</span>
    </div>
    <p class="hero-bio">Shipping portfolio systems, editorial prototypes, and interaction-heavy product surfaces with an emphasis on clarity and runtime discipline.</p>
    <ul style="max-width: var(--measure);">
      <li>Designed and implemented Astro, Svelte, and Convex systems for static-first delivery with live controls.</li>
      <li>Built custom admin shells for content, flags, and preview workflows instead of relying on generic CMS chrome.</li>
      <li>Used tests as product contracts: route smoke coverage, preview flow assertions, and utility verification.</li>
    </ul>
  </div>

  <div class="cv-entry stack stack-m">
    <div>
      <span class="entry-date font-mono">2022–2024</span>
      <h3 class="entry-title">Senior Product Designer / Prototyper</h3>
      <span class="entry-meta">Independent Collaborations</span>
    </div>
    <p class="hero-bio">Worked with startups and cultural teams on interface systems, product narratives, and interaction concepts that needed to survive beyond presentation mode.</p>
    <ul style="max-width: var(--measure);">
      <li>Translated strategy into coded prototypes that became implementation baselines.</li>
      <li>Created design systems focused on typography, motion restraint, and information hierarchy.</li>
      <li>Led critique and iteration loops around product-market storytelling and landing surfaces.</li>
    </ul>
  </div>

  <div class="cv-entry stack stack-m">
    <div>
      <span class="entry-date font-mono">2019–2022</span>
      <h3 class="entry-title">Creative Technologist</h3>
      <span class="entry-meta">Editorial & Brand Projects</span>
    </div>
    <p class="hero-bio">Built campaign sites, interactive showcases, and content-heavy launches where performance and presentation quality mattered equally.</p>
    <ul style="max-width: var(--measure);">
      <li>Shipped responsive frontends with strong narrative pacing and measurable performance constraints.</li>
      <li>Produced reusable content primitives for editorial teams and creative direction reviews.</li>
      <li>Maintained close collaboration between motion, design, and engineering disciplines.</li>
    </ul>
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Disciplines</h2>
  </div>
  <div class="chip-list">
    <span class="chip chip-highlight">Design Engineering</span>
    <span class="chip chip-highlight">Editorial Systems</span>
    <span class="chip chip-highlight">Interactive Prototypes</span>
    <span class="chip chip-highlight">Front-end Architecture</span>
    <span class="chip chip-highlight">Motion Design</span>
    <span class="chip chip-highlight">Creative Direction</span>
    <span class="chip chip-highlight">3D & CGI</span>
    <span class="chip chip-highlight">Sound Design</span>
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Education</h2>
  </div>
  <div class="cv-entry stack stack-m">
    <span class="entry-date font-mono">B.S. Computer Science</span>
    <p class="hero-bio">Formally trained software engineer turned artist & self-taught designer. Over 8 years of experience crafting delight through impactful interfaces, experiences & artifacts.</p>
  </div>
</section>
