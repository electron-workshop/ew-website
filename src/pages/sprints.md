---
title: "Sunday check-ins"
description: "Weekly Sunday check-ins for open source and community projects, online and in person."
sections: true
---

{% set sectionTitle = "Every Sunday, we check in" %}
{% set sectionText = "A standing open session for open source and community projects. Come to demo, make progress, or find something worth helping with." %}
{% set sectionLevel = "1" %}
{% include "partials/sections/checkins.njk" %}

<section class="band">
<div class="container">
<div class="section-head"><h2>The next few Sundays</h2><p>If something is planned for the afternoon, it shows here.</p></div>
<ol class="next">
{% for c in sprintHelpers.laterCheckins %}<li>{% if c.activity %}<a class="card-link" href="{{ c.activity.url }}">{{ c.activity.title }}</a>{% else %}<strong>Sunday check-in</strong>{% endif %}<span>{{ c.date | dateRange }}</span><small>10 am, online and at Inspire9</small></li>{% endfor %}
<li><strong>Every Sunday after that</strong><span>Same time, same places</span></li>
</ol>
</div>
</section>
<section class="band steel" id="tools">
{% include "partials/roller.njk" %}
<div class="container">
<div class="section-head"><h2>Tools we work with</h2><p>Where the work between Sundays lives, and who to ask for access.</p></div>
<ul class="offerings">
<li class="offering"><div class="offering-top"><span class="offering-mark"><i class="bi bi-kanban" aria-hidden="true"></i></span><h3><a class="card-link" href="https://tasks.xdeca.com">Kanban board</a></h3></div><p>Track project tasks and progress.</p></li>
<li class="offering"><div class="offering-top"><span class="offering-mark"><i class="bi bi-journal-text" aria-hidden="true"></i></span><h3><a class="card-link" href="https://kb.xdeca.com">Knowledge base</a></h3></div><p>Documentation and shared knowledge.</p></li>
<li class="offering"><div class="offering-top"><span class="offering-mark"><i class="bi bi-envelope" aria-hidden="true"></i></span><h3><a class="card-link" href="mailto:sprints@electronworkshop.com.au">Questions and access</a></h3></div><p>Email sprints@electronworkshop.com.au.</p></li>
</ul>
</div>
</section>
<section class="band" id="rounds">
<div class="container">
<div class="section-head"><h2>Rounds so far</h2><p>Check-ins run in rounds, each with its own focus.</p></div>
<div class="story">
{% if sprintHelpers.currentRound %}<div><h3>{{ sprintHelpers.currentRound.title }}, on now</h3><p>{{ sprintHelpers.currentRound.focus }}</p></div>{% endif %}
{% for r in sprintHelpers.pastRounds %}<div><h3>{{ r.title }}, {{ r.period }}</h3><p>{{ r.focus }}</p></div>{% endfor %}
</div>
{% if sprintHelpers.past.length %}
<details class="form-panel history"><summary>Earlier sprints</summary>
<ul>{% for s in sprintHelpers.past %}<li><strong>{{ s.title }}</strong>: {{ s.description }}</li>{% endfor %}</ul>
</details>
{% endif %}
</div>
</section>
