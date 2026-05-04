---
permalink: false
title: Free Gifts
nav: false
---
permalink: false

{% from "macros.njk" import asciiDonut, button, card, badge, spacer, entryList with context %}

A collection of free resources, templates, and digital assets.

{% set giftWorks = works.works | filterByCategory("free-gifts") %}

<div class="section-header" style="margin-top: var(--space-xl);">
  <span class="section-marker">&#9670;</span>
  <h2 class="section-title">Free Resources</h2>
  <span class="section-count">{{ giftWorks.length }}</span>
</div>

{{ entryList(giftWorks) }}
