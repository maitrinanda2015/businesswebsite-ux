const u = require("../ui.js");
const { C, B, url, each, fill, wrap, btn, hSmall, input, photo, pageHead, ctaBand, reviewCard, reviewSummary, priceTable, hoursTable, areaChecker, callBtn, waBtn, tel, gasSafeLine, sameDay } = u;

const pages = [];
const P = C.pricing;

// PRICES ------------------------------------------------------------
pages.push({
  file: "prices.html",
  title: "What it costs",
  desc: "Prices for plumbing, boilers and drains in Leeds, all including VAT. Boiler service £89, weekday callout £95 first hour, drains from £75.",
  active: "prices",
  body: `
${pageHead({ title: "What it costs", lede: P.intro })}
<section class="py-12">
  <div class="${wrap} grid gap-10 lg:grid-cols-[1fr_300px] lg:gap-[4.5rem]">
    <div class="max-w-[720px]">
      <p class="border border-brass-200 bg-brass-100 px-5 py-4">${P.minimumNote}</p>
      ${each(P.groups, (g, i) => `<h2 class="mb-1 ${i ? "mt-9" : "mt-6"} text-[1.3rem]">${g.heading}</h2>${priceTable(g.rows)}`)}
      <p class="mt-6 font-semibold">${P.vatNote}</p>
    </div>
    <aside class="self-start border border-rule bg-card p-6 lg:sticky lg:top-28">
      <h2 class="${hSmall}">Paying</h2>
      <p class="mb-5">${P.payment}</p>
      <h2 class="${hSmall}">Free quotes</h2>
      <p class="mb-4">New boilers and bathrooms are quoted in person by Mark, for free. Quotes are good for 60 days.</p>
      <div class="grid gap-2.5">${callBtn(`${btn.primary} w-full`)}<a href="${url("boiler-quote.html")}" class="${btn.ghost} w-full">Boiler guide price</a></div>
    </aside>
  </div>
</section>
${ctaBand("Not sure what your job will cost?")}
`,
});

// REVIEWS -----------------------------------------------------------
const sum = reviewSummary();
pages.push({
  file: "reviews.html",
  title: "Reviews",
  desc: `What customers in Leeds say about ${B.fullName}. ${sum.text}.`,
  active: "reviews",
  body: `
${pageHead({ title: "Reviews", lede: `${sum.text}. ${C.reviewsNote}` })}
<section class="py-12">
  <div class="${wrap}">
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4 border border-rule bg-card px-6 py-5">
      <p class="flex items-center gap-3"><span class="font-serif text-[2.2rem] font-bold leading-none text-pipe-900">${sum.rating}</span><span>${u.stars(Math.round(sum.rating))}<br><span class="text-[0.9rem] text-muted">${sum.count} reviews</span></span></p>
      ${sum.link}
    </div>
    <div class="columns-1 gap-6 md:columns-2 xl:columns-3 [&>article]:mb-6 [&>article]:break-inside-avoid">
      ${each(C.reviews, (r) => reviewCard(r))}
    </div>
  </div>
</section>
${ctaBand("Want to be the next one?")}
`,
});

// ABOUT -------------------------------------------------------------
const A = C.about;
pages.push({
  file: "about.html",
  title: "About us",
  desc: `${B.fullName}: Mark Hallam, his sons Danny and Tom, and Jess in the office. Trading from Kirkstall, Leeds since ${B.founded}.`,
  active: "about",
  body: `
${pageHead({ title: "About us", lede: A.intro })}
<section class="py-12">
  <div class="${wrap} grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
    <div class="copy first-letter:float-left first-letter:pr-2 first-letter:pt-1 first-letter:font-serif first-letter:text-[3.4rem] first-letter:leading-[0.9] first-letter:text-pipe-700">${each(A.story, (p) => `<p>${p}</p>`)}</div>
    ${photo(A.oldPhoto, { ratio: "5/4", cls: "lg:rotate-[1.2deg]" })}
  </div>
</section>
<section class="border-y border-rule bg-card py-12" aria-labelledby="team-h">
  <div class="${wrap}">
    <h2 id="team-h" class="mb-6 text-[clamp(1.55rem,2.6vw,2.1rem)]">Who you'll deal with</h2>
    <div class="grid gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
      ${each(C.team, (t) => `<article class="grid grid-cols-[110px_1fr] items-start gap-5 md:grid-cols-[150px_1fr]">${photo(t.photo, { ratio: "1/1", caption: false })}<div><h3 class="text-[1.25rem]">${t.name}</h3><p class="mb-2 text-[0.92rem] font-semibold text-brass-700">${t.role}</p><p>${t.bio}</p></div></article>`)}
    </div>
  </div>
</section>
<section class="pt-12"><div class="${wrap}">${photo(A.yardPhoto, { ratio: "21/9" })}</div></section>
<section class="py-12">
  <div class="${wrap} grid gap-8 md:grid-cols-2 md:gap-16">
    <div>
      <h2 class="${hSmall}">Registered and insured</h2>
      <ul class="list-disc space-y-1.5 pl-5"><li>${gasSafeLine()}</li>${each(B.otherAccreditations, (a) => `<li>${a}</li>`)}<li>${B.insurance}</li></ul>
    </div>
    <div>
      <h2 class="${hSmall}">Things we don't do</h2>
      <ul class="list-disc space-y-1.5 pl-5">${each(A.dontDo, (d) => `<li>${d}</li>`)}</ul>
    </div>
  </div>
</section>
${ctaBand()}
`,
});

