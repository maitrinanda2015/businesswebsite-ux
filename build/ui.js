/*
 * Shared building blocks. Tailwind classes live here and in the page files.
 * Links and asset paths use {{ROOT}}, which the build swaps for "" or "../"
 * depending on how deep the page is.
 */
const C = require("../src/content.js");
const B = C.business;

// ---------- helpers ----------
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
const each = (arr, fn) => arr.map(fn).join("");
const R = "{{ROOT}}";
const url = (p) => `${R}${p}`;
const fmtTime = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""}${h < 12 ? "am" : "pm"}`;
};
const money = (n) => "£" + n.toLocaleString("en-GB");
const waLink = (text = B.whatsapp.prefill) => `https://wa.me/${B.whatsapp.number}?text=${encodeURIComponent(text)}`;

// ---------- class recipes ----------
const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-[3px] border-2 px-5 py-3 font-semibold leading-tight no-underline transition-colors cursor-pointer disabled:cursor-progress",
  get primary() { return `${this.base} border-pipe-700 bg-pipe-700 text-white hover:border-pipe-900 hover:bg-pipe-900 hover:text-white`; },
  get ghost() { return `${this.base} border-pipe-700 bg-transparent text-pipe-800 hover:bg-pipe-50 hover:text-pipe-900`; },
  get light() { return `${this.base} border-paper bg-paper text-pipe-900 hover:bg-white hover:text-pipe-900`; },
  get whatsapp() { return `${this.base} border-whatsapp bg-whatsapp text-white hover:brightness-110 hover:text-white`; },
  get small() { return "inline-flex items-center rounded-[3px] bg-pipe-700 px-4 py-2.5 font-semibold text-white hover:bg-pipe-900 cursor-pointer"; },
};
const wrap = "mx-auto w-full max-w-[1160px] px-5";
const hSmall = "text-[1.15rem] mb-2";
const input = "w-full rounded-[3px] border border-[#a9a594] bg-white px-3 py-2.5 text-ink focus:border-pipe-700 focus:outline-3 focus:outline-offset-0 focus:outline-brass-500 aria-invalid:border-2 aria-invalid:border-alert";

// ---------- icons (inline SVG, no icon font) ----------
const icon = {
  phone: `<svg aria-hidden="true" viewBox="0 0 24 24" class="size-[1.1em] shrink-0"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>`,
  chat: `<svg aria-hidden="true" viewBox="0 0 24 24" class="size-[1.15em] shrink-0"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2l-.3-.1z"/></svg>`,
  arrow: `<span aria-hidden="true">→</span>`,
  check: `<svg aria-hidden="true" viewBox="0 0 20 20" class="mt-1 size-4 shrink-0 text-pipe-700"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M4 10.5l4 4 8-9"/></svg>`,
};

// ---------- small components ----------
const tel = (p = B.phone, cls = "", label) => `<a href="tel:${p.tel}" data-track="Call" class="${cls}">${label || p.display}</a>`;
const callBtn = (cls = btn.primary, label = `Call ${B.phone.display}`) => tel(B.phone, cls, `${icon.phone}${label}`);
const waBtn = (cls = btn.whatsapp, label = B.whatsapp.label) =>
  `<a href="${waLink()}" rel="noopener" data-track="WhatsApp" class="${cls}">${icon.chat}${label}</a>`;
const textLink = (href, label, cls = "") => `<a href="${href}" class="font-semibold ${cls}">${label} ${icon.arrow}</a>`;

const stars = (n) =>
  `<span class="tracking-[0.08em] text-[1.05rem] text-brass-500" role="img" aria-label="${n} out of 5 stars">${"★".repeat(n)}<span class="text-[#cfc6b2]">${"★".repeat(5 - n)}</span></span>`;

