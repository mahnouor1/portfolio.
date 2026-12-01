/* ==========================================================
   CONTENT: edit project text here. Layout code is further down.
   ========================================================== */

/*
  PROJECTS: shown in "Selected work", in this order. The first one is selected on load.

  HOW TO ADD A PROJECT
  1. Put a screenshot in assets/projects/ (WebP, about 800-1400px wide).
  2. Copy one block below, paste it where you want it, and edit it.
     title     project name
     tag       label on the coloured chip, e.g. "Live · Skimmy AI"
     tagType   chip colour: "live" (green), "client" (black), "testing" (grey), "progress" (orange)
     image     path to the screenshot; leave it out to get a typographic panel instead
     imageSize [width, height] of the image in pixels
     imageAlt  what the screenshot shows
     desc      the full description
     proof     the one-line metric (optional)
     stack     tech chips
     links     [["Link text ↗", "https://..."]] (optional)
     video     YouTube link shown on the typographic panel (optional)

  {
    title: "My new project",
    tag: "Client · United States",
    tagType: "client",
    image: "assets/projects/my-project.webp",
    imageSize: [800, 500],
    imageAlt: "Dashboard showing ...",
    desc: "What it does and how.",
    proof: "One number that proves it works",
    stack: ["n8n", "OpenAI"],
    links: [["See it live ↗", "https://..."]],
  },
*/
const PROJECTS = [
  {
    title: "An outbound system built in one month",
    tag: "Live · Skimmy AI", tagType: "live",
    image: "assets/projects/crm.webp", imageSize: [800, 492],
    imageAlt: "Skimmy CRM dashboard: 142 total leads, 109 qualified, 111 verified emails",
    desc: "As Lead GTM Engineer I built everything that feeds Skimmy's sales. Hermes finds leads, the CRM imports them, removes duplicates, checks each website and verifies the mailbox, JEV scores them, and n8n + Gemini sends the emails. Sending is capped per inbox so the domain stays healthy.",
    proof: "142 leads in the CRM · 109 qualified · 111 verified emails",
    stack: ["n8n", "Gemini", "Custom CRM", "Mailbox verification", "SMTP", "Oracle Cloud VPS"],
    links: [["See the CRM roadmap ↗", "https://crm-roadmap-xi.vercel.app/"]],
  },
  {
    title: "Hermes, a lead-gen agent you can talk to",
    tag: "Live · Skimmy AI", tagType: "live",
    image: "assets/projects/hermes.webp", imageSize: [800, 515],
    imageAlt: "Hermes Agent console with the lead-engine MCP tools and 53 skills loaded",
    desc: "Ask for leads in plain English and Hermes starts a background job. It scrapes Google Maps, crawls each business website for contact details and verifies the emails. Every job has a live log, and results land in the CRM.",
    proof: "Runs on Nous Research's Hermes Agent with my own lead-engine MCP server",
    stack: ["Hermes Agent", "Gemini", "Maps scraping", "Email verification", "MCP", "VPS"],
  },
  {
    title: "JEV, an AI lead classifier that shows its cost",
    tag: "Live · Skimmy AI", tagType: "live",
    image: "assets/projects/jev.webp", imageSize: [800, 482],
    imageAlt: "JEV run: 10 leads classified with ICP, verdict, fit score, tokens and time per lead",
    desc: "Pick a lead segment and a batch size, press Classify, and it runs in the background. Each lead comes back with the matching ICP, a verdict and a fit score, plus the real tokens, cost and processing time for that lead.",
    proof: "Last run: 10 leads scored in 7.9 s, about 470 ms per lead, 8,033 tokens",
    stack: ["Gemini", "ICP scoring", "Job queue", "Cost tracking"],
  },
  {
    title: "Self-hosted LLM on a free GPU",
    tag: "Testing", tagType: "testing",
    image: "assets/projects/ollama.webp", imageSize: [900, 174],
    imageAlt: "Kaggle notebook output: public ngrok endpoint serving qwen3-30b through Ollama, protected by a proxy key",
    desc: "Model API bills grow with every lead you score. I'm running Qwen3 30B with Ollama on Kaggle's free GPUs (2× NVIDIA T4, 30 GB VRAM), behind a key-protected proxy and an ngrok tunnel so Hermes can call it like any API. Now testing whether its tool calling is reliable enough to replace Gemini.",
    proof: "Goal: same lead quality at close to zero model cost",
    stack: ["Ollama", "Kaggle 2× T4", "ngrok", "Tool calling", "Python"],
  },
  {
    title: "Multi-agent lead qualification for a salt exporter",
    tag: "Client project · Mar 2026", tagType: "client",
    image: "assets/projects/n8n-salt.webp", imageSize: [900, 330],
    imageAlt: "n8n workflow: form trigger, Apify actor, dataset, filter, enrichment HTTP request, JavaScript and Google Sheets",
    desc: "A Himalayan salt business needed bulk buyers, not random contacts. I planned and built an n8n pipeline: Apify scrapes importers and distributors, emails are enriched and validated, AI agents qualify each lead and write the outreach, and replies are read and handled automatically.",
    proof: "Logs buyer interest, product preference and estimated order quantity to Sheets for import planning",
    stack: ["n8n", "AI agents", "Apify", "Gmail", "Google Sheets"],
  },
  {
    title: "Support chatbot for a fintech startup",
    tag: "Client · New Zealand", tagType: "client",
    image: "assets/projects/payze.webp", imageSize: [600, 952],
    imageAlt: "MayZe, the PayZe chatbot, explaining how to reload a PayZe card",
    desc: "Payze.nz was answering the same customer questions by hand. I built the bot in Botpress with a custom CSS frontend to match their brand, and connected it to their backend so it answers with real-time data instead of canned replies.",
    stack: ["Botpress", "Custom CSS", "API integration", "Webhooks"],
  },
  {
    title: "A Telegram agent that does what you ask",
    tag: "Client project, Upwork", tagType: "client",
    video: "https://www.youtube.com/watch?v=QwAT6AcMCL4",
    desc: "Send it a voice note or a text and it acts on it. It turns speech into text, works out what you want, then sends HTML emails, books events in Google Calendar or updates Google Sheets. It handles multi-step requests and remembers the conversation.",
    stack: ["n8n", "Telegram", "LLM", "Gmail", "Google Calendar", "Sheets"],
    links: [["Watch on YouTube ↗", "https://www.youtube.com/watch?v=QwAT6AcMCL4"]],
  },
  {
    title: "WhatsApp support for my own store",
    tag: "Live · own brand", tagType: "live",
    image: "assets/projects/whatsapp.webp", imageSize: [540, 922],
    imageAlt: "WhatsApp chat where the Purple Store assistant takes and confirms an order",
    desc: "I run PurpleStore, a modest fashion brand, and customer messages were taking over my day. So I built an assistant that replies on WhatsApp in real time. It answers product questions, captures leads, takes orders and confirms them.",
    stack: ["n8n", "WhatsApp Cloud API", "Gemini", "Supabase", "Google Sheets"],
  },
  {
    title: "Automated order-confirmation calls",
    tag: "Live · own brand", tagType: "live",
    image: "assets/projects/calls.webp", imageSize: [800, 841],
    imageAlt: "Purple Store Call and Dispatch System: CSV upload, progress and confirmed call results",
    desc: "Cash-on-delivery orders need a confirmation call before dispatch. I built a small web app for it: drop in the Odoo sales-order export, it cleans the data, validates numbers, places the calls with delays and error handling, and exports a status report.",
    stack: ["Python", "Flask", "Calls API", "Render"],
    links: [["View on GitHub ↗", "https://github.com/mahnouor1/CALL-AUTOMATION"]],
  },
];

