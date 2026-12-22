const u = require("../ui.js");
const { C, B, url, each, wrap, btn, hSmall, photo, pageHead, ctaBand, reviewCard, storyCard, textLink, callBtn, waBtn } = u;

const slugOfArea = (name) => C.areas.find((a) => a.name === name)?.slug;
const areaLink = (name) => (slugOfArea(name) ? `<a href="${url(`areas/${slugOfArea(name)}.html`)}">${name}</a>` : name);
const jobRatio = (j) => (j.size === "wide" ? "16/9" : j.size === "tall" ? "3/4" : "4/3");
const jobCls = (j) => (j.size === "wide" ? "sm:col-span-2" : j.size === "tall" ? "lg:row-span-2" : "");

const pages = [];

// RECENT JOBS -------------------------------------------------------
pages.push({
  file: "recent-jobs.html",
  title: "Recent jobs",
  desc: "Recent plumbing, boiler and drain jobs around Headingley, Horsforth, Chapel Allerton and the rest of north Leeds, with what they cost.",
  active: "jobs",
  body: `
${pageHead({ title: "Recent jobs", lede: "Taken on our phones, so don't expect magazine shots. All in Leeds, all this year or last." })}
<section class="border-b border-rule bg-card py-12" aria-labelledby="stories-h">
  <div class="${wrap}">
    <h2 id="stories-h" class="mb-1 text-[clamp(1.55rem,2.6vw,2.1rem)]">The full story</h2>
    <p class="mb-6 text-muted">Three jobs written up properly: the problem, what we found, what it cost.</p>
    <div class="grid gap-4 md:grid-cols-3">${each(C.stories, storyCard)}</div>
  </div>
</section>
<section class="py-14">
  <div class="${wrap} grid items-start gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
    ${each(C.jobs, (j) => photo(j, { ratio: jobRatio(j), cls: jobCls(j) }))}
  </div>
</section>
${ctaBand()}
`,
});

// STORY PAGES -------------------------------------------------------
C.stories.forEach((s) => {
  const review = C.reviews.find((r) => r.name === s.reviewName);
  const others = C.stories.filter((o) => o.slug !== s.slug);
  const block = (h, t) => `<h2 class="mb-2 mt-8 text-[1.3rem]">${h}</h2><p>${t}</p>`;
  pages.push({
    file: `jobs/${s.slug}.html`,
    title: s.title,
    desc: `${s.teaser} A job by ${B.fullName} in ${s.area}, Leeds.`,
    active: "jobs",
    body: `
${pageHead({ title: s.title, lede: s.teaser, crumbs: [["recent-jobs.html", "Recent jobs"], [null, s.area]] })}
<section class="py-12">
  <div class="${wrap} grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
    <article class="copy max-w-[40em]">
      <dl class="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-rule bg-rule sm:grid-cols-4">
        ${each(s.facts, ([k, v]) => `<div class="bg-card px-4 py-3"><dt class="text-[0.8rem] font-semibold uppercase tracking-wider text-muted">${k}</dt><dd class="font-semibold">${v}</dd></div>`)}
      </dl>
      ${block("The problem", s.problem)}
      ${block("What we found", s.found)}
      ${block("What we did", s.did)}
      <div class="mt-8 border-l-[3px] border-brass-500 bg-paper-2 px-5 py-4"><p class="mb-1 font-semibold">The lesson</p><p>${s.lesson}</p></div>
    </article>
    <div class="grid content-start gap-7">
      ${each(s.photos, (p) => photo(p, { ratio: "4/3" }))}
      ${review ? `<div><p class="mb-2 text-[0.9rem] font-semibold text-muted">What ${review.name.split(" ")[0]} said</p>${reviewCard(review)}</div>` : ""}
      <div class="grid gap-2.5">${callBtn(`${btn.primary} w-full`)}${waBtn(`${btn.whatsapp} w-full`)}</div>
    </div>
  </div>
</section>
<section class="pb-14">
  <div class="${wrap}">
    <h2 class="${hSmall}">More jobs</h2>
    <div class="grid gap-4 md:grid-cols-2">${each(others, storyCard)}</div>
    <p class="mt-5">More in ${areaLink(s.area)}.</p>
  </div>
</section>
${ctaBand()}
`,
  });
});

