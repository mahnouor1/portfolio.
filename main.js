/* ==========================================================
   CONTENT: edit text here. You do not need to touch the layout code below.
   ========================================================== */

/*
  PROJECTS: shown in "Selected work", in this order. The first one is featured on load.

  HOW TO ADD A NEW PROJECT
  1. Put a screenshot in assets/projects/ (WebP or JPG, about 1400px wide).
  2. Copy one block below, paste it where you want it in the list, and edit the text.
  3. Fields:
     title    (required) project name
     meta     (required) short grey text, e.g. "Solo · 2026"
     result   (required) one short line with the outcome
     desc     (required) 2-3 short sentences
     tags     (required) tech chips; cards show the first 3, the featured panel shows all
     figures  (optional) big numbers: [["594", "leads processed"], ...]
     image    (optional) "assets/projects/name.webp". Leave it out (or if the file is
              missing) and a clean typographic placeholder is shown instead.
     imageSize(optional) [width, height] of the image in pixels, e.g. [1400, 668]
     imageAlt (optional) describe the screenshot for screen readers
     links    (optional) any of: caseStudy, live, code, demo. Leave out what you don't have.

  {
    title: "My new project",
    meta: "Client · 2026",
    result: "One line with the outcome.",
    desc: "What it does. How it works. What changed for the client.",
    tags: ["n8n", "OpenAI", "Supabase"],
    image: "assets/projects/my-new-project.webp",
    imageSize: [1400, 875],
    imageAlt: "Dashboard showing ...",
    links: { live: "https://...", code: "https://github.com/..." },
  },
*/
const PROJECTS = [
  {
    title: "Outbound system for Skimmy.ai",
    meta: "Solo build · 2026",
    result: "594 leads processed, 143 qualified, 376 filtered out before any email was sent.",
    desc: "A lead-gen agent scrapes Google Maps and finds emails. A custom CRM verifies each mailbox and an AI classifier scores leads against the ICPs. n8n and Gemini then write a personalised email, with duplicate-send protection. Built solo in one month and running in production.",
    tags: ["Next.js", "PostgreSQL", "n8n", "TypeScript", "Go SMTP verifier", "Gemini"],
    figures: [["594", "leads processed"], ["232", "mailboxes verified"], ["143", "qualified"], ["376", "filtered out"]],
    image: "assets/projects/skimmy.webp",
    imageSize: [1400, 668],
    imageAlt: "Skimmy CRM dashboard with total, qualified and disqualified lead counts",
    links: { caseStudy: "https://crm-roadmap-xi.vercel.app/" },
  },
  {
    title: "WhatsApp AI sales agent",
    meta: "Hawkr · Client work",
    result: "Sells and answers customers on WhatsApp in Arabic and English.",
    desc: "A sales agent that talks to customers on WhatsApp in Arabic and English. Built on the Meta WhatsApp Cloud API and n8n, with a CRM dashboard for the team.",
    tags: ["WhatsApp Cloud API", "n8n", "CRM dashboard"],
    // image: "assets/projects/whatsapp.webp",  // add the file, then remove the // on these 3 lines
    // imageSize: [1400, 875],
    // imageAlt: "WhatsApp AI sales agent",
  },
  {
    title: "Telegram voice agent",
    meta: "Hawkr · Client work",
    result: "Runs email, scheduling and data tasks from a voice note, with human handoff.",
    desc: "Send it a voice note and it acts on it: sends emails, books calendar events and updates data. When a request needs a person, it hands off to a human.",
    tags: ["n8n", "LLM", "Voice"],
    // image: "assets/projects/telegram.webp",  // add the file, then remove the // on these 3 lines
    // imageSize: [1400, 875],
    // imageAlt: "Telegram voice agent",
    links: { demo: "https://www.youtube.com/watch?v=QwAT6AcMCL4" },
  },
  {
    title: "Automated Call Manager",
    meta: "Purple Store · Flask",
    result: "Turns a CSV of orders into confirmation calls, with no repeat calls within an hour.",
    desc: "Upload a CSV of orders and it places automated confirmation calls. It removes duplicate numbers, blocks repeat calls within one hour and exports a status report.",
    tags: ["Python", "Flask", "Voice calls"],
    // image: "assets/projects/call-manager.webp",  // add the file, then remove the // on these 3 lines
    // imageSize: [1400, 875],
    // imageAlt: "Automated Call Manager",
    links: { code: "https://github.com/mahnouor1/CALL-AUTOMATION" },
  },
  {
    title: "ADDY (Neuro-Nav)",
    meta: "Team of 2 · 2026",
    result: "AI mental-health companion with chat, voice and emotion detection.",
    desc: "My final-year project. Gemini powers the chat and voice assistant. YOLOv8 and face-api.js detect emotion from the camera. Built with Flask and React Native.",
    tags: ["Gemini", "YOLOv8", "React Native", "face-api.js", "Flask"],
    // image: "assets/projects/addy.webp",  // add the file, then remove the // on these 3 lines
    // imageSize: [1400, 875],
    // imageAlt: "ADDY app",
    links: { live: "https://addy-fyp-website.onrender.com/", code: "https://github.com/mahnouor1/fyp" },
  },
  {
    title: "AQI forecasting pipeline",
    meta: "10Pearls · 2025",
    result: "3-day air quality forecast for Karachi at 89% accuracy.",
    desc: "An end-to-end pipeline that forecasts Karachi's air quality three days ahead. A Random Forest model reaches 89% accuracy, served in Streamlit, packaged with Docker and automated with GitHub Actions.",
    tags: ["Random Forest", "Streamlit", "Docker", "GitHub Actions"],
    figures: [["89%", "accuracy"], ["3-day", "forecast"]],
    // image: "assets/projects/aqi.webp",  // add the file, then remove the // on these 3 lines
    // imageSize: [1400, 875],
    // imageAlt: "AQI forecast dashboard",
    links: { code: "https://github.com/mahnouor1/aqi-predictor" },
  },
];

