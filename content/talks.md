---
permalink: /talks/
title: Talks
nav: true
layoutConfig:
  mode: editorial
---
{% from "macros.njk" import badge with context %}

<div class="page-hero stack stack-gap container">
  <div class="stack stack-xs">
    <p class="hero-tagline">Speaking & Appearances</p>
    <h1>Talks</h1>
  </div>
  <p class="hero-bio">Public speaking, interviews, and media appearances.</p>
</div>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Talks</h2>
    <span class="section-count">{{ talks.talks | length }}</span>
  </div>

  {% if talks.talks and talks.talks.length > 0 %}
  <ul class="entry-list">
    {% for entry in talks.talks %}
    <li class="entry">
      <span class="entry-date">
        {{ entry.year }}{% if entry.month %}.{{ entry.month | padStart(2, '0') }}{% endif %}
      </span>
      <span class="entry-title">{{ entry.title }}</span>
      {% if entry.links %}
        <span class="entry-links">
          {% for link in entry.links %}
            <a href="{{ link.url }}">{{ link.label }}</a>
          {% endfor %}
        </span>
      {% endif %}
    </li>
    {% endfor %}
  </ul>
  {% else %}
  <div class="card">
    <p class="card-description text-muted">More talks coming soon. Interested in having me speak? <a href="mailto:{{ profile.profile.email }}">Get in touch</a>.</p>
  </div>
  {% endif %}
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Interviews</h2>
    <span class="section-count">{{ talks.interviews | length }}</span>
  </div>

  {% if talks.interviews and talks.interviews.length > 0 %}
  <ul class="entry-list">
    {% for entry in talks.interviews %}
    <li class="entry">
      <span class="entry-date">
        {{ entry.year }}{% if entry.month %}.{{ entry.month | padStart(2, '0') }}{% endif %}
      </span>
      <span class="entry-title">{{ entry.title }}</span>
      {% if entry.links %}
        <span class="entry-links">
          {% for link in entry.links %}
            <a href="{{ link.url }}">{{ link.label }}</a>
          {% endfor %}
        </span>
      {% endif %}
    </li>
    {% endfor %}
  </ul>
  {% else %}
  <div class="card">
    <p class="card-description text-muted">More interviews coming soon.</p>
  </div>
  {% endif %}
</section>

<section class="page-section stack stack-gap container">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Topics I Speak On</h2>
  </div>
  <div class="chip-list">
    <span class="chip chip-highlight">Design Engineering</span>
    <span class="chip chip-highlight">Creative Coding</span>
    <span class="chip chip-highlight">WebGPU & WASM</span>
    <span class="chip chip-highlight">Editorial Systems</span>
    <span class="chip chip-highlight">Typography on the Web</span>
    <span class="chip chip-highlight">AR/XR Interfaces</span>
    <span class="chip chip-highlight">Constraint-Based Layout</span>
    <span class="chip chip-highlight">Digital Minimalism</span>
  </div>
</section>
