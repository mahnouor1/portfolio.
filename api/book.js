// Vercel serverless function: POST /api/book
// Creates a Google Calendar event with a Meet link and emails both sides.
// Every setting comes from environment variables (see .env.example and BOOKING-SETUP.md).
// Nothing secret is ever sent back to the browser.

const crypto = require("node:crypto");
const { google } = require("googleapis");
const nodemailer = require("nodemailer");

const REQUIRED_ENV = [
  "GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "GOOGLE_REFRESH_TOKEN",
  "GMAIL_USER", "GMAIL_APP_PASSWORD", "OWNER_EMAIL",
];
// 30-minute slots, 11:00 to 20:00 owner time (last start 19:30). Keep in sync with BOOK_SLOTS in main.js.
const SLOTS = Array.from({ length: 18 }, (_, i) => `${String(11 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);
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

function validTz(tz) {
  try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); return true; } catch { return false; }
}

// offset of a timezone from UTC (ms) at a given instant
function tzOffsetMs(instant, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(instant).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - instant.getTime();
}

// "2026-12-05" + "16:30" as wall-clock time in tz -> Date
function zonedToDate(date, time, tz) {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  let t = guess - tzOffsetMs(new Date(guess), tz);
  t = guess - tzOffsetMs(new Date(t), tz);
  return new Date(t);
}

const fmt = (d, tz) => new Intl.DateTimeFormat("en-GB", {
  timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true,
}).format(d);
const fmtDate = (d, tz) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
const fmtTime = (d, tz) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true }).format(d);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const oneLine = (s) => String(s).replace(/[\r\n]+/g, " ").trim();
const str = (v) => (typeof v === "string" ? v.trim() : "");

/* ---------- validation ---------- */
function validate(body, ownerTz) {
  const name = oneLine(str(body.name));
  const email = str(body.email).toLowerCase();
  const whatsapp = str(body.whatsapp);
  const company = oneLine(str(body.company));
  const date = str(body.date);
  const time = str(body.time);
  const notes = str(body.notes);
  const timezone = validTz(str(body.timezone)) ? str(body.timezone) : "UTC";

  if (!name || name.length > 100) return { error: "Please enter your full name (up to 100 characters)." };
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: "Please enter a valid email address." };
  const digits = whatsapp.replace(/\D/g, "");
  if (!whatsapp.startsWith("+") || !/^\+[\d\s\-().]+$/.test(whatsapp) || digits.length < 8 || digits.length > 15) {
    return { error: "WhatsApp number must start with + and the country code, with 8 to 15 digits." };
  }
  if (company.length > 100) return { error: "Company name is too long (up to 100 characters)." };
  if (notes.length > 1000) return { error: "Notes can be up to 1000 characters." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { error: "Please pick a date." };
  const [y, m, d] = date.split("-").map(Number);
  const cal = new Date(Date.UTC(y, m - 1, d));
  if (cal.getUTCFullYear() !== y || cal.getUTCMonth() !== m - 1 || cal.getUTCDate() !== d) return { error: "That date doesn't exist." };
  if (cal.getUTCDay() === 0) return { error: "I don't take calls on Sundays. Please pick another day." };
  if (!SLOTS.includes(time)) return { error: "Please choose one of the available times." };
  const start = zonedToDate(date, time, ownerTz);
  if (start.getTime() <= Date.now()) return { error: "That time has already passed. Please pick a later one." };

  return { value: { name, email, whatsapp, digits, company, date, time, notes, timezone, start, end: new Date(start.getTime() + DURATION_MIN * 60000) } };
}

/* ---------- emails ---------- */
function ownerEmail(b, meetLink, ownerTz) {
  const lines = [
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    `WhatsApp: ${b.whatsapp}  (https://wa.me/${b.digits})`,
    `Company: ${b.company || "-"}`,
    `Pakistan time: ${fmt(b.start, ownerTz)}`,
    `Their time (${b.timezone}): ${fmt(b.start, b.timezone)}`,
    `Google Meet: ${meetLink || "(no link returned)"}`,
    "",
    "Notes:",
    b.notes || "-",
  ];
  const row = (k, v) => `<tr><td style="padding:6px 12px 6px 0;color:#6B6A64;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0">${v}</td></tr>`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#111;font-size:15px;line-height:1.5">
  <h2 style="margin:0 0 12px">New call request: ${esc(b.name)}</h2>
  <table style="border-collapse:collapse">
    ${row("Name", esc(b.name))}
    ${row("Email", `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>`)}
    ${row("WhatsApp", `${esc(b.whatsapp)} · <a href="https://wa.me/${b.digits}">Open WhatsApp chat</a>`)}
    ${row("Company", esc(b.company || "-"))}
    ${row("Pakistan time", esc(fmt(b.start, ownerTz)))}
    ${row(`Their time`, `${esc(fmt(b.start, b.timezone))} <span style="color:#6B6A64">(${esc(b.timezone)})</span>`)}
    ${row("Google Meet", meetLink ? `<a href="${esc(meetLink)}">${esc(meetLink)}</a>` : "(no link returned)")}
  </table>
  <p style="margin:16px 0 4px;color:#6B6A64">Notes</p>
  <p style="margin:0;white-space:pre-wrap">${esc(b.notes || "-")}</p>
</div>`;
  return { subject: `New call request: ${b.name}`, text: lines.join("\n"), html };
}

function visitorEmail(b, meetLink, ownerEmailAddr) {
  const first = b.name.split(/\s+/)[0];
  const when = `${fmtDate(b.start, b.timezone)} at ${fmtTime(b.start, b.timezone)}`;
  const text = [
    `Hi ${first},`,
    "",
    "Your request is in. Here are the details:",
    "",
    `When: ${when} (${b.timezone})`,
    "Length: 30 minutes on Google Meet",
    `Join Google Meet: ${meetLink || "the link is in the calendar invite from Google"}`,
    `Your WhatsApp: ${b.whatsapp}`,
    "",
    "If you need to change the time, just reply to this email.",
    "",
    "Mahnoor Umar",
    "AI Agent Engineer · GTM & Outbound Systems",
    "https://mahnoor.cloudordinate.com",
  ].join("\n");
  const button = meetLink
    ? `<a href="${esc(meetLink)}" style="display:inline-block;background:#FFE45C;color:#111;text-decoration:none;font-weight:700;font-size:16px;padding:14px 24px;border:2px solid #111;box-shadow:4px 4px 0 #111">Join Google Meet</a>`
    : `<p style="margin:0">The Google Meet link is in the calendar invite from Google.</p>`;
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#EEEAE2">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEEAE2;padding:32px 12px">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#FFFFFF;border:2px solid #111;box-shadow:6px 6px 0 #111;font-family:Arial,Helvetica,sans-serif;color:#111">
      <tr><td style="padding:0">
        <div style="background:#FFE45C;border-bottom:2px solid #111;padding:18px 24px;font-size:22px;font-weight:800;letter-spacing:-.3px">Your request is in</div>
      </td></tr>
      <tr><td style="padding:24px;font-size:15px;line-height:1.55">
        <p style="margin:0 0 14px">Hi ${esc(first)},</p>
        <p style="margin:0 0 6px">Thanks for booking a call. Here are the details:</p>
        <p style="margin:0 0 4px"><strong>${esc(when)}</strong> <span style="color:#6B6A64">(${esc(b.timezone)})</span></p>
        <p style="margin:0 0 20px;color:#6B6A64">30 minutes on Google Meet</p>
        <p style="margin:0 0 22px">${button}</p>
        <p style="margin:0 0 14px">Your WhatsApp: <strong>${esc(b.whatsapp)}</strong></p>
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

  const missing = REQUIRED_ENV.filter((k) => !process.env[k]);
  if (missing.length) {
    console.error("[book] booking is not configured, missing env vars:", missing.join(", "));
    return res.status(500).json({ ok: false });
  }

  try {
    // 1. Calendar event with a Google Meet link; Google emails the visitor its own invite (sendUpdates: "all")
    const auth = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);
    auth.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
    const calendar = google.calendar({ version: "v3", auth });
    const description = [
      `Name: ${b.name}`,
      `Email: ${b.email}`,
      `WhatsApp: ${b.whatsapp} (https://wa.me/${b.digits})`,
      `Company: ${b.company || "-"}`,
      `Visitor timezone: ${b.timezone}`,
      "",
      "Notes:",
      b.notes || "-",
    ].join("\n");
    const { data: event } = await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID || "primary",
      conferenceDataVersion: 1,
      sendUpdates: "all",
      requestBody: {
        summary: `Call with ${b.name}${b.company ? ` (${b.company})` : ""}`,
        description,
        start: { dateTime: b.start.toISOString(), timeZone: ownerTz },
        end: { dateTime: b.end.toISOString(), timeZone: ownerTz },
        attendees: [{ email: b.email }],
        conferenceData: { createRequest: { requestId: crypto.randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
        reminders: { useDefault: true },
      },
    });
    const meetLink = event.hangoutLink
      || ((event.conferenceData && event.conferenceData.entryPoints) || []).find((e) => e.entryPointType === "video")?.uri
      || "";

    // 2. Emails over Gmail SMTP
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com", port: 465, secure: true,
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    });
    const from = { name: "Mahnoor Umar", address: process.env.GMAIL_USER };
    const toOwner = ownerEmail(b, meetLink, ownerTz);
    const toVisitor = visitorEmail(b, meetLink, process.env.OWNER_EMAIL);
    await Promise.all([
      transport.sendMail({ from, to: process.env.OWNER_EMAIL, replyTo: b.email, ...toOwner }),
      transport.sendMail({ from, to: b.email, replyTo: process.env.OWNER_EMAIL, ...toVisitor }),
    ]);

    return res.status(200).json({ ok: true, meetLink });
  } catch (err) {
    console.error("[book] booking failed:", err && (err.response?.data || err.message || err));
    return res.status(500).json({ ok: false });
  }
};

// exported for tests
module.exports.SLOTS = SLOTS;
module.exports.zonedToDate = zonedToDate;
