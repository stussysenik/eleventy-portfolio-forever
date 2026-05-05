---
permalink: /works/
title: Works
nav: true
layoutConfig:
  mode: editorial
---
{% from "macros.njk" import badge, spacer with context %}

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Selected Projects</p>
    <h1>Works</h1>
  </div>
  <p class="hero-bio">Tools, experiments, and interfaces built at the intersection of design, engineering, and creative production.</p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Live-Embedded Works</h2>
    <span class="section-count">{{ works.works | excludeWip | length }}</span>
  </div>
  <is-land on:visible>
    <div id="svelte-works-ledger"></div>
  </is-land>
</section>
