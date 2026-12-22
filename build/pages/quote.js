const u = require("../ui.js");
const { C, B, url, each, wrap, btn, hSmall, input, pageHead, callBtn, waBtn } = u;
const Q = C.quote;

const card = "relative flex cursor-pointer flex-col gap-0.5 rounded-[3px] border-2 border-rule bg-white px-4 py-3 has-checked:border-pipe-700 has-checked:bg-pipe-50 has-focus-visible:outline-3 has-focus-visible:outline-brass-500";
const radio = "absolute right-3 top-3.5 size-4 accent-pipe-700";
const err = (id) => `<p id="${id}-err" class="mt-1.5 text-[0.92rem] font-semibold text-alert empty:hidden" data-err></p>`;
const label = "mb-1.5 block font-semibold";
const legend = "mb-1 font-serif text-[1.5rem] font-bold text-pipe-900";

const radioGroup = (name, items, { cols = "sm:grid-cols-3", hint = true } = {}) =>
  `<div class="grid gap-2.5 ${cols}" role="radiogroup" aria-describedby="q-${name}-err">${each(items, (it) => {
    const v = typeof it === "string" ? it : it.value;
    const l = typeof it === "string" ? it : it.label;
    return `<label class="${card}"><input type="radio" name="${name}" value="${v}" class="${radio}" required><span class="pr-6 font-semibold">${l}</span>${hint && it.hint ? `<span class="text-[0.88rem] text-muted">${it.hint}</span>` : ""}</label>`;
  })}</div>${err(`q-${name}`)}`;

const select = (name, id, options, placeholder = "Choose…") =>
  `<select id="${id}" name="${name}" required aria-describedby="${id}-err" class="${input}"><option value="">${placeholder}</option>${each(options, (o) => `<option>${o}</option>`)}</select>${err(id)}`;

const steps = ["Your home", "Current boiler", "Photos", "Your details"];

