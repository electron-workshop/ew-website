const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TIMEZONE = require("./src/_data/site.json").timezone;

const iso = (d) => new Date(d).toISOString().slice(0, 10);
// today in Australia, whatever clock the build machine keeps
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE }).format(new Date());
const show = (d, options) => new Date(d).toLocaleDateString("en-AU", { timeZone: "UTC", ...options });

// When an awareness day next falls, from its "third Saturday of September" fields
function nextAwareness({ month, week, weekday } = {}) {
  const m = MONTHS.indexOf(month);
  const target = DAYS.indexOf(weekday);
  if (m < 0 || target < 0 || !week) return null;
  const inYear = (y) => {
    const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
    return iso(Date.UTC(y, m, 1 + ((target - first + 7) % 7) + (week - 1) * 7));
  };
  const year = Number(today().slice(0, 4));
  return inYear(year) >= today() ? inYear(year) : inYear(year + 1);
}

// "19 to 21 December 2026", or "30 April to 2 May 2027", or one full date
function dateRange(start, end) {
  if (!start) return "";
  const full = { day: "numeric", month: "long", year: "numeric" };
  if (!end || iso(start) === iso(end)) return show(start, full);
  const sameMonth = iso(start).slice(0, 7) === iso(end).slice(0, 7);
  return `${show(start, sameMonth ? { day: "numeric" } : { day: "numeric", month: "long" })} to ${show(end, full)}`;
}

const lastDay = (event) => iso(event.data.endDate || event.data.eventDate);
const byOrder = (list) => [...(list || [])].sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999) || a.data.title.localeCompare(b.data.title));

// One gear segment per month: a slice of the ring with a tooth on its outer edge
function gearSegment(i) {
  const at = (radius, degrees) => {
    const a = ((degrees - 90) * Math.PI) / 180;
    return `${(radius * Math.cos(a)).toFixed(1)} ${(radius * Math.sin(a)).toFixed(1)}`;
  };
  const mid = i * 30;
  const [inner, rim, tip] = [84, 168, 200];
  return {
    path: `M${at(inner, mid - 13.8)}L${at(rim, mid - 14.4)}A${rim} ${rim} 0 0 1 ${at(rim, mid - 9)}L${at(tip, mid - 6)}A${tip} ${tip} 0 0 1 ${at(tip, mid + 6)}L${at(rim, mid + 9)}A${rim} ${rim} 0 0 1 ${at(rim, mid + 14.4)}L${at(inner, mid + 13.8)}A${inner} ${inner} 0 0 0 ${at(inner, mid - 13.8)}Z`,
    label: at(134, mid).split(" "),
  };
}

// A gear's outline, centred on 0 0. `size` is how big a tooth is: the radius is size * teeth / 2
function gearOutline(teeth, size) {
  const r = (size * teeth) / 2;
  const at = (radius, deg) => `${(radius * Math.cos((deg * Math.PI) / 180)).toFixed(2)} ${(radius * Math.sin((deg * Math.PI) / 180)).toFixed(2)}`;
  const step = 360 / teeth;
  return "M" + Array.from({ length: teeth }, (_, i) => [[r - size * 1.1, -0.33], [r + size * 0.85, -0.15], [r + size * 0.85, 0.15], [r - size * 1.1, 0.33]].map(([rad, share]) => at(rad, (i + share) * step)).join("L")).join("L") + "Z";
}

// The footer's gear train. Each gear touches the one before it, so their teeth mesh, and each
// turns against its neighbour in proportion to its teeth (workshop.js turns them on scroll).
function gearTrain() {
  const size = 4.5;
  const run = [[22, "spokes"], [14, "holes"], [28, "atom"], [16, "spokes"], [24, "holes"], [12, "spokes"], [30, "spokes"], [18, "holes"], [26, "atom"], [14, "spokes"]];
  const plan = [...run, ...run, ...run, ...run]; // enough for a very wide screen
  const height = (teeth) => 90 - (teeth - 12) * 0.9; // bigger gears sit higher
  const gears = [];
  plan.forEach(([teeth, hub], i) => {
    const r = (size * teeth) / 2;
    const y = height(teeth);
    const last = gears[i - 1];
    if (!last) return gears.push({ teeth, hub, r, x: -20, y, ratio: 1, start: 0, path: gearOutline(teeth, size) });
    const apart = last.r + r;
    const x = last.x + Math.sqrt(apart ** 2 - (y - last.y) ** 2);
    const towards = (Math.atan2(y - last.y, x - last.x) * 180) / Math.PI;
    // where the last gear has a tooth, this one needs a gap
    const start = towards + 180 + 180 / teeth - ((last.start - towards) * last.teeth) / teeth;
    gears.push({ teeth, hub, r, x: Number(x.toFixed(2)), y, ratio: Number(((-last.ratio * last.teeth) / teeth).toFixed(5)), start: Number((start % 360).toFixed(3)), path: gearOutline(teeth, size) });
  });
  const end = gears[gears.length - 1];
  return { gears, width: Math.round(end.x), height: 140, ground: 76 };
}

