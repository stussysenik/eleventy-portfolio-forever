---
permalink: /recommendations/
title: Recommendations
nav: true
layoutConfig:
  mode: editorial
---

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Curated by Stüssy Senik</p>
    <h1>Recommendations</h1>
  </div>
  <p class="hero-bio">Films, music, and tools that I return to. Things worth your attention.</p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Films</h2>
    <span class="section-count">{{ recommendations.films | length }}</span>
  </div>
  <div class="stack stack-m" style="max-width: var(--measure-wide);">
    {% for film in recommendations.films %}
    <div class="entry" style="grid-template-columns: 1fr; gap: var(--space-xs);">
      <span class="entry-title">{{ film.title }}</span>
      <div class="cluster cluster-xs">
        <span class="text-muted font-mono" style="font-size: var(--text-xs);">{{ film.director }} · {{ film.year }}</span>
      </div>
      <p class="card-description">{{ film.note }}</p>
    </div>
    {% endfor %}
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Music</h2>
    <span class="section-count">{{ recommendations.music | length }}</span>
  </div>
  <div class="stack stack-m" style="max-width: var(--measure-wide);">
    {% for item in recommendations.music %}
    <div class="entry" style="grid-template-columns: 1fr; gap: var(--space-xs);">
      <span class="entry-title">{{ item.artist }}</span>
      <div class="cluster cluster-xs">
        <span class="text-muted font-mono" style="font-size: var(--text-xs);">{{ item.genre }}</span>
      </div>
      <p class="card-description">{{ item.note }}</p>
    </div>
    {% endfor %}
  </div>
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Tools</h2>
    <span class="section-count">{{ recommendations.tools | length }}</span>
  </div>
  <div class="stack stack-m" style="max-width: var(--measure-wide);">
    {% for tool in recommendations.tools %}
    <div class="entry" style="grid-template-columns: 1fr; gap: var(--space-xs);">
      <span class="entry-title">{{ tool.name }}</span>
      <div class="cluster cluster-xs">
        <span class="text-muted font-mono" style="font-size: var(--text-xs);">{{ tool.category }}</span>
      </div>
      <p class="card-description">{{ tool.note }}</p>
    </div>
    {% endfor %}
  </div>
</section>
