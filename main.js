/* ==========================================================
   CONTENT: edit project text here. Layout code is further down.
   ========================================================== */

/* ---------- Feedback panel ("What people say about my builds") ----------
   file: screenshot in assets/feedback/trimmed/ (white margins cropped; originals in assets/feedback/)
   short: first name on the tile caption · hl: phrase of the quote shown in a yellow chip
   tile: optional sharper file in assets/feedback/ used for the reaction tile */
const FEEDBACK = [
  { file: "deepgram-post-linkedin.webp", size: [661, 625], short: "Deepgram", name: "Deepgram × Skimmy AI", role: "My LinkedIn post", platform: "LinkedIn", quote: "Deepgram reached out to us on LinkedIn after seeing what we're building with Skimmy, our voice AI receptionist for small businesses. Next step: their Startup Program.", hl: "Deepgram reached out", highlight: true },
  { file: "mohammad-sear-linkedin.webp", size: [836, 573], short: "Mohammad", name: "Mohammad J Sear", role: "Founder & CEO, Simpli Human", platform: "LinkedIn", quote: "Building agentic voice workflows with Skimmy AI requires exactly that mindset, refusing to settle for demo vanity and focusing ruthlessly on customer utility.", hl: "focusing ruthlessly on customer utility" },
  { file: "manepalli-linkedin.webp", size: [1018, 521], short: "Manepalli", name: "Manepalli Satyanarayana", role: "AI & Automation Developer · CrewAI & LiteLLM", platform: "LinkedIn", quote: "Anyone can demo a happy-path AI agent, but sharing the real architectural trade-offs, latency bottlenecks, and what actually breaks in production is what helps engineers build reliable systems.", hl: "what actually breaks in production" },
  { file: "umar-bin-azam-linkedin.webp", size: [1048, 320], short: "Umar", name: "Umar Bin Azam", role: "Workflow Automation Engineer · n8n, Make.com, Zapier", platform: "LinkedIn", quote: "Load-testing parallel workers against a live database before sending a single outreach email is the right call.", hl: "the right call" },
  { file: "ricard-vidal-x.webp", size: [1080, 320], short: "Ricard", name: "Ricard Vidal Batiste", role: "@mobilereality", platform: "X", quote: "Good call testing that before sending. A double send to the same lead burns a domain and a prospect at once.", hl: "Good call testing that before sending" },
  { file: "pasky-x.webp", size: [1080, 258], tile: "pasky-x-crm.webp", tileSize: [954, 228], short: "Pasky", name: "Pasky The Software Engineer", role: "@pasky_u", platform: "X", quote: "Dogfooding your own CRM for live outbound is peak builder energy.", hl: "peak builder energy" },
  { file: "mitansh-x.webp", size: [1080, 172], short: "Mitansh", name: "Mitansh", role: "@mitansh_j07", platform: "X", quote: "Plugging an AI agent straight into the lead engine is a smart upgrade.", hl: "smart upgrade" },
  { file: "zeeshan-sohail-linkedin.webp", size: [1080, 293], short: "Zeeshan", name: "Muhammad Zeeshan Sohail", role: "AI Consultant · Business Process Automation", platform: "LinkedIn", quote: "Great working, Mahnoor. Does Skimmy AI support local languages like Urdu too?", hl: "Great working" },
  { file: "tabban-ghani-linkedin.webp", size: [1059, 190], short: "Tabban", name: "Tabban Ghani", role: "Software Engineer · NestJS, Node.js, TypeScript", platform: "LinkedIn", quote: "Would love to learn from you.", hl: "love to learn from you" },
  { file: "vinay-sharma-x.webp", size: [1080, 233], short: "Vinay", name: "Vinay Sharma", role: "@Vinaysharmax", platform: "X", quote: "Cool video.", hl: "Cool video" },
  { file: "looks-cool-linkedin.webp", size: [1080, 231], short: "AI Engineer", name: "AI Engineer, FAST NUCES", role: "LinkedIn comment", platform: "LinkedIn", quote: "Looks cool! Will you post a demo?", hl: "Will you post a demo?" },
  { file: "atiq-umer-linkedin.webp", size: [965, 260], tile: "atiq-linkedin.webp", tileSize: [810, 244], short: "Atiq", name: "Atiq Umer", role: "LinkedIn connection", platform: "LinkedIn", quote: "Thank you so much Mahnoor, happy to have such helpful connections.", hl: "helpful connections" },
];