module.exports = (eleventyConfig) => {
  const config = require("spaceclub")(eleventyConfig);

  // Pages are markdown: without this, the lines holding only {% tags %} would leave blank
  // lines inside the sections' HTML, and markdown would end the block there
  eleventyConfig.setNunjucksEnvironmentOptions({ trimBlocks: true, lstripBlocks: true });

  eleventyConfig.addFilter("byOrder", byOrder);
  eleventyConfig.addFilter("withRole", (list, role) => byOrder(list).filter((o) => o.data[role]));
  eleventyConfig.addFilter("withValue", (list, field, value) => (list || []).filter((e) => e.data[field] === value));
  eleventyConfig.addFilter("withoutValue", (list, field, value) => (list || []).filter((e) => e.data[field] !== value));
  eleventyConfig.addFilter("newest", (events) => [...(events || [])].sort((a, b) => new Date(b.data.eventDate) - new Date(a.data.eventDate)));
  eleventyConfig.addFilter("hostedBy", (events, slug) => (events || []).filter((e) => [].concat(e.data.hosts || []).includes(slug)).reverse());
  eleventyConfig.addGlobalData("footerGears", gearTrain);
  // the small gear that rolls along a section's toothed edge: 12 teeth, 16px apart like the edge's
  eleventyConfig.addGlobalData("rollingGear", () => gearOutline(12, 16 / Math.PI));
  eleventyConfig.addFilter("matching", (list, field, value) => (list || []).filter((e) => e[field] === value));

  // the organisations named in a list, and the offerings an organisation provides
  eleventyConfig.addFilter("bySlugs", (list, slugs) => [].concat(slugs || []).map((s) => (list || []).find((e) => e.fileSlug === s)).filter(Boolean));
  eleventyConfig.addFilter("providedBy", (offerings, slug, as) => byOrder(offerings).filter((o) => [].concat(o.data[as] || []).includes(slug)));

  // events can run for several days, so one is past only after its last day
  eleventyConfig.addFilter("upcoming", (events) => (events || []).filter((e) => lastDay(e) >= today()));
  eleventyConfig.addFilter("past", (events) => (events || []).filter((e) => lastDay(e) < today()).reverse());
  eleventyConfig.addFilter("othersThan", (list, slug, limit) => (list || []).filter((e) => e.fileSlug !== slug).slice(0, limit));
  eleventyConfig.addFilter("isOver", (d) => iso(d) < today());
  eleventyConfig.addFilter("dateRange", dateRange);

  eleventyConfig.addFilter("nextAwareness", nextAwareness);
  eleventyConfig.addFilter("longDate", (d) => (d ? show(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "Date to be confirmed"));
  eleventyConfig.addFilter("ordinal", (n) => ["", "First", "Second", "Third", "Fourth", "Fifth"][n] || "");

  // the next few things to turn up to: events and awareness days in date order
  eleventyConfig.addFilter("comingUp", (events, awareness, limit) => [
    ...(events || []).filter((e) => lastDay(e) >= today()).map((e) => ({ date: iso(e.data.eventDate), when: dateRange(e.data.eventDate, e.data.endDate), title: e.data.title, url: e.url, note: e.data.location })),
    ...(awareness || []).map((a) => ({ date: nextAwareness(a.data), title: a.data.title, url: a.url, note: "Worldwide" })).filter((a) => a.date).map((a) => ({ ...a, when: dateRange(a.date) })),
  ].sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit || 3));

  // the year as a gear: each month with the awareness days, Un-forum and theme it holds
  eleventyConfig.addFilter("yearGear", (awareness, themes) => MONTHS.map((month, i) => {
    const items = [
      ...(awareness || []).filter((a) => a.data.month === month).map((a) => ({ title: a.data.title, url: a.url })),
      ...(i % 3 === 2 ? [{ title: "Un-forum weekend", url: "/events/" }] : []),
      ...(themes || []).filter((t) => t.month === month).map((t) => ({ title: `${t.theme} month`, url: "/calendar/#themes" })),
    ];
    return { month, short: month.slice(0, 3), items, ...gearSegment(i) };
  }));

  // an organisation that has no file would silently disappear, so say so
  eleventyConfig.addCollection("linksChecked", (api) => {
    const known = new Set(api.getFilteredByTag("organisations").map((o) => o.fileSlug));
    const lists = { offerings: ["resource", "support"], projects: ["people"], events: ["hosts"] };
    for (const [folder, fields] of Object.entries(lists)) {
      for (const entry of api.getFilteredByGlob(`src/${folder}/*.md`)) {
        for (const field of fields) for (const slug of [].concat(entry.data[field] || [])) {
          if (!known.has(slug)) console.warn(`[EW] ${folder}/${entry.fileSlug} lists "${slug}" under ${field}, but src/organisations/${slug}.md doesn't exist`);
        }
      }
    }
    return [];
  });

  return config;
};
