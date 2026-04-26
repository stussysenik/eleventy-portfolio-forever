---
layout: page.njk
title: About
nav: true
navOrder: 2
---

{{ profile.profile.longBio }}

## Location

Based in **{{ profile.profile.location }}**.

## Availability

{% if profile.profile.available %}
Currently **available for work** and collaborations.
{% else %}
Not currently taking on new projects.
{% endif %}

Get in touch: [{{ profile.profile.email }}](mailto:{{ profile.profile.email }})