// FAQ ---------------------------------------------------------------
pages.push({
  file: "faq.html",
  title: "FAQ",
  desc: "Common questions about callouts, minimum charges, old boilers, landlords and what Hallam & Sons do and don't cover in Leeds.",
  active: "",
  head: `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: C.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) })}</script>`,
  body: `
${pageHead({ title: "Questions we get asked a lot" })}
<section class="py-12">
  <div class="${wrap} max-w-[820px]">
    <div class="border-t-2 border-pipe-900">
    ${each(C.faq, (f) => `<details class="group border-b border-rule"><summary class="relative cursor-pointer list-none py-4 pr-8 text-[1.08rem] font-semibold">${f.q}<span class="absolute right-1 top-3 text-[1.4rem] font-normal text-pipe-700 group-open:hidden" aria-hidden="true">+</span><span class="absolute right-1 top-3 hidden text-[1.4rem] font-normal text-pipe-700 group-open:inline" aria-hidden="true">–</span></summary><p class="mb-5 max-w-[38em] text-[#2c332f]">${f.a}</p></details>`)}
    </div>
    <p class="mt-8">Anything else? Ring ${tel()}, <a href="${u.waLink()}" rel="noopener" data-track="WhatsApp">WhatsApp us</a> or <a href="${url("contact.html")}">send a message</a>.</p>
  </div>
</section>
`,
});

// LEAK HELP ---------------------------------------------------------
const L = C.leakHelp;
pages.push({
  file: "leak-help.html",
  title: "Leak? Do this first",
  desc: "Water leak or burst pipe in Leeds? How to find and turn off your stopcock, what to do about electrics and ceilings, and who to ring.",
  active: "leak",
  head: `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "HowTo", name: "What to do about a water leak or burst pipe", step: L.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.h, text: s.t })) })}</script>`,
  body: `
<section class="border-b border-rule bg-card pb-9 pt-10">
  <div class="${wrap} grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14">
    <div>
      <p class="mb-3 text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-alert">Emergency guide</p>
      <h1 class="mb-3 text-[clamp(2rem,4.2vw,3rem)]">Leak? Do this first.</h1>
      <p class="max-w-[38em] text-[1.2rem]">${L.intro}</p>
    </div>
    <div class="grid gap-2.5">
      ${callBtn(`${btn.primary} w-full text-[1.1rem]`)}
      <p class="text-[0.92rem] text-muted">Out of hours (existing customers): ${tel(B.mobile, "font-semibold")}</p>
    </div>
  </div>
</section>
<div class="border-b border-[#e3b6b0] bg-alert-50 py-3 text-alert"><p class="${wrap} font-semibold [&_a]:text-alert">${L.gas}</p></div>
<section class="py-12">
  <div class="${wrap} max-w-[880px]">
    <ol class="space-y-6">
      ${each(L.steps, (s, i) => `<li class="grid grid-cols-[3rem_1fr] gap-4"><span class="flex size-12 items-center justify-center rounded-full bg-pipe-700 font-serif text-[1.4rem] font-bold text-white" aria-hidden="true">${i + 1}</span><div><h2 class="mb-1 text-[1.35rem]">${s.h}</h2><p class="max-w-[38em]">${s.t}</p></div></li>`)}
    </ol>
  </div>
</section>
<section class="border-y border-rule bg-card py-12" aria-labelledby="where-h">
  <div class="${wrap}">
    <h2 id="where-h" class="mb-2 text-[clamp(1.55rem,2.6vw,2.1rem)]">Where's my stopcock?</h2>
    <p class="mb-8 max-w-[40em] text-muted">In Leeds it's nearly always in one of these three places.</p>
    <div class="grid items-start gap-8 md:grid-cols-3">
      ${each(L.where, (w) => `<div>${photo(w.img, { ratio: "4/3", caption: false })}<h3 class="mb-1 mt-4 text-[1.2rem]">${w.h}</h3><p class="text-[0.98rem]">${w.t}</p></div>`)}
    </div>
    <p class="mt-10 max-w-[44em] border-l-[3px] border-brass-500 bg-paper-2 px-5 py-4"><strong>Do it today:</strong> ${L.tip}</p>
  </div>
</section>
${ctaBand("Water still coming through?")}
`,
});