/* EXPERIENCE: one entry per role, newest first. "link" is optional. */
const EXPERIENCE = [
  {
    dates: "Sep 2026 – Present",
    role: "AI Voice Agent & Automation Developer",
    company: "Skimmy.ai",
    where: "Australia, remote",
    summary: "AI voice agents and outbound automation.",
  },
  {
    dates: "Aug 2024 – Sep 2026",
    role: "AI Automation Engineer",
    company: "Hawkr",
    where: "Australia, remote, part-time",
    summary: "AI agents and automations for clients in Australia and the US.",
  },
  {
    dates: "Jun 2025 – Aug 2025",
    role: "Data Science Intern",
    company: "10Pearls",
    where: "Remote",
    summary: "Built a 3-day AQI forecasting pipeline for Karachi at 89% accuracy.",
  },
  {
    dates: "Mar 2023 – Present",
    role: "Founder",
    company: "Purple Store",
    link: "https://purplestore.com.pk",
    where: "purplestore.com.pk",
    summary: "2,788 parcels shipped, 2,344 customers. My testbed for automation.",
  },
];

/* ==========================================================
   LAYOUT CODE (no need to edit below)
   ========================================================== */

const LINK_LABELS = { caseStudy: "Case study", live: "Live", code: "Code", demo: "Demo video" };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function placeholder(p) {
  return `<div class="ph"><span class="ph-name">${esc(p.title)}</span></div>`;
}

function media(p) {
  const crops = '<span class="crop tl"></span><span class="crop tr"></span><span class="crop bl"></span><span class="crop br"></span>';
  if (!p.image) return `<div class="sheet">${placeholder(p)}${crops}</div>`;
  const [w, h] = p.imageSize || [1400, 875];
  return `<div class="sheet"><img src="${esc(p.image)}" width="${w}" height="${h}" alt="${esc(p.imageAlt || p.title)}" loading="lazy" decoding="async" data-ph="${esc(p.title)}">${crops}</div>`;
}

