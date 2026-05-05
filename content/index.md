---
title: Home
nav: false
layoutConfig:
  mode: editorial
  columns: 15
  gap: golden
---

{% from "macros.njk" import asciiDonut, button, card, badge, spacer, entryList with context %}

<div class="page-hero stack stack-gap container">
  <div class="split" style="align-items: center; --gap-x: var(--space-2xl);">
    <div class="stack stack-m">
      <div class="stack stack-xs">
        <h1>{{ profile.profile.name }}</h1>
        <p class="hero-tagline">
          {{ profile.profile.taglines[0].text }}
        </p>
      </div>
      <p class="hero-bio">
        {{ profile.profile.shortBio }}
      </p>
      <p class="hero-meta cluster cluster-s">
        <span>{{ profile.profile.location }}</span>
        {% if profile.profile.available %}
          {{ badge("Available for work", "primary") }}
        {% endif %}
        {% if settings.SHOW_WIP %}
          <span class="badge" style="border-style: dotted;">WIP Mode</span>
        {% endif %}
      </p>
    </div>
    <div class="donut-aside" style="flex-grow: 0; flex-basis: auto;">
      {{ asciiDonut() }}
    </div>
  </div>
</div>

<section class="page-section stack stack-gap container" id="works">
  <div class="section-header">
    <span class="section-marker">&#9670;</span>
    <h2 class="section-title">Works</h2>
    <span class="section-count">{{ works.works | excludeWip | length }}</span>
  </div>
  <is-land on:visible>
    <div id="svelte-works"></div>
  </is-land>
</section>

<script>
  window.__SUPERSET_DATA__ = {
    profile: {{ profile.profile | dump | safe }},
    works: {{ works.works | excludeWip | dump | safe }},
    skills: {{ skills.skills | dump | safe }},
    tools: {{ tools.tools | dump | safe }},
    social: {{ social.socialLinks | dump | safe }},
    settings: {{ settings | dump | safe }}
  };
</script>
