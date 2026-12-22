/*
 * ===================================================================
 *  CONTENT FILE: every word, number, name, price and photo on the
 *  site lives here. Edit this file and the site rebuilds itself
 *  (with `npm run dev` running), or run `npm run build`.
 *
 *  Anything marked  REPLACE  is a placeholder to swap for real
 *  details before the site goes live. Search for it.
 *
 *  Text fields are inserted as-is, so simple HTML (<strong>, <a>,
 *  <em>) is allowed.
 *
 *  PHOTOS: assets/img/*.svg are drawn stand-ins. To use a real photo,
 *  drop it in assets/photos/, run `npm run images` (makes a small
 *  .webp in assets/img/), then set src to e.g. "assets/img/van.webp".
 *
 *  Phone numbers are from Ofcom's reserved "drama" range
 *  (0113 496 0xxx, 07700 900xxx) so they can't ring a real person.
 * ===================================================================
 */

module.exports = {
  // -----------------------------------------------------------------
  //  BUSINESS BASICS
  // -----------------------------------------------------------------
  business: {
    // TEST MODE: while false, search engines are told not to list the site.
    // Set to true only once every REPLACE below has real details.
    live: false,

    name: "Hallam & Sons",
    fullName: "Hallam & Sons Plumbing",
    legalName: "Hallam & Sons Plumbing Ltd",
    tagline: "Plumbing & heating · north Leeds · since 1994",
    founded: 1994,
    siteUrl: "https://www.hallamandsons.co.uk", // REPLACE with real domain

    phone: { display: "0113 496 0274", tel: "+441134960274" }, // REPLACE
    mobile: { display: "07700 900 418", tel: "+447700900418" }, // REPLACE: out-of-hours leaks line
    email: "office@hallamandsons.co.uk", // REPLACE

    // WhatsApp: number in international format, no + or spaces. REPLACE
    whatsapp: {
      number: "447700900418",
      prefill: "Hi, I've got a plumbing problem. My postcode is ",
      label: "WhatsApp us a photo",
      note: "Send a photo of the leak, the drain or your boiler's error code. Jess checks WhatsApp during office hours.",
    },

    address: {
      line1: "Unit 6, Bridge Road Works",
      line2: "Kirkstall",
      town: "Leeds",
      postcode: "LS5 3BW", // REPLACE
      note: "That's the yard and the office. We don't have a showroom, so ring before you call in.",
    },
    mapLink: "https://www.google.com/maps/search/?api=1&query=Kirkstall+Leeds+LS5", // REPLACE with your Google Business Profile link
    // Paste the src="" URL from Google Maps > Share > Embed a map. Leave "" to show the placeholder.
    mapEmbed: "",
    geo: { lat: 53.8155, lng: -1.6042 }, // REPLACE

    // Opening hours. day: 0 = Sunday … 6 = Saturday. 24h "HH:MM".
    hours: [
      { day: 1, label: "Monday", open: "07:30", close: "17:30" },
      { day: 2, label: "Tuesday", open: "07:30", close: "17:30" },
      { day: 3, label: "Wednesday", open: "07:30", close: "17:30" },
      { day: 4, label: "Thursday", open: "07:30", close: "19:00", note: "late, for people who work days" },
      { day: 5, label: "Friday", open: "07:30", close: "16:00", note: "early finish" },
      { day: 6, label: "Saturday", open: "08:00", close: "12:00", note: "callouts only" },
      { day: 0, label: "Sunday", open: null, close: null, note: "leaks line for existing customers" },
    ],
    hoursNote: "Closed bank holidays. If water's coming through a ceiling out of hours, ring the leaks line on the answerphone message.",
    sameDayCutoff: "14:00", // ring before this on a working day for a same-day visit

    // Dates the office is shut (holidays). The "open now" and same-day messages respect these.
    closures: [
      { from: "2026-12-24", to: "2027-01-02", reason: "Christmas" },
      { from: "2027-04-02", to: "2027-04-05", reason: "Easter" },
    ],

    // Banner across the top of every page. Set to "" to hide.
    notice: "Christmas: office closed 24 Dec – 2 Jan. Danny's on the leaks line 27–31 Dec for burst pipes and no-heat callouts.",

    // Accreditation and legal: ALL REPLACE
    gasSafe: { number: "000000", checkUrl: "https://www.gassaferegister.co.uk/find-an-engineer/" }, // REPLACE number
    otherAccreditations: [
      "WaterSafe approved contractor [REPLACE: membership no.]",
      "Worcester Bosch Accredited Installer [REPLACE: confirm current status]",
    ],
    companyNo: "Registered in England & Wales, company no. 00000000", // REPLACE
    vatNo: "VAT no. GB 000 0000 00", // REPLACE
    insurance: "£5m public liability insurance [REPLACE: insurer]",

    // Where forms post to (multipart FormData, so photo uploads work).
    // e.g. "https://formspree.io/f/xxxx". Leave "" to run as a front-end demo.
    formEndpoint: "",

    siteCredit: "Website by [REPLACE: designer name], Leeds",
  },

  // -----------------------------------------------------------------
  //  REVIEWS SOURCE: link out so people can check
  // -----------------------------------------------------------------
  reviewSource: {
    // Fill these from your real Google Business Profile. While rating is null,
    // the site shows the average of the reviews listed below instead.
    rating: null, // e.g. 4.8   REPLACE
    count: null, // e.g. 112   REPLACE
    url: "https://www.google.com/maps", // REPLACE with your Google reviews link
    label: "Google",
  },

  // -----------------------------------------------------------------
  //  ANALYTICS: cookie-free (Plausible). Leave domain "" for none.
  //  When set, phone, WhatsApp and form events are counted too.
  // -----------------------------------------------------------------
  analytics: { plausibleDomain: "" }, // e.g. "hallamandsons.co.uk"

  // -----------------------------------------------------------------
  //  SAME-DAY MESSAGES (time-based, shown on the home page and in the call box)
  //  {cutoff} {close} {nextDay} {nextOpen} {reason} are filled in.
  // -----------------------------------------------------------------
  sameDay: {
    early: "We open at {open}. Ring before {cutoff} and we can usually get to you today.",
    before: "Still time for a visit today. Ring before {cutoff}.",
    after: "Too late for same-day now, but ring and Jess will book you in for {nextDay}.",
    saturday: "Saturday callouts until {close}. Ring now.",
    closed: "We're closed. Use the form or WhatsApp and Jess will ring you back {nextDay} from {nextOpen}.",
    holiday: "Office closed for {reason}. Burst pipe? Ring the leaks line on {mobile}.",
    fallback: "Ring before 2pm on a weekday and we'll usually be with you the same day.",
  },

  // -----------------------------------------------------------------
  //  SERVICE AREA
  // -----------------------------------------------------------------
  serviceArea: {
    summary: "North and west Leeds, roughly inside the ring road and out to Horsforth, Rawdon and Pudsey. We'll go further for boiler installs.",
    full: ["LS1", "LS2", "LS3", "LS4", "LS5", "LS6", "LS7", "LS8", "LS11", "LS12", "LS13", "LS16", "LS17", "LS18", "LS19", "LS20", "LS28"],
    planned: ["LS9", "LS10", "LS14", "LS15", "LS21", "LS22", "LS23", "LS27", "BD10", "BD17", "BD18"],
    places: [
      "Headingley", "Kirkstall", "Horsforth", "Meanwood", "Chapel Allerton", "Roundhay",
      "Moortown", "Adel", "Alwoodley", "Bramley", "Armley", "Rodley", "Rawdon", "Yeadon",
      "Guiseley", "Pudsey", "Hyde Park", "Burley", "Woodhouse", "Weetwood",
    ],
    messages: {
      full: "Yes, we cover {pc}. Ring before 2pm on a weekday and we'll usually get someone out the same day.",
      planned: "We'll come to {pc} for boiler installs, bathrooms and planned work, but it's too far for us to promise same-day callouts.",
      no: "Sorry, {pc} is outside our patch. Search the Gas Safe Register (gassaferegister.co.uk) for an engineer nearer to you.",
      invalid: "That doesn't look like a postcode. Try the first half, e.g. LS6 or LS18.",
    },
  },

  // -----------------------------------------------------------------
  //  AREA PAGES: only for places where we've real jobs to show.
  //  Jobs, stories and reviews are matched by their `area` field.
  // -----------------------------------------------------------------
  areas: [
    {
      slug: "headingley", name: "Headingley", postcode: "LS6",
      intro: "Stone terraces and back-to-backs off Otley Road and the Cardigans, a lot of them let to students. We've worked round here since Mark's first van in 1994, mostly on Ron's old customers.",
      local: [
        "Cast-iron soil stacks on the back walls, a lot of them 100+ years old and cracking at the joints.",
        "Stopcocks in the cellar, usually on the front wall behind the coal-hole door.",
        "Landlords needing gas certificates in July and August before term starts. Book early.",
      ],
    },
    {
      slug: "kirkstall", name: "Kirkstall", postcode: "LS5",
      intro: "Home turf. The yard's on Bridge Road, so if you're in Kirkstall we're usually ten minutes away. Plenty of terraces off Kirkstall Lane and the Hawksworths, and a lot of rentals.",
      local: [
        "Old shared drains behind the terraces that block when one neighbour's wipes reach them.",
        "Combi swaps in small kitchens where there's nowhere else to put the boiler.",
        "Landlord certificates for flats along Kirkstall Lane and Victoria Road.",
      ],
    },
    {
      slug: "horsforth", name: "Horsforth", postcode: "LS18",
      intro: "1930s semis, plenty of newer estates off Low Lane and Long Row, and a surprising number of back boilers still behind gas fires.",
      local: [
        "Back boiler to combi conversions: usually a two-day job, with the fireplace made good.",
        "Annual services on boilers we fitted ten and fifteen years ago.",
        "Outside taps and frozen pipes in garages every January.",
      ],
    },
    {
      slug: "chapel-allerton", name: "Chapel Allerton", postcode: "LS7",
      intro: "Big Victorian villas and terraces, old clay drains, and a lot of mature trees, which is a problem when the roots find a cracked joint.",
      local: [
        "Drains that keep blocking because of roots. A CCTV survey tells you why.",
        "Big old houses with two bathrooms where a combi won't keep up.",
        "Leaking lead pipework in cellars that's never been replaced.",
      ],
    },
    {
      slug: "bramley", name: "Bramley", postcode: "LS13",
      intro: "Post-war semis and terraces, and plenty of older boilers that are still going well. Other firms want to rip them out. We'd rather fix them while parts exist.",
      local: [
        "Repairs on 1990s Potterton, Baxi and Glow-worm boilers.",
        "Radiators moved or swapped when people redo a room.",
        "Blocked kitchen drains on the back of the house.",
      ],
    },
    {
      slug: "meanwood", name: "Meanwood", postcode: "LS6",
      intro: "Terraces near the Beck, 1970s estates further up, and a lot of young families doing up their first house.",
      local: [
        "Leaks under baths that come through the kitchen ceiling.",
        "Boiler services and the odd condemned flue on older estates.",
        "Bathroom refits once the kids are old enough not to flood it.",
      ],
    },
  ],

  // -----------------------------------------------------------------
  //  TEAM
  // -----------------------------------------------------------------
  team: [
    {
      name: "Mark Hallam", role: "Owner. Gas Safe engineer.",
      bio: "Started the firm in 1994 with a Bedford van and his dad's tools. Still on the tools four days a week and does every boiler quote himself.",
      photo: { src: "assets/img/team-mark.svg", alt: "Mark Hallam in a work fleece, standing by the open back doors of the van", caption: "Mark, outside the yard on Bridge Road" },
    },
    {
      name: "Danny Hallam", role: "Drains, leaks and callouts",
      bio: "Joined in 2012 after his apprenticeship at Leeds College of Building. If you've rung us with a blocked drain, it was probably Danny who came.",
      photo: { src: "assets/img/team-danny.svg", alt: "Danny Hallam kneeling at an open manhole with a drain rod", caption: "Danny, on a job in Kirkstall" },
    },
    {
      name: "Tom Hallam", role: "Boiler installs and bathrooms. Gas Safe engineer.",
      bio: "Mark's younger son, with us since 2016. Tom does most of the installs now and is fussier about pipework than his dad, which Mark says he taught him.",
      photo: { src: "assets/img/team-tom.svg", alt: "Tom Hallam fitting copper pipework under a new wall-hung boiler", caption: "Tom, finishing off a Worcester install" },
    },
    {
      name: "Jess Whitaker", role: "Office manager",
      bio: "Jess runs the diary, the invoices and the three of them. She's the one who'll ring you back. Been with us since 2009.",
      photo: { src: "assets/img/team-jess.svg", alt: "Jess Whitaker at a desk with a paper diary and a phone headset", caption: "Jess, in the office" },
    },
  ],

  // -----------------------------------------------------------------
  //  HOME PAGE
  // -----------------------------------------------------------------
  home: {
    heroHeading: "Plumbers in north Leeds since 1994. Ring before 2pm and we'll usually be with you the same day.",
    heroText: "Boilers, blocked drains, leaks and small bathroom jobs, from a family firm in Kirkstall. You'll get Jess on the phone and one of the Hallams at your door. Never a subcontractor.",
    heroPhoto: {
      src: "assets/img/hero-van.svg",
      alt: "The Hallam & Sons van parked on a terraced street with Tom carrying a new boiler box",
      caption: "Tom unloading a new combi on Ash Road, Headingley",
    },
    facts: [
      { n: "1,400+", t: "boilers fitted since 2003" },
      { n: "32", t: "years trading from the same yard in Kirkstall" },
      { n: "3", t: "generations. Mark's dad Ron plumbed for Leeds Council from 1966" },
    ],
    storyHeading: "We still fix boilers other firms tell you to rip out",
    story: [
      "A lot of firms won't touch a boiler over fifteen years old. They'll quote you £3,000 for a new one before they've opened the case. We still carry parts for Potterton Suprimas, Baxi Combi 80s and old Glow-worm Ultimates, and Mark can usually tell you over the phone whether yours is worth saving.",
      "Sometimes it isn't, and we'll say so. But if a £140 part buys you another five winters, that's what we'll recommend.",
    ],
    storyPhoto: {
      src: "assets/img/old-boiler-pcb.svg",
      alt: "An open 1990s Potterton boiler with a new circuit board fitted, the old board resting on top",
      caption: "Potterton Suprima, about 1997. New PCB, still going. Bramley, November",
    },
  },

  // -----------------------------------------------------------------
  //  SERVICES: one page each
  // -----------------------------------------------------------------
  services: [
    {
      slug: "boiler-servicing-repairs", title: "Boiler servicing & repairs", fromPrice: "Service £89",
      summary: "Annual services, breakdowns, and old boilers other firms won't touch.",
      intro: [
        "A service takes about 45 minutes. We strip the boiler down, clean it, check the flue gases with an analyser, and check it's safe. You get a written record by email the same day. Bring it out if you ever need to claim on the warranty.",
        "For breakdowns, ring before 2pm and we can usually get to you that afternoon. Our vans carry the common parts for Worcester, Vaillant, Ideal, Baxi and Potterton, so most repairs are done on the first visit.",
      ],
      includes: ["Full service with flue gas analysis", "Landlord gas safety certificates (CP12)", "Breakdowns and no-hot-water callouts", "Repairs on older boilers, back to the mid-1990s", "Pressure loss, leaking boilers, noisy pumps"],
      blunt: "If your boiler is condemned as unsafe, we have to cap it off. That's the law, not us being awkward. We'll give you a written quote for a repair or a replacement before we leave.",
      prices: [["Annual boiler service", "£89"], ["Service, if we fitted the boiler", "£79"], ["Landlord gas safety certificate (one appliance)", "£75, then £20 per extra appliance"], ["Breakdown callout, first hour", "£95, then £22 per half hour"]],
      photo: { src: "assets/img/flue-analyser.svg", alt: "A flue gas analyser connected to a white combi boiler's flue test point", caption: "Flue gas reading on a Vaillant ecoTEC, Meanwood. Every service gets one" },
      story: "pete-potterton",
    },
    {
      slug: "new-boilers", title: "New boilers", fromPrice: "From £2,350 fitted",
      summary: "Like-for-like swaps, combi conversions, and an honest opinion on whether you need one at all.",
      intro: [
        "Mark does every quote himself, in person, free. He'll look at your current boiler, your pipework and your water pressure, and tell you what will actually work in your house. A combi doesn't suit every home. If you've got two bathrooms and a family of five, you might be better off keeping a cylinder.",
        "We mostly fit Worcester Bosch and Vaillant, because we know them well and the parts are easy to get in Leeds. A straight swap is usually one day. A conversion from an old system with a tank in the loft is normally two.",
      ],
      includes: ["Free written quote, usually within a week", "Like-for-like combi swaps", "System and back-boiler to combi conversions", "Powerflush or chemical clean of your radiators", "Magnetic filter and smart thermostat fitted as standard", "Registered with Gas Safe and the manufacturer for the warranty"],
      blunt: "We don't do finance and we don't do \"today only\" prices. The quote's good for 60 days.",
      prices: [["Combi to combi swap, same position", "From £2,350"], ["System or back boiler to combi conversion", "From £3,400"], ["Moving the boiler to a new position", "Add £350–£700"], ["Powerflush (up to 10 radiators)", "£420"]],
      photo: { src: "assets/img/new-combi.svg", alt: "A newly fitted combi boiler in a kitchen cupboard, with neat copper pipes and a magnetic filter below", caption: "Greenstar 30i in the cupboard where a 1998 back boiler used to be. Horsforth, October" },
      quoteCta: true,
      story: "sue-back-boiler",
    },
    {
      slug: "blocked-drains", title: "Blocked drains", fromPrice: "From £75",
      summary: "Sinks, toilets, gullies and outside drains. Rods, jetting and CCTV surveys.",
      intro: [
        "Most blocked drains are cleared in under an hour with rods or the jetter. Danny will lift the manhole, find the blockage, clear it, and run water through to check it's flowing before he goes.",
        "If it keeps coming back, there's usually a reason: roots, a cracked pipe, or a dip where the pipe has sunk. A CCTV survey will show it. You get the footage and a written report, which you'll need if it turns into an insurance claim.",
      ],
      includes: ["Blocked toilets, sinks, baths and showers", "Outside gullies and manholes", "High-pressure jetting", "CCTV drain surveys with written report", "Pre-purchase drain surveys for house buyers"],
      blunt: "If the blockage is in a shared sewer past your boundary, it's Yorkshire Water's job, not yours, and it's free. We'll tell you if that's the case rather than charge you to clear it.",
      prices: [["Unblocking a drain (most outside gullies and manholes)", "From £75"], ["Jetting, first hour", "£140"], ["CCTV survey with written report", "£180"]],
      photo: { src: "assets/img/cctv-roots.svg", alt: "Still from a CCTV drain camera showing tree roots pushing through a joint in a clay pipe", caption: "Roots through a clay pipe joint, from a CCTV survey in Chapel Allerton" },
    },
    {
      slug: "leaks-burst-pipes", title: "Leaks & burst pipes", fromPrice: "First hour £95",
      summary: "Water where it shouldn't be. Leaks under floors, burst pipes in lofts, dripping ceilings.",
      intro: [
        "First thing: turn your water off at the stopcock. <a href=\"{root}leak-help.html\">Here's how to find it</a>. Then ring us. If it's coming through electrics, keep away from the switches.",
        "Weekdays we'll treat a proper leak as a priority and send whoever's nearest. Evenings, weekends and bank holidays, existing customers can use the leaks line on our answerphone. We can't promise to come, but most nights someone does.",
      ],
      includes: ["Burst and frozen pipes", "Leaks under baths, showers and kitchen units", "Stopcocks that won't turn off (or on)", "Overflowing tanks and cisterns", "Outside taps with frost-proof valves"],
      blunt: "We're plumbers, not plasterers. We'll fix the leak and make the area safe, but if your ceiling's come down, you'll need someone else to put it back up. We can give you a name.",
      prices: [["Weekday callout, first hour", "£95, then £22 per half hour"], ["Evenings and Saturdays, first hour", "£135"], ["Sundays and bank holidays (leaks line)", "£165 first hour"]],
      photo: { src: "assets/img/burst-pipe.svg", alt: "A split copper pipe in a loft between joists, with insulation pulled back and a bucket underneath", caption: "Frozen and split in a loft in Moortown, the January cold snap" },
    },
    {
      slug: "bathrooms-small-jobs", title: "Bathrooms & small jobs", fromPrice: "From £65",
      summary: "Taps, toilets, radiators, and full bathroom refits.",
      intro: [
        "We're happy to come out for a dripping tap or a toilet that won't stop running. Small jobs are a big part of what we do, and we'd rather you rang than left it. If you've got a few things, save them up and we'll do them in one visit.",
        "Tom does three or four full bathroom refits a year, start to finish: strip out, plumbing, tiling and electrics (through Steve Lumb, our electrician since 2001). Book early, because spring fills up by February.",
      ],
      includes: ["Dripping taps, running toilets, ballvalves", "New taps, toilets and basins fitted", "Radiators replaced or moved", "Electric and mixer showers", "Full bathroom refits (about 7–10 working days)"],
      blunt: "If you're buying your own suite online, check it's in stock before we book you in. We've had too many jobs held up by a toilet pan stuck in a warehouse in Daventry.",
      prices: [["Tap washer, ballvalve or small repair", "From £65"], ["Fit a new toilet (you supply it)", "£180"], ["Replace a radiator (same size)", "From £240"], ["Full bathroom refit, labour and materials", "Usually £6,500–£11,000, quoted"]],
      photo: { src: "assets/img/bathroom-joist.svg", alt: "Half-finished bathroom with floorboards up, a new joist bolted alongside an old one, and the bath on its side", caption: "Bathroom off Cardigan Road, halfway through. New joist under the bath" },
    },
  ],

  // -----------------------------------------------------------------
  //  BOILER QUOTE FORM + rough guide prices
  // -----------------------------------------------------------------
  quote: {
    intro: "Answer a few questions and send a photo of your boiler. Mark will look at it before he rings you, so the first conversation's a useful one. You'll get a guide price at the end.",
    propertyTypes: ["Terrace", "Semi", "Detached", "Flat", "Bungalow"],
    currentBoilers: [
      { value: "combi", label: "Combi", hint: "No hot water tank. Hot water comes straight from the boiler." },
      { value: "system", label: "System", hint: "Hot water cylinder in a cupboard, no tanks in the loft." },
      { value: "regular", label: "Regular / heat-only", hint: "Cylinder in a cupboard and tanks in the loft." },
      { value: "back", label: "Back boiler", hint: "Behind a gas fire in the living room." },
      { value: "unknown", label: "Not sure", hint: "That's fine. The photo will tell us." },
    ],
    locations: ["Kitchen", "Utility room", "Airing cupboard", "Loft", "Garage", "Behind a fire", "Somewhere else"],
    // Guide prices (inc. VAT) shown at the end of the form. Keep in line with the Prices page.
    estimates: {
      combiSwap: { from: 2350, to: 2900, label: "Combi to combi, same place" },
      conversion: { from: 3400, to: 4200, label: "Conversion to a combi" },
      bigHouse: { from: 3800, to: 5200, label: "System boiler with a new cylinder" },
      moveExtra: { from: 350, to: 700 },
    },
    estimateNote: "A guide based on similar jobs we did this year, including VAT, fitting, a magnetic filter and a smart thermostat. Mark will give you a fixed written price after he's seen it.",
    bigHouseNote: "With {n} bathrooms, a combi may struggle to run two showers at once. Mark will talk you through keeping a cylinder.",
    photoHelp: "A photo of the whole boiler, and one of the label inside the front cover (it shows the model). Up to 3 photos, 10MB each.",
  },

  // -----------------------------------------------------------------
  //  PRICES
  // -----------------------------------------------------------------
  pricing: {
    intro: "Prices for the jobs we do most often. If yours isn't here, ring Jess. She can usually give you a ballpark over the phone, and boiler and bathroom quotes are free.",
    vatNote: "Prices include VAT. Parts are extra if we find something unexpected, and we'll ring you before we do it.",
    minimumNote: "<strong>We charge the first hour in full, even if the job takes 20 minutes.</strong> After that it's by the half hour.",
    groups: [
      { heading: "Boilers & heating", rows: [["Annual boiler service", "£89"], ["Service, if we fitted the boiler (or a second boiler, same address)", "£79"], ["Landlord gas safety certificate (CP12), one appliance", "£75"], ["Each extra appliance on the same certificate", "£20"], ["Powerflush, up to 10 radiators", "£420"], ["Replace a radiator, same size", "from £240"], ["Combi to combi swap, same position", "from £2,350"], ["System or back boiler to combi", "from £3,400"]] },
      { heading: "Callouts & labour", rows: [["Weekday callout, first hour (7:30–5:30)", "£95"], ["Each half hour after that", "£22"], ["Thursday evenings until 7pm", "£95, same as daytime"], ["Evenings and Saturdays, first hour", "£135"], ["Sundays and bank holidays (leaks line), first hour", "£165"]] },
      { heading: "Drains", rows: [["Unblocking a drain, most outside gullies and manholes", "from £75"], ["High-pressure jetting, first hour", "£140"], ["CCTV survey with written report", "£180"]] },
      { heading: "Small jobs", rows: [["Tap washer, ballvalve or similar", "from £65"], ["Fit a new toilet (you supply)", "£180"], ["Outside tap with frost-proof valve", "£145"]] },
    ],
    payment: "We take card on the doorstep, bank transfer, or cheque if you must. Invoices are due within 14 days. Landlords and letting agents can have a monthly account.",
  },

  // -----------------------------------------------------------------
  //  REVIEWS: rating 1–5. REPLACE with real ones (with permission).
  //  area must match an area name above to show on that area's page.
  // -----------------------------------------------------------------
  reviews: [
    { name: "Sue P.", place: "Far Headingley", area: "Headingley", job: "Back boiler replaced with a combi", rating: 5, date: "October 2026",
      text: "Ran over by half a day because the flue couldn't go where Mark first planned. Something about the neighbour's window being too close. Tom rang me at lunchtime to explain rather than me finding out at five o'clock, and the price didn't change. House was warm by Wednesday tea time. Would use again." },
    { name: "Ravi K.", place: "Chapel Allerton", area: "Chapel Allerton", job: "Blocked outside drain", rating: 5, date: "September 2026",
      text: "Rang at 11, Danny was here by half one. Cleared it in about 40 minutes, then showed me on his phone where the roots were getting in. No hard sell on the survey, just said keep an eye on it." },
    { name: "Gill W.", place: "Horsforth", area: "Horsforth", job: "Annual boiler service", rating: 4, date: "August 2026",
      text: "Good service, fair price, on time. Only reason it's not five is I had to chase for the paperwork, which came about a week later. Jess was apologetic about it." },
    { name: "Andrew M.", place: "Kirkstall", area: "Kirkstall", job: "Gas safety certificates, 6 flats", rating: 5, date: "July 2026",
      text: "I've used Hallams for my rentals on Kirkstall Lane for about eight years. They sort access with the tenants themselves, which saves me a lot of hassle, and the certificates are always in my inbox the same week." },
    { name: "Hannah B.", place: "Meanwood", area: "Meanwood", job: "Leak under the bath", rating: 4, date: "June 2026",
      text: "Found and fixed the leak quickly, which was a relief as it was coming through the kitchen ceiling. Left a bit of mess on the landing carpet, but when I mentioned it he went back and hoovered. Reasonable bill." },
    { name: "Pete O.", place: "Bramley", area: "Bramley", job: "Repair on a 1997 Potterton", rating: 5, date: "November 2025",
      text: "Two other firms told me it needed replacing and quoted over three grand. Mark came out, said the board had gone, got one the next day. £186 all in. It's still going a year on." },
    { name: "Claire D.", place: "Roundhay", area: "Roundhay", job: "Full bathroom refit", rating: 4, date: "April 2026",
      text: "Lovely finish and Tom was tidy every day. It took nine working days instead of seven. Part of that was the tiles arriving late, which wasn't really their fault, but a bit more warning would have helped as I'd booked time off." },
    { name: "Mohammed A.", place: "Moortown", area: "Moortown", job: "Radiator moved", rating: 5, date: "March 2026",
      text: "Moved a radiator so we could fit a sofa under the window. Neat job, pipes hidden under the floor, done by lunch." },
    { name: "Linda T.", place: "Adel", area: "Adel", job: "Ballvalve replaced", rating: 3, date: "January 2026",
      text: "Work was fine and he was polite. But £95 for a job that took 25 minutes felt steep. I didn't realise there was a minimum charge.",
      reply: "Fair point, Linda, and thanks for saying so. We do charge the first hour whatever the job, and it wasn't clear enough. It's now in bold at the top of the prices page. Mark" },
  ],
  reviewsNote: "Copied from Google and Checkatrade with the customer's permission. We haven't left any out for being less than five stars.",

  // -----------------------------------------------------------------
  //  JOB STORIES: short case studies. Each gets its own page.
  // -----------------------------------------------------------------
  stories: [
    {
      slug: "pete-potterton", area: "Bramley",
      title: "Pete's 1997 Potterton: £186 instead of £3,000",
      teaser: "Two firms said replace it. The circuit board had gone. Fixed the next day.",
      facts: [["Where", "Bramley, LS13"], ["Boiler", "Potterton Suprima, about 1997"], ["Time", "2 visits, 2½ hours total"], ["Cost", "£186 inc. VAT"]],
      problem: "No heating or hot water in November. Two other firms had been out. Both said the boiler was too old to repair and quoted over £3,000 for a new combi.",
      found: "The boiler was in decent nick for its age. Clean heat exchanger, flue fine, no leaks. The fault lights pointed at the circuit board, and a meter check confirmed it.",
      did: "Mark ordered a board from a supplier in Wakefield who still stocks them, came back the next morning, fitted it, and ran the boiler through a full test and flue gas check.",
      lesson: "Old isn't the same as finished. If the boiler is safe and parts exist, a repair is often the sensible thing. We told Pete it's worth budgeting for a new one in the next few years, but not this winter.",
      reviewName: "Pete O.",
      photos: [
        { src: "assets/img/old-boiler-pcb.svg", alt: "The open Potterton boiler with the new circuit board fitted and the old one resting on top", caption: "New board in, old one on top" },
      ],
    },
    {
      slug: "sue-back-boiler", area: "Headingley",
      title: "Sue's back boiler to combi: half a day over, same price",
      teaser: "The flue had to move walls. We rang at lunchtime, not at five o'clock.",
      facts: [["Where", "Far Headingley, LS6"], ["Job", "Back boiler out, combi in the kitchen"], ["Time", "2½ days (quoted 2)"], ["Cost", "£3,650 inc. VAT, as quoted"]],
      problem: "A 1980s back boiler behind a gas fire. Sue wanted the fireplace back and a combi in the kitchen cupboard.",
      found: "On day two, Tom found the planned flue position was too close to the neighbour's opening window. That breaks the installation rules, so it had to go out of the side wall instead.",
      did: "Tom rang Sue at lunchtime to explain, re-routed the flue, and finished on the morning of day three. We capped the old gas supply to the fire and made good the fireplace opening.",
      lesson: "Things change once the floorboards are up. When they do, you'll hear it from us straight away, and the quoted price stands unless you change what you've asked for.",
      reviewName: "Sue P.",
      photos: [
        { src: "assets/img/new-combi.svg", alt: "New combi boiler fitted in a kitchen cupboard with copper pipework below", caption: "The new combi in the kitchen cupboard" },
      ],
    },
    {
      slug: "kirkstall-lane-certificates", area: "Kirkstall",
      title: "Six flats, six gas certificates, one morning",
      teaser: "How we handle landlords: we sort access with the tenants, you get the paperwork.",
      facts: [["Where", "Kirkstall Lane, LS5"], ["Job", "Gas safety certificates (CP12), 6 flats"], ["Time", "One morning"], ["Cost", "£95 per flat (boiler + hob)"]],
      problem: "Andrew has six flats in one building, all due their gas safety checks in the same month, with tenants who work different shifts.",
      found: "One hob had a loose gas tap that failed the tightness check. Everything else passed.",
      did: "Jess texted every tenant to agree a slot, Danny and Mark split the building between them, and the failed hob tap was replaced the same morning. All six certificates were emailed to Andrew by 3pm.",
      lesson: "If you're a landlord, give us the tenants' numbers and leave the rest to us. We'll remind you next year before they're due.",
      reviewName: "Andrew M.",
      photos: [
        { src: "assets/img/flue-analyser.svg", alt: "Flue gas analyser connected to a white combi boiler", caption: "Flue gas check, one of six" },
      ],
    },
  ],

  // -----------------------------------------------------------------
  //  RECENT JOBS (gallery). size: "wide" | "tall" | ""
  // -----------------------------------------------------------------
  jobs: [
    { src: "assets/img/soil-stack.svg", size: "wide", area: "Headingley", alt: "A cracked cast-iron soil stack on the back wall of a stone terrace, with the new grey plastic stack alongside", caption: "Replacing a cracked cast-iron stack, Headingley, March" },
    { src: "assets/img/new-combi.svg", size: "", area: "Horsforth", alt: "A new combi boiler fitted in a kitchen cupboard with neat pipework", caption: "Greenstar 30i where a 1998 back boiler used to be. Horsforth, October" },
    { src: "assets/img/cctv-roots.svg", size: "tall", area: "Chapel Allerton", alt: "CCTV drain camera still showing roots growing through a clay pipe joint", caption: "Root ingress in a clay drain, from a CCTV survey. Chapel Allerton" },
    { src: "assets/img/old-boiler-pcb.svg", size: "", area: "Bramley", alt: "Inside an old Potterton boiler with a new circuit board fitted", caption: "Potterton Suprima, new PCB, still going. Bramley" },
    { src: "assets/img/burst-pipe.svg", size: "", area: "Moortown", alt: "A split copper pipe between loft joists, insulation pulled back", caption: "Burst pipe in a loft, Moortown, January cold snap" },
    { src: "assets/img/bathroom-joist.svg", size: "wide", area: "Headingley", alt: "Bathroom mid-refit with floorboards lifted and a new joist bolted to an old one", caption: "Bathroom off Cardigan Road, halfway through. New joist under the bath" },
    { src: "assets/img/outside-tap.svg", size: "", area: "Adel", alt: "Brass outside tap with a frost-proof valve on a red brick wall", caption: "Outside tap with frost-proof valve, Adel" },
    { src: "assets/img/jetting.svg", size: "", area: "Kirkstall", alt: "Danny using a jetting hose on a gully at the side of a house", caption: "Danny jetting a gully, Kirkstall" },
    { src: "assets/img/flue-analyser.svg", size: "", area: "Meanwood", alt: "Flue gas analyser connected to a white combi boiler", caption: "Annual service with a flue gas check, Meanwood" },
  ],

  // -----------------------------------------------------------------
  //  LEAK HELP PAGE ("Leak? Do this first")
  // -----------------------------------------------------------------
  leakHelp: {
    intro: "Water coming through a ceiling or pouring from a pipe? Do these in order. Most people can stop the water in under two minutes once they know where the stopcock is.",
    gas: "Smell gas? Don't ring us first. Ring the National Gas Emergency Service on <a href=\"tel:08001119999\">0800 111 999</a>, open windows, and don't use switches.",
    steps: [
      { h: "Turn the water off at the stopcock", t: "Turn it clockwise (righty-tighty) until it stops. If it's stiff, use a cloth for grip, but don't force it with a wrench: old ones snap, and then you've got two problems." },
      { h: "Keep away from electrics", t: "If water is near sockets, lights or the fuse box, don't touch them. If the fuse box is somewhere dry and safe to reach, switch the main switch off." },
      { h: "Turn off the boiler and drain the taps", t: "Switch the boiler off, then run the cold taps in the bath and kitchen to empty the pipes. It takes the pressure off the leak." },
      { h: "Catch what you can", t: "Buckets and towels under the leak, and move anything electrical or valuable. If a ceiling is bulging with water, a bucket underneath and a small hole in the middle is safer than letting it come down." },
      { h: "Ring us", t: "Weekdays ring the office. Out of hours, existing customers can ring the leaks line. Take photos before you mop up: your insurer will want them." },
    ],
    where: [
      { h: "Under the kitchen sink", t: "Most common in houses built after about 1950. Look behind the bottles at the back of the cupboard.", img: { src: "assets/img/stopcock-sink.svg", alt: "A stopcock on a pipe at the back of a kitchen sink cupboard, behind cleaning bottles", caption: "Under the kitchen sink: the usual spot" } },
      { h: "In the cellar", t: "In Headingley, Kirkstall and Burley terraces it's usually on the front wall, where the pipe comes in from the street. Sometimes behind the coal-hole door.", img: { src: "assets/img/stopcock-cellar.svg", alt: "A stopcock on a lead pipe coming through a stone cellar wall", caption: "Victorian terraces: front wall of the cellar" } },
      { h: "Outside, in the pavement", t: "There's a stop tap under a small metal cover outside your boundary. It needs a long key, and it's Yorkshire Water's, so only use it if you have to. If your internal stopcock won't shut, ring us.", img: { src: "assets/img/stop-tap-outside.svg", alt: "A small square metal water cover set in a pavement outside a front garden", caption: "The outside stop tap cover" } },
    ],
    tip: "Find your stopcock today, before you need it, and check it turns. Tie a label on it. If it's seized, we can replace it for about £120.",
  },

  // -----------------------------------------------------------------
  //  FAQ
  // -----------------------------------------------------------------
  faq: [
    { q: "Do you really come out the same day?", a: "Usually, if you ring before 2pm on a weekday and you're in our area. Not always. If we've got three boiler installs on and Danny's off, Jess will tell you straight and give you the earliest slot we've got." },
    { q: "Do you charge for a quote?", a: "Not for boilers or bathrooms. For a repair, the callout charge covers finding the fault, and we'll tell you the price before we fix it." },
    { q: "Why do you charge a full hour for a small job?", a: "Because getting to you, parking and getting set up takes most of that time anyway. We'd rather be upfront about it. Save a few small jobs up and we'll do them in the same hour if we can." },
    { q: "Can I just send you a photo?", a: "Yes. WhatsApp a photo of the problem, or the error code on your boiler's screen, and Jess will get one of the lads to look. It often saves a wasted trip." },
    { q: "Will you work on a boiler someone else fitted?", a: "Yes. Most of the boilers we service, we didn't fit." },
    { q: "My boiler is 20+ years old. Is it worth repairing?", a: "Sometimes. If it's safe and the part's available, a repair can be much cheaper than a new boiler. Mark will tell you honestly, including when it isn't worth it." },
    { q: "Do you do oil, LPG or heat pumps?", a: "No. Gas, plumbing and drains only. For heat pumps we can recommend Clare at Aire Valley Renewables, who we've worked alongside." },
    { q: "Do you work for landlords and letting agents?", a: "Yes, a lot. We'll deal with tenants directly for access and email you the certificates. Ask Jess about a monthly account." },
    { q: "Are you insured and Gas Safe registered?", a: "Yes. Mark and Tom are both on the Gas Safe Register. You can check their cards on the door, or look up our number on the Gas Safe Register's website." },
    { q: "Do I need to be in?", a: "For most jobs, yes, or someone over 18 needs to be. For outside drains we can sometimes manage if you leave the side gate open. Ask when you book." },
  ],

  // -----------------------------------------------------------------
  //  ABOUT
  // -----------------------------------------------------------------
  about: {
    intro: "Hallam & Sons is Mark, his two sons, and Jess in the office. We've been in the same yard in Kirkstall since 1994, and almost all our work comes from people who've used us before or whose neighbour has.",
    story: [
      "Mark's dad, Ron, was a plumber for Leeds City Council from 1966 until he retired in 1998. Mark did his apprenticeship under him, then went out on his own in 1994 with a Bedford Midi van and a list of Ron's old private customers in Headingley.",
      "Danny joined in 2012 and Tom in 2016. Jess came to do the books two mornings a week in 2009 and now runs the place. Mark's still on the tools four days a week, and on Fridays he does quotes and paperwork, which he'll tell you he hates.",
      "We've stayed small on purpose. Four of us means you get someone who knows your house, and we can still answer the phone.",
    ],
    dontDo: ["Commercial or new-build work", "Oil or LPG boilers", "Heat pumps or solar (we'll pass you to someone who does)", "Plastering and decorating after a leak", "Finance or \"today only\" deals"],
    yardPhoto: { src: "assets/img/yard.svg", alt: "The yard: a brick unit with a green roller shutter, two vans, racks of copper pipe and a stack of boiler boxes", caption: "The yard on Bridge Road, Kirkstall. Same unit since 1994" },
    oldPhoto: { src: "assets/img/old-van.svg", alt: "Faded photo of a young Mark Hallam standing beside a white van in about 1995", caption: "Mark and the first van, a Bedford Midi, about 1995" },
  },

  // -----------------------------------------------------------------
  //  CONTACT + FORM MICROCOPY
  // -----------------------------------------------------------------
  contact: {
    intro: "Ringing is quickest. If you'd rather write, fill this in and Jess will ring you back, usually the same day.",
    jobTypes: ["Boiler service or repair", "New boiler quote", "Blocked drain", "Leak or burst pipe", "Bathroom or small job", "Landlord certificate", "Something else"],
    success: {
      today: "Thanks, {name}. Jess will ring you back today.",
      later: "Thanks, {name}. Jess will ring you back {day}.",
      sub: "If it's a leak and it's getting worse, don't wait for us. Ring {phone}.",
      quoteSub: "Mark will look at your photos first. If anything's unclear, he'll ask when he rings.",
    },
    errors: {
      name: "Please tell us your name so Jess knows who she's ringing.",
      phone: "We need a phone number to ring you back. A UK number, 11 digits, starting with 0 (e.g. 0113 496 0274 or 07700 900 418).",
      email: "That email address doesn't look right. Check for a missing @ or a typo, or leave it blank.",
      postcode: "Please add your postcode (the first half is fine, e.g. LS6), so we know you're in our area.",
      job: "Pick the closest option. \"Something else\" is fine.",
      choice: "Please pick one of these.",
      bedrooms: "How many bedrooms? A rough number is fine.",
      bathrooms: "How many bathrooms (count shower rooms too)?",
      photoType: "That file isn't a photo. Please choose a JPG, PNG or HEIC image.",
      photoSize: "That photo is over 10MB. Try sending a smaller one, or a screenshot of it.",
      photoCount: "Three photos is plenty. Remove one to add another.",
      summary: "There's a problem with {n} of the boxes below. Fix them and send it again.",
      network: "Sorry, it didn't send. Something went wrong on our end. Please ring us on {phone} instead.",
    },
    sending: "Sending…",
  },

  // -----------------------------------------------------------------
  //  PRIVACY (short, plain English. Get it checked.)
  // -----------------------------------------------------------------
  privacy: [
    ["Who we are", "Hallam & Sons Plumbing Ltd, Unit 6, Bridge Road Works, Kirkstall, Leeds LS5 3BW. If you have questions about your data, email office@hallamandsons.co.uk. [REPLACE: check details]"],
    ["What we keep", "If you fill in a form, send a WhatsApp or book a job, we keep your name, phone number, address, email (if you give it), any photos you send, and notes about the work we did. We need these to do the job, invoice you, and keep the gas safety records we're required to keep."],
    ["How long", "Job records and gas safety records: 6 years, for tax and legal reasons. Enquiries and photos that don't turn into a job: deleted after 12 months."],
    ["Who we share it with", "Nobody, except our accountant (for invoices), Gas Safe Register (for boiler installs we're legally required to register) and the boiler manufacturer (for your warranty). We don't sell or share your details for marketing."],
    ["Visitor numbers", "We count visits with Plausible Analytics, which doesn't use cookies or collect personal data. It tells us things like how many people tapped the phone number, not who they are."],
    ["Cookies", "This website doesn't use tracking or advertising cookies. It stores one small note in your browser to remember you've closed the cookie message, and that's it. If we add a Google map, Google may set its own cookies when the map loads."],
    ["Your rights", "You can ask to see what we hold on you, correct it, or ask us to delete it (unless we're legally required to keep it). You can complain to the Information Commissioner's Office at ico.org.uk."],
  ],

  // -----------------------------------------------------------------
  //  MISC MICROCOPY
  // -----------------------------------------------------------------
  cookie: "No tracking cookies here. We just remember that you've closed this box.",
  notFound: {
    heading: "That page has gone down the drain",
    text: "We've probably moved it while tidying up the site. Here's where most people are trying to get to:",
    urgent: "If there's water coming through your ceiling, don't bother with the website. Turn off the stopcock and ring {phone}.",
  },
};
