const u = require("../ui.js");
const { C, B, url, each, wrap, btn, photo, reviewCard, reviewSummary, areaChecker, sameDay, callBtn, waBtn, textLink, ctaBand } = u;
const H = C.home;

const servicesList = (big = false) =>
  `<ul class="mt-6 border-t-2 border-pipe-900">${each(
    C.services,
    (s) => `<li class="border-b border-rule"><a href="${url(`services/${s.slug}.html`)}" class="group grid gap-x-6 gap-y-0.5 px-0.5 ${big ? "py-5" : "py-4"} text-ink no-underline hover:bg-card hover:text-ink sm:grid-cols-[1fr_auto]">
      <span class="font-serif ${big ? "text-[1.5rem]" : "text-[1.3rem]"} font-bold text-pipe-900 group-hover:underline">${s.title}</span>
      <span class="text-[0.97rem] text-muted sm:col-start-1">${s.summary}</span>
      <span class="font-semibold whitespace-nowrap text-brass-700 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:self-center">${s.fromPrice}</span>
    </a></li>`
  )}</ul>`;

const localBusinessLd = {
  "@context": "https://schema.org", "@type": "Plumber", name: B.fullName, telephone: B.phone.tel, email: B.email, url: B.siteUrl,
  foundingDate: String(B.founded),
  address: { "@type": "PostalAddress", streetAddress: B.address.line1, addressLocality: `${B.address.line2}, ${B.address.town}`, postalCode: B.address.postcode, addressCountry: "GB" },
  geo: { "@type": "GeoCoordinates", latitude: B.geo.lat, longitude: B.geo.lng },
  areaServed: C.serviceArea.places,
  openingHoursSpecification: B.hours.filter((h) => h.open).map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.label, opens: h.open, closes: h.close })),
  ...(C.reviewSource.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: C.reviewSource.rating, reviewCount: C.reviewSource.count } } : {}),
};

const sum = reviewSummary();

