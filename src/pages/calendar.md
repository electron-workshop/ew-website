---
title: "Calendar"
description: "Awareness days, themed months, Un-forums and check-ins across the year."
sections: true
---

<section class="hero">
<div class="container hero-grid">
<div class="hero-text"><h1>The open tech year</h1><p class="lead">Awareness days set the themes, Un-forums land every quarter, and check-ins run every Sunday.</p>
<div class="actions"><a class="btn btn-primary" href="#events">Community calendar</a><a class="btn btn-outline-secondary" href="#print">Print the 2027 calendar</a></div></div>
{% include "partials/gear.njk" %}
</div>
<div class="container">
{% include "partials/comingUp.njk" %}
<p class="more"><a href="/events/">All events, past and upcoming</a></p>
</div>
</section>
<section class="band steel">
{% include "partials/roller.njk" %}
<div class="container">
<h2>Month by month</h2>
<ol class="months">
{% for m in collections.awareness | yearGear(thememonths) %}
<li id="{{ m.month | lower }}"{% if m.items.length %} class="has-items"{% endif %}><h3>{{ m.month }}</h3>{% for i in m.items %}<a href="{{ i.url }}">{{ i.title }}</a>{% endfor %}</li>
{% endfor %}
</ol>
</div>
</section>
{% set sectionTitle = "Days we celebrate" %}
{% set sectionText = "Global awareness days set the themes for our year. Each has a page for community events, including yours." %}
{% set sectionLevel = "2" %}
{% include "partials/sections/awareness.njk" %}
<section class="band flush" id="themes">
<div class="container"><div class="section-head"><h2>Themed months</h2></div>
<div class="story">{% for t in thememonths %}<div><h3>{{ t.month }}: {{ t.theme }}</h3><p>{{ t.description }}</p></div>{% endfor %}</div>
</div>
</section>
<section class="band steel" id="events">
{% include "partials/roller.njk" %}
<div class="container">
<div class="section-head"><h2>Community calendar</h2><p>Follow it in your own calendar app, or <a href="mailto:team@electronworkshop.com.au?subject=Calendar event submission">email us to add your event</a>.</p>
<div class="actions"><a class="btn btn-primary" href="https://calendar.google.com/calendar/u/0?cid=9kqed7qc2s5kb19ekiptl8vn08%40group.calendar.google.com">Open in Google Calendar</a><a class="btn btn-outline-secondary" href="https://calendar.google.com/calendar/ical/9kqed7qc2s5kb19ekiptl8vn08%40group.calendar.google.com/public/basic.ics">Subscribe (.ics)</a></div></div>
<iframe class="gcal" src="https://calendar.google.com/calendar/embed?src=9kqed7qc2s5kb19ekiptl8vn08%40group.calendar.google.com&ctz=Australia%2FMelbourne&showTitle=0&showPrint=0&showTabs=0&showCalendars=0&mode=MONTH" title="Electron Workshop community calendar" loading="lazy"></iframe>
</div>
</section>
<section class="band" id="print">
<div class="container">
<div class="section-head"><h2>Print the 2027 calendar</h2><p>A wall calendar with big date boxes, and stickers for the days your group meets.</p></div>
<div class="prints">
<div class="panel">
<h3>The calendar</h3>
<p>7 sheets of A4, printed on both sides.</p>
<div class="actions"><a href="/assets/downloads/electron-workshop-calendar-2027.pdf" download class="btn btn-primary"><i class="bi bi-download me-1" aria-hidden="true"></i>Download the calendar (PDF)</a><a href="/assets/downloads/electron-workshop-calendar-2027.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-outline-secondary">Open in new tab</a></div>
<ol class="steps">
<li><strong>Print</strong> all 14 pages on A4 at 100% (actual size), on both sides, flipping on the <strong>long edge</strong>. Every second page looks upside down on screen. That is correct.</li>
<li><strong>Stack</strong> the sheets in the order they printed, with the 2027 cover facing you on top.</li>
<li><strong>Check</strong> the order before you staple: fold up the bottom halves one at a time. The months should run from January to December.</li>
<li><strong>Staple</strong> through the whole stack on the two dotted lines. They sit just above halfway, so the pages have room to fold up. A long-arm stapler is easiest.</li>
<li><strong>Hang</strong> it by the top half and fold up one page each month.</li>
<li><strong>Stick</strong> your group's stickers on the days you meet. Stickers up to 21 x 17 mm fit every month.</li>
</ol>
</div>
<div class="panel">
<h3>The stickers</h3>
<p>Two sheets of community group stickers, 144 on each, for A4 address labels with 24 to a sheet (64 x 33.8 mm).</p>
<div class="actions"><a href="/assets/downloads/electron-workshop-stickers-2027.pdf" download class="btn btn-primary"><i class="bi bi-download me-1" aria-hidden="true"></i>Download the stickers (PDF)</a><a href="/assets/downloads/electron-workshop-stickers-2027.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-outline-secondary">Open in new tab</a></div>
<ol class="steps">
<li><strong>Test</strong> on plain A4 first, in colour, one side, at 100% (actual size). Hold it against a label sheet to check that the logos sit inside the labels.</li>
<li><strong>Print</strong> on the label sheets.</li>
<li><strong>Cut</strong> along the small marks around the edge with a guillotine. Each label makes 6 stickers.</li>
</ol>
</div>
</div>
</div>
</section>
