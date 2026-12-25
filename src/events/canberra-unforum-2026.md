---
layout: "base.njk"
title: "Canberra Un-forum, December 2026"
series: "Un-forum"
description: "Workshops, conversations and an unconference over three days."
eventDate: 2026-12-19
endDate: 2026-12-21
location: "Assembly, Braddon and online"
permalink: "/canberra-unforum-2026/"

form:
  heading: "Subscribe to Canberra Un-forum Updates"
  description: "Enter your email to hear about the program and future Un-forums."
  formName: "canberraUnforum2026Form"
  formId: "canberraUnforum2026Form"
  emailId: "canberraUnforum2026Email"
  buttonText: "Subscribe"
---

<h1 class="text-primary">{{title}}</h1>
{% set over = endDate | isOver %}
{% if over %}{% include "partials/eventOver.njk" %}{% endif %}

<p class="mb-1">
  <i class="bi bi-calendar3" aria-hidden="true"></i> Saturday 19 to Monday 21 December 2026
</p>
<p class="mb-1">
  <a href="https://maps.app.goo.gl/nRA3PwAErQpoZgbt5" class="text-primary" target="_blank" rel="noopener">
    <i class="bi bi-geo-alt" aria-hidden="true"></i>
    Assembly, 11 Lonsdale St, Braddon ACT
  </a>
  &middot; and online
</p>
<p class="mb-1">
  <a href="/canberra-unforum-2025/" class="text-primary">
    <i class="bi bi-arrow-left-circle" aria-hidden="true"></i>
    Last year: Canberra Un-forum, December 2025
  </a>
</p>

{% if not over %}
<div class="mt-3">
  <a class="btn btn-outline-primary mb-3 mb-sm-0" href="/assets/events/canberra-unforum-2026.ics" download>
    Add to Calendar (download .ics)
  </a>
  <a class="btn btn-outline-primary me-2 mb-3 mb-sm-0"
     href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Canberra+Un-forum+%E2%80%94+December+2026&dates=20261219T030000Z/20261221T060000Z&details=Discussions+and+hands-on+workshops+on+AI+and+open+technology+for+everyday+people.%0A%0ASaturday+19+to+Monday+21+December+2026.+Assembly%2C+11+Lonsdale+St%2C+Braddon+ACT.%0A%0AMore+info%3A+https%3A%2F%2Felectronworkshop.org%2Fcanberra-unforum-2026%2F&location=Assembly%2C+11+Lonsdale+St%2C+Braddon+ACT+2612&ctz=Australia/Sydney" target="_blank" rel="noopener">
    Add to Google Calendar
  </a>
</div>
{% endif %}

<div class="card bg-light mt-4 mb-4">
  <div class="card-body">
    <h2 class="h5 fw-bold text-primary">What to expect</h2>
    <p>
      The Un-forum runs on <a href="/calendar/" class="text-primary"><i class="bi bi-calendar3 me-1" aria-hidden="true"></i>the third weekend of every quarter</a>,
      and December opens the Un-forum year.
      <a href="/canberra-unforum-2025/" class="text-primary">Like last year</a>, expect three days: workshops and conversations over the weekend, and a
      participant-driven unconference on the Monday, at Assembly in Braddon and online.
    </p>
    <p class="mb-0">
      The program will be announced here. Want to run a session, host a table or help
      the weekend happen? Subscribe below and say so.
    </p>
  </div>
</div>

{% include "partials/updatesForm.njk" %}
