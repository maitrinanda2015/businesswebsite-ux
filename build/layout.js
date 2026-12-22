const { C, B, esc, url, each, wrap, icon, tel, waLink, hoursTable, gasSafeLine } = require("./ui.js");

const NAV = [
  ["services/index.html", "Services", "services"],
  ["prices.html", "Prices", "prices"],
  ["recent-jobs.html", "Recent jobs", "jobs"],
  ["reviews.html", "Reviews", "reviews"],
  ["areas/index.html", "Areas", "areas"],
  ["about.html", "About us", "about"],
  ["contact.html", "Contact", "contact"],
];

module.exports = function layout({ file, title, desc, active = "", body, head = "", bodyCls = "" }) {
  const fullTitle = title ? `${title} | ${B.fullName}, Leeds` : `${B.fullName} | Plumbers & heating engineers in Leeds since ${B.founded}`;
  const canonical = `${B.siteUrl}/${file === "index.html" ? "" : file}`;
  const data = {
    hours: B.hours, closures: B.closures, cutoff: B.sameDayCutoff,
    phone: B.phone.display, mobile: B.mobile.display,
    sameDay: C.sameDay,
    area: { full: C.serviceArea.full, planned: C.serviceArea.planned, messages: C.serviceArea.messages },
    contact: { success: C.contact.success, errors: C.contact.errors, sending: C.contact.sending },
    quote: { estimates: C.quote.estimates, bigHouseNote: C.quote.bigHouseNote },
    endpoint: B.formEndpoint,
    cookie: C.cookie,
  };
  const navLink = (href, label, key, extra = "") =>
    `<li class="${extra}"><a href="${url(href)}"${active === key ? ' aria-current="page"' : ""} class="block border-b-2 border-transparent py-1.5 font-medium text-ink no-underline hover:border-rule hover:text-ink aria-[current=page]:border-brass-500 aria-[current=page]:text-pipe-900 max-lg:border-b-0 max-lg:py-3.5 max-lg:aria-[current=page]:pl-3 max-lg:aria-[current=page]:shadow-[inset_4px_0_0_var(--color-brass-500)] lg:text-[0.96rem]">${label}</a></li>`;

  const analytics = C.analytics.plausibleDomain
    ? `<script defer data-domain="${esc(C.analytics.plausibleDomain)}" src="https://plausible.io/js/script.js"></script>\n<script>window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}</script>`
    : "";

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add("js")</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="claude:search" content="A multi-page website for a family plumbing and heating firm in Leeds: services, prices, reviews, job stories, area pages, a leak emergency guide, a boiler quote form and contact form. Deep green and off-white with serif headings. Local tradesperson website built with Tailwind CSS.">
${B.live ? "" : '<meta name="robots" content="noindex, nofollow">\n'}<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_GB">
<meta name="theme-color" content="#1f4d3a">
<link rel="icon" href="${url("assets/favicon.svg")}" type="image/svg+xml">
<link rel="stylesheet" href="${url("assets/css/style.css")}">
${analytics}
${head}
</head>
<body class="${bodyCls} pb-[4.6rem] lg:pb-0">
<a href="#main" class="fixed left-4 -top-24 z-[100] bg-pipe-900 px-4 py-2.5 text-white focus:top-2 focus:text-white">Skip to content</a>
${B.notice ? `<div class="bg-brass-700 py-2 text-[0.88rem] text-white no-print"><div class="${wrap}">${B.notice}</div></div>` : ""}

<header class="sticky top-0 z-50 border-b border-rule bg-card no-print">
  <div class="${wrap} flex flex-wrap items-center gap-x-4 gap-y-2 py-3 lg:flex-nowrap">
    <a href="${url("index.html")}" class="mr-auto flex items-center gap-3 text-pipe-900 no-underline hover:text-pipe-900" aria-label="${esc(B.fullName)}, home">
      <span class="inline-flex h-11 min-w-11 items-center justify-center whitespace-nowrap rounded-[2px] bg-pipe-700 px-2 font-serif text-[0.95rem] font-bold text-paper shadow-[inset_0_-4px_0_var(--color-brass-500)] max-lg:h-10" aria-hidden="true">H<span class="text-brass-300">&amp;</span>S</span>
      <span class="flex flex-col leading-tight max-[420px]:hidden">
        <span class="font-serif text-[1.15rem] font-bold lg:text-[1.35rem]">${esc(B.name)}</span>
        <span class="hidden text-[0.78rem] text-muted xl:block">${esc(B.tagline)}</span>
      </span>
    </a>

    <a href="tel:${B.phone.tel}" data-track="Call" class="flex flex-col items-end leading-tight no-underline lg:order-3 lg:border-l lg:border-rule lg:pl-5">
      <span class="flex items-center gap-1.5 text-[0.74rem] text-muted"><span class="hidden size-2 rounded-full bg-[#2f8a5b]" data-open-dot aria-hidden="true"></span><span data-open-status>Call the office</span></span>
      <span class="text-[1.05rem] font-bold tracking-[0.01em] text-pipe-800 lg:text-[1.3rem]">${B.phone.display}</span>
    </a>

    <button type="button" class="inline-flex items-center gap-2 rounded-[3px] border border-rule px-3 py-2 text-[0.9rem] text-ink cursor-pointer lg:hidden" aria-expanded="false" aria-controls="site-nav" data-menu-toggle>
      <svg aria-hidden="true" viewBox="0 0 20 20" class="size-[18px]"><path data-menu-icon="open" d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" stroke-width="2"/><path data-menu-icon="close" class="hidden" d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="2"/></svg>
      <span data-menu-label>Menu</span>
    </button>

    <nav id="site-nav" aria-label="Main" class="basis-full max-lg:hidden lg:order-2 lg:basis-auto">
      <ul class="flex gap-x-4 max-lg:mt-2 max-lg:flex-col max-lg:divide-y max-lg:divide-rule max-lg:border-t max-lg:border-rule xl:gap-x-5">
        ${navLink("index.html", "Home", "home", "lg:hidden")}
        ${each(NAV, ([h, l, k]) => navLink(h, l, k))}
        ${navLink("leak-help.html", "Got a leak?", "leak", "lg:hidden")}
      </ul>
    </nav>
  </div>
</header>

<main id="main" tabindex="-1">
${body}
</main>

<footer class="bg-pipe-950 pb-8 pt-12 text-[0.95rem] text-[#c9d5cc] [&_a]:text-white [&_a:hover]:text-brass-300">
  <div class="${wrap} grid gap-8 border-b border-[#2b4a3c] pb-8 md:grid-cols-[1fr_1.25fr_0.9fr_0.9fr] md:gap-10">
    <div>
      <p class="mb-2 font-serif text-[1.3rem] text-white">${esc(B.fullName)}</p>
      <address class="mb-4 not-italic">${B.address.line1}<br>${B.address.line2}, ${B.address.town} ${B.address.postcode}</address>
      <p>${tel()}<br><a href="mailto:${B.email}">${B.email}</a><br><a href="${waLink()}" rel="noopener" data-track="WhatsApp">WhatsApp ${B.mobile.display}</a></p>
    </div>
    <div>
      <p class="mb-2.5 font-semibold text-white">Opening hours</p>
      ${hoursTable({ dark: true })}
    </div>
    <div>
      <p class="mb-2.5 font-semibold text-white">What we do</p>
      <ul class="space-y-1.5">${each(C.services, (s) => `<li><a href="${url(`services/${s.slug}.html`)}">${s.title}</a></li>`)}<li><a href="${url("boiler-quote.html")}">Boiler quote</a></li></ul>
    </div>
    <div>
      <p class="mb-2.5 font-semibold text-white">Useful</p>
      <ul class="space-y-1.5">
        <li><a href="${url("leak-help.html")}">Leak? Do this first</a></li>
        <li><a href="${url("areas/index.html")}">Areas we cover</a></li>
        <li><a href="${url("faq.html")}">FAQ</a></li>
        <li><a href="${url("prices.html")}">Prices</a></li>
      </ul>
    </div>
  </div>
  <div class="${wrap} space-y-2 pt-6 text-[0.84rem] text-[#a9b9ae]">
    <p>${gasSafeLine()}. ${B.otherAccreditations.join(". ")}.</p>
    <p>${B.legalName}. ${B.companyNo}. ${B.vatNo}. Registered office as above.</p>
    <p><a href="${url("privacy.html")}">Privacy &amp; cookies</a> · <span>${B.siteCredit}</span></p>
  </div>
</footer>

<div class="fixed inset-x-0 bottom-0 z-60 flex gap-2 border-t border-rule bg-card px-2.5 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-2px_10px_rgb(0_0_0/0.08)] lg:hidden no-print">
  <a href="tel:${B.phone.tel}" data-track="Call" class="flex flex-1 items-center justify-center gap-2 rounded-[3px] bg-pipe-700 py-3 font-bold text-white no-underline hover:text-white">${icon.phone} Call ${B.phone.display}</a>
  <a href="${waLink()}" rel="noopener" data-track="WhatsApp" class="flex items-center gap-1.5 rounded-[3px] border border-whatsapp px-3.5 font-semibold text-whatsapp no-underline" aria-label="WhatsApp us">${icon.chat}<span class="max-[360px]:sr-only">WhatsApp</span></a>
</div>

<script type="application/json" id="site-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
<script src="${url("assets/js/site.js")}" defer></script>
</body>
</html>
`;
};
