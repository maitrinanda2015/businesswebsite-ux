/* Hallam & Sons: site behaviour. Plain JS, no libraries.
 * Settings and wording come from the JSON block each page carries (#site-data),
 * which is built from src/content.js. */
(function () {
  "use strict";

  var D = {};
  try { D = JSON.parse(document.getElementById("site-data").textContent); } catch (e) {}
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var fill = function (s, v) { return String(s || "").replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; }); };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // ---------------------------------------------------------------
  // Time in Leeds, whatever time zone the visitor is in
  // ---------------------------------------------------------------
  function londonNow() {
    var d = new Date(), p = {};
    try {
      new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false, weekday: "short" })
        .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday];
      return { ymd: p.year + "-" + p.month + "-" + p.day, day: wd, mins: (+p.hour % 24) * 60 + +p.minute };
    } catch (e) {
      var pad = function (n) { return (n < 10 ? "0" : "") + n; };
      return { ymd: d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()), day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }
  var toMins = function (t) { var a = t.split(":"); return +a[0] * 60 + +a[1]; };
  var fmt = function (t) { var a = t.split(":"), h = +a[0], m = +a[1]; return ((h + 11) % 12 + 1) + (m ? ":" + (m < 10 ? "0" : "") + m : "") + (h < 12 ? "am" : "pm"); };
  function addDays(ymd, n) {
    var d = new Date(ymd + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n);
    return { ymd: d.toISOString().slice(0, 10), day: d.getUTCDay(), date: d };
  }
  function closureOn(ymd) {
    var c = D.closures || [];
    for (var i = 0; i < c.length; i++) if (ymd >= c[i].from && ymd <= c[i].to) return c[i];
    return null;
  }
  var byDay = {};
  (D.hours || []).forEach(function (h) { byDay[h.day] = h; });

  // Next office day (Mon–Fri, not a closure) after today
  function nextOfficeDay(now) {
    for (var i = 1; i < 40; i++) {
      var d = addDays(now.ymd, i), h = byDay[d.day];
      if (d.day >= 1 && d.day <= 5 && h && h.open && !closureOn(d.ymd)) {
        var label = i === 1 ? "tomorrow" : i < 7 ? "on " + DAYS[d.day] : "on " + d.date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
        return { label: label, open: fmt(h.open) };
      }
    }
    return { label: "soon", open: "7:30am" };
  }

  var NOW = londonNow();
  var TODAY = byDay[NOW.day];
  var HOLIDAY = closureOn(NOW.ymd);
  var OPEN_NOW = !HOLIDAY && TODAY && TODAY.open && NOW.mins >= toMins(TODAY.open) && NOW.mins < toMins(TODAY.close);

  // ---------------------------------------------------------------
  // Header: open / closed status, and today's row in hours tables
  // ---------------------------------------------------------------
  (function () {
    var label;
    if (HOLIDAY) label = "Closed for " + HOLIDAY.reason;
    else if (OPEN_NOW) label = "Open now, till " + fmt(TODAY.close);
    else {
      for (var i = 0; i < 14; i++) {
        var d = addDays(NOW.ymd, i), h = byDay[d.day];
        if (!h || !h.open || closureOn(d.ymd)) continue;
        if (i === 0 && NOW.mins >= toMins(h.open)) continue;
        label = "Closed · opens " + (i === 0 ? fmt(h.open) : i === 1 ? "tomorrow " + fmt(h.open) : DAYS[d.day].slice(0, 3) + " " + fmt(h.open));
        break;
      }
    }
    if (label) $$("[data-open-status]").forEach(function (el) { el.textContent = label; });
    if (OPEN_NOW) $$("[data-open-dot]").forEach(function (el) { el.classList.remove("hidden"); });
    $$('tr[data-day="' + NOW.day + '"]').forEach(function (tr) { tr.setAttribute("data-today", ""); });
  })();

  // ---------------------------------------------------------------
  // Same-day message: changes with the time of day
  // ---------------------------------------------------------------
  (function () {
    var S = D.sameDay || {}, msg, state;
    var next = nextOfficeDay(NOW);
    var cutoff = D.cutoff || "14:00";
    if (HOLIDAY) { msg = fill(S.holiday, { reason: HOLIDAY.reason, mobile: D.mobile }); state = "closed"; }
    else if (TODAY && TODAY.open && NOW.day >= 1 && NOW.day <= 5 && NOW.mins < toMins(TODAY.close)) {
      if (NOW.mins < toMins(TODAY.open)) { msg = fill(S.early, { open: fmt(TODAY.open), cutoff: fmt(cutoff) }); state = "go"; }
      else if (NOW.mins < toMins(cutoff)) { msg = fill(S.before, { cutoff: fmt(cutoff) }); state = "go"; }
      else { msg = fill(S.after, { nextDay: next.label.replace(/^on /, "") }); state = "soon"; }
    } else if (NOW.day === 6 && TODAY && TODAY.open && NOW.mins < toMins(TODAY.close)) {
      msg = fill(S.saturday, { close: fmt(TODAY.close) }); state = "go";
    } else { msg = fill(S.closed, { nextDay: next.label, nextOpen: next.open }); state = "closed"; }

    var dot = { go: "bg-[#2f8a5b]", soon: "bg-brass-500", closed: "bg-muted" }[state];
    $$("[data-sameday]").forEach(function (el) {
      $("[data-sameday-text]", el).textContent = msg;
      var d = $("[data-sameday-dot]", el);
      if (d) { d.classList.remove("bg-brass-500"); d.classList.add(dot); }
    });
  })();

  // ---------------------------------------------------------------
  // Mobile menu
  // ---------------------------------------------------------------
  (function () {
    var btn = $("[data-menu-toggle]"), nav = $("#site-nav");
    if (!btn || !nav) return;
    function set(open) {
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("max-lg:hidden", !open);
      $('[data-menu-icon="open"]', btn).classList.toggle("hidden", open);
      $('[data-menu-icon="close"]', btn).classList.toggle("hidden", !open);
      $("[data-menu-label]", btn).textContent = open ? "Close" : "Menu";
    }
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      set(open);
      if (open) { var a = $("a", nav); if (a) a.focus(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
    });
    window.matchMedia("(min-width: 64rem)").addEventListener("change", function (m) { if (m.matches) set(false); });
  })();

  // ---------------------------------------------------------------
  // Analytics events (only if Plausible is set up in content.js)
  // ---------------------------------------------------------------
  function track(name, props) { if (typeof window.plausible === "function") window.plausible(name, props ? { props: props } : undefined); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-track]");
    if (a) track(a.getAttribute("data-track"), { page: location.pathname });
  });

  // ---------------------------------------------------------------
  // Postcode checker
  // ---------------------------------------------------------------
  $$("[data-area-check]").forEach(function (form) {
    var input = $("input", form), out = $('[role="status"]', form), A = D.area || { full: [], planned: [], messages: {} };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = input.value.toUpperCase().replace(/\s+/g, " ").trim();
      var m = raw.match(/^([A-Z]{1,2}\d{1,2}[A-Z]?)(\s*\d[A-Z]{2})?$/);
      if (!m) { out.textContent = A.messages.invalid; input.focus(); return; }
      var pc = m[1];
      if (!m[2] && raw.length >= 5 && /\d[A-Z]{2}$/.test(raw)) pc = raw.slice(0, -3).trim();
      var key = A.full.indexOf(pc) > -1 ? "full" : A.planned.indexOf(pc) > -1 ? "planned" : "no";
      out.textContent = (key === "full" ? "✓ " : "") + fill(A.messages[key], { pc: pc });
      track("Postcode check", { result: key });
    });
  });

  // ---------------------------------------------------------------
  // Forms: shared validation and sending
  // ---------------------------------------------------------------
  var K = D.contact || {}, E = K.errors || {};
  var RULES = {
    name: function (v) { return v.trim().length >= 2 ? "" : E.name; },
    phone: function (v) { var d = v.replace(/[\s()-]/g, "").replace(/^\+44/, "0"); return /^0\d{9,10}$/.test(d) ? "" : E.phone; },
    postcode: function (v) { return /^[A-Za-z]{1,2}\d{1,2}[A-Za-z]?(\s*\d[A-Za-z]{2})?$/.test(v.trim()) ? "" : E.postcode; },
    email: function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : E.email; },
    job: function (v) { return v ? "" : E.job; },
    bedrooms: function (v) { return v ? "" : E.bedrooms; },
    bathrooms: function (v) { return v ? "" : E.bathrooms; },
    location: function (v) { return v ? "" : E.choice; },
    property: function (v) { return v ? "" : E.choice; },
    current: function (v) { return v ? "" : E.choice; },
  };

  function valueOf(form, name) {
    var el = form.elements[name];
    if (!el) return "";
    if (el.length && !el.tagName) { for (var i = 0; i < el.length; i++) if (el[i].checked) return el[i].value; return ""; }
    return el.value;
  }
  function errBox(form, name) {
    var el = form.elements[name], id = (el && el.id) || (el && el[0] && "q-" + name);
    return id ? document.getElementById(id + "-err") : null;
  }
  function setError(form, name, msg) {
    var el = form.elements[name];
    var list = el && el.length && !el.tagName ? Array.prototype.slice.call(el) : [el];
    list.forEach(function (x) { if (x) x.setAttribute("aria-invalid", msg ? "true" : "false"); });
    var box = errBox(form, name);
    if (box) box.textContent = msg || "";
  }
  function labelText(form, name) {
    var el = form.elements[name];
    if (el && el.id) { var l = form.querySelector('label[for="' + el.id + '"]'); if (l) return l.childNodes[0].textContent.trim(); }
    var grp = el && el[0] && el[0].closest("[role=radiogroup]");
    var p = grp && grp.previousElementSibling;
    return p ? p.textContent.trim() : name;
  }
  function validate(form, names, summary) {
    var bad = [];
    names.forEach(function (n) {
      var msg = RULES[n] ? RULES[n](valueOf(form, n)) : "";
      setError(form, n, msg);
      if (msg) bad.push(n);
    });
    if (summary) {
      if (bad.length) {
        summary.innerHTML = "<p>" + fill(E.summary, { n: bad.length === 1 ? "one" : bad.length }) + '</p><ul class="mt-1.5 list-disc pl-5 font-normal">' +
          bad.map(function (n) {
            var el = form.elements[n], id = el.id || (el[0] && (el[0].id || (el[0].id = "q-" + n + "-0")));
            return '<li><a class="text-alert" href="#' + id + '">' + labelText(form, n) + "</a></li>";
          }).join("") + "</ul>";
        summary.classList.remove("hidden");
        summary.focus();
      } else summary.classList.add("hidden");
    }
    return bad.length === 0;
  }
  // live re-check once a field has shown an error
  function liveCheck(form) {
    form.addEventListener("input", recheck);
    form.addEventListener("change", recheck);
    form.addEventListener("focusout", function (e) { var n = e.target.name; if (RULES[n] && e.target.value && e.target.type !== "radio") setError(form, n, RULES[n](e.target.value)); });
    function recheck(e) { var n = e.target.name; if (RULES[n] && e.target.getAttribute("aria-invalid") === "true") setError(form, n, RULES[n](valueOf(form, n))); }
  }

  function busy(form, on) {
    var b = $("[data-submit]", form);
    b.disabled = on;
    b.setAttribute("aria-busy", on ? "true" : "false");
    $("[data-spinner]", b).classList.toggle("hidden", !on);
    var t = $("[data-btn-text]", b);
    if (on) { t.dataset.idle = t.textContent; t.textContent = K.sending || "Sending…"; } else if (t.dataset.idle) t.textContent = t.dataset.idle;
  }
  function send(fd) {
    if (!D.endpoint) return new Promise(function (res) { setTimeout(res, 1000); }); // demo mode: no backend yet
    return fetch(D.endpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } }).then(function (r) { if (!r.ok) throw new Error(r.status); });
  }
  function replyLine(name) {
    var first = (name || "").trim().split(/\s+/)[0];
    var officeDay = NOW.day >= 1 && NOW.day <= 5 && !HOLIDAY && TODAY && TODAY.open;
    if (officeDay && NOW.mins < 15 * 60) return fill(K.success.today, { name: first });
    var n = nextOfficeDay(NOW);
    return fill(K.success.later, { name: first, day: n.label === "tomorrow" ? "first thing tomorrow" : n.label });
  }
  function showSuccess(form, head, sub) {
    var box = form.parentNode.querySelector("[data-success]");
    $("[data-success-head]", box).textContent = head;
    $("[data-success-sub]", box).textContent = sub;
    form.classList.add("hidden");
    box.classList.remove("hidden");
    box.focus();
    box.scrollIntoView({ block: "center" });
  }
  function fail(form) {
    var s = $("[data-summary]", form);
    s.innerHTML = "<p>" + fill(E.network, { phone: D.phone }) + "</p>";
    s.classList.remove("hidden");
    s.focus();
  }

  // ---------------------------------------------------------------
  // Contact form
  // ---------------------------------------------------------------
  (function () {
    var form = $("[data-contact]");
    if (!form) return;
    liveCheck(form);
    var q = new URLSearchParams(location.search).get("job");
    if (q) {
      var sel = form.elements.job, key = q.toLowerCase().split(" ")[0].slice(0, 4);
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text.toLowerCase().indexOf(key) > -1) { sel.selectedIndex = i; break; }
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.elements.company.value) return; // bot
      if (!validate(form, ["name", "phone", "postcode", "email", "job"], $("[data-summary]", form))) return;
      busy(form, true);
      var fd = new FormData(form); fd.delete("company"); fd.append("form", "contact");
      send(fd).then(function () {
        track("Contact form");
        showSuccess(form, replyLine(form.elements.name.value), fill(K.success.sub, { phone: D.phone }));
      }).catch(function () { fail(form); }).then(function () { busy(form, false); });
    });
  })();

  // ---------------------------------------------------------------
  // Boiler quote: step-by-step form with photo previews + guide price
  // ---------------------------------------------------------------
  (function () {
    var form = $("[data-quote]");
    if (!form) return;
    liveCheck(form);
    var steps = $$("[data-step]", form), cur = 1, last = steps.length;
    var back = $("[data-back]", form), next = $("[data-next]", form), submit = $("[data-submit]", form);
    var summary = $("[data-summary]", form), announce = $("[data-step-announce]", form);
    var NEED = { 1: ["property", "bedrooms", "bathrooms"], 2: ["current", "location"], 3: [], 4: ["name", "phone", "postcode", "email"] };
    var files = [];

    function show(n, focus) {
      cur = n;
      steps.forEach(function (s) { s.classList.toggle("hidden", +s.dataset.step !== n); });
      $$("[data-progress-step]", form).forEach(function (li) {
        var k = +li.dataset.progressStep;
        li.toggleAttribute("data-done", k < n);
        li.toggleAttribute("data-current", k === n);
      });
      // hidden! (important) because the buttons' inline-flex would otherwise win
      back.classList.toggle("hidden!", n === 1);
      next.classList.toggle("hidden!", n === last);
      submit.classList.toggle("hidden!", n !== last);
      summary.classList.add("hidden");
      if (n === last) estimate();
      announce.textContent = "Step " + n + " of " + last + ": " + $("legend", steps[n - 1]).textContent;
      if (focus) {
        var lg = $("legend", steps[n - 1]);
        lg.setAttribute("tabindex", "-1");
        form.scrollIntoView({ block: "start" });
        lg.focus({ preventScroll: true });
      }
    }
    next.addEventListener("click", function () { if (validate(form, NEED[cur], summary)) show(cur + 1, true); });
    back.addEventListener("click", function () { show(cur - 1, true); });
    show(1, false);

    // photos
    var input = form.elements.photos, list = $("[data-previews]", form), perr = document.getElementById("q-photos-err");
    function drawPreviews() {
      list.innerHTML = "";
      files.forEach(function (f, i) {
        var li = document.createElement("li");
        li.className = "relative";
        var img = document.createElement("img");
        img.src = URL.createObjectURL(f);
        img.alt = "Your photo: " + f.name;
        img.className = "aspect-square w-full rounded-[3px] border border-rule object-cover";
        var rm = document.createElement("button");
        rm.type = "button";
        rm.className = "absolute right-1.5 top-1.5 rounded-[3px] bg-card/90 px-2 py-1 text-[0.8rem] font-semibold text-ink shadow cursor-pointer";
        rm.textContent = "Remove";
        rm.setAttribute("aria-label", "Remove " + f.name);
        rm.addEventListener("click", function () { files.splice(i, 1); drawPreviews(); input.focus(); });
        li.appendChild(img); li.appendChild(rm); list.appendChild(li);
      });
    }
    input.addEventListener("change", function () {
      var msg = "";
      Array.prototype.forEach.call(input.files, function (f) {
        if (!/^image\//.test(f.type) && !/\.(heic|heif)$/i.test(f.name)) msg = E.photoType;
        else if (f.size > 10 * 1024 * 1024) msg = E.photoSize;
        else if (files.length >= 3) msg = E.photoCount;
        else files.push(f);
      });
      perr.textContent = msg;
      input.value = "";
      drawPreviews();
    });

    // guide price
    function estimate() {
      var Q = D.quote || {}, X = Q.estimates || {};
      var cur = valueOf(form, "current"), beds = parseInt(valueOf(form, "bedrooms"), 10) || 0, baths = parseInt(valueOf(form, "bathrooms"), 10) || 0;
      var move = valueOf(form, "move") === "Move it";
      var big = baths >= 3 || (baths >= 2 && beds >= 4);
      var e = big ? X.bigHouse : cur === "combi" ? X.combiSwap : X.conversion;
      if (!e) return;
      var from = e.from, to = e.to, label = e.label;
      if (cur === "unknown" && !big) { from = X.combiSwap.from; to = X.conversion.to; label = "Depends what you've got now"; }
      if (move) { from += X.moveExtra.from; to += X.moveExtra.to; label += ", plus moving it"; }
      var money = function (n) { return "£" + n.toLocaleString("en-GB"); };
      var box = $("[data-estimate]", form);
      $("[data-estimate-price]", box).textContent = money(from) + " – " + money(to);
      $("[data-estimate-label]", box).textContent = label;
      var bigNote = $("[data-estimate-big]", box);
      bigNote.textContent = big ? fill(Q.bigHouseNote, { n: baths }) : "";
      bigNote.classList.toggle("hidden", !big);
      box.classList.remove("hidden");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.elements.company.value) return;
      // check every step; jump to the first one with a problem
      for (var s = 1; s <= last; s++) {
        if (!validate(form, NEED[s], null)) { show(s, true); validate(form, NEED[s], summary); return; }
      }
      busy(form, true);
      var fd = new FormData(form);
      fd.delete("company"); fd.delete("photos"); fd.append("form", "boiler-quote");
      files.forEach(function (f) { fd.append("photos", f, f.name); });
      var est = $("[data-estimate-price]", form).textContent;
      if (est) fd.append("guide_price_shown", est);
      send(fd).then(function () {
        track("Quote form", { photos: String(files.length) });
        showSuccess(form, replyLine(form.elements.name.value).replace("Jess", "Mark"), K.success.quoteSub);
      }).catch(function () { fail(form); }).then(function () { busy(form, false); });
    });
  })();

  // ---------------------------------------------------------------
  // Cookie note: small, in a corner, never blocks anything
  // ---------------------------------------------------------------
  (function () {
    var KEY = "hs-cookie-ok";
    try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
    var box = document.createElement("div");
    box.className = "fixed bottom-[calc(5.2rem+env(safe-area-inset-bottom))] inset-x-2.5 z-70 flex items-center gap-3 border border-rule bg-card px-4 py-3 text-[0.88rem] shadow-lg lg:inset-x-auto lg:bottom-4 lg:right-4 lg:max-w-[300px] no-print";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Cookie notice");
    var p = document.createElement("p");
    p.textContent = D.cookie || "";
    var b = document.createElement("button");
    b.type = "button";
    b.className = "shrink-0 rounded-[3px] border border-pipe-700 px-3 py-1.5 font-semibold text-pipe-800 cursor-pointer hover:bg-pipe-50";
    b.textContent = "OK";
    b.addEventListener("click", function () { try { localStorage.setItem(KEY, "1"); } catch (e) {} box.remove(); });
    box.appendChild(p); box.appendChild(b);
    document.body.appendChild(box);
  })();
})();