// Photo: <img> (webp/jpg/svg) or a captioned hatched box if no src yet.
function photo(p, { ratio = "4/3", cls = "", eager = false, caption = true, captionCls = "" } = {}) {
  const box = `w-full rounded-[2px] object-cover`;
  const src = p.src ? (/^(https?:|\/)/.test(p.src) ? p.src : url(p.src)) : "";
  const inner = src
    ? `<img src="${esc(src)}" alt="${esc(p.alt)}" class="${box}" style="aspect-ratio:${ratio}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
    : `<div class="ph-hatch flex items-end border border-pipe-200 p-3.5 ${box}" style="aspect-ratio:${ratio}" role="img" aria-label="${esc(p.alt)}"><span class="max-w-[34em] rounded-[2px] bg-card/85 px-2 py-1 text-xs text-[#3d4a43]">Photo: ${esc(p.alt)}</span></div>`;
  const cap = caption && p.caption ? `<figcaption class="mt-2 border-l-2 border-brass-500 pl-2.5 text-[0.88rem] text-muted ${captionCls}">${esc(p.caption)}</figcaption>` : "";
  return `<figure class="m-0 ${cls}">${inner}${cap}</figure>`;
}

function reviewCard(r, { big = false, cls = "" } = {}) {
  return `<article class="border border-rule bg-card ${big ? "p-7 lg:px-10 lg:py-9" : "px-6 pb-5 pt-6"} ${cls}">
    <header class="mb-2 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">${stars(r.rating)}<p class="text-[0.88rem] text-muted">${esc(r.job)}</p></header>
    <blockquote><p class="mb-3 ${big ? "font-serif text-[1.3rem] leading-snug" : ""}">${esc(r.text)}</p></blockquote>
    <p class="text-[0.9rem] text-muted"><strong class="text-ink">${esc(r.name)}</strong>, ${esc(r.place)} · ${esc(r.date)}</p>
    ${r.reply ? `<div class="mt-4 border-l-[3px] border-pipe-700 bg-pipe-50 px-4 py-3 text-[0.95rem]"><p class="mb-0.5 text-[0.82rem] font-semibold text-pipe-800">Our reply</p><p>${esc(r.reply)}</p></div>` : ""}
  </article>`;
}

function reviewSummary() {
  const s = C.reviewSource;
  const avg = (C.reviews.reduce((a, r) => a + r.rating, 0) / C.reviews.length).toFixed(1);
  const rating = s.rating ?? avg;
  const count = s.count ?? C.reviews.length;
  return { rating, count, text: `${rating} out of 5 from ${count} reviews`, link: `<a href="${s.url}" rel="noopener" class="font-semibold">Read them all on ${s.label} ${icon.arrow}</a>` };
}

const priceTable = (rows) =>
  `<table class="price-table mb-4"><thead><tr><th scope="col">Job</th><th scope="col">Price</th></tr></thead><tbody>${each(rows, ([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`)}</tbody></table>`;

function hoursTable({ dark = false } = {}) {
  const note = dark ? "text-[#a9b9ae]" : "text-muted";
  return `<table class="mb-2 w-full border-collapse text-[0.93rem]"><caption class="sr-only">Opening hours</caption><tbody>${each(
    B.hours,
    (h) => `<tr data-day="${h.day}" class="data-today:font-bold"><th scope="row" class="py-0.5 pr-4 text-left align-top font-medium whitespace-nowrap">${h.label}</th><td class="py-0.5">${
      h.open ? `${fmtTime(h.open)}–${fmtTime(h.close)}` : "Closed"
    }${h.note ? ` <span class="text-[0.85em] font-normal ${note}">(${h.note})</span>` : ""}</td></tr>`
  )}</tbody></table><p class="text-[0.88rem] ${note}">${B.hoursNote}</p>`;
}

function areaChecker(id, { dark = false } = {}) {
  return `<form class="${dark ? "" : "border border-rule bg-pipe-50 p-4"}" data-area-check novalidate>
    <label for="${id}" class="mb-1.5 block font-semibold">Check we cover you</label>
    <div class="flex gap-2">
      <input id="${id}" name="pc" type="text" autocomplete="postal-code" placeholder="e.g. LS6 or LS18 4AB" aria-describedby="${id}-out" class="${input} min-w-0 flex-1">
      <button type="submit" class="${dark ? "inline-flex items-center rounded-[3px] bg-paper px-4 font-semibold text-pipe-900 hover:bg-white cursor-pointer" : btn.small}">Check</button>
    </div>
    <p id="${id}-out" class="mt-2.5 min-h-6 text-[0.95rem] ${dark ? "text-white" : ""}" role="status" aria-live="polite"></p>
  </form>`;
}

// Time-aware "can you come today?" line. Static fallback, JS fills the live message.
const sameDay = (cls = "") =>
  `<p class="flex items-start gap-2 ${cls}" data-sameday><span class="mt-[0.45em] size-2.5 shrink-0 rounded-full bg-brass-500" data-sameday-dot aria-hidden="true"></span><span data-sameday-text>${C.sameDay.fallback}</span></p>`;

const gasSafeLine = (cls = "") =>
  `<span class="${cls}"><span class="mr-1 inline-block rounded-[2px] bg-[#f5d200] px-1.5 py-0.5 text-[0.72rem] font-extrabold text-[#111]" aria-hidden="true">Gas Safe</span> Gas Safe registered no. ${B.gasSafe.number} <a href="${B.gasSafe.checkUrl}" rel="noopener" class="whitespace-nowrap">(check us on the register)</a></span>`;

function ctaBand(text = "Easiest thing is to ring.") {
  return `<section class="bg-pipe-900 py-10 text-[#e8ede7] no-print" aria-label="Get in touch">
    <div class="${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
      <div class="max-w-[30em]">
        <p class="font-serif text-[1.6rem] leading-tight text-white">${text}</p>
        ${sameDay("mt-2 text-[0.97rem] text-[#c9d5cc]")}
      </div>
      <div class="flex flex-wrap items-center gap-3">
        ${callBtn(`${btn.light} text-[1.1rem]`, B.phone.display)}
        ${waBtn(`${btn.base} border-[#4f7a63] text-white hover:bg-pipe-800 hover:text-white`, "WhatsApp")}
        <a href="${url("contact.html")}" class="px-1 text-white hover:text-brass-300">or send a message</a>
      </div>
    </div>
  </section>`;
}

function pageHead({ title, lede = "", crumbs = null, eyebrow = "" }) {
  return `<section class="border-b border-rule bg-card pb-9 pt-10">
    <div class="${wrap}">
      ${crumbs ? `<nav aria-label="Breadcrumb" class="mb-3 text-[0.9rem] text-muted">${crumbs.map(([h, l]) => (h ? `<a href="${url(h)}">${l}</a>` : `<span aria-current="page">${l}</span>`)).join(' <span aria-hidden="true">/</span> ')}</nav>` : ""}
      ${eyebrow ? `<p class="mb-3 text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-brass-700">${eyebrow}</p>` : ""}
      <h1 class="mb-3 text-[clamp(2rem,4.2vw,3rem)]">${title}</h1>
      ${lede ? `<p class="max-w-[40em] text-[1.2rem]">${lede}</p>` : ""}
    </div>
  </section>`;
}

const tickList = (items) => `<ul class="mb-6">${each(items, (x) => `<li class="flex gap-2.5 border-b border-dashed border-rule py-2">${icon.check}<span>${x}</span></li>`)}</ul>`;

const storyCard = (s, { big = false } = {}) => `<a href="${url(`jobs/${s.slug}.html`)}" class="group block border border-rule bg-card p-5 text-ink no-underline hover:border-pipe-700 hover:text-ink ${big ? "md:row-span-2" : ""}">
  ${big && s.photos[0] ? `<img src="${url(s.photos[0].src)}" alt="${esc(s.photos[0].alt)}" class="mb-4 aspect-[4/3] w-full rounded-[2px] object-cover" loading="lazy">` : ""}
  <p class="mb-1 text-[0.85rem] font-semibold text-brass-700">${s.area}</p>
  <h3 class="mb-2 text-[1.25rem] group-hover:underline">${s.title}</h3>
  <p class="text-[0.97rem] text-muted">${s.teaser}</p>
</a>`;

module.exports = {
  C, B, esc, fill, each, R, url, fmtTime, money, waLink, btn, wrap, hSmall, input, icon,
  tel, callBtn, waBtn, textLink, stars, photo, reviewCard, reviewSummary, priceTable, hoursTable,
  areaChecker, sameDay, gasSafeLine, ctaBand, pageHead, tickList, storyCard,
};