function links(p) {
  if (!p.links) return "";
  const items = Object.entries(p.links)
    .filter(([, url]) => url)
    .map(([key, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(p.title)}: ${LINK_LABELS[key] || key} (opens in a new tab)">${LINK_LABELS[key] || key} ↗</a>`)
    .join("");
  return items ? `<div class="links">${items}</div>` : "";
}

const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

// Missing image file? Swap in the typographic placeholder instead of a broken image.
function guardImages(root) {
  root.querySelectorAll("img[data-ph]").forEach((img) => {
    const fail = () => {
      const div = document.createElement("div");
      div.className = "ph";
      div.innerHTML = `<span class="ph-name">${esc(img.dataset.ph)}</span>`;
      img.replaceWith(div);
    };
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("loading") !== "lazy") fail();
    else img.addEventListener("error", fail, { once: true });
  });
}

function featureHTML(p, i) {
  const figs = p.figures
    ? `<dl class="figures">${p.figures.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>`
    : "";
  return `
    <div class="feature-top mono"><span>Fig. ${pad(i + 1)} / ${pad(PROJECTS.length)}</span><span>${esc(p.meta)}</span></div>
    ${media(p)}
    <h3 class="feature-title">${esc(p.title)}</h3>
    <p class="feature-desc">${esc(p.desc)}</p>
    ${figs}
    ${tags(p.tags)}
    ${links(p)}`;
}

function renderProjects() {
  const list = document.getElementById("project-cards");
  const feature = document.getElementById("feature");
  if (!list || !feature) return;

  list.innerHTML = PROJECTS.map((p, i) => `
    <li class="card" data-i="${i}">
      <div class="card-media">${media(p)}</div>
      <div class="card-head">
        <h3><button type="button" class="card-title" aria-controls="feature" aria-pressed="false">${esc(p.title)}</button></h3>
        <span class="card-meta mono">${esc(p.meta)}</span>
      </div>
      <p class="card-result">${esc(p.result)}</p>
      <p class="card-desc">${esc(p.desc)}</p>
      <hr>
      <div class="card-foot">${tags(p.tags.slice(0, 3))}${links(p)}</div>
    </li>`).join("");
  guardImages(list);

  const inner = document.createElement("div");
  inner.className = "feature-inner";
  feature.appendChild(inner);

  let current = -1;
  let timer;
  function show(i) {
    if (i === current) return;
    current = i;
    list.querySelectorAll(".card").forEach((c, j) => {
      c.classList.toggle("is-active", j === i);
      c.querySelector(".card-title").setAttribute("aria-pressed", String(j === i));
    });
    const swap = () => { inner.innerHTML = featureHTML(PROJECTS[i], i); guardImages(inner); inner.classList.remove("is-out"); };
    clearTimeout(timer);
    if (reduceMotion || !inner.innerHTML) return swap();
    inner.classList.add("is-out");      // 100ms out + 100ms in = 200ms crossfade
    timer = setTimeout(swap, 100);
  }
  show(0);

  const canHover = window.matchMedia("(hover: hover) and (min-width: 901px)");
  list.querySelectorAll(".card").forEach((card) => {
    const i = Number(card.dataset.i);
    card.addEventListener("mouseenter", () => { if (canHover.matches) show(i); });
    card.addEventListener("click", (e) => { if (!e.target.closest("a")) show(i); });
  });
}

function renderExperience() {
  const list = document.getElementById("experience-list");
  if (!list) return;
  list.innerHTML = EXPERIENCE.map((r) => {
    const where = r.link
      ? `<a href="${esc(r.link)}" target="_blank" rel="noopener">${esc(r.where)}</a>`
      : esc(r.where);
    return `
    <li class="role">
      <span class="role-dates mono">${esc(r.dates)}</span>
      <div>
        <h3>${esc(r.role)}</h3>
        <p class="role-co">${esc(r.company)} <span>· ${where}</span></p>
        <p>${esc(r.summary)}</p>
      </div>
    </li>`;
  }).join("");
}

// Fade sections up once when they first enter the viewport. Never blocks scrolling.
function revealOnScroll() {
  const els = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  els.forEach((el) => io.observe(el));
}

renderProjects();
renderExperience();
revealOnScroll();
