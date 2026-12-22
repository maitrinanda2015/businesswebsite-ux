#!/usr/bin/env node
/*
 * Local development server. Run with:  npm run dev
 *  - builds the pages and compiles Tailwind
 *  - serves ./site on http://localhost:8000 (PORT=xxxx to change)
 *  - rebuilds when you save anything in src/, build/ or assets/, and
 *    refreshes the browser for you
 *  `npm run preview` serves the current build without watching.
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn, execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = path.join(ROOT, "site");
const PORT = Number(process.env.PORT) || 8000;
const WATCH = !process.argv.includes("--no-watch");
const TW = path.join(ROOT, "node_modules", ".bin", process.platform === "win32" ? "tailwindcss.cmd" : "tailwindcss");
const TW_ARGS = ["-i", "src/styles.css", "-o", "site/assets/css/style.css"];

const clients = new Set();
const reload = () => { for (const res of clients) res.write("data: reload\n\n"); };

function buildPages() {
  try {
    execFileSync(process.execPath, [path.join(ROOT, "build.js")], { cwd: ROOT, stdio: "inherit" });
    return true;
  } catch {
    console.error("\n  Build failed. Fix the error above and save again.\n");
    return false;
  }
}

buildPages();
if (!fs.existsSync(TW)) { console.error("Tailwind isn't installed. Run `npm install` first."); process.exit(1); }

if (WATCH) {
  // Tailwind rebuilds the CSS itself whenever the HTML/JS changes
  const tw = spawn(TW, [...TW_ARGS, "--watch=always"], { cwd: ROOT, stdio: ["ignore", "ignore", "pipe"], shell: process.platform === "win32" });
  tw.stderr.on("data", (d) => { const s = String(d); if (/Done in/.test(s)) setTimeout(reload, 50); else if (/error/i.test(s)) process.stderr.write(s); });
  process.on("exit", () => tw.kill());
  process.on("SIGINT", () => process.exit());

  let timer;
  for (const dir of ["src", "build", "assets"]) {
    fs.watch(path.join(ROOT, dir), { recursive: true }, (ev, file) => {
      if (!file || /(^|[\\/])\./.test(file) || /^photos[\\/]/.test(file)) return;
      clearTimeout(timer);
      timer = setTimeout(() => { console.log(`  ${dir}/${file} changed, rebuilding…`); buildPages(); }, 120);
    });
  }
} else {
  execFileSync(TW, [...TW_ARGS, "--minify"], { cwd: ROOT, stdio: "ignore", shell: process.platform === "win32" });
}

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".xml": "application/xml", ".txt": "text/plain" };
const LIVE = `<script>new EventSource("/__reload").onmessage=()=>location.reload()</script>`;

http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (urlPath === "/__reload") {
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
    res.write("\n"); clients.add(res); req.on("close", () => clients.delete(res));
    return;
  }
  let file = path.join(SITE, path.normalize(urlPath).replace(/^([/\\])+/, ""));
  if (!file.startsWith(SITE)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  let status = 200;
  if (!fs.existsSync(file)) { file = path.join(SITE, "404.html"); status = 404; }
  const ext = path.extname(file);
  let body = fs.readFileSync(file);
  if (ext === ".html" && WATCH) body = String(body).replace("</body>", `${LIVE}</body>`);
  res.writeHead(status, { "Content-Type": TYPES[ext] || "application/octet-stream", "Cache-Control": "no-store" });
  res.end(body);
}).listen(PORT, () => {
  console.log(`\n  Hallam & Sons site running at  http://localhost:${PORT}\n`);
  if (WATCH) console.log("  Edit src/content.js (or anything in src/, build/, assets/) and the page refreshes.\n  Press Ctrl+C to stop.\n");
});
