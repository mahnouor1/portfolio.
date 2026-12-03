// One-time Google login for "Book a call": gets a refresh token for your own Google Calendar
// and writes it straight into .env.local (never printed, never committed).
//
//   npm run google-auth
//
// Needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local, and the redirect URI
// http://localhost:5174/oauth2callback on that OAuth client (Google Cloud → Clients).
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { google } = require("googleapis");

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENV_FILE = path.join(ROOT, ".env.local");
const PORT = 5174;
const REDIRECT = `http://localhost:${PORT}/oauth2callback`;
const SCOPES = ["https://www.googleapis.com/auth/calendar.events"];

function readEnv() {
  const env = {};
  if (!fs.existsSync(ENV_FILE)) return env;
  for (const line of fs.readFileSync(ENV_FILE, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, "$2");
  }
  return env;
}

// replace the GOOGLE_REFRESH_TOKEN= line (or add one), leaving everything else as it was
function saveToken(token) {
  let text = fs.existsSync(ENV_FILE) ? fs.readFileSync(ENV_FILE, "utf8") : "";
  const line = `GOOGLE_REFRESH_TOKEN=${token}`;
  if (/^\s*GOOGLE_REFRESH_TOKEN\s*=.*$/m.test(text)) text = text.replace(/^\s*GOOGLE_REFRESH_TOKEN\s*=.*$/m, line);
  else text += (text.endsWith("\n") || !text ? "" : "\n") + line + "\n";
  fs.writeFileSync(ENV_FILE, text, { mode: 0o600 });
}

const env = readEnv();
if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
  console.error("Put GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local first.");
  process.exit(1);
}

const auth = new google.auth.OAuth2(env.GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_SECRET, REDIRECT);
const state = crypto.randomBytes(16).toString("hex");
const url = auth.generateAuthUrl({
  access_type: "offline",  // ask for a refresh token
  prompt: "consent",       // always return one, even if you approved before
  scope: SCOPES,
  login_hint: env.GMAIL_USER || undefined,
  state,
});

const page = (title, body) => `<!doctype html><meta charset="utf-8"><title>${title}</title>
<body style="font:16px/1.5 Arial,sans-serif;background:#ECEAE3;color:#111;display:grid;place-items:center;min-height:90vh;margin:0">
<div style="background:#fff;border:2px solid #111;box-shadow:6px 6px 0 #111;padding:28px 32px;max-width:460px">
<h1 style="margin:0 0 10px;font-size:22px">${title}</h1><p style="margin:0">${body}</p></div>`;

const timer = setTimeout(() => { console.error("Timed out after 5 minutes. Run it again."); process.exit(1); }, 5 * 60 * 1000);

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, REDIRECT);
  if (u.pathname !== "/oauth2callback") { res.writeHead(404); return res.end(); }
  const finish = (ok, title, body) => {
    res.writeHead(ok ? 200 : 400, { "Content-Type": "text/html; charset=utf-8" });
    res.end(page(title, body));
    clearTimeout(timer);
    server.close();
    setTimeout(() => process.exit(ok ? 0 : 1), 200);
  };
  if (u.searchParams.get("state") !== state) return finish(false, "Login didn't match", "Close this tab and run the script again.");
  if (u.searchParams.get("error")) {
    console.error("Google said:", u.searchParams.get("error"));
    return finish(false, "Login cancelled", "Close this tab and run the script again.");
  }
  try {
    const { tokens } = await auth.getToken(u.searchParams.get("code"));
    if (!tokens.refresh_token) {
      console.error("Google didn't return a refresh token. Run the script again.");
      return finish(false, "No refresh token", "Close this tab and run the script again.");
    }
    if (!(tokens.scope || "").includes("calendar.events")) {
      console.error("Calendar access wasn't ticked on the Google screen. Run again and tick it.");
      return finish(false, "Calendar access not given", "Run the script again and tick the Calendar box.");
    }
    saveToken(tokens.refresh_token);
    console.log("Saved GOOGLE_REFRESH_TOKEN to .env.local (not shown here).");
    finish(true, "All set ✓", "Your refresh token is saved in .env.local. You can close this tab.");
  } catch (err) {
    console.error("Couldn't swap the code for a token:", err.response?.data?.error_description || err.message);
    finish(false, "Something went wrong", "Look at the terminal for the reason, then run the script again.");
  }
});

server.on("error", (err) => { console.error(`Port ${PORT} is busy (${err.code}). Close whatever uses it and try again.`); process.exit(1); });
server.listen(PORT, "localhost", () => {
  console.log("Opening Google login in your browser…");
  console.log("If it doesn't open, copy this link into your browser:\n" + url);
  execFile("open", [url], () => {});
});