// CONTACT -----------------------------------------------------------
const K = C.contact;
const err = (id) => `<p id="${id}-err" class="mt-1.5 text-[0.92rem] font-semibold text-alert empty:hidden" data-err></p>`;
const lbl = "mb-1.5 block font-semibold";
pages.push({
  file: "contact.html",
  title: "Contact",
  desc: `Ring ${B.phone.display}, WhatsApp or send a message. ${B.fullName}, ${B.address.line1}, ${B.address.line2}, Leeds ${B.address.postcode}.`,
  active: "contact",
  body: `
${pageHead({ title: "Contact", lede: K.intro })}
<section class="py-12">
  <div class="${wrap} grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-[4.5rem]">
    <div class="min-w-0">
      <!--
        BACKEND: set business.formEndpoint in src/content.js to a URL that accepts a
        multipart POST (Formspree, Netlify Forms, your own /api/contact). site.js sends
        the form there and shows the success message on a 2xx response.
      -->
      <form id="contact-form" class="max-w-[640px]" action="${B.formEndpoint || "#"}" method="post" novalidate data-contact>
        <div class="mb-6 hidden border border-[#e3b6b0] bg-alert-50 px-4 py-3 font-semibold text-alert" role="alert" tabindex="-1" data-summary></div>
        <div class="mb-5"><label for="c-name" class="${lbl}">Your name</label><input id="c-name" name="name" type="text" autocomplete="name" required aria-describedby="c-name-err" class="${input}">${err("c-name")}</div>
        <div class="mb-5 grid gap-x-5 sm:grid-cols-[1.6fr_1fr]">
          <div class="mb-5 sm:mb-0"><label for="c-phone" class="${lbl}">Phone number</label><input id="c-phone" name="phone" type="tel" autocomplete="tel" required aria-describedby="c-phone-hint c-phone-err" class="${input}"><p id="c-phone-hint" class="mt-1 text-[0.86rem] text-muted">We'll ring this, so a mobile's best.</p>${err("c-phone")}</div>
          <div><label for="c-postcode" class="${lbl}">Postcode</label><input id="c-postcode" name="postcode" type="text" autocomplete="postal-code" required aria-describedby="c-postcode-err" class="${input}">${err("c-postcode")}</div>
        </div>
        <div class="mb-5"><label for="c-email" class="${lbl}">Email <span class="font-normal text-muted">(optional)</span></label><input id="c-email" name="email" type="email" autocomplete="email" aria-describedby="c-email-err" class="${input}">${err("c-email")}</div>
        <div class="mb-5"><label for="c-job" class="${lbl}">What's it about?</label><select id="c-job" name="job" required aria-describedby="c-job-err" class="${input}"><option value="">Choose one</option>${each(K.jobTypes, (j) => `<option>${j}</option>`)}</select>${err("c-job")}</div>
        <div class="mb-5"><label for="c-msg" class="${lbl}">Tell us a bit more <span class="font-normal text-muted">(optional)</span></label><textarea id="c-msg" name="message" rows="5" placeholder="e.g. Worcester combi, about 12 years old, losing pressure every couple of days" class="${input}"></textarea></div>
        <fieldset class="mb-6"><legend class="${lbl}">Best time to ring you</legend><div class="flex flex-wrap gap-x-5 gap-y-2">${each(["Any time", "Morning", "Afternoon", "After 5 (Thursdays only)"], (v, i) => `<label class="inline-flex items-center gap-2"><input type="radio" name="when" value="${v}" ${i ? "" : "checked"} class="size-4 accent-pipe-700"> ${v}</label>`)}</div></fieldset>
        <div class="hidden" aria-hidden="true"><label>Leave this empty <input type="text" name="company" tabindex="-1" autocomplete="off"></label></div>
        <button type="submit" class="${btn.primary} min-w-[13rem] text-[1.05rem] aria-busy:opacity-85" data-submit><span class="hidden size-[0.95em] animate-spin-slow rounded-full border-2 border-white/40 border-t-white" data-spinner aria-hidden="true"></span><span data-btn-text>Send it to Jess</span></button>
        <p class="mt-3 text-[0.88rem] text-muted">We'll only use this to get back to you. <a href="${url("privacy.html")}">Privacy</a>.</p>
      </form>
      <div class="hidden max-w-[640px] border border-[#b9cbbd] border-l-[5px] border-l-pipe-700 bg-pipe-50 px-7 py-6" role="status" tabindex="-1" data-success>
        <p class="mb-2 font-serif text-[1.6rem] text-pipe-900" data-success-head></p>
        <p class="mb-3" data-success-sub></p>
        <p><a href="${url("index.html")}">Back to the home page</a></p>
      </div>
    </div>
    <aside class="grid content-start gap-7">
      <div>
        <h2 class="${hSmall}">Ring</h2>
        <p class="mb-1 text-[1.7rem] font-bold">${tel(B.phone, "no-underline")}</p>
        ${sameDay("text-[0.95rem]")}
        <p class="mt-2 text-[0.9rem] text-muted">Out of hours leaks line (existing customers): ${tel(B.mobile)}</p>
      </div>
      <div>
        <h2 class="${hSmall}">WhatsApp</h2>
        <p class="mb-3 text-[0.95rem]">${B.whatsapp.note}</p>
        ${waBtn()}
      </div>
      <div><h2 class="${hSmall}">Email</h2><p><a href="mailto:${B.email}">${B.email}</a></p></div>
      <div><h2 class="${hSmall}">Hours</h2>${hoursTable()}</div>
      <div><h2 class="${hSmall}">The yard</h2><address class="not-italic">${B.address.line1}<br>${B.address.line2}<br>${B.address.town} ${B.address.postcode}</address><p class="text-[0.9rem] text-muted">${B.address.note}</p></div>
      ${areaChecker("contact-pc")}
    </aside>
  </div>
</section>
<section class="pb-14" aria-labelledby="map-h">
  <div class="${wrap}">
    <h2 id="map-h" class="${hSmall}">Find the yard</h2>
    ${B.mapEmbed
      ? `<iframe src="${B.mapEmbed}" class="aspect-[21/8] min-h-[280px] w-full border border-rule" title="Map showing the Hallam &amp; Sons yard on Bridge Road, Kirkstall" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`
      : `<div class="flex aspect-[21/8] min-h-[260px] flex-col items-center justify-center border border-rule bg-pipe-50 bg-[linear-gradient(90deg,transparent_49.6%,rgb(31_77_58/0.15)_49.6%_50.4%,transparent_50.4%),linear-gradient(0deg,transparent_58%,rgb(31_77_58/0.12)_58%_59%,transparent_59%),linear-gradient(32deg,transparent_40%,rgb(176_122_36/0.18)_40%_41.2%,transparent_41.2%)] p-4 text-center" role="img" aria-label="Map placeholder for the yard on Bridge Road, Kirkstall">
          <p class="m-1 bg-card px-4 py-2"><strong>Map goes here</strong> (set <code>mapEmbed</code> in the content file)<br>${B.address.line1}, ${B.address.line2}, ${B.address.postcode}</p>
          <p class="m-1 bg-card px-4 py-2"><a href="${B.mapLink}" rel="noopener">Open in Google Maps</a></p>
        </div>`}
  </div>
</section>
`,
});

