// Vercel serverless function: POST /api/book
// Creates a Google Calendar event with a Meet link and emails both sides.
// Every setting comes from environment variables (see .env.example and BOOKING-SETUP.md).
// Nothing secret is ever sent back to the browser.

const crypto = require("node:crypto");
const nodemailer = require("nodemailer");

// Email (Gmail SMTP) is required. Calendar is optional: without its keys the booking is
// emailed to both sides and Mahnoor sends the Meet link herself.
const REQUIRED_ENV = ["GMAIL_USER", "GMAIL_APP_PASSWORD", "OWNER_EMAIL"];
const CALENDAR_ENV = ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "GOOGLE_REFRESH_TOKEN"];
// Call hours, in the VISITOR's timezone: 30-minute slots starting 09:00 to 20:30 (so calls end by 21:00).
// Slots that touch 01:00-08:00 in the owner's timezone (Pakistan, sleeping hours) are refused.
// Keep in sync with BOOK_DAY_START / BOOK_DAY_END / BOOK_SLEEP in main.js.
const DAY_START = 9 * 60, DAY_END = 21 * 60;      // minutes after midnight, visitor time
const SLEEP_START = 1 * 60, SLEEP_END = 8 * 60;   // minutes after midnight, owner time
const DURATION_MIN = 30;
const RATE_LIMIT = 5;              // requests
const RATE_WINDOW = 60 * 60 * 1000; // per hour, per IP
const hits = new Map();            // ip -> [timestamps] (per warm instance; good enough for a portfolio)

/* ---------- helpers ---------- */
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > RATE_WINDOW) hits.delete(k);
  return recent.length > RATE_LIMIT;
}

// a real IANA zone name like "America/New_York" (not an offset like "+05:00")
function validTz(tz) {
  if (!tz || typeof tz !== "string" || !/^[A-Za-z_]+(\/[A-Za-z0-9_+\-]+)*$/.test(tz)) return false;
  try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); return true; } catch { return false; }
}

// wall-clock hour/minute/second of an instant in tz
function wallClock(instant, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(instant).map((x) => [x.type, x.value]));
  return { h: +p.hour % 24, m: +p.minute, s: +p.second };
}
const minutesOfDay = (instant, tz) => { const w = wallClock(instant, tz); return w.h * 60 + w.m; };

// why a start time can't be booked, or "" if it can
function slotError(start, tz, ownerTz, now = Date.now()) {
  if (!(start instanceof Date) || isNaN(start)) return "Please choose one of the available times.";
  if (start.getTime() <= now) return "That time has already passed. Please pick a later one.";
  const w = wallClock(start, tz);
  if (w.s !== 0 || start.getUTCMilliseconds() !== 0 || (w.m !== 0 && w.m !== 30)) return "Please choose one of the available times.";
  const local = w.h * 60 + w.m;
  if (local < DAY_START || local + DURATION_MIN > DAY_END) return "Please pick a time between 9:00 AM and 9:00 PM in your timezone.";
  const owner = minutesOfDay(start, ownerTz);
  if (owner + DURATION_MIN > SLEEP_START && owner < SLEEP_END) return "That time isn't available. Please pick another one.";
  return "";
}

const city = (tz) => tz.split("/").pop().replace(/_/g, " ");
const fmtDate = (d, tz) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
const fmtTime = (d, tz) => new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true }).format(d);
const fmtShortDate = (d, tz) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "short", day: "numeric", month: "short" }).format(d).replace(",", "");
// "Thu 5 Dec, 10:00 AM New York (8:00 PM Karachi)"
const fmtBoth = (d, tz, ownerTz) => `${fmtShortDate(d, tz)}, ${fmtTime(d, tz)} ${city(tz)} (${fmtTime(d, ownerTz)} ${city(ownerTz)})`;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const oneLine = (s) => String(s).replace(/[\r\n]+/g, " ").trim();
const str = (v) => (typeof v === "string" ? v.trim() : "");

/* ---------- validation ---------- */
function validate(body, ownerTz) {
  const name = oneLine(str(body.name));
  const email = str(body.email).toLowerCase();
  const notes = str(body.notes);
  const timeZone = str(body.timeZone);
  const startRaw = str(body.start);

  if (!name || name.length > 100) return { error: "Please enter your full name (up to 100 characters)." };
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: "Please enter a valid email address." };
  if (notes.length > 1000) return { error: "Notes can be up to 1000 characters." };
  if (!validTz(timeZone)) return { error: "Please pick your timezone." };
  // UTC ISO string, e.g. 2026-12-05T15:00:00.000Z
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?Z$/.test(startRaw)) return { error: "Please choose one of the available times." };
  const start = new Date(startRaw);
  const slotErr = slotError(start, timeZone, ownerTz);
  if (slotErr) return { error: slotErr };

  return { value: { name, email, notes, timeZone, start, end: new Date(start.getTime() + DURATION_MIN * 60000) } };
}

