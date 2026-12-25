---
layout: "base.njk"
title: "Un-forum, March 2026"
series: "Un-forum"
description: "Hands-on workshops and discussions on AI and open technology for everyday people."
eventDate: 2026-03-21
endDate: 2026-03-23
location: "Melbourne and online"
preview_image: "https://electronworkshop.org/assets/images/banners/Unforum-2026-Banner-Preview-V100.webp"
permalink: "/un-forum/"
form:
  heading: "Subscribe to Un-forum Updates"
  description: "Want to follow along and get updates about the Un-forum? Enter your email below, and you will be notified of developments"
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
  <a href="/unforum-june-2026/" class="text-primary">
    <i class="bi bi-arrow-right-circle" aria-hidden="true"></i>
    Next Un-forum: 2026-June
  </a>
</p>
<p class="mb-1">
  <a href="/canberra-unforum-2025/" class="text-primary">
    <i class="bi bi-arrow-left-circle" aria-hidden="true"></i>
    Previous Un-forum: 2025-December
  </a>
</p>
<p class="mb-1">
  <i class="bi bi-calendar3" aria-hidden="true"></i> Saturday to Monday, 21st March to 23rd March 2026
</p>
<p class="mb-3">
  <i class="bi bi-broadcast-pin" aria-hidden="true"></i> Online and in person in different locations
</p>

<div class="row g-3 mb-4">
  <div class="col-12 col-md-6">
    <div class="card h-100 border-primary bg-light">
      <div class="card-header bg-primary text-white">
        <h2 class="h5 mb-0"><i class="bi bi-camera-video"></i> Online Session</h2>
      </div>
      <div class="card-body">
        <p class="card-text small mb-3">
          Join the online room to participate, share notes, and collaborate with everyone—whether you're attending in person or remotely.
        </p>
        <a href="https://evenue.electronworkshop.com.au/rooms/vpu-ci4-ut4-14k/join" 
           class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">
          <i class="bi bi-arrow-up-right"></i> Join Online Room
        </a>
      </div>
    </div>
  </div>
  <div class="col-12 col-md-6">
    <div class="card h-100 border-success bg-light">
      <div class="card-header bg-success text-white">
        <h2 class="h5 mb-0"><i class="bi bi-geo-alt"></i> In-Person Locations</h2>
      </div>
      <div class="card-body">
        <p class="fw-semibold mb-2">Melbourne</p>
        <ul class="small list-unstyled ps-3 mb-2">
          <li><strong>Day 2 (Sun):</strong> <a href="https://maps.app.goo.gl/dadYzXWrrFBAUWvHA" target="_blank" rel="noopener">Inspire9</a></li>
          <li><strong>Day 3 (Mon):</strong> <a href="https://maps.app.goo.gl/ZzBUh5LfmLaFwJQf6" target="_blank" rel="noopener">Start Space</a></li>
        </ul>
        <p class="fw-semibold mb-2">Canberra</p>
        <ul class="small list-unstyled ps-3">
          <li><strong>Day 1 (Sat):</strong> <a href="https://maps.app.goo.gl/YLBSBpQinZS3vLnf7" target="_blank" rel="noopener">Dissent</a></li>
        </ul>
      </div>
    </div>
  </div>
</div>

{% if not over %}
<div class="mt-3 mb-4">
    <a class="btn btn-outline-primary me-2 mb-2 mb-sm-0" href="/assets/events/unforum-2026.ics"
        download>
        <i class="bi bi-download"></i> Add to Calendar (download .ics)
    </a>
    <a class="btn btn-outline-primary mb-2 mb-sm-0"
         href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Un+Forum+2026&dates=20260320T220000Z/20260323T090000Z&details=Discussions+and+hands-on+workshops+on+AI+and+open+technology+for+the+everyday+people.%0A%0ASaturday+21st+March+to+Monday+23rd+March+2026%0A%0ADay+1+(Sat)%3A+Catch+ups+in+local+areas%0ADay+2+(Sun)%3A+Workshops+%E2%80%94+online+and+in+person+at+Inspire9%0ADay+3+(Mon)%3A+Unconference%0A%0AMore+info%3A+https%3A%2F%2Felectronworkshop.org%2Fposts%2Funforum%2F&location=Online+and+in+person+in+different+locations&ctz=Australia/Sydney" target="_blank" rel="noopener">
        <i class="bi bi-calendar2"></i> Add to Google Calendar
    </a>
</div>
{% endif %}

<div class="banner-container my-4 rounded">
    <img src="/assets/images/banners/Unforum-2026-Banner-Page-V101.svg" 
         alt="Un Forum 2026 Banner" 
         class="img-fluid">
</div>