// AREAS INDEX -------------------------------------------------------
const withPage = new Set(C.areas.map((a) => a.name));
pages.push({
  file: "areas/index.html",
  title: "Areas we cover",
  desc: "Plumbers covering north and west Leeds: Headingley, Kirkstall, Horsforth, Chapel Allerton, Bramley, Meanwood and more. Check your postcode.",
  active: "areas",
  body: `
${pageHead({ title: "Areas we cover", lede: C.serviceArea.summary })}
<section class="py-12">
  <div class="${wrap} grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
    <div>
      <h2 class="${hSmall}">Areas we've written about</h2>
      <p class="mb-5 text-muted">Pages for places where we've got recent jobs and reviews to show you, not just a name on a list.</p>
      <ul class="border-t-2 border-pipe-900">
        ${each(C.areas, (a) => `<li class="border-b border-rule"><a href="${url(`areas/${a.slug}.html`)}" class="group flex items-baseline justify-between gap-4 py-4 text-ink no-underline hover:bg-card hover:text-ink"><span><span class="font-serif text-[1.3rem] font-bold text-pipe-900 group-hover:underline">${a.name}</span> <span class="text-muted">${a.postcode}</span></span><span class="text-brass-700" aria-hidden="true">→</span></a></li>`)}
      </ul>
      <h2 class="${hSmall} mt-10">We also cover</h2>
      <p>${C.serviceArea.places.filter((p) => !withPage.has(p)).join(", ")}.</p>
    </div>
    <div class="self-start">${u.areaChecker("areas-pc")}</div>
  </div>
</section>
${ctaBand()}
`,
});

// AREA PAGES --------------------------------------------------------
C.areas.forEach((a) => {
  const jobs = C.jobs.filter((j) => j.area === a.name);
  const stories = C.stories.filter((s) => s.area === a.name);
  const reviews = C.reviews.filter((r) => r.area === a.name);
  pages.push({
    file: `areas/${a.slug}.html`,
    title: `Plumber in ${a.name}, ${a.postcode}`,
    desc: `Hallam & Sons in ${a.name}, Leeds ${a.postcode}: boilers, drains and leaks from a family firm based in Kirkstall. Recent ${a.name} jobs and reviews.`,
    active: "areas",
    body: `
${pageHead({ title: `Plumbing &amp; heating in ${a.name}`, lede: a.intro, crumbs: [["areas/index.html", "Areas"], [null, a.name]], eyebrow: `${a.name}, Leeds ${a.postcode}` })}
<section class="py-12">
  <div class="${wrap} grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
    <div>
      <h2 class="${hSmall}">What we see a lot of in ${a.name}</h2>
      ${u.tickList(a.local)}
      ${stories.length ? `<h2 class="${hSmall} mt-8">A ${a.name} job, start to finish</h2><div class="grid gap-4">${each(stories, storyCard)}</div>` : ""}
    </div>
    <aside class="grid content-start gap-5">
      ${u.sameDay("font-semibold")}
      ${callBtn(`${btn.primary} w-full`)}
      ${waBtn(`${btn.whatsapp} w-full`)}
      ${u.areaChecker(`${a.slug}-pc`)}
    </aside>
  </div>
</section>
${jobs.length ? `<section class="border-y border-rule bg-card py-12"><div class="${wrap}"><h2 class="mb-6 text-[clamp(1.4rem,2.4vw,1.9rem)]">Recent jobs in ${a.name}</h2><div class="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">${each(jobs, (j) => photo(j, { ratio: "4/3" }))}</div></div></section>` : ""}
${reviews.length ? `<section class="py-12"><div class="${wrap}"><h2 class="mb-6 text-[clamp(1.4rem,2.4vw,1.9rem)]">From people in ${a.name}</h2><div class="grid gap-5 md:grid-cols-2">${each(reviews, (r) => reviewCard(r))}</div><p class="mt-5">${textLink(url("reviews.html"), "All reviews")}</p></div></section>` : ""}
${ctaBand(`Need a plumber in ${a.name}?`)}
`,
  });
});

module.exports = pages;