/*
  PROJECTS: shown in "Selected work", in this order. The first two sit side by side in the top row.

  HOW TO ADD A PROJECT
  1. Put a screenshot in assets/projects/ (WebP, about 800-1400px wide).
  2. Copy one block below, paste it where you want it, and edit it.
     title     project name
     tag       label on the coloured chip, e.g. "Live · Skimmy AI"
     tagType   chip colour: "live" (green), "client" (black), "testing" (grey), "progress" (orange)
     image     path to the screenshot; leave it out to get a typographic panel instead
     imageSize [width, height] of the image in pixels (decides scroll-on-hover vs zoom)
     imageAlt  what the screenshot shows
     demo      optional demo video shown in the frame instead of the image
               { webm, mp4, poster, captions, size, label, transcript }; files live in public/videos/
               webm and captions are optional; small: false when there is no "-poster-960.webp" copy
     small     false when there is no "-800.webp" copy of a 1600px+ image
     results   small chart shown under the title on the two top cards (replaces the grey line):
               { title, note, aria, big, bigNote, max, rows: [{ label, value, text, hl }] }  bars from 0 to max
               { title, note, aria, big, bigNote, timeline: true, axis: [left, middle, right],
                 rows: [{ label, start, width }] }  start and width in % of the timeline
     desc      the full description (shown under "Details")
     proof     the one-line metric under the title (optional; without it the first sentence of desc is used)
     stack     tech chips
     links     [["Link text ↗", "https://..."]] (optional)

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
    demo: {
      webm: "public/videos/skimmy-outbound-crm-demo.webm",
      mp4: "public/videos/skimmy-outbound-crm-demo.mp4",
      poster: "public/videos/skimmy-outbound-crm-demo-poster.webp",
      captions: "public/videos/skimmy-outbound-crm-demo.en.vtt",
      size: [1920, 970],
      label: "Demo of the Skimmy AI outbound CRM built by Mahnoor Umar: dashboard, lead verification, Hermes lead discovery, campaigns, analytics and the Jev AI lead classifier",
      transcript: "I built Skimmy AI's outbound system in one month. One dashboard: 857 leads, 188 qualified, 278 verified emails. Every lead is checked for ICP fit, website and mailbox, live over SMTP. Hermes, my lead discovery agent, turns a plain-English request into qualified leads. It runs daily on a schedule. Fifty runs, zero manual work. Qualified leads auto-enroll into campaigns, and n8n sends the emails. Analytics track replies, bounces and opt-outs in one place. Jev, my AI classifier, scores every lead hot, warm or cold.",
    },
    desc: "As AI Engineer for Outbound & CRM I built everything that feeds Skimmy's sales. Hermes finds leads, the CRM imports them, removes duplicates, checks each website and verifies the mailbox, JEV scores them, and n8n + Gemini sends the emails. Sending is capped per inbox so the domain stays healthy.",
    results: {
      title: "Results so far", note: "· up from 857 leads in this video",
      aria: "Results so far: 1,456 leads found, 980 ruled out, 277 qualified and 192 emailed. Bounce rate 0.5 percent on 192 emails.",
      max: 1456,
      rows: [
        { label: "Leads found", value: 1456, text: "1,456" },
        { label: "Ruled out", value: 980, text: "980" },
        { label: "Qualified", value: 277, text: "277", hl: true },
        { label: "Emailed", value: 192, text: "192" },
      ],
      big: "0.5%", bigNote: "bounce rate on 192 emails",
    },
    stack: ["n8n", "Gemini", "Custom CRM", "Mailbox verification", "SMTP", "Oracle Cloud VPS"],
    links: [["See the CRM roadmap ↗", "https://crm-roadmap-xi.vercel.app/"]],
  },
  {
    title: "Pyng, a to-do list you talk to",
    tag: "Open source · Chrome extension", tagType: "live",
    image: "assets/projects/pyng-card.webp", imageSize: [1920, 900], small: false,
    imageAlt: "Pyng Chrome extension: a spoken Urdu sentence next to the popup with the tasks it created",
    demo: {
      mp4: "public/videos/pyng-demo-wide.mp4",
      poster: "public/videos/pyng-demo-wide-poster.webp", small: false,
      size: [1280, 600],
      label: "Pyng demo by Mahnoor Umar: one spoken voice note becomes three tasks with the right dates, times and reminders",
    },
    desc: "Pyng is an open-source Chrome extension I built. Say your day out loud in English, Urdu or Roman Urdu, and one sentence can become several tasks with the right dates, times and reminders. Groq Whisper turns the voice into text and an LLM turns the text into tasks. You can also mark tasks done or snooze them by voice. Tasks stay in your browser, and it uses your own free Groq key.",
    results: {
      title: "One voice note, sorted by AI", note: "· real run from this demo",
      aria: "One voice note, sorted by AI, real run from this demo: in 9 seconds of speaking, three tasks were created: Meeting at 10 PM, Reel script today, and Gym tomorrow. Rated 5.0 stars from 4 store ratings, with visitors from 4 countries.",
      timeline: true, axis: ["0 s", "speaking time", "9 s"],
      rows: [
        { label: "Meeting, 10 PM", start: 0, width: 50.5 },
        { label: "Reel script, today", start: 52.6, width: 27.4 },
        { label: "Gym, tomorrow", start: 84.2, width: 15.8 },
      ],
      big: "5.0 ★", bigNote: "4 store ratings · visitors from 4 countries",
    },
    stack: ["JavaScript", "Chrome MV3", "Groq Whisper", "LLM parsing"],
    links: [["Add to Chrome ↗", "https://chromewebstore.google.com/detail/pyng/gkbbngbajagpgbhfhaidogkgnkljgjfd"]],
  },
  {
    title: "Hawkr, an AI sales agent for WhatsApp",
    tag: "Live · hawkr.online", tagType: "live",
    image: "assets/projects/hawkr.webp", imageSize: [1600, 1000],
    imageAlt: "Hawkr: WhatsApp chat where the AI agent sends matching laptops with live prices, next to the n8n workflow behind it with the AI agent and its order tools",
    desc: "Hawkr replies to every WhatsApp customer in Arabic or English, day and night, takes the order and puts it in the dashboard. I built the n8n workflow behind it: messages come in through the WhatsApp Cloud API, an AI agent with chat memory checks the catalog and live stock, places, cancels or changes orders, handles returns and hands off to a human when needed. Voice notes are transcribed, product photos are sent from the catalog, and a health check runs every 15 minutes.",
    proof: "Answers in Arabic or English, takes the order and syncs it to the CRM",
    stack: ["n8n", "WhatsApp Cloud API", "AI agent", "Gemini", "Whisper", "Supabase", "Arabic + English"],
    links: [["See it live ↗", "https://www.hawkr.online/en"]],
  },
  {
    title: "Hermes, a lead-gen agent on a free self-hosted GPU",
    tag: "Live · Skimmy AI", tagType: "live",
    image: "assets/projects/hermes-gpu.webp", imageSize: [1600, 1000],
    imageAlt: "Hermes Agent console with the lead-engine MCP tools, connected to a Kaggle notebook running Qwen3 30B with Ollama on two free T4 GPUs",
    demo: {
      webm: "public/videos/hermes-gpu-demo.webm",
      mp4: "public/videos/hermes-gpu-demo.mp4",
      poster: "public/videos/hermes-gpu-demo-poster.webp",
      captions: "public/videos/hermes-gpu-demo.en.vtt",
      size: [1920, 1126],
      label: "Demo by Mahnoor Umar: Qwen3 30B self-hosted with Ollama on Kaggle's free 2x T4 GPUs, tool calling checked, behind a key-protected proxy and an ngrok endpoint for the Hermes lead-gen agent",
      transcript: "Can a free GPU replace paid model calls? Two free T4 GPUs on Kaggle, checked first. Ollama serves the model across both cards. Qwen3 30B, with 64K context and tools confirmed. A speed test on a real lead prompt. Tool calling works, OpenAI-style. A key-protected proxy blocks everything else. ngrok exposes it to my agents. The goal: same lead quality, near-zero model cost.",
    },
    desc: "Ask Hermes for leads in plain English and it starts a background job: it scrapes Google Maps, crawls each business website for contact details and verifies the emails. It runs on Nous Research's Hermes Agent with my own lead-engine MCP server, and results land in the CRM. Model bills grow with every lead, so I'm now running Qwen3 30B with Ollama on Kaggle's free GPUs (2× NVIDIA T4) behind a key-protected proxy and an ngrok tunnel, so Hermes can call it like any API. Tool calling works; I'm testing whether it is reliable enough to replace Gemini.",
    proof: "My own lead-engine MCP server on Hermes Agent, now testing a free self-hosted Qwen3 30B",
    stack: ["Hermes Agent", "MCP", "Gemini", "Ollama", "Qwen3 30B", "Kaggle 2× T4", "ngrok", "Tool calling"],
  },
  {
    title: "JEV, an AI lead classifier that shows its cost",
    tag: "Live · Skimmy AI", tagType: "live",
    image: "assets/projects/jev-thumb.webp?v=3", imageSize: [1600, 1000],
    imageAlt: "JEV run: 10 leads scored hot, warm or cold with tokens, cost and time per lead",
    desc: "Pick a lead segment and a batch size, press Classify, and it runs in the background. Each lead comes back with the matching ICP, a verdict and a fit score, plus the real tokens, cost and processing time for that lead.",
    proof: "Last run: 10 leads scored in 7.9 s, about 470 ms per lead, 8,033 tokens",
    stack: ["Gemini", "ICP scoring", "Job queue", "Cost tracking"],
  },
  {
    title: "Multi-agent lead qualification for a salt exporter",
    tag: "Client project · Mar 2026", tagType: "client",
    image: "assets/projects/n8n-salt-thumb.webp?v=3", imageSize: [1600, 1000],
    imageAlt: "n8n workflow: form, Apify scrape, filter, enrichment, JavaScript and Google Sheets",
    desc: "A Himalayan salt business needed bulk buyers, not random contacts. I planned and built an n8n pipeline: Apify scrapes importers and distributors, emails are enriched and validated, AI agents qualify each lead and write the outreach, and replies are read and handled automatically.",
    proof: "Logs buyer interest, product preference and estimated order quantity to Sheets for import planning",
    stack: ["n8n", "AI agents", "Apify", "Gmail", "Google Sheets"],
  },
  {
    title: "Support chatbot for a fintech startup",
    tag: "Client · New Zealand", tagType: "client",
    image: "assets/projects/payze-thumb.webp?v=3", imageSize: [1600, 1000],
    imageAlt: "MayZe, the Payze.nz support chatbot, explaining how to reload a Payze card",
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
    image: "assets/projects/whatsapp-agent.webp?v=3", imageSize: [1600, 1000],
    imageAlt: "Purple Store WhatsApp AI agent: the n8n workflow (WhatsApp trigger, customer lookup, AI agent with Gemini, chat memory and order tools) next to a real chat where it takes and confirms an order",
    desc: "I run PurpleStore, a modest fashion brand, and customer messages were taking over my day. So I built an assistant that replies on WhatsApp in real time. It answers product questions, captures leads, takes orders and confirms them.",
    stack: ["n8n", "WhatsApp Cloud API", "Gemini", "Supabase", "Google Sheets"],
  },
  {
    title: "My own store's website, built on Odoo",
    tag: "Live · own brand", tagType: "live",
    image: "public/videos/purplestore-website-demo-poster.webp", imageSize: [1920, 976],
    imageAlt: "PurpleStore website built on Odoo: home page with the Pashmina hijabs banner, product collections and checkout",
    demo: {
      webm: "public/videos/purplestore-website-demo.webm",
      mp4: "public/videos/purplestore-website-demo.mp4",
      poster: "public/videos/purplestore-website-demo-poster.webp",
      captions: "public/videos/purplestore-website-demo.en.vtt",
      size: [1920, 976],
      label: "Demo by Mahnoor Umar: the PurpleStore modest-fashion website she built on Odoo, from the home page and collections to an upsell in the cart, cash-on-delivery checkout and a confirmed order",
      transcript: "This is PurpleStore, my own modest fashion brand, built on Odoo. Custom collections, deal boxes, and filters by colour and fabric. Clear product pages, and add to cart suggests matching hijab pins. Checkout handles cash on delivery and courier advances. Order confirmed in seconds.",
    },
    desc: "PurpleStore is my own modest-fashion brand, and I built its website on Odoo. Shoppers browse custom collections and deal boxes, filter by colour and fabric, and see clear prices and discounts. Adding to cart suggests matching hijab pins, and checkout handles cash on delivery with a delivery advance for orders outside Karachi. The same store feeds my WhatsApp agent and the order-confirmation calls.",
    proof: "Live store: collections, upsells and cash-on-delivery checkout, all on Odoo",
    stack: ["Odoo", "Odoo Website", "Odoo eCommerce", "Custom theme", "Cash on delivery"],
    links: [["Visit the store ↗", "https://www.purplestore.com.pk"]],
  },
  {
    title: "Automated order-confirmation calls",
    tag: "Live · own brand", tagType: "live",
    image: "assets/projects/calls-thumb.webp?v=3", imageSize: [1600, 1000],
    imageAlt: "Purple Store Call and Dispatch System: Odoo CSV upload, call progress and a confirmed call result",
    desc: "Cash-on-delivery orders need a confirmation call before dispatch. I built a small web app for it: drop in the Odoo sales-order export, it cleans the data, validates numbers, places the calls with delays and error handling, and exports a status report.",
    stack: ["Python", "Flask", "Calls API", "Render"],
    links: [["View on GitHub ↗", "https://github.com/mahnouor1/CALL-AUTOMATION"]],
  },
];

/*
  REELS: the "Watch me build in public" cards, left to right. Files live in public/reels/:
     reel-N-preview.webm / reel-N-preview.mp4   6-second muted loop shown on the card
     reel-N-full.mp4                            full reel with sound, opened on click
     reel-N.webp                                poster (first second)
  Fields:
     n         file number N
     ready     false hides the card until its files are in public/reels/
     category  small bold label, top left
     title     bold line at the bottom
     line      one short line under the title
     views     view count text
     url       the reel on Instagram ("Watch on Instagram" in the player)
     tint      colour of the gradient at the bottom of the card
*/
const REEL_PROFILE = "https://www.instagram.com/mahnoor.ships/";
const REELS = [
  { n: 1, ready: false, category: "AI Engineering", title: "Always do this", line: "One rule for every agent", views: "5,502 views", url: REEL_PROFILE, tint: "#4B3A8C" },
  { n: 2, ready: true, category: "AI Agents", title: "Cron jobs explained", line: "Automate anything on a schedule", views: "3,087 views", url: REEL_PROFILE, tint: "#7A2433" },
  { n: 3, ready: true, category: "AI Tools", title: "Not ChatGPT", line: "The tool I use instead", views: "3,189 views", url: REEL_PROFILE, tint: "#9C6B6B" },
  { n: 4, ready: true, category: "Build in public", title: "2am build", line: "Shipping at 2am", views: "2,211 views", url: REEL_PROFILE, tint: "#5E6B47" },
];

