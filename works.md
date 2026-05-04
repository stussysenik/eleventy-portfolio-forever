---
permalink: false
title: Works
nav: false
---
permalink: false

{% from "macros.njk" import asciiDonut, button, card, badge, spacer, entryList with context %}

A chronological index of projects. See the [homepage](/) for the full presentation.

<div class="section-header">
  <span class="section-marker">&#9670;</span>
  <h2 class="section-title">Archive</h2>
  <span class="section-count">{{ works.works.length }}</span>
</div>

<div id="svelte-works"></div>

<script>
  window.__WORKS_DATA__ = {{ works.works | dump | safe }};
</script>

