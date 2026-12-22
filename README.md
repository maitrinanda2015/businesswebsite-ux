# Hallam & Sons Plumbing: website

A static website built with **Tailwind CSS v4**. All wording, prices, reviews, hours and photos live in **`src/content.js`**.

## Run it on your computer

You need [Node.js](https://nodejs.org) (the LTS version). Then, in this folder:

```bash
npm install
```

```bash
npm run dev
```

Open **http://localhost:8000**. Leave it running while you work: every time you save a file, the site rebuilds and the browser refreshes by itself. Press `Ctrl+C` to stop.

## Change things

| To change… | Edit |
|---|---|
| Any text, price, phone number, review, hours, holiday dates, area pages, job stories | `src/content.js` |
| Colours and fonts | `src/styles.css` (the `@theme` block at the top) |
| Layout of a page | `build/pages/*.js` (Tailwind classes) |
| Header, footer, mobile call bar | `build/layout.js` |
| Buttons, review cards, photo frames (shared bits) | `build/ui.js` |
| Behaviour (forms, same-day message, menu) | `assets/js/site.js` |

Don't edit anything in `site/`: it's rebuilt every time.

### Adding real photos
1. Put your phone photos in `assets/photos/` (JPG, PNG or HEIC).
2. Run `npm run images`. Each photo is resized to 1600px, converted to WebP (usually 150–300KB instead of 3–5MB), and its GPS location data is removed.
3. In `src/content.js`, set that photo's `src` to `"assets/img/<name>.webp"`.

The drawings in `assets/img/*.svg` are stand-ins until then (`npm run draw` redraws them).

## Put it online

```bash
npm run build
```

**Vercel:** `vercel.json` is already set up (build command `npm run build`, output folder `site`). Either run `npx vercel` in this folder, or import the GitHub repository at vercel.com/new. The 404 page works automatically.

Or upload everything inside `site/` to any static host (Netlify, Cloudflare Pages, GitHub Pages, or ordinary web hosting). Set the host's "not found" page to `/404.html`.

## Test mode

`business.live` in `src/content.js` starts as `false`. In test mode every page tells search engines not to list it, so you can put the site online to show people. Switch it to `true` only when everything below is real, then rebuild and upload again.

## Before going live: what to replace

Search `src/content.js` for `REPLACE`.

1. **Photos**: team, van, yard, and jobs (see above)
2. **Phone, mobile/WhatsApp number, email, address, domain** (`siteUrl`)
3. **Gas Safe number**, plus WaterSafe, manufacturer accreditation and insurer
4. **Company number and VAT number**
5. **Reviews**: real ones, with permission, and `reviewSource` (your Google rating, review count and link)
6. **Forms**: set `formEndpoint` (e.g. Formspree). Both forms send multipart data, so boiler photos come through.
7. **Map**: set `mapEmbed` to the URL from Google Maps → Share → Embed a map, and `mapLink` to your Google Business Profile
8. **Analytics**: set `analytics.plausibleDomain` once you have a Plausible account (cookie-free). Taps on the phone number and WhatsApp, and form sends, are counted automatically.
9. **Holiday dates** (`closures`) and the top `notice`
10. **Boiler guide prices** (`quote.estimates`): keep them in line with real jobs
11. **Privacy text**: have someone check it
12. **Footer credit** (`siteCredit`)

## What's in it

- **Pages:** Home, Services (overview + 5 service pages), Boiler quote, Prices, Reviews, Recent jobs, 3 job stories, Areas (overview + 6 area pages), Leak help, About, FAQ, Contact, Privacy, 404 (27 pages)
- **Same-day message:** changes with the time of day in Leeds ("Still time for a visit today" → "book you in tomorrow" → closed), and respects holiday closures
- **WhatsApp:** on every page (mobile call bar, contact page, service pages), pre-filled message
- **Boiler quote:** 4 steps, photo upload with previews, guide price at the end. It works without JavaScript too.
- **Job stories:** the problem, what we found, what we did, the cost
- **Area pages:** built only from real jobs, stories and reviews tagged with that area
- **Leak help:** step-by-step guide, where to find the stopcock, gas emergency number
- **Reviews:** link out to Google, with the rating shown
- **Gas Safe:** links to the register so people can check the number
- **Structured data for Google:** business (Plumber), FAQ and HowTo
- **Also:** sitemap, robots.txt, cookie note, accessible forms with specific error messages, keyboard-friendly menu

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Build, serve on localhost:8000, rebuild and refresh on save |
| `npm run build` | Production build into `site/` (minified CSS) |
| `npm run preview` | Serve the current build without watching |
| `npm run images` | Shrink photos from `assets/photos/` into `assets/img/` |
| `npm run draw` | Redraw the stand-in illustrations |