/* ==========================================================
   LAYOUT CODE (no need to edit below)
   ========================================================== */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Projects: image grid ---------- */
// How the screenshot fits its 16:10 frame, from imageSize:
//   "tall"  much taller than the frame: fills the width and scrolls down on hover
//   "wide"  a very wide strip (e.g. a terminal line): shown whole on white, no crop
//   "fit"   about the frame's shape: fills it and zooms slightly on hover
function shotKind([w, h]) {
  const r = h / w;
  if (r > 0.7) return "tall";
  if (r < 0.45) return "wide";
  return "fit";
}

// the one grey line under the title: the metric if there is one, otherwise the first sentence of the description
const summary = (p) => p.proof || (p.desc.match(/^.*?[.!?](\s|$)/) || [p.desc])[0].trim();

// card-sized copies made next to the originals: posters at 960px wide, 1600px screenshots at 800px
const cardPoster = (src) => src.replace(/-poster\.webp$/, "-poster-960.webp");
const smallShot = (src) => src.replace(/\.webp(\?.*)?$/, "-800.webp$1");

function shotHTML(p, eager) {
  if (p.demo) {
    const v = p.demo, [w, h] = v.size || [1920, 1080];
    const poster = v.small === false ? v.poster : cardPoster(v.poster);
    return `<figure class="demo-video" itemscope itemtype="https://schema.org/VideoObject">
      <video class="demo-video__player" muted loop playsinline preload="none" ${eager ? "poster" : "data-poster"}="${esc(poster)}" width="${w}" height="${h}" aria-label="${esc(v.label)}" data-autoplay-lazy>
        ${v.webm ? `<source data-src="${esc(v.webm)}" type="video/webm">` : ""}
        <source data-src="${esc(v.mp4)}" type="video/mp4">
        ${v.captions ? `<track kind="captions" data-src="${esc(v.captions)}" srclang="en" label="English" default>` : ""}
      </video>
      <button class="demo-video__sound" type="button" aria-label="Play with sound">▶ Play with sound</button>
    </figure>`;
  }
  if (!p.image) {
    return `<div class="pc-shot pc-type"><span class="tp-title">${esc(p.title)}</span></div>`;
  }
  const size = p.imageSize || [800, 500];
  const kind = shotKind(size);
  const small = size[0] >= 1600 && p.small !== false;
  return `<button type="button" class="pc-shot zoom ${kind}" data-src="${esc(p.image)}" data-alt="${esc(p.imageAlt)}" aria-label="Open full-size image: ${esc(p.imageAlt)}">
      <img src="${esc(small ? smallShot(p.image) : p.image)}"${small ? ` srcset="${esc(smallShot(p.image))} 800w, ${esc(p.image)} ${size[0]}w" sizes="(max-width: 767px) 92vw, 560px"` : ""} width="${size[0]}" height="${size[1]}" alt="${esc(p.imageAlt)}" ${eager ? "" : 'loading="lazy"'} decoding="async">
    </button>${kind === "tall" ? '<span class="pc-hint" aria-hidden="true">Hover to scroll ↓</span>' : ""}`;
}

