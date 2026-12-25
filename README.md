# Electron Workshop Website

A static website for Electron Workshop, built with [SpaceClub](https://spaceclubwiki.talkingsites.org) (Eleventy). This site showcases initiatives, offerings, and community events.

## Sunday Check-in (Sprints) — rounds

The `/sprints/` page hosts the weekly Sunday Check-in, which runs in six-month rounds:

- **Round 1 (completed)** — first Sunday of January to last Sunday of June 2026 (2026-01-04 → 2026-06-28, 26 weeks). Focus: giving people working on a project space to demo it, share a progress report, and find collaborators.
- **Round 2 (current)** — from the first Sunday of July 2026 (2026-07-05). Focus: open source and/or community projects.

Site copy about the check-in (the sprints page and homepage) should reflect the current round's focus. Schedule data lives in `src/_data/sprints.json`; derived dates in `src/_data/sprintHelpers.js`.

## Prerequisites

- Node.js (version 18 or higher)
- npm (comes with Node.js)

## Local Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/ew-website.git
   cd ew-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   ./serve.sh
   ```
   This will start Eleventy in serve mode with live reload. The site will be available at `http://localhost:8080`.

4. Build the site for production:
   ```bash
   npm run build
   # or
   ./build.sh
   ```
   This generates the static files in the `_site` directory.

## Building and Deploying

- **Local Build**: Run `npm run build` to generate the site.
- **Netlify Deployment**: The site is configured for Netlify with the following settings:
  - Build command: `npx @11ty/eleventy && npx pagefind --site _site`
  - Publish directory: `_site`
- Pagefind is used for search functionality and is built automatically during the Netlify deploy process.

## Changing content

See [SITE.md](SITE.md): each organisation, offering, awareness day, chainference and event is one markdown file, shown wherever it is needed.
