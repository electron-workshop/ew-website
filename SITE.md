# Electron Workshop: Site Reference

> A living document describing the structure, IA, and conventions of the EW website.
> Update this document whenever pages, data files, or significant structural patterns change.

---

## Overview

Electron Workshop is a Melbourne-based open tech community organisation. The website serves as the hub for three interlocking initiatives that form the "fabric" of the open tech commons:

| Initiative | Description |
|---|---|
| **Festivals & Gatherings** | Global awareness festivals (SFD, HFD, DFD, Linux Birthday…) set yearly themes. Chainferences and Un-forum create local and flagship gatherings around them. |
| **Electron Sprints** | Weekly open work sessions using self-hosted tools, helping community and open projects get done while people learn skills and build connections. |
| **Electron Network** | Community groups joining forces: shared capacity, collective intelligence, coordinated action for causes in the open innovation commons. |

### Core Philosophy

**EW is an intermediary and collective enabler: not a direct service provider.**

EW does not aim to directly serve ordinary attendees or end users of services. That happens through proper service providers and community organisers. EW's role is to facilitate organisations, initiatives, active people, and thinkers to join forces and pick up heavier weights together.

This should be reflected in all copy: the audience is community organisers, ecosystem thinkers, ecosystem enablers (policy makers, funders, sponsors), and open innovators. All participation pathways are framed for people who want to *make things happen*, not consume them.

### The Shape of the Year

The calendar is structured around two types of thematic anchors:

1. **Global Awareness Festivals**: internationally recognised days (Software Freedom Day, Hardware Freedom Day, Document Freedom Day, Linux Birthday, etc.) that set focus and themes. Each has its own page at `/awareness/[slug]/` listing community events worldwide.

2. **Themed Months**: community-chosen monthly focus areas (e.g. October = Robotics, December = DAOs) that shape sprints, gatherings, and network conversations for that period. Defined in `_data/thememonths.json`.

The two together form the "shape of the year": visible on the Calendar page as a 12-month grid.

### Sprint Contribution Pathways

There are two distinct ways to participate in Electron Sprints:

1. **Bring a project**: Bring an open project (hackathon idea, community group tool, hobby project ready to work on in the open). Work on it during sprints, mentor participants, make real progress. The project owner is the anchor.

2. **Contribute skills**: Bring time and skills to help existing open projects move forward. Work alongside project owners, learn from real use cases, no long-term commitment required.

Both pathways are equally valid and should be clearly communicated in all sprint-related copy.

**Target audience:** Community organisers, ecosystem thinkers, ecosystem enablers (policy makers, sponsors), and open innovators. Not passive visitors: active participants.

---

## How the site is built

A [SpaceClub](https://spaceclubwiki.talkingsites.org) site: Eleventy, with layouts and features from the `spaceclub` package, settings in `spaceclub.json`, and editing in SpaceDash at `/admin/`. This site's own look is `src/assets/css/workshop.css`; its filters are in `eleventy.config.cjs`.

## One file per thing

Everything that shows in more than one place is one markdown file. Change it there and every page follows.

| Folder | What | Address |
|---|---|---|
| `src/organisations/` | Members, providers, sponsors and partners, with a switch or choice for each role | `/organisations/<file>/` |
| `src/offerings/` | Solutions and services (`group`). `resource` and `support` each list organisations by file name | `/offering/<file>/` |
| `src/projects/` | Projects. `people` lists the organisations behind them | `/projects/<file>/` |
| `src/awareness/` | Awareness days. The next date is worked out from `week`, `weekday` and `month` | `/awareness/<file>/` |
| `src/chainferences/` | Chainferences | `/chainferences/<file>/` (auIGF keeps `/posts/igf/`) |
| `src/events/` | Un-forums and other events. `endDate` for several days, `awareness` to list it on a day's page | `/events/<file>/`, or its `permalink` |

Their fields are defined in `src/_data/contentTypes.json` (events: `src/admin/config.yml`).

**Links between them.** `resource` is who provides the thing itself, `support` is who helps people use it: they are often different. Naming Serversaurus in either puts it on the offering's card and page, and the offering on Serversaurus's page. Events do the same with `hosts`, and `inNetwork: true` puts an event under Latest in the network (the newest four show). The build warns about any organisation that has no file.

Still JSON in `src/_data/`: `sprints` (check-in rounds and venues), `thememonths`, `timeline` (our story), `pathways` (ways to get involved), `providerUpdates`, `redirects` and `navbar`.

## Pages and sections

The homepage (`src/pages/home.md`) is a list of sections from `src/_includes/partials/sections/`. The Network, Offerings, Projects, Sunday check-ins, Calendar, About, Connect and Chainference pages use the same sections and add detail. Each section takes `sectionTitle`, `sectionText` and `sectionLevel` ("1" for a page's title, "2" otherwise): always set all three, because they carry over to the next section.

On the homepage, plain and grey (`steel`) sections alternate. Each item in a section is a card; put `class="card-link"` on its main link to make the whole card clickable. A grey section gets toothed edges on its own; include `partials/roller.njk` first inside it for the small gear that rolls along the top.

**Patterns to reuse**, before styling anything new:

- `section-head`: a heading with one line of explanation. Say what the section is for
- `offering` cards (icon or logo, name, a line of text), `next` cards (dates), `story` cards (short text), `rows` (a list of events)
- `panel`: a grey box for things that belong together
- `callout`: the closing call to act, text on the left and one button on the right
- `steps`: numbered instructions
- `partials/comingUp.njk`: the next few dates. `partials/eventOver.njk`: the notice on a finished event; test with `{% if endDate | isOver %}`, and hide sign-up and add-to-calendar buttons the same way

Section headings inside a partial follow `sectionLevel` (see `sub` in `sections/network.njk`), so heading levels never skip. An entry's page highlights its menu item; the folders are listed at the top of `partials/navbar.njk`.

Partials used in markdown pages must not contain blank lines, or markdown breaks up their HTML.

## Move a page or add a redirect

Add `from`, `to` and `note` to `src/_data/redirects.json`. `from` must not be the address of a page that still exists. For an address that always means the current one (such as `/canberra-unforum/`), update `to` when the next is announced.

## Forms

`ContactForm`, `VolunteerForm`, `awareness-event-submission` and the update sign-ups are still Netlify Forms, passed to Telegram by `netlify/functions/form-notify.js`. They need a replacement before the site moves to Coolify.

## Conventions

- No em dashes, and no small labels above headings
- Write rust text and buttons in `--deep` or the link colour: `--rust` is too light for small text
- Images always have `alt` text, empty when the name is beside them
