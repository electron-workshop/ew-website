---
layout: "base.njk"
title: "Canberra Un-forum, December 2025"
series: "Un-forum"
description: "Hands-on workshops and discussions on AI and open technology for everyday people."
eventDate: 2025-12-20
endDate: 2025-12-22
location: "Skill Studio, Canberra"
permalink: "/canberra-unforum-2025/"
preview_image: "https://electronworkshop.org/assets/images/banners/Canberra-Unforum-2025-Banner-Preview-V102.webp"

form:
  heading: "Subscribe to Canberra Un-forum Updates"
  description: "Want to follow along and get updates about the Canberra Un-forum? Enter your email below, and you will be notified of developments"
  formName: "canberraUnforumForm"
  formId: "canberraUnforumForm"
  emailId: "canberraUnforumEmail"
  buttonText: "Subscribe"
---

<style>
.dashed-border {
  border-bottom-style: dashed !important;
  
}
.banner-container {
    height: 200px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
}

.banner-container img {
    height: 200px;
    width: auto;
    max-width: none;
}
</style>

<h1 class="text-primary">{{title}}</h1>
{% set over = endDate | isOver %}
{% if over %}{% include "partials/eventOver.njk" %}{% endif %}

<p class="mb-1">
  <a href="/canberra-unforum-2026/" class="text-primary">
    <i class="bi bi-arrow-right-circle" aria-hidden="true"></i>
    Next Canberra Un-forum: 19–21 December 2026
  </a>
</p>

<p class="mb-1">
  <a href="https://maps.app.goo.gl/9dYW3Baa28Q1ZnFP8" class="text-primary" target="_blank">
    <i class="bi bi-geo-alt" aria-hidden="true"></i> 
    Skill Studio, Civic Center, Canberra
  </a>
</p>
<p class="mb-1">
  <i class="bi bi-calendar3" aria-hidden="true"></i> 20th to 22nd December 2025
</p>


{% if not over %}
<div class="mt-3">
    <a class="btn btn-outline-primary mb-3 mb-sm-0" href="/assets/events/cbr-unforum.ics"
        download>
        Add to Calendar (download .ics)
    </a>
    <a class="btn btn-outline-primary me-2  mb-3 mb-sm-0"
         href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Canberra+Un-forum&dates=20251220T020000Z/20251222T060000Z&details=Discussions+and+hands-on+workshops+on+AI+and+open+technology+for+the+everyday+people.%0A%0ASaturday+20th+December+to+Monday+22nd+December+2025%0A%0AMore+info%3A+https%3A%2F%2Felectronworkshop.org%2Fcanberra-unforum-2025%2F&location=Canberra+Tech+Hub%2C+Civic+Center%2C+Canberra&ctz=Australia/Sydney" target="_blank" rel="noopener">
        Add to Google Calendar
    </a>
</div>
{% endif %}


<div class="banner-container my-2 rounded">
    <img src="/assets/images/banners/Canberra-Unforum-2025-Banner-Page-V102.svg" 
         alt="Canberra Un-forum 2025 Banner" 
         class="img-fluid">
</div>