module.exports = [
  {
    file: "boiler-quote.html",
    title: "Boiler quote",
    desc: "Get a guide price for a new boiler in Leeds in two minutes. Send a photo of your current boiler and Mark Hallam will ring you with a proper quote.",
    active: "services",
    body: `
${pageHead({ title: "Get a boiler quote", lede: Q.intro, crumbs: [["services/index.html", "Services"], ["services/new-boilers.html", "New boilers"], [null, "Quote"]] })}
<section class="py-12">
  <div class="${wrap} grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
    <div class="min-w-0">
      <!--
        BACKEND: set business.formEndpoint in src/content.js. The form posts as
        multipart FormData, so the photos are sent too (field name "photos").
      -->
      <form id="quote-form" class="max-w-[680px]" action="${B.formEndpoint || "#"}" method="post" enctype="multipart/form-data" novalidate data-quote>
        <ol class="mb-8 hidden grid-cols-4 gap-1.5 text-[0.82rem] font-semibold text-muted [.js_&]:grid" aria-hidden="true" data-progress>
          ${each(steps, (s, i) => `<li class="border-t-4 border-rule pt-2 data-done:border-pipe-700 data-done:text-pipe-800 data-current:border-brass-500 data-current:text-ink" data-progress-step="${i + 1}">${s}</li>`)}
        </ol>
        <p class="sr-only" aria-live="polite" data-step-announce></p>
        <div class="mb-6 hidden border border-[#e3b6b0] bg-alert-50 px-4 py-3 font-semibold text-alert" role="alert" tabindex="-1" data-summary></div>

        <fieldset class="mb-10" data-step="1">
          <legend class="${legend}">Your home</legend>
          <p class="mb-5 text-muted">Step 1 of 4. This tells us what size of boiler you need.</p>
          <p class="${label}">What type of property?</p>
          ${radioGroup("property", Q.propertyTypes, { cols: "grid-cols-2 sm:grid-cols-3" })}
          <div class="mt-6 grid gap-5 sm:grid-cols-2">
            <div><label for="q-bedrooms" class="${label}">Bedrooms</label>${select("bedrooms", "q-bedrooms", ["1", "2", "3", "4", "5", "6 or more"])}</div>
            <div><label for="q-bathrooms" class="${label}">Bathrooms and shower rooms</label>${select("bathrooms", "q-bathrooms", ["1", "2", "3", "4 or more"])}</div>
          </div>
        </fieldset>

        <fieldset class="mb-10" data-step="2">
          <legend class="${legend}">Your current boiler</legend>
          <p class="mb-5 text-muted">Step 2 of 4. Don't worry if you're not sure. The photo will tell us.</p>
          <p class="${label}">What have you got now?</p>
          ${radioGroup("current", Q.currentBoilers, { cols: "sm:grid-cols-2" })}
          <div class="mt-6 grid gap-5 sm:grid-cols-2">
            <div><label for="q-location" class="${label}">Where is it?</label>${select("location", "q-location", Q.locations)}</div>
            <div>
              <p class="${label}">Do you want it moved?</p>
              <div class="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                ${each(["Keep it where it is", "Move it", "Not sure"], (v, i) => `<label class="inline-flex items-center gap-2"><input type="radio" name="move" value="${v}" ${i === 0 ? "checked" : ""} class="size-4 accent-pipe-700"> ${v}</label>`)}
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset class="mb-10" data-step="3">
          <legend class="${legend}">Photos of your boiler</legend>
          <p class="mb-5 text-muted">Step 3 of 4. Optional, but it saves Mark a lot of questions.</p>
          <p class="mb-3">${Q.photoHelp}</p>
          <label for="q-photos" class="flex cursor-pointer flex-col items-center gap-1 rounded-[3px] border-2 border-dashed border-pipe-200 bg-pipe-50 px-4 py-8 text-center hover:border-pipe-700 has-focus-visible:outline-3 has-focus-visible:outline-brass-500">
            <span class="font-semibold text-pipe-800">Choose photos</span>
            <span class="text-[0.9rem] text-muted">or take one with your phone's camera</span>
            <input id="q-photos" name="photos" type="file" accept="image/*" multiple class="sr-only" aria-describedby="q-photos-err">
          </label>
          ${err("q-photos")}
          <ul class="mt-4 grid grid-cols-3 gap-3" data-previews aria-label="Chosen photos"></ul>
        </fieldset>

        <fieldset class="mb-8" data-step="4">
          <legend class="${legend}">Your details</legend>
          <p class="mb-5 text-muted">Step 4 of 4. Mark will ring you to arrange a look. No sales calls, ever.</p>
          <div class="mb-7 hidden border-l-4 border-pipe-700 bg-pipe-50 px-5 py-4" data-estimate aria-live="polite">
            <p class="text-[0.9rem] font-semibold text-pipe-800">Guide price for your home</p>
            <p class="font-serif text-[1.9rem] font-bold leading-tight text-pipe-900" data-estimate-price></p>
            <p class="mb-2 font-semibold" data-estimate-label></p>
            <p class="mb-2 hidden font-semibold text-brass-700" data-estimate-big></p>
            <p class="text-[0.9rem] text-muted">${Q.estimateNote}</p>
          </div>
          <div class="mb-5"><label for="q-name" class="${label}">Your name</label><input id="q-name" name="name" type="text" autocomplete="name" required aria-describedby="q-name-err" class="${input}">${err("q-name")}</div>
          <div class="mb-5 grid gap-x-5 sm:grid-cols-[1.6fr_1fr]">
            <div class="mb-5 sm:mb-0"><label for="q-phone" class="${label}">Phone number</label><input id="q-phone" name="phone" type="tel" autocomplete="tel" required aria-describedby="q-phone-err" class="${input}">${err("q-phone")}</div>
            <div><label for="q-postcode" class="${label}">Postcode</label><input id="q-postcode" name="postcode" type="text" autocomplete="postal-code" required aria-describedby="q-postcode-err" class="${input}">${err("q-postcode")}</div>
          </div>
          <div class="mb-5"><label for="q-email" class="${label}">Email <span class="font-normal text-muted">(optional)</span></label><input id="q-email" name="email" type="email" autocomplete="email" aria-describedby="q-email-err" class="${input}">${err("q-email")}</div>
          <div class="mb-5"><label for="q-notes" class="${label}">Anything else? <span class="font-normal text-muted">(optional)</span></label><textarea id="q-notes" name="notes" rows="3" placeholder="e.g. we'd like the boiler out of the kitchen, or the hot water runs cold after 10 minutes" class="${input}"></textarea></div>
        </fieldset>

        <div class="hidden" aria-hidden="true"><label>Leave this empty <input type="text" name="company" tabindex="-1" autocomplete="off"></label></div>

        <div class="flex flex-wrap items-center gap-3 border-t border-rule pt-6">
          <button type="button" class="${btn.ghost} hidden!" data-back>Back</button>
          <button type="button" class="${btn.primary} hidden! min-w-[9rem]" data-next>Next</button>
          <button type="submit" class="${btn.primary} min-w-[12rem] aria-busy:opacity-85" data-submit><span class="hidden size-[0.95em] animate-spin-slow rounded-full border-2 border-white/40 border-t-white" data-spinner aria-hidden="true"></span><span data-btn-text>Send to Mark</span></button>
          <p class="basis-full text-[0.88rem] text-muted">We'll only use this to get back to you. <a href="${url("privacy.html")}">Privacy</a>.</p>
        </div>
      </form>

      <div class="hidden max-w-[680px] border border-[#b9cbbd] border-l-[5px] border-l-pipe-700 bg-pipe-50 px-7 py-6" role="status" tabindex="-1" data-success>
        <p class="mb-2 font-serif text-[1.6rem] text-pipe-900" data-success-head></p>
        <p class="mb-3" data-success-sub></p>
        <p><a href="${url("services/new-boilers.html")}">More about our boiler installs</a></p>
      </div>
    </div>

    <aside class="grid content-start gap-6 self-start lg:sticky lg:top-28">
      <div class="border border-rule bg-card p-6">
        <h2 class="${hSmall}">How it works</h2>
        <ol class="list-decimal space-y-2 pl-5">
          <li>You send this, with a photo if you can.</li>
          <li>Mark rings you, usually within two working days.</li>
          <li>He comes round to look (free, about 30 minutes).</li>
          <li>You get a fixed written price, good for 60 days.</li>
        </ol>
      </div>
      <div class="border border-rule bg-card p-6">
        <h2 class="${hSmall}">Rather talk?</h2>
        <div class="grid gap-2.5">${callBtn(`${btn.primary} w-full`)}${waBtn(`${btn.whatsapp} w-full`)}</div>
      </div>
    </aside>
  </div>
</section>
`,
  },
];