const linkHTML = (p) => (p.links || []).map(([t, u]) => `<a class="more" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("");
const transcriptHTML = (p) => p.demo && p.demo.transcript ? `<details class="demo-transcript"><summary>Video transcript</summary><p>${esc(p.demo.transcript)}</p></details>` : "";

// results chart on a top card: bars from 0 to max (number after each bar), or a timeline of spans; big number on the right
function resultsHTML(r) {
  const rows = r.rows.map((row) => r.timeline
    ? `<span class="res-l">${esc(row.label)}</span><span class="res-track res-tl"><i class="hl" style="left:${row.start}%;width:${row.width}%"></i></span>`
    : `<span class="res-l">${esc(row.label)}</span><span class="res-track"><i${row.hl ? ' class="hl"' : ""} style="--f:${row.value / r.max}"></i><em>${esc(row.text)}</em></span>`).join("");
  const axis = r.timeline && r.axis ? `<span></span><span class="res-axis">${r.axis.map((a) => `<span>${esc(a)}</span>`).join("")}</span>` : "";
  return `<div class="pc-res" role="img" aria-label="${esc(r.aria)}">
        <p class="res-h"><b>${esc(r.title)}</b> <span>${esc(r.note)}</span></p>
        <div class="res-grid">
          <div class="res-bars${r.timeline ? " is-tl" : ""}">${rows}${axis}</div>
          <div class="res-big"><b>${esc(r.big)}</b><span>${esc(r.bigNote)}</span></div>
        </div>
      </div>`;
}

// top row: two equal cards side by side, media edge to edge on top, text below;
// the link and a "Details +" toggle share the last line, the description opens under it
function duoHTML(p, i) {
  return `<li class="pc pc-duo">
    <div class="pc-stage">
      <div class="pc-frame">
        <div class="pc-bar" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="pc-view">${shotHTML(p, true)}</div>
      </div>
    </div>
    <div class="pc-body">
      <div class="pc-tags"><span class="chip ${esc(p.tagType)}">${esc(p.tag)}</span></div>
      <h3>${esc(p.title)}</h3>
      ${p.results ? resultsHTML(p.results) : `<p class="pc-sum">${esc(summary(p))}</p>`}
      <div class="stack">${p.stack.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="pc-row">
        <div class="pc-links">${linkHTML(p)}</div>
        <button class="pc-dt" type="button" aria-expanded="false" aria-controls="pc-dp-${i}">Details</button>
      </div>
      <div class="pc-dp" id="pc-dp-${i}" hidden><p>${esc(p.desc)}</p>${transcriptHTML(p)}</div>
    </div>
  </li>`;
}

function cardHTML(p, i) {
  if (i < 2) return duoHTML(p, i);
  const links = p.links ? `<div class="pc-links">${linkHTML(p)}</div>` : "";
  return `<li class="pc">
    <div class="pc-stage">
      <div class="pc-frame">
        <div class="pc-bar" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="pc-view">${shotHTML(p, i < 3)}</div>
      </div>
    </div>
    <div class="pc-body">
      <div class="pc-tags"><span class="chip ${esc(p.tagType)}">${esc(p.tag)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p class="pc-sum">${esc(summary(p))}</p>
      <details class="pc-more"><summary>Details</summary><p>${esc(p.desc)}</p>${transcriptHTML(p)}</details>
      <div class="stack">${p.stack.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      ${links}
    </div>
  </li>`;
}

function renderProjects() {
  const grid = document.getElementById("pgrid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(cardHTML).join("");

  // fade each card up once as it enters; cards arriving together are staggered 60 ms apart
  const cards = [...grid.children];
  if (reduceMotion || !("IntersectionObserver" in window)) { cards.forEach((c) => c.classList.add("in")); return; }
  grid.classList.add("will-fade");
  const io = new IntersectionObserver((entries) => {
    let n = 0;
    entries.filter((e) => e.isIntersecting)
      .sort((a, b) => cards.indexOf(a.target) - cards.indexOf(b.target))
      .forEach((e) => {
        e.target.style.transitionDelay = `${n++ * 60}ms`;
        e.target.classList.add("in");
        io.unobserve(e.target);
        // once faded in, drop the delay so hover reacts immediately
        setTimeout(() => { e.target.style.transitionDelay = ""; }, 600 + n * 60);
      });
  }, { rootMargin: "0px 0px -6% 0px" });
  cards.forEach((c) => io.observe(c));
}

/* ---------- Project demo video ----------
   Loads when ~200px from the viewport, plays muted on loop, pauses off-screen.
   Reduced motion: poster only until the button is pressed.
   Button (or the video) restarts from 0 with sound; pressing again mutes.
   Captions are burned into the video, so the track stays loaded but hidden. */
function demoVideos() {
  document.querySelectorAll("video[data-autoplay-lazy]").forEach((video) => {
    const btn = video.parentElement.querySelector(".demo-video__sound");
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      video.querySelectorAll("source[data-src], track[data-src]").forEach((s) => { s.src = s.dataset.src; });
      video.load();
    };
    const play = () => { const r = video.play(); if (r) r.catch(() => {}); };
    const hideTrack = () => { if (video.textTracks[0]) video.textTracks[0].mode = "hidden"; };
    const setBtn = () => {
      const on = !video.muted && !video.paused;
      btn.textContent = on ? "🔇 Mute" : "▶ Play with sound";
      btn.setAttribute("aria-label", on ? "Mute" : "Play with sound");
    };
    const toggle = () => {
      load();
      if (video.muted || video.paused) {
        // only one demo talks at a time: mute the others (they keep looping silently)
        document.querySelectorAll("video[data-autoplay-lazy]").forEach((v) => { if (v !== video) v.muted = true; });
        video.currentTime = 0; video.muted = false; play();
      }
      else { video.muted = true; if (reduceMotion) video.pause(); }
      hideTrack(); setBtn();
    };
    btn.addEventListener("click", toggle);
    video.addEventListener("click", toggle);
    ["play", "pause", "volumechange"].forEach((e) => video.addEventListener(e, setBtn));
    hideTrack();
    // off-screen cards get their poster a screen early, not on page load
    if (video.dataset.poster) {
      if (!("IntersectionObserver" in window)) video.poster = video.dataset.poster;
      else new IntersectionObserver((entries, o) => {
        if (entries[0].isIntersecting) { video.poster = video.dataset.poster; o.disconnect(); }
      }, { rootMargin: "800px 0px" }).observe(video);
    }
    // never during page load: start watching once the page has finished loading
    const watch = () => {
      if (!("IntersectionObserver" in window)) { load(); if (!reduceMotion) play(); return; }
      new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { if (!reduceMotion) { load(); play(); } }
        else if (!video.paused) video.pause();
      }), { rootMargin: "200px 0px" }).observe(video);
    };
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch, { once: true });
  });
}

/* ---------- Lightbox ---------- */
function lightbox() {
  const dlg = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const close = document.getElementById("lightbox-close");
  if (!dlg || typeof dlg.showModal !== "function") return;
  document.addEventListener("click", (e) => {
    const z = e.target.closest(".zoom");
    if (!z) return;
    img.src = z.dataset.src; img.alt = z.dataset.alt || "";
    dlg.classList.toggle("lb-compact", z.classList.contains("fbp-frame"));
    dlg.showModal();
  });
  // Esc closes natively; a click on the backdrop lands on the dialog itself
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target === img) dlg.close(); });
  if (close) close.addEventListener("click", () => dlg.close());
}

/* ---------- Top-row cards: "Details +" opens the description under the link row ---------- */
function duoDetails() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".pc-dt");
    if (!btn) return;
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    if (panel) panel.hidden = !open;
  });
}

/* 3D simplex noise (Stefan Gustavson's reference version), same seed every time: shared by both contour drawings */
function makeNoise() {
  const perm = new Uint8Array(512);
  {
    const p = new Uint8Array(256).map((_, i) => i);
    let seed = 1337;
    for (let i = 255; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  }
  const G = [1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1];
  const F3 = 1 / 3, G3 = 1 / 6;
  function noise(x, y, z) {
    const s = (x + y + z) * F3;
    const i = Math.floor(x + s), j = Math.floor(y + s), k = Math.floor(z + s);
    const t = (i + j + k) * G3;
    const x0 = x - i + t, y0 = y - j + t, z0 = z - k + t;
    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
      else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; }
      else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; }
    } else {
      if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; }
      else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; }
      else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
    }
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3;
    const x3 = x0 - 1 + 3 * G3, y3 = y0 - 1 + 3 * G3, z3 = z0 - 1 + 3 * G3;
    const ii = i & 255, jj = j & 255, kk = k & 255;
    let n = 0, tt, g;
    tt = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
    if (tt > 0) { g = (perm[ii + perm[jj + perm[kk]]] % 12) * 3; tt *= tt; n += tt * tt * (G[g] * x0 + G[g + 1] * y0 + G[g + 2] * z0); }
    tt = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
    if (tt > 0) { g = (perm[ii + i1 + perm[jj + j1 + perm[kk + k1]]] % 12) * 3; tt *= tt; n += tt * tt * (G[g] * x1 + G[g + 1] * y1 + G[g + 2] * z1); }
    tt = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
    if (tt > 0) { g = (perm[ii + i2 + perm[jj + j2 + perm[kk + k2]]] % 12) * 3; tt *= tt; n += tt * tt * (G[g] * x2 + G[g + 1] * y2 + G[g + 2] * z2); }
    tt = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
    if (tt > 0) { g = (perm[ii + 1 + perm[jj + 1 + perm[kk + 1]]] % 12) * 3; tt *= tt; n += tt * tt * (G[g] * x3 + G[g + 1] * y3 + G[g + 2] * z3); }
    return 32 * n; // about -1..1
  }
  return noise;
}

/* ---------- Contour background: drifting map lines that bend around the cursor ---------- */
function contour() {
  const cv = document.getElementById("contour");
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext("2d");

  const noise = makeNoise();

  const LEVELS = 12;
  const SCALE = 1 / 380;        // noise units per CSS px: hills a few hundred px across
  const CYCLE = 60000;          // ms for one full drift loop
  const RADIUS = 220;           // cursor influence, CSS px
  const BUMP = 0.55;            // how far the cursor pushes the field up
  const LO = -0.75, STEP = 1.5 / (LEVELS - 1);
  // stroke colours: index 0 is the normal line, 1..6 blend towards the darkened yellow near the cursor
  const INK = [17, 17, 17, 0.10], GOLD = [201, 162, 39, 0.70];
  const BANDS = 6;
  const COLORS = [INK, ...Array.from({ length: BANDS }, (_, b) => {
    const t = (b + 1) / BANDS;
    return INK.map((v, k) => v + (GOLD[k] - v) * t);
  })].map(([r, g, b, a]) => `rgba(${r | 0},${g | 0},${b | 0},${a.toFixed(3)})`);
  // marching-squares edge pairs per case (edges: 0 top, 1 right, 2 bottom, 3 left)
  const CASES = [[], [3, 2], [2, 1], [3, 1], [0, 1], [0, 1, 3, 2], [0, 2], [0, 3], [0, 3], [0, 2], [0, 3, 1, 2], [0, 1], [3, 1], [1, 2], [3, 2], []];

  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  let W = 0, H = 0, dpr = 1, cell = 14, cols = 0, rows = 0, field = new Float32Array(0);
  const mouse = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, on: 0, target: 0 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    grid();
  }
  function grid() {
    cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1;
    field = new Float32Array(cols * rows);
  }

  function draw(now) {
    const a = (now % CYCLE) / CYCLE * Math.PI * 2;
    const ox = Math.cos(a) * 0.9, oy = Math.sin(a) * 0.9, oz = Math.sin(a) * 0.5;
    const R2 = RADIUS * RADIUS, mx = mouse.x, my = mouse.y, amp = BUMP * mouse.on;

    for (let j = 0; j < rows; j++) {
      const y = j * cell;
      for (let i = 0; i < cols; i++) {
        const x = i * cell;
        let v = noise(x * SCALE + ox, y * SCALE + oy, oz);
        if (amp > 0) {
          const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
          if (d2 < R2) { const f = 1 - d2 / R2; v += amp * f * f; }
        }
        field[j * cols + i] = v;
      }
    }

    const paths = COLORS.map(() => new Path2D());
    const near = amp > 0;
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const k = j * cols + i;
        const va = field[k], vb = field[k + 1], vc = field[k + cols + 1], vd = field[k + cols];
        const lo = Math.min(va, vb, vc, vd), hi = Math.max(va, vb, vc, vd);
        let l0 = Math.ceil((lo - LO) / STEP), l1 = Math.floor((hi - LO) / STEP);
        if (l0 < 0) l0 = 0;
        if (l1 > LEVELS - 1) l1 = LEVELS - 1;
        if (l0 > l1) continue;
        const x = i * cell, y = j * cell;
        let path = paths[0];
        if (near) {
          const dx = x + cell / 2 - mx, dy = y + cell / 2 - my, d = Math.sqrt(dx * dx + dy * dy);
          // full gold over the inner half of the radius, fading to the normal grey at the edge
          if (d < RADIUS) path = paths[1 + Math.min(BANDS - 1, Math.floor(Math.min(1, (1 - d / RADIUS) * 2) * mouse.on * BANDS))];
        }
        for (let l = l0; l <= l1; l++) {
          const L = LO + l * STEP;
          const c = (va > L ? 8 : 0) | (vb > L ? 4 : 0) | (vc > L ? 2 : 0) | (vd > L ? 1 : 0);
          const segs = CASES[c];
          for (let s = 0; s < segs.length; s += 2) {
            for (let e = 0; e < 2; e++) {
              const edge = segs[s + e];
              let px, py;
              if (edge === 0) { px = x + cell * (L - va) / (vb - va); py = y; }
              else if (edge === 1) { px = x + cell; py = y + cell * (L - vb) / (vc - vb); }
              else if (edge === 2) { px = x + cell * (L - vd) / (vc - vd); py = y + cell; }
              else { px = x; py = y + cell * (L - va) / (vd - va); }
              if (e === 0) path.moveTo(px, py); else path.lineTo(px, py);
            }
          }
        }
      }
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineWidth = 1;
    paths.forEach((p, n) => { ctx.strokeStyle = COLORS[n]; ctx.stroke(p); });
  }

  resize();
  let rt = 0;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => { resize(); if (reduceMotion) draw(0); }, 120);
  });

  // reduced motion: one static drawing, no drift, no cursor
  if (reduceMotion) { draw(0); return; }

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !finePointer.matches) return;
    mouse.tx = e.clientX; mouse.ty = e.clientY;
    if (mouse.target === 0) { mouse.x = mouse.tx; mouse.y = mouse.ty; } // appear where the cursor is, don't fly in
    mouse.target = 1;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { mouse.target = 0; });
  window.addEventListener("blur", () => { mouse.target = 0; });

  // 30 fps cap; if a frame keeps taking too long, use coarser cells
  const FRAME = 1000 / 30;
  let last = 0, raf = 0, slow = 0, t0 = performance.now(), paused = 0;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (now - last < FRAME - 2) return;
    last = now;
    mouse.x += (mouse.tx - mouse.x) * 0.12;
    mouse.y += (mouse.ty - mouse.y) * 0.12;
    mouse.on += (mouse.target - mouse.on) * 0.12;
    if (mouse.on < 0.01 && mouse.target === 0) mouse.on = 0;
    const s = performance.now();
    draw(now - t0);
    const took = performance.now() - s;
    slow = took > 14 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 8 && cell < 28) { cell = Math.min(28, Math.round(cell * 1.3)); grid(); slow = 0; }
  }
  raf = requestAnimationFrame(tick);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { cancelAnimationFrame(raf); paused = performance.now(); }
    else { t0 += performance.now() - paused; last = 0; raf = requestAnimationFrame(tick); } // resume where the drift left off
  });
}

/* ---------- Name block: gold construction lines around I'M MAHNOOR ----------
   The block is drawn in its final state by CSS; this only places the lines, frame, corners and
   cross from the font's real metrics, and again whenever the size or font changes. */
function nameBlock() {
  const wm = document.getElementById("wm");
  const row = document.getElementById("wm-row");
  const name = document.getElementById("wm-name");
  const layer = document.getElementById("wm-layer");
  if (!wm || !row || !name || !layer) return;
  const im = row.querySelector(".im");
  const marker = name.querySelector(".wm-base");
  const ctx = document.createElement("canvas").getContext("2d"); // used only to measure text, never drawn

  // five guide lines: top and bottom of the font box dashed, the other three solid
  const KEYS = ["asc", "cap", "xh", "base", "desc"];
  layer.innerHTML =
    KEYS.map((k) => `<span class="wm-line${k === "asc" || k === "desc" ? " dash" : ""}" data-k="${k}"></span>`).join("") +
    '<span class="wm-frame"></span>' +
    '<span class="wm-corner"></span><span class="wm-corner"></span><span class="wm-corner"></span><span class="wm-corner"></span>' +
    '<span class="wm-cross"></span>';
  const lines = [...layer.querySelectorAll(".wm-line")];
  const frame = layer.querySelector(".wm-frame");
  const corners = [...layer.querySelectorAll(".wm-corner")];
  const cross = layer.querySelector(".wm-cross");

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
  }

  measure();
  let raf = 0;
  const remeasure = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
  if ("ResizeObserver" in window) new ResizeObserver(remeasure).observe(wm);
  window.addEventListener("resize", remeasure);
  if (document.fonts) {
    if (document.fonts.ready) document.fonts.ready.then(remeasure);
    if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", remeasure);
  }
}

/* ---------- Sticker photo: fallback + protection ---------- */
// The photo is a CSS background, so a probe image tells us if the cutout failed to load;
// then the CSS switches to the plain photo in a circle (.no-cutout).
function portraitFallback() {
  const fig = document.getElementById("portrait");
  if (!fig) return;
  const probe = new Image();
  probe.addEventListener("error", () => fig.classList.add("no-cutout"), { once: true });
  probe.src = document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp")
    ? (matchMedia("(max-width: 767px)").matches ? "assets/mahnoor-cutout-440.webp" : "assets/mahnoor-cutout.webp")
    : "assets/mahnoor-cutout.png";
}

// Photos and videos of me: no right-click menu, no drag (on those elements only, not the page)
function protectPhotos() {
  const stop = (e) => { if (e.target.closest(".protect-photo")) e.preventDefault(); };
  document.addEventListener("contextmenu", stop);
  document.addEventListener("dragstart", stop);
}

/* ---------- Instagram fan: muted preview loops + full reel in a lightbox ---------- */
const hexToRgb = (h) => { const n = parseInt(h.replace("#", ""), 16); return `${n >> 16} ${(n >> 8) & 255} ${n & 255}`; };
const WAVE = [5, 9, 14, 8, 12, 16, 10, 6, 13, 9, 5, 11]; // bar heights in px, decorative
const reelFile = (n, kind) => `public/reels/reel-${n}${kind}`;
// the arc for however many cards are shown: outer cards tilt more and sit lower
const ARC = { 1: [[0, 0]], 2: [[-2, 4], [2, 4]], 3: [[-5, 18], [0, 0], [5, 18]], 4: [[-5, 18], [-2, 4], [2, 4], [5, 18]],
  5: [[-5, 18], [-2, 4], [0, 0], [2, 4], [5, 18]], 6: [[-8, 44], [-5, 18], [-2, 4], [2, 4], [5, 18], [8, 44]] };

function renderReels() {
  const fan = document.getElementById("ig-fan");
  if (!fan) return;
  const list = REELS.filter((r) => r.ready);
  const arc = ARC[list.length] || [];
  fan.innerHTML = list.map((r, i) => {
    const [rot, y] = arc[i] || [0, 0];
    return `
    <li class="ig-card" style="--tint:${hexToRgb(r.tint)};--r:${rot}deg;--y:${y}px">
      <a href="${esc(r.url)}" target="_blank" rel="noopener" data-reel="${r.n}" aria-label="${esc(`Play reel: ${r.title}, ${r.views}`)}">
        <video class="protect-photo" muted loop playsinline disablepictureinpicture preload="none" aria-hidden="true" data-n="${r.n}"></video>
        <span class="ig-shade" aria-hidden="true"></span>
        <span class="ig-top"><b>${esc(r.category)}</b><span>@mahnoor.ships</span></span>
        <span class="ig-bottom">
          <b class="ig-title">${esc(r.title)}</b>
          <span class="ig-line">${esc(r.line)}</span>
          <span class="ig-row">
            <span class="ig-play" aria-hidden="true"></span>
            <span class="ig-wave" aria-hidden="true">${WAVE.map((h) => `<i style="height:${h}px"></i>`).join("")}</span>
            <span class="ig-views mono">${esc(r.views)}</span>
          </span>
        </span>
      </a>
    </li>`;
  }).join("");
  reelPreviews(fan);
  reelPlayer(fan);
}

// Previews: posters once the section is near; video only after the page has fully loaded,
// only near the screen, and never on Save-Data / 2g / 3g or with reduced motion (posters only then).
function reelPreviews(fan) {
  const videos = [...fan.querySelectorAll("video")];
  if (!videos.length) return;
  const conn = navigator.connection || {};
  const postersOnly = reduceMotion || conn.saveData === true || /(^|-)(2g|3g)$/.test(conn.effectiveType || "");
  const phone = matchMedia("(max-width: 767px)");
  const near = new Set(), inRow = new Set();
  let loaded = document.readyState === "complete";

  const setPoster = (v) => { if (!v.poster) v.poster = reelFile(v.dataset.n, ".webp"); };
  const update = () => {
    videos.forEach((v) => {
      // on phones only the card actually in view in the row plays
      const want = !postersOnly && loaded && near.has(v) && (!phone.matches || inRow.has(v));
      if (want) {
        if (!v.dataset.src) {
          v.dataset.src = "1";
          v.innerHTML = `<source src="${reelFile(v.dataset.n, "-preview.webm")}" type="video/webm"><source src="${reelFile(v.dataset.n, "-preview.mp4")}" type="video/mp4">`;
          v.load();
        }
        if (v.paused) v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    });
  };

  if (!("IntersectionObserver" in window)) { videos.forEach(setPoster); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { setPoster(e.target); near.add(e.target); } else near.delete(e.target);
    });
    update();
  }, { rootMargin: "200px" });
  const rowIo = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.intersectionRatio >= 0.6 ? inRow.add(e.target) : inRow.delete(e.target)));
    update();
  }, { root: fan, threshold: [0, 0.6, 1] });
  videos.forEach((v) => { io.observe(v); rowIo.observe(v); });
  phone.addEventListener("change", update);
  if (!loaded) window.addEventListener("load", () => { loaded = true; update(); }, { once: true });
  document.addEventListener("visibilitychange", () => { if (document.hidden) videos.forEach((v) => v.pause()); else update(); });
}

// Full reel: loaded only when a card is clicked; stopped and unloaded on close.
function reelPlayer(fan) {
  const dlg = document.getElementById("reel-lb");
  const vid = document.getElementById("reel-lb-video");
  const ig = document.getElementById("reel-lb-ig");
  const close = document.getElementById("reel-lb-close");
  if (!dlg || typeof dlg.showModal !== "function") return; // old browsers: the card link opens Instagram
  fan.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-reel]");
    if (!a) return;
    e.preventDefault();
    const r = REELS.find((x) => String(x.n) === a.dataset.reel);
    vid.poster = reelFile(r.n, ".webp");
    vid.src = reelFile(r.n, "-full.mp4");
    ig.href = r.url;
    dlg.setAttribute("aria-label", `Reel: ${r.title}`);
    dlg.showModal();
    vid.play().catch(() => {});
  });
  const stop = () => { vid.pause(); vid.removeAttribute("src"); vid.load(); };
  dlg.addEventListener("close", stop); // covers ×, Esc and click outside
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  close.addEventListener("click", () => dlg.close());
}

/* ---------- Feedback panel: auto-advancing preview / tiles / quote ---------- */
// The progress bar's CSS animation is the clock: when it ends, the next item shows.
// It only runs while the panel is in view, not hovered or focused, and not held after a click.
function feedbackPanel() {
  const root = document.getElementById("fbp");
  if (!root || !FEEDBACK.length) return;
  const n = FEEDBACK.length;
  const src = (f) => `assets/feedback/trimmed/${f.file}`;
  const pad = (k) => String(k).padStart(2, "0");
  const alt = (f) => `${f.platform} ${f.platform === "X" ? "reply" : "comment"} by ${f.name}: ${f.quote}`;
  const mark = (f) => {
    const k = f.hl ? f.quote.indexOf(f.hl) : -1;
    if (k < 0) return esc(f.quote);
    return `${esc(f.quote.slice(0, k))}<mark>${esc(f.hl)}</mark>${esc(f.quote.slice(k + f.hl.length))}`;
  };

  root.innerHTML = `
    <div class="fbp-col fbp-post">
      <span class="fbp-step">01 / Post</span>
      <button type="button" class="fbp-frame zoom" aria-label="Open the full screenshot">
        ${FEEDBACK.map((f, i) => `<img src="${esc(src(f))}" width="${f.size[0]}" height="${f.size[1]}" alt="" loading="lazy" decoding="async" data-i="${i}">`).join("")}
        <span class="fbp-pos" aria-hidden="true"></span>
      </button>
      <div class="fbp-bar" aria-hidden="true"><i></i></div>
    </div>
    <div class="fbp-col fbp-reacts">
      <span class="fbp-step">02 / Reactions</span>
      <div class="fbp-tiles" role="group" aria-label="Choose a comment">
        ${FEEDBACK.map((f, i) => `<button type="button" class="fbp-tile" data-i="${i}" aria-label="${esc(f.name)}, ${esc(f.platform)}">
          <span class="fbp-thumb"><img src="${esc(f.tile ? `assets/feedback/${f.tile}` : src(f))}" width="${(f.tileSize || f.size)[0]}" height="${(f.tileSize || f.size)[1]}" alt="" loading="lazy" decoding="async"></span>
          <span class="fbp-cap">${esc(f.short)} · ${esc(f.platform)}</span>
        </button>`).join("")}
      </div>
    </div>
    <div class="fbp-col fbp-says">
      <span class="fbp-step">03 / What they said</span>
      <div class="fbp-stack">
        ${FEEDBACK.map((f, i) => `<figure class="fbp-item" data-i="${i}">
          <figcaption class="fbp-who"><b>${esc(f.name)}</b><span>${esc(f.role)}</span><em class="fbp-plat ${f.platform === "X" ? "x" : "li"}">${esc(f.platform)}</em></figcaption>
          <blockquote>${mark(f)}</blockquote>
          ${f.highlight ? '<span class="fbp-hl">Highlight</span>' : `<span class="fbp-foot">${f.platform === "X" ? "Public reply" : "Public comment"} · ${esc(f.platform)}</span>`}
        </figure>`).join("")}
      </div>
    </div>`;

  const frame = root.querySelector(".fbp-frame");
  const pos = root.querySelector(".fbp-pos");
  const bar = root.querySelector(".fbp-bar i");
  const shots = [...frame.querySelectorAll("img")];
  const tiles = [...root.querySelectorAll(".fbp-tile")];
  const items = [...root.querySelectorAll(".fbp-item")];
  const stack = root.querySelector(".fbp-stack");
  let cur = -1, inView = false, hover = false, focus = false, held = false, holdTimer = 0;

  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  function show(i, user) {
    i = (i + n) % n;
    if (i === cur) return;
    const f = FEEDBACK[i];
    if (cur >= 0) { shots[cur].classList.remove("on"); tiles[cur].classList.remove("on"); tiles[cur].removeAttribute("aria-current"); items[cur].classList.remove("on"); }
    cur = i;
    shots[i].classList.add("on");
    tiles[i].classList.add("on"); tiles[i].setAttribute("aria-current", "true");
    restart(items[i], "on");
    pos.textContent = `${f.platform.toUpperCase()} · ${pad(i + 1)} / ${pad(n)}`;
    frame.dataset.src = src(f); frame.dataset.alt = alt(f);
    frame.setAttribute("aria-label", `Open the full screenshot: ${f.name}`);
    // announce only changes the visitor made, not the automatic ones
    stack.setAttribute("aria-live", user ? "polite" : "off");
    // keep the active tile visible in the mobile scroll row without moving the page
    const row = tiles[i].parentElement;
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tiles[i].offsetLeft - row.offsetLeft - 8, behavior: reduceMotion ? "auto" : "smooth" });
    if (!reduceMotion) restart(bar, "go");
  }

  function sync() {
    root.classList.toggle("running", !reduceMotion && inView && !hover && !focus && !held);
  }

  function hold() {
    held = true; clearTimeout(holdTimer);
    holdTimer = setTimeout(() => { held = false; sync(); }, 10000);
    sync();
  }

  bar.addEventListener("animationend", () => show(cur + 1));

  tiles.forEach((t, i) => {
    t.addEventListener("click", () => { show(i, true); hold(); });
    t.addEventListener("keydown", (e) => {
      const cols = getComputedStyle(t.parentElement).gridAutoFlow.startsWith("column") ? 1 : 3;
      const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols, Home: -i, End: n - 1 - i }[e.key];
      if (step === undefined) return;
      e.preventDefault();
      const j = (i + step + n) % n;
      tiles[j].focus(); show(j, true); hold();
    });
  });

  root.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hover = true; sync(); } });
  root.addEventListener("pointerleave", () => { hover = false; sync(); });
  // keyboard focus pauses (a mouse click on a tile only holds for 10 s)
  root.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) { focus = true; sync(); } });
  root.addEventListener("focusout", (e) => { if (!root.contains(e.relatedTarget)) { focus = false; sync(); } });

  if (reduceMotion) root.classList.add("still");
  show(0);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.35 }).observe(root);
  } else { inView = true; sync(); }
}

/* ---------- Auto-scrolling slider (teams) ---------- */
function sliders() {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const track = slider.querySelector("[data-track]");
    const group = slider.querySelector("[data-group]");
    const viewport = slider.querySelector("[data-viewport]");
    if (!track || !group || !viewport) return;
    const speed = parseFloat(slider.dataset.speed) || 30;

    const setDuration = () => {
      const width = group.getBoundingClientRect().width;
      if (width > 0) track.style.setProperty("--slider-duration", `${width / speed}s`);
    };
    setDuration();
    group.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", setDuration, { once: true });
    });

    if ("ResizeObserver" in window) {
      new ResizeObserver(setDuration).observe(group);
    } else {
      window.addEventListener("resize", setDuration);
    }

    viewport.addEventListener("touchstart", () => slider.classList.add("touching"), { passive: true });
    viewport.addEventListener("touchend", () => slider.classList.remove("touching"), { passive: true });
    viewport.addEventListener("touchcancel", () => slider.classList.remove("touching"), { passive: true });
  });
}

/* ---------- CV modal ("View CV") ----------
   Desktop: the PDF opens in a modal (loaded on first open). Phones (< 768px): the link's
   own target="_blank" opens the PDF in a new tab, since mobile browsers show PDFs in iframes badly.
   Every [data-cv] link gets this behaviour. */
function cvModal() {
  const dlg = document.getElementById("cv-modal");
  const frame = document.getElementById("cv-frame");
  const closeBtn = document.getElementById("cv-close");
  if (!dlg || !frame || typeof dlg.showModal !== "function") return; // old browsers: plain link to the PDF
  const phone = matchMedia("(max-width: 767px)");
  let opener = null;

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-cv]");
    if (!link || phone.matches || e.metaKey || e.ctrlKey || e.shiftKey) return; // phones / new-tab clicks: default link
    e.preventDefault();
    opener = link;
    if (!frame.getAttribute("src")) frame.src = `${link.getAttribute("href")}#navpanes=0&view=FitH`; // no thumbnail sidebar, fit to width
    document.documentElement.classList.add("cv-open");
    dlg.showModal();
    closeBtn.focus();
  });
  const close = () => { if (dlg.open) dlg.close(); };
  closeBtn.addEventListener("click", close);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); }); // dark overlay
  dlg.addEventListener("close", () => { // also runs on Esc
    document.documentElement.classList.remove("cv-open");
    if (opener && opener.focus) opener.focus();
  });
  // focus trap: Tab cycles through the download button, × and the PDF
  dlg.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const items = [...dlg.querySelectorAll("a[href], button, iframe")];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ---------- Booking modal ("Book a call") ----------
   The visitor picks a timezone (defaults to their browser's). Slots are 30 minutes, 09:00 to 21:00 in THAT timezone
   (last start 20:30), minus anything in the past and anything touching 01:00-08:00 Pakistan time (sleeping hours).
   Keep in sync with DAY_START / DAY_END / SLEEP_* in api/book.js, which re-checks every booking.
   Posts JSON to /api/book. Without JS the buttons fall back to a mailto link. */
const BOOK_OWNER_TZ = "Asia/Karachi";
const BOOK_EMAIL = "mahnouor@gmail.com";
const BOOK_DAY_START = 9 * 60, BOOK_DAY_END = 21 * 60;   // minutes, visitor time
const BOOK_SLEEP = [1 * 60, 8 * 60];                      // minutes, Pakistan time
const BOOK_MINUTES = 30;
const BOOK_COMMON_TZ = ["America/New_York", "America/Los_Angeles", "Europe/London", "Europe/Berlin", "Asia/Dubai", "Australia/Sydney", "Asia/Karachi"];

// offset of a timezone from UTC (ms) at a given instant
function tzOffsetMs(instant, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })
    .formatToParts(instant).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - instant.getTime();
}
// "2026-12-05" + "16:30" in tz -> Date
function zonedToDate(date, time, tz) {
  const [y, mo, d] = date.split("-").map(Number), [h, mi] = time.split(":").map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  let t = guess - tzOffsetMs(new Date(guess), tz);
  t = guess - tzOffsetMs(new Date(t), tz);
  return new Date(t);
}
// wall-clock minutes after midnight of an instant in tz
const minutesIn = (d, tz) => { const off = tzOffsetMs(d, tz) / 60000; return (((d.getTime() / 60000 + off) % 1440) + 1440) % 1440; };
// "GMT-5", "GMT+5:30", "GMT"
function gmtLabel(tz, at = new Date()) {
  const m = Math.round(tzOffsetMs(at, tz) / 60000);
  if (!m) return "GMT+0";
  const a = Math.abs(m);
  return `GMT${m < 0 ? "-" : "+"}${Math.floor(a / 60)}${a % 60 ? `:${String(a % 60).padStart(2, "0")}` : ""}`;
}
const tzName = (tz) => tz;