/* ==========================================================
   LAYOUT CODE (no need to edit below)
   ========================================================== */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Projects ---------- */
function mediaHTML(p, eager) {
  if (!p.image) {
    const play = p.video ? `<a class="tp-play" href="${esc(p.video)}" target="_blank" rel="noopener">Watch the demo</a>` : "";
    return `<div class="media type-panel"><span class="tp-title">${esc(p.title)}</span>${play}</div>`;
  }
  const [w, h] = p.imageSize || [800, 500];
  return `<div class="media"><button type="button" class="zoom" data-src="${esc(p.image)}" data-alt="${esc(p.imageAlt)}" aria-label="Open full-size image: ${esc(p.imageAlt)}">
    <img src="${esc(p.image)}" width="${w}" height="${h}" alt="${esc(p.imageAlt)}" ${eager ? "" : 'loading="lazy"'} decoding="async"></button>
    <span class="zoom-hint">View full size</span></div>`;
}
const stackHTML = (list) => `<div class="stack">${list.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;
const linksHTML = (p, cls) => p.links ? `<div class="more-links ${cls || ""}">${p.links.map(([t, u]) => `<a class="more" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}</div>` : "";

function featureHTML(p) {
  return `${mediaHTML(p, true)}
    <div class="f-body">
      <div><span class="chip ${esc(p.tagType)}">${esc(p.tag)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      ${p.proof ? `<div class="proof">${esc(p.proof)}</div>` : ""}
      ${stackHTML(p.stack)}
      ${linksHTML(p)}
    </div>`;
}

function renderProjects() {
  const list = document.getElementById("cards");
  const feature = document.getElementById("feature");
  if (!list || !feature) return;

  list.innerHTML = PROJECTS.map((p, i) => `
    <li class="card-p" data-i="${i}">
      <div class="card-media">${mediaHTML(p)}</div>
      <div class="card-main">
        <span class="chip ${esc(p.tagType)}">${esc(p.tag)}</span>
        <h3><button type="button" class="card-title" aria-controls="feature" aria-pressed="false">${esc(p.title)}</button></h3>
        ${p.proof ? `<p class="card-proof">${esc(p.proof)}</p>` : ""}
        <p class="card-desc">${esc(p.desc)}</p>
        ${stackHTML(p.stack)}
        ${linksHTML(p, "card-links")}
      </div>
    </li>`).join("");

  const inner = document.createElement("div");
  inner.className = "feature-inner";
  feature.appendChild(inner);

  let current = -1, timer;
  const desktop = matchMedia("(min-width: 901px)");

  function show(i, fromClick) {
    if (i === current) return;
    current = i;
    list.querySelectorAll(".card-p").forEach((c, j) => {
      c.classList.toggle("is-active", j === i);
      c.querySelector(".card-title").setAttribute("aria-pressed", String(j === i));
    });
    const swap = () => { inner.innerHTML = featureHTML(PROJECTS[i]); inner.classList.remove("out"); };
    clearTimeout(timer);
    if (reduceMotion || !inner.innerHTML) swap();
    else { inner.classList.add("out"); timer = setTimeout(swap, 120); }
    // if the panel is scrolled out of view, bring it back so the visitor sees the change
    if (fromClick && feature.getBoundingClientRect().top < 0) {
      feature.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }
  show(0);

  list.addEventListener("click", (e) => {
    if (!desktop.matches || e.target.closest("a, .zoom")) return;
    const card = e.target.closest(".card-p");
    if (card) show(Number(card.dataset.i), true);
  });
}

/* ---------- Lightbox ---------- */
function lightbox() {
  const dlg = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  if (!dlg || typeof dlg.showModal !== "function") return;
  document.addEventListener("click", (e) => {
    const z = e.target.closest(".zoom");
    if (!z) return;
    img.src = z.dataset.src; img.alt = z.dataset.alt || "";
    dlg.showModal();
  });
  dlg.addEventListener("click", () => dlg.close()); // Esc closes natively
}

/* ---------- Name block: construction drawing + yellow sweep ---------- */
function nameBlock() {
  const hero = document.getElementById("top");
  const wm = document.getElementById("wm");
  const row = document.getElementById("wm-row");
  const name = document.getElementById("wm-name");
  const word = document.getElementById("wm-word");
  const layer = document.getElementById("wm-layer");
  const sweep = document.getElementById("wm-sweep");
  const hover = document.getElementById("wm-hover");
  if (!hero || !wm || !row || !name || !word || !layer) return;
  const letters = [...word.querySelectorAll(".ltr")];
  const im = row.querySelector(".im");
  const marker = name.querySelector(".wm-base");
  const ctx = document.createElement("canvas").getContext("2d"); // used only to measure text, never drawn

  // five guide lines: top and bottom of the font box dashed, the other three solid
  const KEYS = ["asc", "cap", "xh", "base", "desc"];
  layer.innerHTML =
    KEYS.map((k, i) => `<span class="wm-line${k === "asc" || k === "desc" ? " dash" : ""}" data-k="${k}" style="--i:${i}"></span>`).join("") +
    '<span class="wm-frame"></span>' +
    '<span class="wm-corner"></span><span class="wm-corner"></span><span class="wm-corner"></span><span class="wm-corner"></span>' +
    '<span class="wm-cross"></span>';
  const lines = [...layer.querySelectorAll(".wm-line")];
  const frame = layer.querySelector(".wm-frame");
  const corners = [...layer.querySelectorAll(".wm-corner")];
  const cross = layer.querySelector(".wm-cross");

  let g = null; // last measurement

  function measure() {
    const r = wm.getBoundingClientRect();
    const fs = parseFloat(getComputedStyle(row).fontSize);
    const base = marker.getBoundingClientRect().bottom - r.top;
    ctx.font = `italic 900 ${fs}px Archivo`;
    const mM = ctx.measureText("M"), mx = ctx.measureText("x");
    const fAsc = mM.fontBoundingBoxAscent || fs * 0.88;
    const fDesc = mM.fontBoundingBoxDescent || fs * 0.21;
    const y = {
      asc: base - fAsc,
      cap: base - (mM.actualBoundingBoxAscent || fs * 0.7),
      xh: base - (mx.actualBoundingBoxAscent || fs * 0.53),
      base,
      desc: base + fDesc,
    };
    lines.forEach((l) => { l.style.top = `${Math.round(y[l.dataset.k])}px`; });

    const pad = fs * (fs < 60 ? 0.1 : 0.14);
    const L = im.getBoundingClientRect().left - r.left - pad;
    const R = name.getBoundingClientRect().right - r.left + pad;
    const T = y.asc - pad, B = y.desc + pad;
    Object.assign(frame.style, { left: `${L}px`, top: `${T}px`, width: `${R - L}px`, height: `${B - T}px` });
    [[L, T], [R, T], [L, B], [R, B]].forEach(([x, yy], i) => { corners[i].style.left = `${x}px`; corners[i].style.top = `${yy}px`; });
    cross.style.left = "0px"; cross.style.top = `${base}px`;

    // letter columns, relative to the name box's padding edge (where sweep/hover are positioned)
    const nb = name.getBoundingClientRect();
    const bw = parseFloat(getComputedStyle(name).borderTopWidth) || 0;
    const ox = nb.left + bw, oy = nb.top + bw;
    g = {
      top: y.asc + r.top - oy, height: y.desc - y.asc,
      cols: letters.map((l) => { const b = l.getBoundingClientRect(); return { x: b.left - ox, w: b.width }; }),
      box: { x: -bw, y: -bw, w: nb.width, h: nb.height },
    };
  }

  const setSweep = (x, y, w, h) => Object.assign(sweep.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
  const col = (i) => { const c = g.cols[i]; setSweep(c.x, g.top, c.w, g.height); };

  let started = false;
  function start() {
    if (started) return;
    started = true;
    measure();
    hero.classList.add("go");
    if (reduceMotion) { wm.classList.add("boxed", "done"); return; }
    const at = (ms, fn) => setTimeout(fn, ms);
    at(700, () => {
      sweep.style.transition = "none"; col(0); void sweep.offsetWidth; sweep.style.transition = "";
      sweep.style.opacity = "1";
    });
    letters.forEach((_, i) => { if (i) at(700 + i * 110, () => col(i)); });
    at(1500, () => { const b = g.box; setSweep(b.x, b.y, b.w, b.h); });
    at(1700, () => { wm.classList.add("boxed"); sweep.style.opacity = "0"; });
    at(1760, () => wm.classList.add("done"));
  }
  const fontReady = document.fonts && document.fonts.load
    ? document.fonts.load("italic 900 84px Archivo").then(() => document.fonts.ready)
    : Promise.resolve();
  fontReady.then(start, start);
  setTimeout(start, 1200); // never wait longer than this for the font

  let raf = 0;
  const remeasure = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
  if ("ResizeObserver" in window) new ResizeObserver(remeasure).observe(wm);
  window.addEventListener("resize", remeasure);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", remeasure);

  // mouse only: a slightly darker column over the letter under the pointer, once the box is in place
  word.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !wm.classList.contains("done") || !g) return;
    const i = letters.indexOf(e.target.closest(".ltr"));
    if (i < 0) return;
    const c = g.cols[i];
    Object.assign(hover.style, { left: `${c.x}px`, width: `${c.w}px`, opacity: "1" });
  });
  word.addEventListener("pointerleave", () => { hover.style.opacity = "0"; });
}

/* ---------- Sticker photo fallback ---------- */
function portraitFallback() {
  const fig = document.getElementById("portrait");
  const img = document.getElementById("portrait-img");
  if (!fig || !img) return;
  const fail = () => {
    if (fig.classList.contains("no-cutout")) return;
    fig.classList.add("no-cutout");
    const pic = img.closest("picture");
    const plain = document.createElement("img");
    plain.src = "assets/mahnoor.jpg"; plain.alt = "Mahnoor Umar"; plain.width = 579; plain.height = 724;
    pic.replaceWith(plain);
  };
  if (img.complete && img.naturalWidth === 0) fail();
  img.addEventListener("error", fail, { once: true });
}

/* ---------- Fade sections up once ---------- */
function reveal() {
  const els = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((el) => io.observe(el));
}

portraitFallback();
nameBlock();
renderProjects();
lightbox();
reveal();