<div class="row g-4 mb-4 mt-1">
  
  <div class="col-12 col-lg-4">
    <div class="card h-100 bg-light overflow-hidden">
      <div class="card-header bg-primary text-white">
        <h2 class="h5 mb-1">Day 1 &mdash; Catch ups</h2>
      </div>
      <div class="card-body p-0">
        <div class="p-3 border-bottom dashed-border bg-light">
          <div class="fw-bold text-primary mb-0">
            <p class="h5 mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i> Saturday 21st March 2026</p>
          </div>
        </div>
        <div class="p-3 border-bottom dashed-border bg-light">
          <p class="mb-0">Schedule catch ups in your local areas with friends or community. Discuss the themes of the Un Forum and plan attending an in person or online workshop or meeting together.</p>
        </div>
        <div class="p-3 bg-light">
          <h3 class="h6 fw-bold mb-2">Suggested venues</h3>
          <p class="fw-semibold mb-1"><i class="bi bi-geo-alt" aria-hidden="true"></i> Canberra</p>
          <ul class="mb-3 ps-3">
            <li><a href="https://maps.app.goo.gl/YLBSBpQinZS3vLnf7" target="_blank" rel="noopener">Dissent</a></li>
          </ul>
          <p class="fw-semibold mb-1"><i class="bi bi-geo-alt" aria-hidden="true"></i> Melbourne</p>
          <ul class="mb-0 ps-3">
            <li><a href="https://maps.app.goo.gl/Lcqwi45b693LQxtG9" target="_blank" rel="noopener">Vinnys</a></li>
            <li><a href="https://maps.app.goo.gl/mP9mTJk5ZnTHs3d59" target="_blank" rel="noopener">Ample</a></li>
            <li><a href="https://maps.app.goo.gl/ojHMgjsSswHxf5mZ8" target="_blank" rel="noopener">Levanter</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <div class="col-12 col-lg-4">
    <div class="card h-100 bg-light overflow-hidden">
      <div class="card-header bg-primary text-white">
        <h2 class="h5 mb-1">Day 2 &mdash; Workshops</h2>
      </div>
      <div class="p-3 border-bottom dashed-border bg-light">
        <div class="fw-bold text-primary mb-0">
          <p class="h5 mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i> Sunday 22nd March 2026</p>
        </div>
      </div>
      <div class="card-body p-0 bg-light">
        <div class="p-3 border-bottom dashed-border bg-light">
          <p class="mb-0">A full program of workshops and community learning, designed for both online and in-person participants.</p>
        </div>
        <div class="p-3 border-bottom dashed-border bg-light">
          <h3 class="h6 fw-bold mb-2">Program Schedule</h3>
          <div class="table-responsive">
            <table class="table table-borderless mb-0">
              <tbody>
                <tr>
                  <td class="fw-bold" style="width: 30%;">7:00am &ndash; 8:30am</td>
                  <td><span class="badge bg-secondary">Online</span> Kickoff circle - introduction to Electron Workshop initatives and the Tech Ecology groups and organisations</td>
                </tr>
                <tr>
                  <td class="fw-bold">10:00am &ndash; 11:30am</td>
                  <td><span class="badge bg-info text-dark">Hybrid</span> - Electron Workshop touch point and Mid-sprint Review</td>
                </tr>
                <tr>
                  <td class="fw-bold">1:00pm &ndash; 2:30pm</td>
                  <td><span class="badge bg-success">In person</span> - hands-on tech workshops on local AI + security</td>
                </tr>
                <tr>
                  <td class="fw-bold">6:00pm &ndash; 7:30pm</td>
                  <td><span class="badge bg-secondary">Online</span> introduction to Digital Freedoms Foundation and planning for the upcoming Document & Hardware Freedom Days</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="p-3 bg-light">
          <h3 class="h6 fw-bold mb-2">In-person locations</h3>
          <p class="fw-semibold mb-1"><i class="bi bi-geo-alt" aria-hidden="true"></i> Melbourne</p>
          <ul class="mb-0 ps-3">
            <li><a href="https://maps.app.goo.gl/dadYzXWrrFBAUWvHA" target="_blank" rel="noopener">Inspire9</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  
  <div class="col-12 col-lg-4">
    <div class="card h-100 bg-light overflow-hidden">
      <div class="card-header bg-primary text-white">
        <h2 class="h5 mb-1">Day 3 &mdash; Unconference</h2>
      </div>
      <div class="p-3 border-bottom dashed-border bg-light">
        <div class="fw-bold text-primary mb-0">
          <p class="h5 mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i> Monday 23rd March 2026</p>
        </div>
      </div>
      <div class="card-body p-0">
        <div class="p-3 border-bottom dashed-border bg-light">
          <p class="mb-0">An Unconference around the following themes and their intersection.</p>
        </div>
        <div class="p-3 border-bottom dashed-border bg-light">
          <h3 class="h6 fw-bold mb-2">Program Schedule</h3>
          <div class="table-responsive">
            <table class="table table-borderless mb-0">
              <tbody>
                <tr>
                  <td class="fw-bold" style="width: 30%;">11:00am &ndash; 4:00pm</td>
                  <td><strong>Unconference sessions</strong> - interactive topics, breakout discussions, theme clinics</td>
                </tr>
                <tr>
                  <td class="fw-bold">All day</td>
                  <td><span class="badge bg-secondary">Online</span> remote stream and participation channel</td>
                </tr>
                <tr>
                  <td class="fw-bold">All day</td>
                  <td><span class="badge bg-success">In person</span> Start Space - on-site hub for StartSpace members (and limited number of guests)</td>
                </tr>
                <tr>
                  <td class="fw-bold">6:00pm onwards</td>
                  <td><span class="badge bg-primary">In person</span> Melbourne CBD celebration meetup</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="p-3 bg-light">
          <h3 class="h6 fw-bold mb-2">In-person locations</h3>
          <p class="fw-semibold mb-1"><i class="bi bi-geo-alt" aria-hidden="true"></i> Melbourne</p>
          <ul class="mb-0 ps-3">
            <li><a href="https://maps.app.goo.gl/ZzBUh5LfmLaFwJQf6" target="_blank" rel="noopener">Start Space</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>

<p class="mb-4">This program evolves, subscribe to receive updates.</p>

{% include "partials/updatesForm.njk" %}
