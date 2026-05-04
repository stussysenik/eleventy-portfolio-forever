---
permalink: /gallery/
title: Gallery
nav: true
layoutConfig:
  mode: editorial
---

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Visual Archive</p>
    <h1>Gallery</h1>
  </div>
  <p class="hero-bio">Visual fragments, experiments, and documentation from across my creative practice.</p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Selected Works</h2>
    <span class="section-count">{{ gallery.items | length }}</span>
  </div>

  {% if gallery.items and gallery.items.length > 0 %}
  <div class="block--gallery">
    {% for item in gallery.items %}
    <figure>
      <img src="{{ item.thumbnail }}" alt="{{ item.title }}" loading="lazy">
      <figcaption>
        <span>{{ item.title }}</span>
        <span class="font-mono text-muted" style="font-size: 10px; display: block;">{{ item.year }}</span>
      </figcaption>
    </figure>
    {% endfor %}
  </div>
  {% else %}
  <div class="card">
    <p class="card-description text-muted">Gallery items loading. Media infrastructure coming soon with Cloudinary CDN integration.</p>
  </div>
  {% endif %}
</section>
