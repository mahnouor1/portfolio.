// Local dev server. Run with: npm run dev   (then open http://localhost:3000)
// Serves the static site and runs /api/book with the same handler Vercel uses (api/book.js).
// Loads env vars from .env.local if it exists (never committed). No extra dependencies.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

// --- .env.local: KEY=value lines, # comments, optional quotes ---
const envFile = path.join(ROOT, ".env.local");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    let v = m[2];
    if (/^(["']).*\1$/.test(v)) v = v.slice(1, -1);
    else v = v.replace(/\s+#.*$/, "");
    if (!(m[1] in process.env)) process.env[m[1]] = v;
  }
  console.log("Loaded .env.local");
} else {
  console.log("No .env.local: booking will answer 503 not_configured (that's expected).");
}

const require = createRequire(import.meta.url);
const handlers = { "/api/book": require("./api/book.js") };

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon",
  ".pdf": "application/pdf", ".mp4": "video/mp4", ".webm": "video/webm", ".vtt": "text/vtt", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".woff2": "font/woff2",
};
const BLOCKED = /(^|\/)(\.env[^/]*|\.git[^/]*|\.vercel|node_modules|api)(\/|$)|\.(mjs|md)$/; // never serve secrets or server code

// Vercel-style res helpers on a plain Node response
function vercelRes(res) {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => { if (!res.getHeader("Content-Type")) res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(obj)); return res; };
  res.send = (body) => { res.end(body); return res; };
  return res;
}

async function runApi(handler, req, res) {
  const chunks = [];
  let size = 0;
  for await (const c of req) { size += c.length; if (size > 100_000) { res.statusCode = 413; return res.end(); } chunks.push(c); }
  const raw = Buffer.concat(chunks).toString("utf8");
  // like Vercel: parse JSON bodies into req.body, otherwise keep the string
  req.body = raw;
  if (raw && String(req.headers["content-type"] || "").includes("application/json")) { try { req.body = JSON.parse(raw); } catch { /* handler rejects it */ } }
  req.query = Object.fromEntries(new URL(req.url, "http://x").searchParams);
  try { await handler(req, vercelRes(res)); }
  catch (err) { console.error(err); if (!res.headersSent) { res.statusCode = 500; res.end(); } }
}

function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT + path.sep) || BLOCKED.test(path.relative(ROOT, file).split(path.sep).join("/"))) { res.statusCode = 404; return res.end("Not found"); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.statusCode = 404; return res.end("Not found"); }
    const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
    // byte ranges so videos can seek
    const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if (range) {
      const start = range[1] ? +range[1] : st.size - +range[2];
      const end = range[1] && range[2] ? Math.min(+range[2], st.size - 1) : st.size - 1;
      if (start > end || start < 0) { res.writeHead(416, { "Content-Range": `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { "Content-Type": type, "Content-Length": end - start + 1, "Content-Range": `bytes ${start}-${end}/${st.size}`, "Accept-Ranges": "bytes", "Cache-Control": "no-cache" });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { "Content-Type": type, "Content-Length": st.size, "Accept-Ranges": "bytes", "Cache-Control": "no-cache" });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

http.createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const handler = handlers[pathname.replace(/\/$/, "")];
  if (handler) return runApi(handler, req, res);
  if (pathname.startsWith("/api/")) { res.statusCode = 404; return res.end("Not found"); }
  serveStatic(req, res, pathname);
}).listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
