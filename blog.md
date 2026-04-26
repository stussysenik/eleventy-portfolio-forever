---
layout: page.njk
title: Blog
nav: true
navOrder: 3
---

Writing about creative technology, design engineering, and the craft of building things.

<ul class="entry-list" style="margin-top:var(--space-l);">
{% for post in collections.posts | reverse %}
  <li class="entry">
    <span class="entry-date">{{ post.date | formatDate }}</span>
    <span class="entry-title"><a href="{{ post.url }}">{{ post.data.title }}</a></span>
    <span class="entry-meta">{% if post.data.draft %}draft{% else %}post{% endif %}</span>
  </li>
{% endfor %}
</ul>
