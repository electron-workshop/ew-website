// The next Sunday check-in, worked out in the browser so it's right between site builds
(function () {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Melbourne", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map((p) => [p.type, Number(p.value)]));
  const day = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
  let wait = (7 - day.getUTCDay()) % 7;
  if (wait === 0 && parts.hour >= 12) wait = 7;
  day.setUTCDate(day.getUTCDate() + wait);
  document.querySelectorAll("[data-next-sunday]").forEach((el) => {
    el.textContent = day.toLocaleDateString("en-AU", { timeZone: "UTC", weekday: el.dataset.nextSunday ? "long" : undefined, day: "numeric", month: "long", year: "numeric" });
  });
})();

// The year gear: pointing at a month shows what it holds. It opens on this month.
document.querySelectorAll(".year-gear").forEach((gear) => {
  const months = [...gear.querySelectorAll("[data-month]")];
  const captions = [...gear.querySelectorAll("[data-caption]")];
  const show = (n) => {
    months.forEach((m) => m.classList.toggle("on", m.dataset.month === String(n)));
    captions.forEach((c) => { c.hidden = c.dataset.caption !== String(n); });
  };
  months.forEach((m) => ["pointerenter", "focus"].forEach((e) => m.addEventListener(e, () => show(m.dataset.month))));
  show(new Date().getMonth());
});

// Gears that move with the page: the footer's turn, each by its own ratio so the teeth stay
// meshed, and a small one rolls along the toothed edge of each grey section
(function () {
  const footer = document.getElementById("footer-main");
  const turning = [...document.querySelectorAll("[data-turn]")];
  const rollers = [...document.querySelectorAll(".roller")];
  const TOOTH = 16;
  const RADIUS = (12 * TOOTH) / Math.PI / 2;
  // rolling: the distance along the edge sets the turn, so teeth always land in gaps
  const roll = (gear, x) => {
    gear.style.transform = `translateX(${x - 36}px)`;
    gear.firstElementChild.setAttribute("transform", `rotate(${15 + (((x - TOOTH / 2) / RADIUS) * 180) / Math.PI})`);
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let waiting = false;
  const move = () => {
    waiting = false;
    for (const gear of rollers) {
      const { top, width } = gear.parentElement.getBoundingClientRect();
      if (still) roll(gear, width * 0.8);
      else if (top > -100 && top < innerHeight + 100) roll(gear, width * (0.1 + 0.8 * (1 - top / innerHeight)));
    }
    if (!still && footer.getBoundingClientRect().top < innerHeight) {
      turning.forEach((g) => g.setAttribute("transform", `rotate(${Number(g.dataset.start) + scrollY * 0.12 * Number(g.dataset.turn)})`));
    }
  };
  const later = () => { if (!waiting) { waiting = true; requestAnimationFrame(move); } };
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);
  move();
})();

// A month grid is unreadable on a phone, so the Google calendar shows a list there
if (matchMedia("(max-width: 767px)").matches) {
  document.querySelectorAll(".gcal").forEach((frame) => { frame.src = frame.src.replace("mode=MONTH", "mode=AGENDA"); });
}

// Forms: check before sending, drop bots that fill the hidden field, and prefill from the address
document.querySelectorAll("form.needs-validation").forEach((form) => {
  form.addEventListener("submit", (event) => {
    const trap = form.querySelector('[name="bot-field"], [name="company"]');
    if ((trap && trap.value.trim()) || !form.checkValidity()) event.preventDefault();
    form.classList.add("was-validated");
  });
});
(function () {
  const params = new URLSearchParams(location.search);
  const fill = (selector, keys) => {
    const value = keys.map((k) => params.get(k)).find(Boolean);
    if (value) document.querySelectorAll(selector).forEach((el) => { el.value = value; });
  };
  fill("#contactName, #name", ["name", "fullName", "n", "Name"]);
  fill('form.needs-validation input[type="email"]', ["email", "e"]);
  fill("#contactMessage", ["message", "msg", "comment", "notes"]);
  fill("#skills", ["skills", "interests", "interest"]);
  fill("#referral", ["referral", "source"]);
  const wanted = [...params.getAll("supportAreas"), ...params.getAll("supportAreas[]")].flatMap((v) => v.split(",")).map((v) => v.trim().toLowerCase());
  document.querySelectorAll('input[name="supportAreas"]').forEach((box) => {
    if (wanted.includes(box.dataset.alias) || wanted.includes(box.value.toLowerCase())) box.checked = true;
  });
})();
