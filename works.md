---
layout: page.njk
title: Works
nav: true
navOrder: 1
---

A chronological index of projects. See the [homepage](/) for the full presentation.

<ul class="entry-list" style="margin-top:var(--space-l);">
{% for entry in works.works %}
  <li class="entry">
    <span class="entry-date">
      {%- if entry.month -%}
        {{ entry.year }}.{{ entry.month | padStart(2, '0') }}
      {%- else -%}
        {{ entry.year }}
      {%- endif -%}
    </span>
    <span class="entry-title">{{ entry.title }}</span>
    {% if entry.category %}<span class="entry-meta">{{ entry.category }}</span>{% endif %}
  </li>
{% endfor %}
</ul>
