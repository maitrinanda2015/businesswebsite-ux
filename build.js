#!/usr/bin/env node
/*
 * Builds the HTML pages into ./site. No dependencies.
 * Usually run through npm:
 *   npm run dev    -> builds, compiles Tailwind, serves on localhost, rebuilds on save
 *   npm run build  -> this script + Tailwind CSS (minified) for upload
 */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const OUT = path.join(ROOT, "site");

// Fresh require each run so `npm run dev` picks up edits without restarting.
for (const k of Object.keys(require.cache)) if (k.startsWith(path.join(ROOT, "src")) || k.startsWith(path.join(ROOT, "build"))) delete require.cache[k];

const C = require("./src/content.js");
const layout = require("./build/layout.js");
const pages = [
  ...require("./build/pages/home.js"),
  ...require("./build/pages/services.js"),
  ...require("./build/pages/quote.js"),
  ...require("./build/pages/jobs-areas.js"),
  ...require("./build/pages/info.js"),
];

// Keep compiled CSS between builds (Tailwind writes it), replace everything else.
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f !== "assets") fs.rmSync(path.join(OUT, f), { recursive: true, force: true });
for (const d of ["img", "js"]) fs.rmSync(path.join(OUT, "assets", d), { recursive: true, force: true });

for (const p of pages) {
  const depth = p.file.split("/").length - 1;
  const root = p.absolute ? "/" : "../".repeat(depth);
  const html = layout(p).replace(/\{\{ROOT\}\}|\{root\}/g, root);
  const dest = path.join(OUT, p.file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
}

// Static assets (CSS comes from Tailwind, not copied)
for (const d of ["img", "js"]) fs.cpSync(path.join(ROOT, "assets", d), path.join(OUT, "assets", d), { recursive: true });
fs.copyFileSync(path.join(ROOT, "assets", "favicon.svg"), path.join(OUT, "assets", "favicon.svg"));

// sitemap + robots
const base = C.business.siteUrl;
const urls = pages.filter((p) => p.file !== "404.html").map((p) => `  <url><loc>${base}/${p.file === "index.html" ? "" : p.file.replace(/index\.html$/, "")}</loc></url>`);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), C.business.live ? `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n` : `# Test mode (business.live = false in src/content.js)\nUser-agent: *\nDisallow: /\n`);
if (!C.business.live) console.log("  Test mode: search engines told not to index. Set business.live = true when the real details are in.");

console.log(`Built ${pages.length} pages into site/`);