module.exports = [
  {
    file: "index.html",
    title: "",
    desc: `Family plumbing and heating firm in Kirkstall, Leeds, since ${B.founded}. Boiler servicing from £89, blocked drains from £75. Same-day callouts if you ring before 2pm.`,
    active: "home",
    head: `<script type="application/ld+json">${JSON.stringify(localBusinessLd)}</script>`,
    body: `
<section class="border-b border-rule bg-card pb-12 pt-10 lg:pb-[4.5rem] lg:pt-16">
  <div class="${wrap} grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-14">
    <div>
      <p class="mb-3 text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-brass-700">Kirkstall, Leeds · Est. ${B.founded}</p>
      <h1 class="max-w-[17em] text-[clamp(2rem,4.2vw,3.1rem)]">${H.heroHeading}</h1>
      <p class="mt-4 max-w-[36em] text-[1.2rem]">${H.heroText}</p>
      ${sameDay("mt-5 max-w-[34em] rounded-[3px] border border-brass-200 bg-brass-100 px-4 py-3 font-semibold")}
      <div class="mt-6 flex flex-wrap gap-3">
        ${callBtn(`${btn.primary} text-[1.1rem]`)}
        <a href="${url("boiler-quote.html")}" class="${btn.ghost}">Get a boiler quote</a>
        ${waBtn(`${btn.base} border-transparent px-2 text-whatsapp underline hover:text-pipe-900`, "or WhatsApp a photo")}
      </div>
      <p class="mt-4 text-[0.88rem] text-muted">Water coming through the ceiling? <a href="${url("leak-help.html")}" class="font-semibold">Do this first</a>.</p>
    </div>
    ${photo(H.heroPhoto, { ratio: "4/5", cls: "relative z-[2] lg:-mb-[7rem]", eager: true, captionCls: "lg:text-[#dfe7e0]" })}
  </div>
</section>

<section class="bg-pipe-800 py-9 text-[#eef2ec] lg:pb-11 lg:pt-10" aria-labelledby="area-h">
  <div class="${wrap}">
    <div class="grid gap-6 md:grid-cols-2 lg:max-w-[58%]">
      <div>
        <h2 id="area-h" class="mb-2 text-[1.15rem] text-white">Where we work</h2>
        <p>${C.serviceArea.summary} <a href="${url("areas/index.html")}" class="text-white hover:text-brass-300">See the areas</a>.</p>
      </div>
      ${areaChecker("home-area", { dark: true })}
    </div>
  </div>
</section>

<section class="pb-14 pt-16 lg:pt-24" aria-labelledby="svc-h">
  <div class="${wrap}">
    <div class="max-w-[860px]">
      <h2 id="svc-h" class="text-[clamp(1.55rem,2.6vw,2.1rem)]">What we do</h2>
      <p class="max-w-[36em] text-muted">Mostly domestic: houses, flats and a few landlords with a lot of flats. No commercial work, no new-builds.</p>
      ${servicesList()}
      <p class="mt-5 text-[0.97rem]"><a href="${url("prices.html")}">See all our prices</a>. VAT's included, so there are no surprises on the bill.</p>
    </div>
  </div>
</section>

<section class="bg-paper-2 pb-16 pt-14" aria-labelledby="story-h">
  <div class="${wrap} grid gap-8 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-16">
    ${photo(H.storyPhoto, { ratio: "1/1", cls: "lg:-mt-24" })}
    <div class="copy">
      <h2 id="story-h" class="mb-4 text-[clamp(1.55rem,2.6vw,2.1rem)]">${H.storyHeading}</h2>
      ${each(H.story, (p) => `<p>${p}</p>`)}
      <p>${textLink(url("jobs/pete-potterton.html"), "Read Pete's story: £186 instead of £3,000")}</p>
    </div>
  </div>
</section>

<section class="border-b border-rule py-9" aria-label="A few numbers">
  <dl class="${wrap} grid gap-5 lg:grid-cols-[1fr_1.25fr_1.6fr] lg:gap-10">
    ${each(H.facts, (f) => `<div class="flex items-baseline gap-3 lg:flex-col lg:gap-0.5"><dt class="min-w-[3.6ch] font-serif text-[2.1rem] font-bold text-pipe-700">${f.n}</dt><dd class="max-w-[22em] text-muted">${f.t}</dd></div>`)}
  </dl>
</section>

<section class="py-14" aria-labelledby="rev-h">
  <div class="${wrap}">
    <div class="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <div><h2 id="rev-h" class="mb-1 text-[clamp(1.55rem,2.6vw,2.1rem)]">What people say</h2><p class="text-muted">${sum.text}, including a 3-star one.</p></div>
      ${sum.link}
    </div>
    <div class="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-6">
      ${reviewCard(C.reviews[0], { big: true, cls: "lg:mt-6" })}
      <div class="grid gap-5">${reviewCard(C.reviews[2])}${reviewCard(C.reviews[5])}</div>
    </div>
  </div>
</section>

<section class="border-y border-rule bg-card py-14" aria-labelledby="stories-h">
  <div class="${wrap} grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
    <div>
      <h2 id="stories-h" class="text-[clamp(1.55rem,2.6vw,2.1rem)]">Jobs, start to finish</h2>
      <p class="text-muted">What went wrong, what we found, what it cost. Including the one that ran over.</p>
    </div>
    <div class="grid gap-4 md:grid-cols-2">
      ${u.storyCard(C.stories[0], { big: true })}
      ${u.storyCard(C.stories[1])}
      ${u.storyCard(C.stories[2])}
    </div>
  </div>
</section>

<section class="py-14" aria-labelledby="jobs-h">
  <div class="${wrap}">
    <div class="mb-6 flex flex-wrap items-baseline justify-between gap-4">
      <h2 id="jobs-h" class="text-[clamp(1.55rem,2.6vw,2.1rem)]">Recent jobs</h2>
      ${textLink(url("recent-jobs.html"), "More photos")}
    </div>
    <div class="grid gap-5 md:grid-cols-[1.6fr_1fr_1fr] md:items-start">
      ${photo(C.jobs[0], { ratio: "16/10" })}
      ${photo(C.jobs[2], { ratio: "4/5" })}
      ${photo(C.jobs[4], { ratio: "4/3", cls: "md:mt-12" })}
    </div>
  </div>
</section>

${ctaBand("Got a problem now?")}
`,
  },
];
module.exports.servicesList = servicesList;
