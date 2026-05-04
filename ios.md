---
permalink: false
title: iOS
nav: false
---
permalink: false

{% from "macros.njk" import asciiDonut, button, card, badge, spacer, entryList with context %}

A collection of iOS and mobile-focused work.

{% set iosWorks = works.works | filterByCategory("ios") %}

<div class="section-header" style="margin-top: var(--space-xl);">
  <span class="section-marker">&#9670;</span>
  <h2 class="section-title">Mobile Projects</h2>
  <span class="section-count">{{ iosWorks.length }}</span>
</div>

{{ entryList(iosWorks) }}
