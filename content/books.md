---
permalink: /books/
title: Books
nav: true
layoutConfig:
  mode: editorial
---

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Reading List</p>
    <h1>Books</h1>
  </div>
  <p class="hero-bio">The books that have shaped my thinking across design, computation, philosophy, and science.</p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Currently Reading</h2>
    <span class="section-count">{{ books.currentlyReading | length }}</span>
  </div>
  <div class="stack stack-m" style="max-width: var(--measure-wide);">
    {% for book in books.currentlyReading %}
    <div class="entry" style="grid-template-columns: 1fr; gap: var(--space-xs);">
      <span class="entry-title">{{ book.title }}</span>
      <div class="cluster cluster-xs">
        <span class="text-muted font-mono" style="font-size: var(--text-xs);">{{ book.author }}</span>
        <span class="entry-meta">{{ book.category }}</span>
      </div>
    </div>
    {% endfor %}
  </div>
</section>

{% set sections = [["Design", "design"], ["Computation", "computation"], ["Philosophy", "philosophy"], ["Science", "science"]] %}
{% for section in sections %}
<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">{{ section[0] }}</h2>
    <span class="section-count">{{ books[section[1]] | length }}</span>
  </div>
  <div class="stack stack-m" style="max-width: var(--measure-wide);">
    {% for book in books[section[1]] %}
    <div class="entry" style="grid-template-columns: 1fr; gap: var(--space-xs);">
      <span class="entry-title">{{ book.title }}</span>
      <div class="cluster cluster-xs">
        <span class="text-muted font-mono" style="font-size: var(--text-xs);">{{ book.author }}</span>
      </div>
    </div>
    {% endfor %}
  </div>
</section>
{% endfor %}

<section class="page-section stack stack-gap container">
  <div class="card" style="border: 1px dashed var(--border); padding: var(--space-l); text-align: center;">
    <p class="text-muted font-mono" style="font-size: var(--text-xs);">
      This list evolves. Last updated: May 2026
    </p>
  </div>
</section>