function booking() {
  const dlg = document.getElementById("book");
  const form = document.getElementById("book-form");
  if (!dlg || !form || typeof dlg.showModal !== "function") return; // old browsers keep the mailto fallback
  const $ = (id) => document.getElementById(id);
  const browserTz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch { return "UTC"; } })();
  const zoneIn = $("bk-zone"), dateIn = $("bk-date"), timeIn = $("bk-time"), notes = $("bk-notes"), submit = $("book-submit"), alertBox = $("book-error");
  const formView = dlg.querySelector(".book-form-view"), done = $("book-done");
  let opener = null;

  const zone = () => zoneIn.value || browserTz;
  const isoIn = (d, tz) => new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  const fmtTime = (d, tz) => new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", hour12: true, timeZone: tz }).format(d);
  const fmtDate = (d, tz) => new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long", timeZone: tz }).format(d);

  // Timezone list: a few common ones first (the visitor's own on top), then every zone the browser knows
  function fillZones() {
    if (zoneIn.options.length) return;
    let all = [];
    try { all = Intl.supportedValuesOf("timeZone"); } catch { all = []; }
    if (!all.length) all = BOOK_COMMON_TZ.slice();
    const ok = (tz) => { try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); return true; } catch { return false; } };
    const common = [...new Set([browserTz, ...BOOK_COMMON_TZ])].filter(ok);
    const now = new Date();
    const group = (label, list) => {
      const g = document.createElement("optgroup");
      g.label = label;
      list.forEach((tz) => g.appendChild(new Option(`${tzName(tz)} (${gmtLabel(tz, now)})`, tz)));
      zoneIn.appendChild(g);
    };
    group("Common", common);
    group("All time zones", all.filter((tz) => !common.includes(tz)));
    zoneIn.value = common[0];
  }

  function setErr(input, msg) {
    const e = $(`${input.id}-err`);
    if (e) e.textContent = msg || "";
    if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    if (msg && e) input.setAttribute("aria-errormessage", e.id);
  }

  // slots for the chosen date, in the chosen timezone
  function slotsFor(iso, tz) {
    const now = Date.now(), out = [];
    for (let m = BOOK_DAY_START; m + BOOK_MINUTES <= BOOK_DAY_END; m += 30) {
      const hhmm = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
      const at = zonedToDate(iso, hhmm, tz);
      if (minutesIn(at, tz) !== m || isoIn(at, tz) !== iso) continue;   // skipped by a DST change
      if (at.getTime() <= now) continue;                                 // already passed
      const pk = minutesIn(at, BOOK_OWNER_TZ);
      if (pk + BOOK_MINUTES > BOOK_SLEEP[0] && pk < BOOK_SLEEP[1]) continue; // my sleeping hours
      out.push(at);
    }
    return out;
  }

  function fillSlots() {
    const tz = zone(), iso = dateIn.value, prev = timeIn.value;
    dateIn.min = isoIn(new Date(), tz);
    $("bk-tz").textContent = `Times shown in ${tzName(tz)}. Your invite will use this timezone.`;
    timeIn.innerHTML = "";
    const add = (v, t) => timeIn.add(new Option(t, v));
    if (!iso) { add("", "Pick a date first"); return; }
    const slots = iso < dateIn.min ? [] : slotsFor(iso, tz);
    if (!slots.length) { add("", "No times left on this day"); return; }
    add("", "Choose a time");
    slots.forEach((at) => add(at.toISOString(), fmtTime(at, tz)));
    if (slots.some((at) => at.toISOString() === prev)) timeIn.value = prev;
  }

  function validate() {
    const f = form.elements;
    const checks = [
      [f.name, f.name.value.trim() ? "" : "Please enter your full name."],
      [f.email, !f.email.value.trim() ? "Please enter your work email." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()) ? "" : "That email doesn't look right."],
      [zoneIn, zoneIn.value ? "" : "Please pick your timezone."],
      [f.date, !f.date.value ? "Please pick a date." : f.date.value < dateIn.min ? "Please pick today or a later date." : ""],
      [f.time, !f.time.value ? "Please choose a time." : ""],
    ];
    let first = null;
    checks.forEach(([el, msg]) => { setErr(el, msg); if (msg && !first) first = el; });
    return first;
  }

  function open(e) {
    if (e) e.preventDefault();
    opener = document.activeElement;
    fillZones();
    fillSlots();
    formView.hidden = false; done.hidden = true; alertBox.hidden = true;
    document.documentElement.classList.add("book-open");
    dlg.showModal();
    $("bk-name").focus();
  }
  function close() { if (dlg.open) dlg.close(); }
  dlg.addEventListener("close", () => {
    document.documentElement.classList.remove("book-open");
    if (opener && opener.focus) opener.focus();
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-book]")) open(e);
    else if (e.target.closest("[data-book-close]")) close();
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); }); // backdrop
  // keep Tab inside the modal (the page behind is already inert while it is open)
  dlg.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const items = [...dlg.querySelectorAll("button, input, select, textarea, a[href]")].filter((el) => !el.disabled && el.tabIndex >= 0 && el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  zoneIn.addEventListener("change", () => { fillSlots(); setErr(timeIn, ""); });
  dateIn.addEventListener("change", () => { fillSlots(); setErr(dateIn, dateIn.value && dateIn.value < dateIn.min ? "Please pick today or a later date." : ""); });
  notes.addEventListener("input", () => { $("bk-count").textContent = notes.value.length; });
  form.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid")) setErr(e.target, ""); });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    alertBox.hidden = true;
    const bad = validate();
    if (bad) { bad.focus(); return; }
    const f = form.elements, tz = zone();
    const payload = { name: f.name.value.trim(), email: f.email.value.trim(), notes: f.notes.value.trim(), timeZone: tz, start: f.time.value, website: f.website.value };
    submit.disabled = true; submit.textContent = "Sending...";
    try {
      const r = await fetch("/api/book", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await r.json().catch(() => ({}));
      if (r.status === 503 && data.reason === "not_configured") throw Object.assign(new Error("off"), { off: true });
      if (!r.ok || !data.ok) throw Object.assign(new Error("failed"), { message400: r.status === 400 || r.status === 429 ? data.error : "" });
      const at = new Date(payload.start);
      $("book-done-text").textContent = `Booked for ${fmtDate(at, tz)}, ${fmtTime(at, tz)} (${tzName(tz)}). ${data.meet === false ? "A confirmation is in your email, and I'll send the Google Meet link shortly." : "The Google Meet link is in your email."}`;
      formView.hidden = true; done.hidden = false;
      $("book-done-title").focus();
      form.reset(); zoneIn.value = tz; $("bk-count").textContent = "0"; fillSlots();
    } catch (err) {
      const mail = `<a href="mailto:${BOOK_EMAIL}">${BOOK_EMAIL}</a>`;
      alertBox.innerHTML = err.off
        ? `Booking isn't switched on yet. Email me at ${mail} and I'll send a Meet link.`
        : `${err.message400 ? `${esc(err.message400)} ` : ""}Something went wrong. Email me directly at ${mail}.`;
      alertBox.hidden = false;
      alertBox.scrollIntoView({ block: "nearest" });
    } finally {
      submit.disabled = false; submit.textContent = "Request call";
    }
  });
}

