---
title: "About"
description: "The history and future of Electron Workshop."
---

<h1 class="visually-hidden">About Electron Workshop</h1>
<div class="about-page">
<div class="main-timeline">
{% for card in timeline %}
<div class="timeline">
<div class="timeline-icon"><i class="bi {{ card.icon }}" aria-hidden="true"></i></div>
<div class="timeline-content">
<h2 class="title">{{ card.title }}</h2>
<p class="description">{{ card.text | nl2br | safe }}</p>
</div>
</div>
{% endfor %}
</div>
<div class="mt-5 pt-4 border-top">
<h2 class="h4 mb-3">Our initiatives</h2>
<p class="text-secondary mb-4">Ongoing programs run by and for the Electron Workshop community.</p>
<h3 class="h6 mb-1"><a href="/sprints/">Sunday check-ins</a></h3>
<p class="mb-4">A weekly check-in where community members make progress on open source and community projects together. Runs online and in person, with a shared kanban board and knowledge base.</p>
<h3 class="h6 mb-1"><a href="/network/">Electron Network</a></h3>
<p class="mb-4">A peer network connecting community groups, non-profits and individuals working in open source and the innovation commons. The network shares knowledge, capacity and support across organisations.</p>
<p>Interested in joining? Email <a href="mailto:network@electronworkshop.com.au">network@electronworkshop.com.au</a>.</p>
</div>
</div>
