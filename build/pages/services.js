const u = require("../ui.js");
const { C, B, url, each, wrap, btn, hSmall, photo, priceTable, pageHead, tickList, ctaBand, callBtn, waBtn, sameDay, storyCard } = u;
const { servicesList } = require("./home.js");

const pages = [
  {
    file: "services/index.html",
    title: "Services",
    desc: "Boiler servicing and repairs, new boilers, blocked drains, leaks and burst pipes, bathrooms and small plumbing jobs across north and west Leeds.",
    active: "services",
    body: `
${pageHead({ title: "Services", lede: "Gas, plumbing and drains for houses and flats in north and west Leeds. Prices on each page include VAT." })}
<section class="py-14">
  <div class="${wrap} grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
    <div>${servicesList(true)}</div>
    <aside class="self-start border border-rule bg-paper-2 p-6">
      <h2 class="${hSmall}">What we don't do</h2>
      <ul class="list-disc space-y-1 pl-5">${each(C.about.dontDo, (d) => `<li>${d}</li>`)}</ul>
      <h2 class="${hSmall} mt-6">Not sure what you need?</h2>
      <p class="mb-3">Send Jess a photo of the problem and she'll get the right person to look.</p>
      ${waBtn(`${btn.whatsapp} w-full`)}
    </aside>
  </div>
</section>
${ctaBand()}
`,
  },
];

C.services.forEach((s, i) => {
  const others = C.services.filter((o) => o.slug !== s.slug);
  const story = s.story && C.stories.find((x) => x.slug === s.story);
  pages.push({
    file: `services/${s.slug}.html`,
    title: s.title,
    desc: `${s.title} in Leeds from ${B.fullName}. ${s.summary} ${s.fromPrice}, inc. VAT.`,
    active: "services",
    body: `
${pageHead({ title: s.title, lede: s.summary, crumbs: [["services/index.html", "Services"], [null, s.title]] })}
<section class="py-14">
  <div class="${wrap} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
    <div class="copy ${i % 2 ? "lg:order-2" : ""}">
      ${each(s.intro, (p, j) => `<p class="${j === 0 ? "text-[1.12rem]" : ""}">${p}</p>`)}
      <h2 class="${hSmall} mt-8">What we do</h2>
      ${tickList(s.includes)}
      <p class="max-w-[36em] border-l-[3px] border-brass-500 bg-paper-2 px-5 py-4"><strong>Worth knowing:</strong> ${s.blunt}</p>
      ${s.quoteCta ? `<div class="mt-8 max-w-[36em] border border-pipe-200 bg-pipe-50 p-6"><h2 class="${hSmall}">Get a guide price in two minutes</h2><p class="mb-4">Answer a few questions and send a photo of your current boiler. You'll see a rough price at the end, and Mark rings you to arrange a proper look.</p><a href="${url("boiler-quote.html")}" class="${btn.primary}">Start a boiler quote</a></div>` : ""}
      ${story ? `<div class="mt-8 max-w-[36em]"><h2 class="${hSmall}">A job like this</h2>${storyCard(story)}</div>` : ""}
    </div>
    <div class="grid content-start gap-7 lg:-mt-20">
      ${photo(s.photo, { ratio: "4/3" })}
      <div class="border border-rule bg-card px-6 pb-3 pt-5">
        <h2 class="${hSmall}">What it costs</h2>
        ${priceTable(s.prices)}
        <p class="text-[0.9rem] text-muted">${C.pricing.vatNote} <a href="${url("prices.html")}">All prices</a>.</p>
      </div>
      <div class="grid gap-2.5">
        ${sameDay("font-semibold")}
        ${callBtn(`${btn.primary} w-full`)}
        ${waBtn(`${btn.whatsapp} w-full`)}
        <a href="${url(`contact.html?job=${encodeURIComponent(s.title)}`)}" class="${btn.ghost} w-full">Send a message instead</a>
      </div>
    </div>
  </div>
</section>
<section class="pb-14">
  <div class="${wrap}">
    <h2 class="${hSmall}">Other things we do</h2>
    <ul class="flex flex-wrap gap-2.5">${each(others, (o) => `<li><a href="${url(`services/${o.slug}.html`)}" class="inline-block rounded-[3px] border border-rule bg-card px-3.5 py-2 no-underline hover:border-pipe-700">${o.title}</a></li>`)}</ul>
  </div>
</section>
${ctaBand()}
`,
  });
});

module.exports = pages;
