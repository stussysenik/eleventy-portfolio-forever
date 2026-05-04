---
permalink: /likes/
title: Likes
nav: true
layoutConfig:
  mode: editorial
---

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Interests & Influences</p>
    <h1>Likes</h1>
  </div>
  <p class="hero-bio">The people, tools, publications, and ideas that shape my thinking and creative practice.</p>
</div>

{% for category in likes %}
<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">{{ category.title }}</h2>
    <span class="section-count">{{ category.items | length }}</span>
  </div>
  <div class="chip-list">
    {% for item in category.items %}
      <span class="chip chip-highlight">{{ item }}</span>
    {% endfor %}
  </div>
</section>
{% endfor %}