<div class="row g-4 mb-4 mt-1">
  
  <div class="col-12 col-lg-4">
    <div class="card h-100 bg-light overflow-hidden">
      <div class="card-header bg-primary text-white">
        <h2 class="h5 mb-1">Day 1: AI</h2>
      </div>
      <div class="card-body p-0">
        <div class="p-3 border-bottom dashed-border bg-light">
          <div class="fw-bold text-primary mb-0">
            <p class="h5 mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i> Saturday 20th Dec 2025</p>
          </div>
        </div>
        <div class="p-3 border-bottom dashed-border bg-light">
          <div class="fw-bold text-primary mb-2">
            <i class="bi bi-clock" aria-hidden="true"></i> 2pm to 4pm
          </div>
          <div class="fw-bold text-primary mb-2">
            <span class="badge text-bg-primary">Workshop</span>
            <span class="badge text-bg-secondary">Paid</span>
            <span class="badge text-bg-secondary">Hybrid<i class="bi bi-broadcast-pin ms-1"></i></span>  
          </div>
          <p class="mb-2">
            <strong>
              Workshop: Running Agentic AI Offline on your Linux Machine
            </strong>
          </p>
{% if not over %}
          <a href="https://luma.com/9ducj3ua" target="_blank" class="btn btn-sm btn-outline-secondary">
            <i class="bi bi-ticket-perforated" aria-hidden="true"></i> Get Ticket
          </a> 
{% endif %}
        </div>
        <div class="p-3 bg-light">
          <div class="fw-bold text-primary mb-2">
            <i class="bi bi-clock" aria-hidden="true"></i> 6pm to 8pm
          </div>
          <div class="fw-bold text-primary mb-2">
            <span class="badge text-bg-primary">Discussion</span>
            <span class="badge text-bg-secondary">Free</span>
          </div>
          
            <h3 class="h6 fw-bold">
                <i class="bi bi-cpu mx-1" aria-hidden="true"></i> 
                AI: Good, Bad & Ugly
            </h3>
            <p>
            Structured conversations exploring AI ethics, privacy, digital sovereignty, and the future of open technology. Moderated dialogue with opportunities for all voices to be heard.
          </p>
{% if not over %}
          <a href="https://luma.com/3tb5hr3u" target="_blank" class="btn btn-sm btn-secondary">
            <i class="bi bi-ticket-perforated" aria-hidden="true"></i> RSVP 
          </a>
{% endif %}
        </div>
      </div>
    </div>
  </div>
  <div class="col-12 col-lg-4">
    <div class="card h-100 bg-light overflow-hidden">
      <div class="card-header bg-primary text-white">
        <h2 class="h5 mb-1">Day 2: Linux</h2>
      </div>
        <div class="p-3 border-bottom dashed-border bg-light">
          <div class="fw-bold text-primary mb-0">
            <p class="h5 mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i> Sunday 21st Dec 2025</p>
          </div>
        </div>
      <div class="card-body p-0 bg-light">
        <div class="p-3 border-bottom dashed-border bg-light">
          <div class="fw-bold text-primary mb-2">
            <i class="bi bi-clock" aria-hidden="true"></i> 2pm to 4pm
          </div>
          <div class="fw-bold text-primary mb-2">
            <span class="badge text-bg-primary">Workshop</span>
            <span class="badge text-bg-secondary">Free</span>
            <span class="badge text-bg-secondary">Hybrid<i class="bi bi-broadcast-pin ms-1"></i></span>  
          </div>
          <p class="mb-2">
            <strong>
              Workshop: Create a Website You Fully Own
            </strong>
          </p>
{% if not over %}
          <a href="https://luma.com/aqac75re" target="_blank" class="btn btn-sm btn-outline-secondary">
            <i class="bi bi-ticket-perforated" aria-hidden="true"></i> RSVP 
          </a>
{% endif %}
        </div>
        <div class="p-3 bg-light">
          <div class="fw-bold text-primary mb-2">
            <i class="bi bi-clock" aria-hidden="true"></i> 6pm to 8pm
          </div>
          <div class="fw-bold text-primary mb-2">
            <span class="badge text-bg-primary">Discussion</span>
            <span class="badge text-bg-secondary">Free</span>
          </div>
          
            <h3 class="h6 fw-bold">
              <i class="bi bi-gear-wide-connected" aria-hidden="true"></i> 
              Digital Freedoms and Technology Commons
            </h3>
            <p>
            Let's talk about how we can use consumer-grade hardware and open source technologies and protocols to provide the tech needs for ourselves and our families, and have control over our data and privacy. Let's make technology work for us, not the other way around.
          </p>
{% if not over %}
          <a href="https://luma.com/bd03korb" target="_blank" class="btn btn-sm btn-secondary">
            <i class="bi bi-ticket-perforated" aria-hidden="true"></i> RSVP 
          </a>
{% endif %}
        </div>
      </div>
    </div>
  </div>
  
  <div class="col-12 col-lg-4">
    <div class="card h-100 bg-light overflow-hidden">
      <div class="card-header bg-primary text-white">
        <h2 class="h5 mb-1">Day 3: Open Day</h2>
      </div>
      <div class="p-3 border-bottom dashed-border bg-light">
        <div class="fw-bold text-primary mb-0">
          <p class="h5 mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i> Monday 22nd Dec 2025</p>
        </div>
      </div>
      <div class="card-body p-0">
        <div class="p-3 bg-light">
          <div class="fw-bold text-primary mb-2">
            <i class="bi bi-clock" aria-hidden="true"></i> 11am to 5pm
          </div>
          <div class="fw-bold text-primary mb-2">
            <span class="badge text-bg-secondary">Free</span> 
          </div>
          <h3 class="h6 fw-bold">
            <i class="bi bi-people" aria-hidden="true"></i> 
            Agenda
          </h3>
          <ul>
            <li>11am to 12:30pm: Unconference planning</li>
            <li>Lunch break at Dosa Hut</li>
            <li>2pm to 5pm: Unconference and Installfest</li>
          </ul>
          <h3 class="h6 fw-bold">
            <i class="bi bi-people" aria-hidden="true"></i> 
            Unconference
          </h3>
          <p class="mb-0">
            Participant-driven day featuring impromptu talks, breakout discussions, and collaborative sessions based on themes that emerged over the weekend. Propose a topic, lead a panel, or simply join conversations that interest you.
          </p>
          <br>
          <p class="mb-0">
            <strong>Linux Install Fest</strong>
            <br>
            Breathe new life into older hardware or experiment with different distributions. Bring your laptop and get hands-on help installing Linux.
          </p>
        </div>
{% if not over %}
        <div class="px-3 py-1 bg-light">
          <a href="/unconference-countdown" target="_blank" class="btn btn-sm btn-outline-primary">
            <i class="bi bi-clock" aria-hidden="true"></i> View Countdown!
          </a>
        </div>
{% endif %}
      </div>
    </div>
  </div>
</div>

{% include "partials/updatesForm.njk" %}