// PRIVACY -----------------------------------------------------------
pages.push({
  file: "privacy.html",
  title: "Privacy & cookies",
  desc: `How ${B.fullName} uses your details. Short version: only to do your job.`,
  body: `
${pageHead({ title: "Privacy &amp; cookies", lede: "Short version: we use your details to do your job and send your bill, and nothing else." })}
<section class="py-12"><div class="${wrap} max-w-[760px]">
  ${each(C.privacy, ([h, p]) => `<h2 class="${hSmall} mt-7">${h}</h2><p>${p}</p>`)}
  <p class="mt-8 text-[0.9rem] text-muted">Last updated December 2026.</p>
</div></section>
`,
});

// 404 ---------------------------------------------------------------
const NF = C.notFound;
pages.push({
  file: "404.html",
  title: "Page not found",
  desc: "Page not found.",
  absolute: true, // served from any path, so links must be root-absolute
  body: `
<section class="border-b border-rule bg-card py-16">
  <div class="${wrap}">
    <p class="mb-3 text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-brass-700">Error 404</p>
    <h1 class="mb-3 text-[clamp(2rem,4.2vw,3rem)]">${NF.heading}</h1>
    <p class="max-w-[40em] text-[1.2rem]">${NF.text}</p>
    <ul class="my-6 list-disc space-y-1.5 pl-5 text-[1.08rem]">
      <li><a href="${url("leak-help.html")}">Leak? Do this first</a>: how to turn off your water</li>
      <li><a href="${url("prices.html")}">Prices</a>: what a service or callout costs</li>
      <li><a href="${url("services/index.html")}">Services</a>: boilers, drains, leaks and bathrooms</li>
      <li><a href="${url("contact.html")}">Contact</a>: phone, WhatsApp, form and opening hours</li>
    </ul>
    <p class="max-w-[40em] border border-brass-200 bg-brass-100 px-5 py-4 font-semibold">${fill(NF.urgent, { phone: tel() })}</p>
  </div>
</section>
`,
});

module.exports = pages;