/* ---------- Footer: static dark contour lines + MAHNOOR sized to the full viewport width ---------- */
function footerArt() {
  const foot = document.getElementById("contact");
  const cv = document.getElementById("sf-contour");
  const mark = document.getElementById("sf-mark"), word = document.getElementById("sf-mark-word");
  if (!foot) return;

  // wordmark: measure at 100px and scale so the word spans the viewport edge to edge
  function fitMark() {
    if (!mark || !word) return;
    mark.style.fontSize = "100px";
    const w = word.getBoundingClientRect().width;
    const vw = document.documentElement.clientWidth;
    if (w > 0) mark.style.fontSize = `${(100 * vw / w).toFixed(2)}px`;
  }

  const noise = cv && cv.getContext ? makeNoise() : null;
  const ctx = noise && cv.getContext("2d");
  const CASES = [[], [3, 2], [2, 1], [3, 1], [0, 1], [0, 1, 3, 2], [0, 2], [0, 3], [0, 3], [0, 2], [0, 3, 1, 2], [0, 1], [3, 1], [1, 2], [3, 2], []];
  const LEVELS = 12, SCALE = 1 / 380, LO = -0.75, STEP = 1.5 / (LEVELS - 1), CELL = 14;
  function drawLines() {
    if (!ctx) return;
    const W = foot.clientWidth, H = foot.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const cols = Math.ceil(W / CELL) + 1, rows = Math.ceil(H / CELL) + 1, f = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) f[j * cols + i] = noise(i * CELL * SCALE + 7.3, j * CELL * SCALE + 3.1, 0.4);
    const path = new Path2D();
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const k = j * cols + i, va = f[k], vb = f[k + 1], vc = f[k + cols + 1], vd = f[k + cols];
      let l0 = Math.max(0, Math.ceil((Math.min(va, vb, vc, vd) - LO) / STEP)), l1 = Math.min(LEVELS - 1, Math.floor((Math.max(va, vb, vc, vd) - LO) / STEP));
      const x = i * CELL, y = j * CELL;
      for (let l = l0; l <= l1; l++) {
        const L = LO + l * STEP, segs = CASES[(va > L ? 8 : 0) | (vb > L ? 4 : 0) | (vc > L ? 2 : 0) | (vd > L ? 1 : 0)];
        for (let s = 0; s < segs.length; s += 2) for (let e = 0; e < 2; e++) {
          const edge = segs[s + e];
          let px, py;
          if (edge === 0) { px = x + CELL * (L - va) / (vb - va); py = y; }
          else if (edge === 1) { px = x + CELL; py = y + CELL * (L - vb) / (vc - vb); }
          else if (edge === 2) { px = x + CELL * (L - vd) / (vc - vd); py = y + CELL; }
          else { px = x; py = y + CELL * (L - va) / (vd - va); }
          if (e === 0) path.moveTo(px, py); else path.lineTo(px, py);
        }
      }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = "#262624"; ctx.lineWidth = 1;
    ctx.stroke(path);
  }

  let lastW = 0, lastH = 0, rt = 0;
  const update = () => {
    fitMark();
    const W = foot.clientWidth, H = foot.clientHeight;
    if (W !== lastW || H !== lastH) { lastW = W; lastH = H; drawLines(); }
  };
  update();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(update, 120); });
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

contour();
footerArt();
portraitFallback();
protectPhotos();
booking();
cvModal();
nameBlock();
renderProjects();
demoVideos();
renderReels();
lightbox();
duoDetails();
sliders();
feedbackPanel();
reveal();