/* ---------- emails ---------- */
function ownerEmail(b, meetLink, ownerTz, calendar) {
  const when = fmtBoth(b.start, b.timeZone, ownerTz);
  const theirs = `${fmtDate(b.start, b.timeZone)}, ${fmtTime(b.start, b.timeZone)}`;
  const mine = `${fmtDate(b.start, ownerTz)}, ${fmtTime(b.start, ownerTz)}`;
  const meet = calendar ? (meetLink || "(no link returned)") : "Not created yet: reply to them with a Meet link";
  const lines = [
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    `Their timezone: ${b.timeZone}`,
    `Their time: ${theirs}`,
    `Your time (${ownerTz}): ${mine}`,
    `Google Meet: ${meet}`,
    "",
    "What they want to build:",
    b.notes || "-",
  ];
  const row = (k, v) => `<tr><td style="padding:6px 12px 6px 0;color:#6B6A64;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0">${v}</td></tr>`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#111;font-size:15px;line-height:1.5">
  <h2 style="margin:0 0 12px">New call booked: ${esc(b.name)}</h2>
  <table style="border-collapse:collapse">
    ${row("Name", esc(b.name))}
    ${row("Email", `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>`)}
    ${row("Their timezone", esc(b.timeZone))}
    ${row("Their time", esc(theirs))}
    ${row(`Your time (${esc(ownerTz)})`, `<strong>${esc(mine)}</strong>`)}
    ${row("Google Meet", meetLink ? `<a href="${esc(meetLink)}">${esc(meetLink)}</a>` : `<strong style="background:#FFE45C">${esc(meet)}</strong>`)}
  </table>
  <p style="margin:16px 0 4px;color:#6B6A64">What they want to build</p>
  <p style="margin:0;white-space:pre-wrap">${esc(b.notes || "-")}</p>
</div>`;
  return { subject: `New call: ${b.name}, ${when}`, text: lines.join("\n"), html };
}

function visitorEmail(b, meetLink, ownerEmailAddr, calendar) {
  const first = b.name.split(/\s+/)[0];
  const when = `${fmtDate(b.start, b.timeZone)} at ${fmtTime(b.start, b.timeZone)}`;
  const text = [
    `Hi ${first},`,
    "",
    "Your call is booked. Here are the details:",
    "",
    `When: ${when} (${b.timeZone})`,
    "Length: 30 minutes on Google Meet",
    calendar ? `Join Google Meet: ${meetLink || "the link is in the calendar invite from Google"}` : "I'll send you the Google Meet link shortly.",
    "",
    "If you need to change the time, just reply to this email.",
    "",
    "Mahnoor Umar",
    "AI Agent Engineer · GTM & Outbound Systems",
    "https://mahnoor.cloudordinate.com",
  ].join("\n");
  const button = !calendar
    ? `<p style="margin:0">I'll send you the Google Meet link shortly.</p>`
    : meetLink
    ? `<a href="${esc(meetLink)}" style="display:inline-block;background:#FFE45C;color:#111;text-decoration:none;font-weight:700;font-size:16px;padding:14px 24px;border:2px solid #111;box-shadow:4px 4px 0 #111">Join Google Meet</a>`
    : `<p style="margin:0">The Google Meet link is in the calendar invite from Google.</p>`;
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#EEEAE2">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEEAE2;padding:32px 12px">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#FFFFFF;border:2px solid #111;box-shadow:6px 6px 0 #111;font-family:Arial,Helvetica,sans-serif;color:#111">
      <tr><td style="padding:0">
        <div style="background:#FFE45C;border-bottom:2px solid #111;padding:18px 24px;font-size:22px;font-weight:800;letter-spacing:-.3px">Your call is booked</div>
      </td></tr>
      <tr><td style="padding:24px;font-size:15px;line-height:1.55">
        <p style="margin:0 0 14px">Hi ${esc(first)},</p>
        <p style="margin:0 0 6px">Thanks for booking a call. Here are the details:</p>
        <p style="margin:0 0 4px"><strong>${esc(when)}</strong> <span style="color:#6B6A64">(${esc(b.timeZone)})</span></p>
        <p style="margin:0 0 20px;color:#6B6A64">30 minutes on Google Meet</p>
        <p style="margin:0 0 22px">${button}</p>
        <p style="margin:0 0 20px">If you need to change the time, just reply to this email.</p>
        <p style="margin:0;border-top:1px dashed #CFCAB8;padding-top:14px;font-size:13px;color:#6B6A64">Mahnoor Umar · AI Agent Engineer · GTM &amp; Outbound Systems<br><a href="https://mahnoor.cloudordinate.com" style="color:#111">mahnoor.cloudordinate.com</a> · <a href="mailto:${esc(ownerEmailAddr)}" style="color:#111">${esc(ownerEmailAddr)}</a></p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
  return { subject: "Your call with Mahnoor is booked", text, html };
}

