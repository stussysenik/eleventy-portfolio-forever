---
title: Works
nav: true
---

{% from "macros.njk" import asciiDonut, button, card, badge, spacer, entryList with context %}

A chronological index of projects. See the [homepage](/) for the full presentation.

<div class="section-header">
  <span class="section-marker">&#9670;</span>
  <h2 class="section-title">Archive</h2>
  <span class="section-count">{{ works.works.length }}</span>
</div>

{{ entryList(works.works) }}

