#!/usr/bin/env node
/*
 * Shrinks real photos for the web.   npm run images
 *
 * 1. Put your photos (JPG/PNG/HEIC straight off the phone) in assets/photos/
 * 2. Run this. Each one is resized to max 1600px wide, saved as WebP
 *    (usually 150–300KB instead of 3–5MB) in assets/img/, with the
 *    orientation fixed and location data (GPS) stripped.
 * 3. Set the photo's src in src/content.js, e.g. "assets/img/van.webp"
 */
const fs = require("fs");
const path = require("path");

let sharp;
try { sharp = require("sharp"); } catch {
  console.error("The image tool (sharp) isn't installed. Run `npm install` and try again.");
  process.exit(1);
}

const IN = path.join(__dirname, "..", "assets", "photos");
const OUT = path.join(__dirname, "..", "assets", "img");
fs.mkdirSync(IN, { recursive: true });

const files = fs.readdirSync(IN).filter((f) => /\.(jpe?g|png|heic|heif|webp|tiff?)$/i.test(f));
if (!files.length) { console.log("No photos found. Put them in assets/photos/ and run this again."); process.exit(0); }

(async () => {
  for (const f of files) {
    const name = path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const dest = path.join(OUT, `${name}.webp`);
    const before = fs.statSync(path.join(IN, f)).size;
    try {
      await sharp(path.join(IN, f)).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(dest);
      const after = fs.statSync(dest).size;
      console.log(`  ${f}  ${(before / 1e6).toFixed(1)}MB → assets/img/${name}.webp  ${Math.round(after / 1e3)}KB`);
    } catch (e) {
      console.log(`  ${f}  skipped: ${e.message}`);
    }
  }
  console.log(`\nNow set src: "assets/img/<name>.webp" for each photo in src/content.js.`);
})();