/* ---------- handler ---------- */
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Use POST." });
  }
  if (!String(req.headers["content-type"] || "").toLowerCase().includes("application/json")) {
    return res.status(415).json({ ok: false, error: "Send JSON." });
  }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body || typeof body !== "object" || Array.isArray(body)) return res.status(400).json({ ok: false, error: "Invalid request." });

  // honeypot: bots fill the hidden "website" field; pretend it worked
  if (str(body.website)) return res.status(200).json({ ok: true });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || (req.socket && req.socket.remoteAddress) || "unknown";
  if (rateLimited(ip)) return res.status(429).json({ ok: false, error: "Too many requests. Please try again in an hour." });

  const ownerTz = validTz(process.env.OWNER_TIMEZONE || "") ? process.env.OWNER_TIMEZONE : "Asia/Karachi";
  const { error, value: b } = validate(body, ownerTz);
  if (error) return res.status(400).json({ ok: false, error });

  // not set up yet (e.g. local dev without .env.local): say so instead of failing
  const missing = REQUIRED_ENV.filter((k) => !process.env[k]);
  if (missing.length) {
    console.warn("[book] booking is not configured, missing env vars:", missing.join(", "));
    return res.status(503).json({ ok: false, reason: "not_configured" });
  }

  try {
    // 1. Calendar event with a Google Meet link (only if the Calendar keys are set); Google emails the visitor its own invite
    // If Calendar fails (e.g. an expired token), the booking still goes through by email only.
    let calendarOn = CALENDAR_ENV.every((k) => process.env[k]);
    let meetLink = "";
    if (calendarOn) {
      try {
        meetLink = await createEvent(b, ownerTz);
        console.log("[book] Calendar event created", meetLink ? "with a Meet link" : "WITHOUT a Meet link");
      } catch (err) {
        calendarOn = false;
        console.error("[book] Calendar failed, sending emails only:", err && (err.response?.data || err.message || err));
      }
    } else console.log("[book] Calendar keys not set: sending emails only");

    // 2. Emails over Gmail SMTP
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com", port: 465, secure: true,
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    });
    const from = { name: "Mahnoor Umar", address: process.env.GMAIL_USER };
    const toOwner = ownerEmail(b, meetLink, ownerTz, calendarOn);
    const toVisitor = visitorEmail(b, meetLink, process.env.OWNER_EMAIL, calendarOn);
    await Promise.all([
      transport.sendMail({ from, to: process.env.OWNER_EMAIL, replyTo: b.email, ...toOwner }),
      transport.sendMail({ from, to: b.email, replyTo: process.env.OWNER_EMAIL, ...toVisitor }),
    ]);

    return res.status(200).json({ ok: true, meet: calendarOn });
  } catch (err) {
    console.error("[book] booking failed:", err && (err.response?.data || err.message || err));
    return res.status(500).json({ ok: false });
  }
};

async function createEvent(b, ownerTz) {
  const { google } = require("googleapis"); // loaded only when Calendar is switched on
  const auth = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);
  auth.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
  const calendar = google.calendar({ version: "v3", auth });
  const description = [
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    `When: ${fmtBoth(b.start, b.timeZone, ownerTz)}`,
    "",
    "What they want to build:",
    b.notes || "-",
  ].join("\n");
  const { data: event } = await calendar.events.insert({
    calendarId: process.env.GOOGLE_CALENDAR_ID || "primary",
    conferenceDataVersion: 1,
    sendUpdates: "all",
    requestBody: {
      summary: `Call with ${b.name}`,
      description,
      start: { dateTime: b.start.toISOString(), timeZone: b.timeZone },
      end: { dateTime: b.end.toISOString(), timeZone: b.timeZone },
      attendees: [{ email: b.email }],
      conferenceData: { createRequest: { requestId: crypto.randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
      reminders: { useDefault: true },
    },
  });
  const link = (ev) => ev.hangoutLink
    || ((ev.conferenceData && ev.conferenceData.entryPoints) || []).find((e) => e.entryPointType === "video")?.uri
    || "";
  // Meet is usually ready at once; if Google is still creating it, check again for a few seconds
  let meet = link(event);
  for (let i = 0; !meet && i < 4 && event.conferenceData?.createRequest?.status?.statusCode === "pending"; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const { data } = await calendar.events.get({ calendarId: process.env.GOOGLE_CALENDAR_ID || "primary", eventId: event.id });
    meet = link(data);
  }
  return meet;
}

// exported for tests
module.exports.validate = validate;
module.exports.slotError = slotError;
module.exports.fmtBoth = fmtBoth;
