#!/usr/bin/env node
/*
 * Draws the stand-in illustrations used until real photos arrive.
 *   node tools/draw-illustrations.js   ->  assets/img/*.svg
 * Swap any of them for a real photo by changing its `src` in src/content.js.
 */
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "assets", "img");
fs.mkdirSync(OUT, { recursive: true });

const K = {
  green: "#1f4d3a", dark: "#143326", mid: "#2b6650", pale: "#e4ebe4",
  paper: "#f6f3ec", paper2: "#efeadf", brass: "#b07a24", copper: "#c47a3a",
  brick: "#a4553a", brickD: "#7f3f2b", stone: "#cbb894", grey: "#8c918d",
  greyD: "#4d524f", road: "#5d625f", white: "#fbfaf6", sky: "#dfe6df",
  skin1: "#e8b996", skin2: "#d39d78", skin3: "#b97f5c", ink: "#1c211e",
};
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`;
const r = (x, y, w, h, f, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
const c = (x, y, rad, f, extra = "") => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = "") => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, s, w, extra = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const txt = (x, y, s, size, f, extra = "") => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-weight="700" font-size="${size}" fill="${f}" ${extra}>${s}</text>`;

function brickWall(x0, y0, w, h, base = K.brick, mortar = "#c98f74", bw = 60, bh = 22) {
  let s = r(x0, y0, w, h, base);
  for (let y = y0, row = 0; y < y0 + h; y += bh, row++) {
    s += r(x0, y, w, 2, mortar, 'opacity=".55"');
    for (let x = x0 - (row % 2 ? bw / 2 : 0); x < x0 + w; x += bw) s += r(Math.max(x, x0), y, 2, bh, mortar, 'opacity=".55"');
  }
  return s;
}
function van(x, y, s = 1, { stripe = true, label = true } = {}) {
  // side-on white van, facing right; (x,y) = top-left of body, scaled
  const g = `
    ${p("M0 40 Q0 0 40 0 H380 Q420 0 440 40 L500 110 Q520 115 520 140 V230 Q520 250 500 250 H0 Z", K.white, `stroke="${K.greyD}" stroke-width="3"`)}
    ${p("M392 22 H425 Q432 22 437 30 L485 105 H392 Z", "#2c3a34")}
    ${r(392, 22, 5, 210, K.greyD, 'opacity=".4"')}
    ${stripe ? r(0, 170, 520, 30, K.green) + r(0, 200, 520, 6, K.brass) : ""}
    ${label ? txt(30, 95, "HALLAM &amp; SONS", 36, K.green) + `<text x="32" y="135" font-family="system-ui, sans-serif" font-size="24" font-weight="600" fill="${K.greyD}">Plumbing &amp; heating · 0113 496 0274</text>` : ""}
    ${r(470, 150, 50, 12, "#d8d4c8")}
    ${c(110, 250, 50, K.ink)}${c(110, 250, 22, "#b9bcb8")}
    ${c(420, 250, 50, K.ink)}${c(420, 250, 22, "#b9bcb8")}`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
function person(x, y, s, o = {}) {
  // standing figure, feet at (x,y)
  const skin = o.skin || K.skin1, top = o.top || K.green, legs = o.legs || "#2b2f2d", hair = o.hair || "#3b2a1e";
  const g = `
    ${r(-34, -190, 28, 190, legs, 'rx="8"')}${r(6, -190, 28, 190, legs, 'rx="8"')}
    ${r(-40, -12, 40, 14, K.ink, 'rx="6"')}${r(4, -12, 40, 14, K.ink, 'rx="6"')}
    ${p("M-55 -180 Q-60 -330 0 -335 Q60 -330 55 -180 Z", top)}
    ${c(18, -300, 7, K.brass)}
    ${r(-14, -365, 28, 34, skin)}
    ${c(0, -395, 42, skin)}
    ${p("M-44 -400 Q-40 -445 0 -444 Q42 -445 44 -402 Q30 -420 0 -420 Q-28 -420 -44 -400 Z", hair)}
    ${o.arms || line("M-48 -310 Q-75 -240 -62 -180", top, 24) + line("M48 -310 Q75 -240 62 -180", top, 24)}`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}

const files = {};

// 1. Hero: van on a terraced street, Tom carrying a boiler box
files["hero-van.svg"] = svg(800, 1000, `
  ${r(0, 0, 800, 1000, K.sky)}
  ${brickWall(0, 170, 800, 470)}
  ${r(0, 150, 800, 28, "#5b2f22")}
  ${[60, 330, 600].map((x) => r(x, 95, 70, 70, "#6e3a2a") + r(x + 8, 80, 18, 22, K.copper) + r(x + 40, 80, 18, 22, K.copper)).join("")}
  ${[30, 290, 550].map((x) => r(x, 230, 120, 140, "#e9e4d8") + r(x + 8, 238, 104, 124, "#2f3a35") + r(x + 58, 238, 4, 124, "#e9e4d8") + r(x - 6, 368, 132, 12, K.stone)).join("")}
  ${[170, 430, 690].map((x) => r(x, 200, 80, 30, K.stone)).join("")}
  ${[178, 438, 698].map((x) => r(x, 236, 64, 160, K.green) + c(x + 52, 320, 5, K.brass)).join("")}
  ${[30, 290, 550].map((x) => r(x, 440, 120, 130, "#e9e4d8") + r(x + 8, 448, 104, 114, "#2f3a35")).join("")}
  ${r(0, 640, 800, 70, "#cdc6b6")}${r(0, 706, 800, 10, "#a9a394")}
  ${r(0, 716, 800, 284, K.road)}
  ${[60, 300, 540].map((x) => r(x, 900, 140, 10, "#e8e1cf", 'opacity=".7"')).join("")}
  ${van(20, 470, 1.02)}
  ${person(690, 712, 0.95, {
    skin: K.skin1, hair: "#5a3b22",
    arms: line("M-48 -310 Q-70 -270 -40 -250", K.green, 24) + line("M48 -310 Q70 -270 40 -250", K.green, 24) +
      r(-75, -320, 150, 120, "#d2b07a", `stroke="#9c7b48" stroke-width="3"`) + r(-50, -290, 100, 30, K.white) +
      `<text x="0" y="-268" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="${K.greyD}">COMBI 30kW</text>`,
  })}
`);

// 2. Old Potterton-style boiler, new PCB fitted, old board on top
files["old-boiler-pcb.svg"] = svg(800, 800, `
  ${r(0, 0, 800, 800, K.paper2)}
  ${Array.from({ length: 9 }, (_, i) => r(0, i * 90, 800, 2, "#ddd5c4")).join("")}
  ${r(170, 150, 460, 560, "#e7dfcb", `stroke="#b8ad94" stroke-width="4" rx="8"`)}
  ${r(195, 175, 410, 510, "#3a3f3c", 'rx="4"')}
  ${r(230, 200, 340, 150, K.copper, 'rx="6"')}
  ${Array.from({ length: 14 }, (_, i) => r(245 + i * 23, 210, 8, 130, "#9c5a28")).join("")}
  ${r(240, 380, 120, 110, "#7d827f", 'rx="6"')}${c(300, 435, 22, "#b9bcb8")}${r(355, 420, 30, 30, "#7d827f")}
  ${r(410, 375, 170, 130, "#2f7a4f", 'rx="4"')}
  ${[[425, 390, 40, 26], [480, 395, 60, 20], [430, 440, 26, 40], [470, 450, 30, 30], [515, 440, 50, 18], [520, 470, 40, 22]].map(([x, y, w, h]) => r(x, y, w, h, K.ink)).join("")}
  ${line("M465 403 H480 M455 460 H470 M500 465 H515 M545 430 V440", "#d7b25f", 3)}
  ${c(560, 395, 7, "#d7b25f")}${c(425, 490, 5, "#d7b25f")}
  ${line("M410 470 Q360 520 300 560 M410 490 Q380 560 330 600", "#c23a2b", 6)}
  ${line("M410 480 Q350 540 270 580", "#2a64a8", 6)}
  ${r(230, 560, 340, 100, "#2c302e", 'rx="4"')}
  ${line("M260 610 H540", K.copper, 16)}${line("M280 640 H520", "#b9bcb8", 12)}
  <g transform="rotate(-8 400 130)">${r(300, 100, 200, 60, "#3d5a45", `stroke="#22352a" stroke-width="3"`)}${r(320, 112, 40, 20, K.ink)}${r(380, 115, 50, 14, K.ink)}${r(450, 112, 30, 30, K.ink)}${line("M330 150 L350 120", "#2a1d12", 4)}</g>
  ${r(210, 670, 130, 26, "#c9bfa6", 'rx="3"')}
`);

// 3. Flue gas analyser on a white combi
files["flue-analyser.svg"] = svg(800, 600, `
  ${r(0, 0, 800, 600, "#eef0ea")}
  ${Array.from({ length: 9 }, (_, i) => r(i * 100, 0, 2, 600, "#dde1d9")).join("")}${Array.from({ length: 7 }, (_, i) => r(0, i * 100, 800, 2, "#dde1d9")).join("")}
  ${r(330, 0, 80, 110, K.white, `stroke="#c6c9c2" stroke-width="3"`)}${c(370, 70, 9, K.greyD)}
  ${r(230, 100, 290, 440, K.white, `stroke="#c6c9c2" stroke-width="4" rx="14"`)}
  ${r(300, 400, 150, 50, "#26342e", 'rx="6"')}${txt(318, 435, "1.4 bar", 26, "#8fd3a6")}
  ${c(470, 425, 12, "#d6d9d2")}
  ${line("M300 540 V600 M350 540 V600 M400 540 V600 M450 540 V600", K.copper, 12)}
  ${line("M370 70 C 470 40, 560 120, 600 250", "#2b2f2d", 6)}
  <g transform="rotate(12 640 330)">${r(570, 230, 140, 230, "#2b302d", 'rx="20"')}${r(588, 255, 104, 90, "#c9e2cf", 'rx="4"')}
  <text x="600" y="288" font-family="system-ui,sans-serif" font-size="20" font-weight="700" fill="${K.dark}">CO₂ 9.1%</text>
  <text x="600" y="318" font-family="system-ui,sans-serif" font-size="20" font-weight="700" fill="${K.dark}">CO 42ppm</text>
  ${c(610, 380, 12, K.brass)}${c(650, 380, 12, "#5b625e")}${c(690, 380, 12, "#5b625e")}</g>
  ${p("M600 430 Q640 400 700 430 L720 520 Q660 560 600 520 Z", K.skin2)}
  ${p("M590 500 L560 600 H720 L730 510 Z", K.green)}
`);

// 4. New combi in a kitchen cupboard, copper pipes, magnetic filter
files["new-combi.svg"] = svg(800, 600, `
  ${r(0, 0, 800, 600, "#d9c6a8")}
  ${r(150, 0, 500, 600, "#8a6a48")}${r(172, 0, 456, 600, K.paper)}
  ${r(172, 470, 456, 14, "#b49a74")}
  ${r(270, 40, 260, 330, K.white, `stroke="#c6c9c2" stroke-width="4" rx="16"`)}
  ${r(340, 290, 120, 36, "#26342e", 'rx="5"')}${txt(356, 316, "62°C", 22, "#8fd3a6")}
  ${r(270, 40, 260, 20, "#e8e7e2", 'rx="10"')}
  ${line("M310 370 V430 Q310 450 290 450 H220 V600", K.copper, 12)}
  ${line("M350 370 V600", K.copper, 12)}${line("M400 370 V470", K.copper, 12)}${line("M450 370 V600", K.copper, 12)}
  ${line("M490 370 V420 Q490 440 510 440 H590 V600", K.copper, 12)}
  ${r(380, 450, 40, 90, "#2b302d", 'rx="10"')}${r(375, 445, 50, 14, "#4d524f", 'rx="4"')}${line("M400 540 V600", K.copper, 12)}
  ${[310, 350, 450, 490].map((x) => r(x - 10, 395, 20, 12, K.brass, 'rx="3"')).join("")}
  ${r(530, 300, 60, 40, K.white, `stroke="#c6c9c2" stroke-width="3" rx="6"`)}${c(560, 320, 8, K.green)}
`);

// 5. CCTV drain camera still: roots through a clay joint
files["cctv-roots.svg"] = svg(800, 800, `
  <defs><radialGradient id="g" cx="50%" cy="52%" r="50%"><stop offset="0" stop-color="#0d0805"/><stop offset=".35" stop-color="#2a170c"/><stop offset=".75" stop-color="#7a4a2a"/><stop offset="1" stop-color="#a26a40"/></radialGradient></defs>
  ${r(0, 0, 800, 800, "#000")}
  ${c(400, 410, 390, "url(#g)")}
  ${c(400, 410, 250, "none", 'stroke="#b07a4c" stroke-width="10" opacity=".6"')}
  ${c(400, 410, 120, "none", 'stroke="#6a4024" stroke-width="6" opacity=".6"')}
  ${line("M230 230 Q300 300 290 380 Q285 430 330 470", "#e2d3ad", 9)}
  ${line("M250 215 Q340 260 380 340 Q400 390 380 440", "#d6c49a", 7)}
  ${line("M200 270 Q260 330 240 420 Q230 470 270 520", "#cbb88c", 6)}
  ${line("M290 380 Q320 400 350 390 M380 340 Q420 330 440 350 M240 420 Q210 450 220 490", "#e2d3ad", 4)}
  ${line("M300 300 Q260 260 270 220", "#e8dbb6", 5)}
  ${r(0, 0, 800, 56, "#000", 'opacity=".55"')}${r(0, 744, 800, 56, "#000", 'opacity=".55"')}
  <g font-family="ui-monospace, Menlo, monospace" font-size="26" fill="#f2f2f2"><text x="140" y="38">12.4m</text><text x="660" y="38" text-anchor="end">100mm</text><text x="140" y="782">JOINT 4</text><text x="660" y="782" text-anchor="end">REC ●</text></g>
`);

// 6. Burst pipe in a loft
files["burst-pipe.svg"] = svg(800, 600, `
  ${r(0, 0, 800, 600, "#2f2822")}
  ${[[-100, 0], [150, 0], [400, 0], [650, 0]].map(([x]) => p(`M${x} 600 L${x + 260} 0 H${x + 300} L${x + 40} 600 Z`, "#4a3d30")).join("")}
  ${r(0, 380, 800, 220, "#3a3029")}
  ${Array.from({ length: 30 }, (_, i) => c(20 + i * 28 + (i % 3) * 6, 420 + (i % 4) * 14, 34, i % 2 ? "#e3c779" : "#d6b863")).join("")}
  ${r(0, 470, 800, 40, "#9a7550")}${r(0, 560, 800, 40, "#9a7550")}
  ${p("M300 390 Q340 360 420 380 Q470 360 520 390 L520 480 H300 Z", "#3a3029")}
  ${line("M0 455 H350", K.copper, 16)}${line("M372 455 H800", K.copper, 16)}
  ${line("M348 446 L356 462 L364 448 L372 464", "#7a4420", 4)}
  ${line("M360 470 Q365 500 362 520 M352 470 Q340 495 345 515", "#8fc3dc", 5)}
  ${c(362, 535, 7, "#8fc3dc")}${c(344, 528, 5, "#8fc3dc")}${c(375, 548, 4, "#8fc3dc")}
  ${p("M300 520 H430 L418 600 H312 Z", "#7d827f")}${p("M300 520 H430", "none", 'stroke="#b9bcb8" stroke-width="6"')}
  ${r(312, 560, 106, 30, "#6aa3c0", 'opacity=".8"')}
  ${c(650, 150, 60, "#f6e8a8", 'opacity=".18"')}${c(650, 150, 20, "#fff4c4", 'opacity=".7"')}
`);

// 7. Bathroom halfway through: boards up, new joist bolted on, bath on its side
files["bathroom-joist.svg"] = svg(800, 600, `
  ${r(0, 0, 800, 330, "#e7dccb")}
  ${Array.from({ length: 5 }, (_, i) => r(0, 330 - (i + 1) * 46, 260, 2, "#d3c5ae")).join("")}
  ${Array.from({ length: 6 }, (_, i) => r(i * 52, 100, 2, 230, "#d3c5ae")).join("")}
  ${r(0, 100, 312, 230, "#eef0ec", 'opacity=".5"')}
  ${r(0, 330, 800, 270, "#211a14")}
  ${[60, 230, 520, 680].map((x) => r(x, 330, 46, 270, "#9a7550")).join("")}
  ${r(400, 330, 46, 270, "#8a6644")}${r(446, 330, 42, 270, "#d9b98a")}
  ${[380, 450, 520].map((y) => c(467, y, 7, "#5b625e") + c(423, y, 7, "#5b625e")).join("")}
  ${r(0, 320, 60, 280, "#b08a5e")}${r(726, 320, 74, 280, "#b08a5e")}
  ${line("M0 440 H800", "#b9bcb8", 12)}${line("M0 480 H800", K.copper, 10)}
  <g transform="rotate(-62 640 250)">${r(470, 180, 330, 130, K.white, `stroke="#c6c9c2" stroke-width="4" rx="40"`)}${r(500, 205, 270, 80, "#e9ece8", 'rx="30"')}</g>
  ${r(80, 250, 110, 60, K.green, 'rx="6"')}${r(110, 238, 50, 16, K.dark, 'rx="4"')}
  ${line("M520 300 L700 320", "#8a6a48", 14)}
`);

// 8. Cast-iron soil stack being replaced on a stone terrace
files["soil-stack.svg"] = svg(1000, 560, `
  ${r(0, 0, 1000, 560, K.stone)}
  ${Array.from({ length: 12 }, (_, row) => Array.from({ length: 9 }, (_, i) => r(i * 120 - (row % 2) * 60, row * 48, 118, 46, row % 3 ? "#c4ae86" : "#cdb993", 'stroke="#a8936d" stroke-width="2"')).join("")).join("")}
  ${r(80, 120, 200, 240, "#e9e4d8")}${r(92, 132, 176, 216, "#2f3a35")}${r(70, 358, 220, 18, "#b7a37f")}
  ${r(720, 90, 180, 210, "#e9e4d8")}${r(732, 102, 156, 186, "#2f3a35")}
  ${r(430, 0, 46, 300, "#2b2b2b")}${r(424, 70, 58, 18, "#1c1c1c")}${r(424, 200, 58, 18, "#1c1c1c")}
  ${line("M440 120 L456 150 L444 175 L460 200", "#d9d2c2", 4)}
  ${r(424, 296, 58, 10, "#555", 'opacity=".5"')}
  ${r(540, 0, 44, 560, "#9aa09c")}${r(534, 90, 56, 14, "#7f8581")}${r(534, 260, 56, 14, "#7f8581")}${r(534, 430, 56, 14, "#7f8581")}
  ${line("M584 380 H700 V560", "#9aa09c", 36)}
  ${r(410, 330, 90, 230, "#3b3b3b", 'opacity=".15"')}
  ${[300, 620].map((x) => line(`M${x} 560 L${x + 40} 0`, "#8a8f8b", 12) ).join("")}
  ${[60, 160, 260, 360, 460].map((y) => line(`M${314 + y * 0.07} ${560 - y} H${354 + y * 0.07}`, "#8a8f8b", 8)).join("")}
`);

// 9. Outside tap with frost-proof valve on red brick
files["outside-tap.svg"] = svg(800, 600, `
  ${brickWall(0, 0, 800, 600)}
  ${line("M280 600 V320 H360", K.copper, 16)}
  ${r(355, 290, 60, 60, "#c9a14a", 'rx="8"')}
  ${r(410, 305, 120, 30, "#c9a14a", 'rx="6"')}
  ${p("M520 300 Q560 300 560 340 V400 H530 V345 Q530 335 520 335 Z", "#c9a14a")}
  ${r(520, 398, 50, 30, "#8a8f8b", 'rx="4"')}
  ${r(430, 230, 20, 75, "#c9a14a")}${r(395, 220, 90, 22, "#b07a24", 'rx="10"')}
  ${r(250, 340, 60, 50, "#b9bcb8", 'rx="6"')}${line("M262 352 H298 M262 365 H298 M262 378 H298", "#7d827f", 3)}
  ${p("M0 600 Q60 470 120 540 Q170 440 230 560 Q260 500 300 600 Z", "#3f6e4f")}
  ${p("M600 600 Q650 500 700 560 Q760 470 800 540 V600 Z", "#3f6e4f")}
`);

// 10. Jetting a gully at the side of a house
files["jetting.svg"] = svg(800, 600, `
  ${brickWall(0, 0, 800, 290, "#9c5038")}
  ${r(0, 270, 800, 26, "#7d827f")}
  ${r(0, 296, 800, 304, "#b4ad9d")}
  ${Array.from({ length: 6 }, (_, i) => r(0, 296 + i * 60, 800, 3, "#9c9584")).join("")}${Array.from({ length: 8 }, (_, i) => r(i * 110 + 30, 296, 3, 304, "#9c9584")).join("")}
  ${line("M520 330 V290", "#7d827f", 26)}
  ${r(440, 330, 160, 110, "#3a3f3c", 'rx="4"')}
  ${Array.from({ length: 7 }, (_, i) => r(452 + i * 21, 342, 10, 86, "#1c1f1d")).join("")}
  ${line("M0 520 Q200 470 330 470 Q420 470 470 420", "#d9a733", 22)}
  ${line("M470 420 L500 400", "#4d524f", 18)}
  ${line("M505 395 L560 350 M505 395 L575 370 M505 395 L545 335 M505 395 L580 390", "#cfe6f0", 6)}
  ${c(570, 345, 6, "#cfe6f0")}${c(590, 375, 5, "#cfe6f0")}${c(555, 325, 5, "#cfe6f0")}
  ${r(150, 560, 70, 40, "#2b2f2d", 'rx="8"')}${r(240, 560, 70, 40, "#2b2f2d", 'rx="8"')}
  ${r(160, 470, 50, 100, "#2f3532")}${r(250, 470, 50, 100, "#2f3532")}
  ${r(140, 420, 180, 70, K.green, 'rx="20"')}
`);

// 11. The yard: unit, two vans, pipe racks, boiler boxes
files["yard.svg"] = svg(1260, 540, `
  ${r(0, 0, 1260, 540, K.sky)}
  ${brickWall(180, 70, 900, 340, "#a65c40")}
  ${r(170, 50, 920, 30, "#5b2f22")}
  ${r(420, 160, 360, 250, K.green)}${Array.from({ length: 12 }, (_, i) => r(420, 170 + i * 20, 360, 3, K.dark)).join("")}
  ${r(400, 100, 400, 46, K.paper)}${txt(600, 133, "HALLAM &amp; SONS · UNIT 6", 26, K.green, 'text-anchor="middle"')}
  ${r(860, 180, 150, 230, "#e9e4d8")}${r(872, 192, 126, 100, "#2f3a35")}${r(880, 300, 50, 110, K.green)}
  ${r(0, 400, 1260, 140, "#a9a394")}
  ${r(20, 230, 190, 180, "none", `stroke="${K.greyD}" stroke-width="6"`)}${[260, 300, 340, 380].map((y) => line(`M24 ${y} H206`, K.copper, 8)).join("")}${line("M24 230 V410 M206 230 V410", K.greyD, 8)}
  ${[0, 1, 2].map((i) => r(1100, 340 - i * 60, 130, 60, "#d2b07a", `stroke="#9c7b48" stroke-width="3"`)).join("")}${r(1115, 230, 100, 50, "#d2b07a", `stroke="#9c7b48" stroke-width="3"`)}
  ${van(230, 300, 0.55, { label: true })}${van(700, 290, 0.6, { label: true })}
`);

// 12. Old photo: Mark and the first van, about 1995 (sepia)
files["old-van.svg"] = svg(800, 640, `
  <defs><radialGradient id="v" cx="50%" cy="50%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3a2a14" stop-opacity=".55"/></radialGradient></defs>
  ${r(0, 0, 800, 640, "#f4ecd9")}
  ${r(30, 30, 740, 580, "#dccaa2")}
  ${r(30, 380, 740, 230, "#b49c72")}
  ${r(30, 120, 740, 260, "#c8b088")}${Array.from({ length: 8 }, (_, i) => r(30 + i * 95, 120, 4, 260, "#b49c72")).join("")}
  <g transform="translate(110 250) scale(0.95)">
    ${p("M0 60 Q0 10 50 10 H330 Q380 10 400 50 L440 120 Q460 125 460 150 V250 H0 Z", "#ece0c4", 'stroke="#7a6040" stroke-width="4"')}
    ${p("M345 30 H385 L430 115 H345 Z", "#5c4a30")}
    ${c(100, 250, 46, "#3a2c1c")}${c(100, 250, 18, "#a8946c")}${c(370, 250, 46, "#3a2c1c")}${c(370, 250, 18, "#a8946c")}
    ${r(0, 170, 460, 8, "#7a6040")}
  </g>
  ${person(600, 520, 0.72, { skin: "#d6b48c", top: "#6d5636", legs: "#4a3a26", hair: "#4a3420", arms: line("M-48 -310 Q-100 -270 -120 -230", "#6d5636", 24) + line("M48 -310 Q70 -240 60 -180", "#6d5636", 24) })}
  ${r(30, 30, 740, 580, "url(#v)")}
  ${r(30, 30, 740, 580, "none", 'stroke="#efe6d2" stroke-width="2"')}
`);

// 13. Team portraits
function portrait(o) {
  return svg(600, 600, `
    ${r(0, 0, 600, 600, o.bg)}
    ${o.back || ""}
    ${p("M90 600 Q100 420 300 410 Q500 420 510 600 Z", o.top)}
    ${p("M250 410 L300 470 L350 410 Z", o.collar || K.dark)}
    ${c(400, 500, 10, K.brass)}
    ${r(262, 340, 76, 80, o.skin)}
    <ellipse cx="300" cy="270" rx="100" ry="118" fill="${o.skin}"/>
    ${o.hair}
    ${c(262, 280, 8, K.ink)}${c(338, 280, 8, K.ink)}
    ${line("M245 250 Q262 242 280 250 M320 250 Q338 242 355 250", o.brow || "#3b2a1e", 6)}
    ${line("M272 335 Q300 352 328 335", "#7a3e2e", 6)}
    ${o.extra || ""}`);
}
files["team-mark.svg"] = portrait({
  bg: K.pale, top: K.green, skin: K.skin2, brow: "#7d7a74",
  hair: p("M200 250 Q195 150 300 145 Q405 150 400 250 Q385 190 300 188 Q215 190 200 250 Z", "#a8a49c"),
  extra: p("M210 300 Q220 390 300 392 Q380 390 390 300 Q380 360 300 364 Q220 360 210 300 Z", "#9a968e", 'opacity=".55"'),
});
files["team-danny.svg"] = portrait({
  bg: "#e9e1cf", top: K.green, skin: K.skin1, brow: "#2a1d14",
  hair: p("M198 255 Q190 140 300 138 Q410 140 402 255 Q395 175 300 172 Q205 175 198 255 Z", "#2a1d14"),
  extra: p("M205 290 Q210 400 300 400 Q390 400 395 290 Q385 345 340 350 Q300 340 260 350 Q215 345 205 290 Z", "#2a1d14"),
});
files["team-tom.svg"] = portrait({
  bg: "#dfe6e0", top: K.mid, skin: K.skin1, brow: "#5a3b22",
  hair: p("M196 260 Q180 120 300 118 Q430 122 404 262 Q400 190 360 170 Q320 200 250 178 Q205 200 196 260 Z", "#6b4527"),
});
files["team-jess.svg"] = portrait({
  bg: "#efe3d6", top: "#4b5f8a", collar: "#33456b", skin: K.skin3, brow: "#2a1a12",
  back: p("M175 260 Q170 130 300 128 Q430 130 425 260 L440 480 Q300 500 160 480 Z", "#3a2418"),
  hair: p("M196 270 Q190 140 300 136 Q410 140 404 270 Q380 180 300 178 Q220 180 196 270 Z", "#3a2418"),
  extra: line("M196 260 Q190 180 300 166 Q410 180 404 260", "#2b2f2d", 10) + r(184, 250, 30, 54, "#2b2f2d", 'rx="10"') + line("M200 300 Q215 360 262 366", "#2b2f2d", 6) + c(262, 366, 8, "#2b2f2d"),
});


// 14. Stopcock under the kitchen sink
files["stopcock-sink.svg"] = svg(800, 600, `
  ${r(0, 0, 800, 600, "#3a332b")}
  ${r(0, 0, 800, 70, "#8a6a48")}${r(0, 60, 800, 14, "#6e5236")}
  ${r(60, 110, 680, 450, "#efe6d4")}
  ${line("M330 74 V180 Q330 210 360 210 H420", "#b9bcb8", 18)}${line("M470 74 V160", "#b9bcb8", 18)}
  ${line("M250 600 V330", K.copper, 16)}${line("M250 330 V260 Q250 240 270 240 H600 V74", K.copper, 16)}
  ${r(222, 360, 56, 70, "#c9a14a", 'rx="8"')}${r(205, 340, 90, 20, "#b07a24", 'rx="10"')}${r(240, 315, 20, 30, "#c9a14a")}
  ${p("M120 600 V470 Q120 450 140 450 H180 Q200 450 200 470 V600 Z", "#3f7ca6")}${r(140, 425, 40, 28, "#2d5f80")}
  ${p("M520 600 V430 Q520 400 550 400 H580 Q610 400 610 430 V600 Z", "#e7d24a")}${r(545, 375, 40, 28, "#c4b032")}
  ${p("M640 600 V480 Q640 460 665 460 H690 Q715 460 715 480 V600 Z", "#c94f5a")}
  ${line("M320 380 L230 390", K.brass, 6, 'stroke-dasharray="2 12"')}
  ${c(250, 395, 95, "none", 'stroke="#f2d27a" stroke-width="6" stroke-dasharray="14 10"')}
`);

// 15. Stopcock in a Victorian cellar
files["stopcock-cellar.svg"] = svg(800, 600, `
  ${r(0, 0, 800, 600, "#6b6152")}
  ${Array.from({ length: 9 }, (_, row) => Array.from({ length: 6 }, (_, i) => r(i * 160 - (row % 2) * 80, row * 70, 156, 66, row % 2 ? "#8a7d68" : "#837560", 'stroke="#5a5144" stroke-width="3"')).join("")).join("")}
  ${r(0, 500, 800, 100, "#4a443b")}
  ${line("M0 300 H330", "#7d827f", 20)}
  ${r(330, 272, 70, 56, "#c9a14a", 'rx="8"')}${r(352, 230, 26, 46, "#c9a14a")}${r(320, 214, 90, 22, "#b07a24", 'rx="10"')}
  ${line("M400 300 H520 Q540 300 540 280 V0", "#8a8f8b", 20)}
  ${r(600, 120, 140, 200, "#3a2e22", `stroke="#2a2018" stroke-width="6"`)}${c(720, 220, 7, K.brass)}
  <text x="40" y="250" font-family="system-ui,sans-serif" font-size="22" font-weight="700" fill="#efe6d4">from the street</text>
  ${line("M40 265 H200", "#efe6d4", 3)}${p("M200 258 L214 265 L200 272 Z", "#efe6d4")}
  ${c(365, 290, 95, "none", 'stroke="#f2d27a" stroke-width="6" stroke-dasharray="14 10"')}
`);

// 16. Outside stop tap cover in the pavement
files["stop-tap-outside.svg"] = svg(800, 600, `
  ${r(0, 0, 800, 600, "#a9a394")}
  ${Array.from({ length: 6 }, (_, i) => r(0, i * 110 + 40, 800, 4, "#8f897a")).join("")}${Array.from({ length: 5 }, (_, i) => r(i * 180 + 60, 0, 4, 600, "#8f897a")).join("")}
  ${r(0, 0, 800, 90, "#3f6e4f")}${r(0, 90, 800, 30, "#8a7d68")}
  ${Array.from({ length: 8 }, (_, i) => r(i * 100 + 10, 30, 10, 70, "#efe6d4")).join("")}${r(0, 50, 800, 8, "#efe6d4")}
  ${r(320, 280, 150, 150, "#3a3f3c", 'rx="6"')}${r(332, 292, 126, 126, "#555b57", 'rx="4"')}
  ${Array.from({ length: 5 }, (_, i) => line(`M345 ${310 + i * 22} H445`, "#3a3f3c", 5)).join("")}
  <text x="395" y="406" text-anchor="middle" font-family="system-ui,sans-serif" font-size="20" font-weight="800" fill="#c9ccc8">W</text>
  ${c(395, 355, 120, "none", 'stroke="#f2d27a" stroke-width="6" stroke-dasharray="14 10"')}
  ${r(0, 540, 800, 60, "#5d625f")}${r(0, 532, 800, 10, "#c9c3b3")}
`);

for (const [name, s] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), s.replace(/\n\s+/g, "\n"));
console.log(`Drew ${Object.keys(files).length} illustrations into assets/img/`);
