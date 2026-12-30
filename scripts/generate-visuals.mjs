import fs from "fs";
import path from "path";

const outDir = path.join(process.cwd(), "public", "images");
fs.mkdirSync(outDir, { recursive: true });

function makeScene(file, w, h, cfg) {
  const { skyTop, skyMid, skyBot, sunX, sunY, sunColor, ridge1, ridge2, ridge3, fg, snow, accent, extra = "" } = cfg;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${skyTop}"/>
      <stop offset="55%" stop-color="${skyMid}"/>
      <stop offset="100%" stop-color="${skyBot}"/>
    </linearGradient>
    <radialGradient id="sun" cx="${sunX}" cy="${sunY}" r="48%">
      <stop offset="0%" stop-color="${sunColor}" stop-opacity="0.85"/>
      <stop offset="45%" stop-color="${sunColor}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${sunColor}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="snowG" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${snow}" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0.65"/>
    </linearGradient>
    <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="${fg}" stop-opacity="0.92"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  <rect width="${w}" height="${h}" fill="url(#sun)"/>
  <path d="M0,${h * 0.64} L${w * 0.14},${h * 0.44} L${w * 0.26},${h * 0.52} L${w * 0.43},${h * 0.22} L${w * 0.54},${h * 0.36} L${w * 0.67},${h * 0.26} L${w * 0.84},${h * 0.46} L${w},${h * 0.38} L${w},${h} L0,${h} Z" fill="${ridge1}"/>
  <path d="M${w * 0.43},${h * 0.22} L${w * 0.36},${h * 0.42} L${w * 0.43},${h * 0.37} L${w * 0.48},${h * 0.43} L${w * 0.54},${h * 0.36} Z" fill="url(#snowG)"/>
  <path d="M${w * 0.67},${h * 0.26} L${w * 0.61},${h * 0.42} L${w * 0.67},${h * 0.38} L${w * 0.73},${h * 0.44} L${w * 0.77},${h * 0.39} Z" fill="url(#snowG)" opacity="0.88"/>
  <path d="M0,${h * 0.72} L${w * 0.18},${h * 0.54} L${w * 0.35},${h * 0.65} L${w * 0.52},${h * 0.46} L${w * 0.71},${h * 0.62} L${w * 0.88},${h * 0.50} L${w},${h * 0.62} L${w},${h} L0,${h} Z" fill="${ridge2}"/>
  <path d="M${w * 0.52},${h * 0.46} L${w * 0.47},${h * 0.57} L${w * 0.52},${h * 0.54} L${w * 0.57},${h * 0.59} Z" fill="${snow}" opacity="0.65"/>
  <path d="M0,${h * 0.82} Q${w * 0.25},${h * 0.72} ${w * 0.5},${h * 0.80} T${w},${h * 0.76} L${w},${h} L0,${h} Z" fill="${ridge3}"/>
  <rect y="${h * 0.58}" width="${w}" height="${h * 0.42}" fill="url(#mist)"/>
  ${extra}
  <path d="M0,${h * 0.92} Q${w * 0.35},${h * 0.86} ${w * 0.7},${h * 0.93} T${w},${h * 0.89} L${w},${h} L0,${h} Z" fill="${fg}"/>
</svg>`;
  fs.writeFileSync(path.join(outDir, file), svg, "utf8");
}

makeScene("hero-ama-dablam.svg", 1600, 900, {
  skyTop: "#15293e", skyMid: "#395a77", skyBot: "#9bb0bf",
  sunX: "44%", sunY: "34%", sunColor: "#f7c759",
  ridge1: "#2a3e54", ridge2: "#1d2d3d", ridge3: "#131d26", fg: "#0b1316",
  snow: "#fff8e6", accent: "#efbf04",
  extra: `<path d="M0,620 Q360,570 740,635 T1600,600 L1600,740 L0,740 Z" fill="#c8d5df" opacity="0.14"/>
  <path d="M688,198 L610,390 L670,340 L725,410 L768,325 Z" fill="#fff6dd" opacity="0.88"/>`,
});

makeScene("ebc-trek.svg", 900, 600, {
  skyTop: "#1e3c5c", skyMid: "#4e799e", skyBot: "#d6a46c",
  sunX: "68%", sunY: "28%", sunColor: "#ffca62",
  ridge1: "#354e68", ridge2: "#223547", ridge3: "#192734", fg: "#121b24",
  snow: "#fff5e0", accent: "#f0b849",
  extra: `<ellipse cx="320" cy="465" rx="180" ry="22" fill="#3aa7b8" opacity="0.65"/>
  <g fill="#101820" opacity="0.88"><circle cx="440" cy="410" r="11"/><rect x="431" y="422" width="18" height="36" rx="6"/><circle cx="485" cy="406" r="11"/><rect x="476" y="418" width="18" height="38" rx="6"/><circle cx="528" cy="414" r="10"/><rect x="520" y="425" width="16" height="34" rx="5" fill="#c93b2b"/></g>`,
});

makeScene("abc-trek.svg", 900, 600, {
  skyTop: "#1a4a7a", skyMid: "#4d88bd", skyBot: "#c7ddf0",
  sunX: "30%", sunY: "24%", sunColor: "#ffffff",
  ridge1: "#496885", ridge2: "#2d4459", ridge3: "#213242", fg: "#17232e",
  snow: "#ffffff", accent: "#cfe4f7",
  extra: `<g opacity="0.9"><line x1="120" y1="420" x2="780" y2="390" stroke="#e5e7eb" stroke-width="2"/><rect x="220" y="410" width="22" height="15" fill="#2563eb"/><rect x="255" y="408" width="22" height="15" fill="#ffffff"/><rect x="290" y="406" width="22" height="15" fill="#dc2626"/><rect x="325" y="404" width="22" height="15" fill="#16a34a"/><rect x="360" y="402" width="22" height="15" fill="#efbf04"/></g>`,
});

makeScene("manaslu-trek.svg", 900, 600, {
  skyTop: "#183f6b", skyMid: "#4b7eb0", skyBot: "#c8dceb",
  sunX: "50%", sunY: "26%", sunColor: "#fff4d4",
  ridge1: "#425d78", ridge2: "#3c4a47", ridge3: "#2f3a2e", fg: "#1e261d",
  snow: "#ffffff", accent: "#dbe9f5",
  extra: `<g><rect x="390" y="430" width="120" height="70" rx="3" fill="#d6c9b2"/><polygon points="380,430 450,395 520,430" fill="#9f3a2c"/><rect x="436" y="376" width="28" height="22" fill="#efbf04"/></g>`,
});

makeScene("nepal-stupa.svg", 900, 600, {
  skyTop: "#1b4776", skyMid: "#4d82b5", skyBot: "#b6d1e8",
  sunX: "72%", sunY: "25%", sunColor: "#ffe9a6",
  ridge1: "#4c6882", ridge2: "#33495e", ridge3: "#243545", fg: "#18222c",
  snow: "#ffffff", accent: "#d8e7f5",
  extra: `<g transform="translate(530,275)"><ellipse cx="95" cy="210" rx="115" ry="78" fill="#f4f2ec"/><rect x="58" y="105" width="74" height="42" fill="#f7f5ef" stroke="#d9d5c8"/><circle cx="78" cy="125" r="5" fill="#1d4ed8"/><circle cx="112" cy="125" r="5" fill="#1d4ed8"/><polygon points="62,105 95,22 128,105" fill="#efbf04"/><circle cx="95" cy="18" r="7" fill="#efbf04"/></g>`,
});

makeScene("bhutan-tigers-nest.svg", 900, 600, {
  skyTop: "#244763", skyMid: "#5a839e", skyBot: "#d3e1e8",
  sunX: "24%", sunY: "25%", sunColor: "#ffe29c",
  ridge1: "#4c5963", ridge2: "#33473e", ridge3: "#1f362c", fg: "#14261f",
  snow: "#eef4f8", accent: "#d1dce3",
  extra: `<g transform="translate(470,220)"><path d="M0,180 L45,40 L180,60 L220,250 L0,250 Z" fill="#5b544c"/><rect x="55" y="85" width="95" height="58" fill="#f6f3eb"/><polygon points="48,85 102,58 158,85" fill="#b9382c"/><rect x="90" y="45" width="24" height="16" fill="#efbf04"/></g>`,
});

makeScene("tibet-potala.svg", 900, 600, {
  skyTop: "#163d6e", skyMid: "#3a72b0", skyBot: "#b6d2eb",
  sunX: "76%", sunY: "22%", sunColor: "#fff0c2",
  ridge1: "#6e655c", ridge2: "#554d45", ridge3: "#3c3631", fg: "#26221e",
  snow: "#ffffff", accent: "#e5ecf2",
  extra: `<g transform="translate(240,245)"><polygon points="40,210 110,120 350,120 420,210" fill="#ebe7de"/><rect x="145" y="72" width="170" height="62" fill="#9b2c2c"/><rect x="185" y="52" width="90" height="22" fill="#efbf04"/></g>`,
});

makeScene("everest-heli.svg", 900, 600, {
  skyTop: "#12385e", skyMid: "#3a75a8", skyBot: "#c4def2",
  sunX: "25%", sunY: "20%", sunColor: "#fff5d1",
  ridge1: "#3b5975", ridge2: "#233b52", ridge3: "#192a3b", fg: "#111d29",
  snow: "#ffffff", accent: "#cbe3f7",
  extra: `<g transform="translate(520,165)"><line x1="-60" y1="0" x2="75" y2="0" stroke="#f5f3ec" stroke-width="3"/><ellipse cx="10" cy="22" rx="36" ry="16" fill="#efbf04"/><ellipse cx="22" cy="20" rx="14" ry="9" fill="#0d1b2a"/><line x1="-25" y1="22" x2="-78" y2="18" stroke="#efbf04" stroke-width="5"/><line x1="-10" y1="42" x2="38" y2="42" stroke="#f5f3ec" stroke-width="2.5"/></g>`,
});

makeScene("luxury-lodge.svg", 900, 600, {
  skyTop: "#152338", skyMid: "#2e4766", skyBot: "#7c7672",
  sunX: "55%", sunY: "42%", sunColor: "#f5b841",
  ridge1: "#314257", ridge2: "#222d3b", ridge3: "#1a2029", fg: "#12151a",
  snow: "#f8e9d2", accent: "#efbf04",
  extra: `<g transform="translate(220,335)"><rect x="0" y="45" width="460" height="120" rx="6" fill="#2a241e"/><polygon points="-20,45 230,-10 480,45" fill="#3e342a"/><rect x="35" y="72" width="105" height="58" rx="3" fill="#ffcf5c" opacity="0.88"/><rect x="175" y="72" width="115" height="58" rx="3" fill="#ffcf5c" opacity="0.92"/><rect x="325" y="72" width="100" height="58" rx="3" fill="#ffcf5c" opacity="0.85"/></g>`,
});

makeScene("peak-climbing.svg", 900, 600, {
  skyTop: "#0d294a", skyMid: "#265c91", skyBot: "#a7cde8",
  sunX: "62%", sunY: "20%", sunColor: "#ffffff",
  ridge1: "#4f7191", ridge2: "#314c66", ridge3: "#203547", fg: "#14222e",
  snow: "#ffffff", accent: "#d6ecff",
  extra: `<path d="M160,520 Q360,360 540,260" fill="none" stroke="#efbf04" stroke-width="2.5" stroke-dasharray="6 6"/>`,
});

makeScene("solo-female-trekker.svg", 900, 675, {
  skyTop: "#16457a", skyMid: "#4885c4", skyBot: "#cce2f5",
  sunX: "75%", sunY: "24%", sunColor: "#fff6da",
  ridge1: "#4a6b8a", ridge2: "#2d465e", ridge3: "#223342", fg: "#18212b",
  snow: "#ffffff", accent: "#dbeeff",
  extra: `<g transform="translate(330,360)"><circle cx="28" cy="18" r="14" fill="#141820"/><path d="M10,36 Q28,30 46,36 L52,115 L6,115 Z" fill="#1b2430"/><rect x="8" y="45" width="10" height="36" rx="4" fill="#efbf04"/></g>`,
});

makeScene("langtang-ridge.svg", 900, 600, {
  skyTop: "#1e4b7a", skyMid: "#558ec4", skyBot: "#cfe0eb",
  sunX: "48%", sunY: "28%", sunColor: "#fff4d6",
  ridge1: "#4a6985", ridge2: "#385247", ridge3: "#2a3d33", fg: "#1a261f",
  snow: "#ffffff", accent: "#dceaf5",
  extra: `<path d="M450,600 Q440,480 465,390" fill="none" stroke="#d6c5a3" stroke-width="10" stroke-linecap="round" opacity="0.7"/>`,
});

makeScene("community-sambhav.svg", 900, 600, {
  skyTop: "#264f78", skyMid: "#5b8ab8", skyBot: "#dce8f2",
  sunX: "30%", sunY: "25%", sunColor: "#ffdf85",
  ridge1: "#536f87", ridge2: "#466147", ridge3: "#354c37", fg: "#233324",
  snow: "#ffffff", accent: "#f3d27a",
  extra: `<g transform="translate(280,350)"><rect x="0" y="40" width="340" height="95" rx="4" fill="#f3efe6"/><polygon points="-15,40 170,-5 355,40" fill="#2b6cb0"/><rect x="35" y="68" width="45" height="40" fill="#efbf04"/><rect x="145" y="68" width="50" height="67" fill="#7c4d2b"/><rect x="255" y="68" width="45" height="40" fill="#efbf04"/></g>`,
});

const routeMapSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
  <rect width="960" height="540" fill="#f4f1e8"/>
  <g stroke="#ded9ca" stroke-width="1">
    <path d="M0,90 H960 M0,180 H960 M0,270 H960 M0,360 H960 M0,450 H960 M160,0 V540 M320,0 V540 M480,0 V540 M640,0 V540 M800,0 V540"/>
  </g>
  <path d="M60,440 Q210,370 300,340 T490,260 T690,175 T850,115" fill="none" stroke="#d9d5c8" stroke-width="26" stroke-linecap="round"/>
  <path d="M95,435 L195,380 L280,350 L365,305 L465,280 L570,225 L675,180 L775,140 L840,110" fill="none" stroke="#1d4ed8" stroke-width="4.5" stroke-dasharray="9 6" stroke-linecap="round"/>
  <g font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="600" fill="#16130a">
    <circle cx="95" cy="435" r="8" fill="#efbf04" stroke="#141000" stroke-width="2"/><text x="65" y="468">Kathmandu (1,400m)</text>
    <circle cx="195" cy="380" r="7" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="172" y="412">Lukla (2,860m)</text>
    <circle cx="280" cy="350" r="7" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="245" y="334">Phakding (2,610m)</text>
    <circle cx="365" cy="305" r="8" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="325" y="286">Namche (3,440m)</text>
    <circle cx="465" cy="280" r="7" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="432" y="310">Tengboche (3,860m)</text>
    <circle cx="570" cy="225" r="7" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="532" y="208">Dingboche (4,410m)</text>
    <circle cx="675" cy="180" r="7" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="642" y="212">Lobuche (4,910m)</text>
    <circle cx="775" cy="140" r="8" fill="#0a7253" stroke="#fff" stroke-width="2"/><text x="720" y="122">EBC (5,364m)</text>
    <circle cx="840" cy="110" r="9" fill="#efbf04" stroke="#141000" stroke-width="2"/><text x="755" y="88">Kala Patthar (5,555m)</text>
  </g>
  <rect x="24" y="24" width="320" height="64" rx="10" fill="#ffffff" stroke="#d9d5c8"/>
  <text x="42" y="50" font-family="Inter, system-ui, sans-serif" font-size="15" font-weight="700" fill="#16130a">Everest Base Camp Trail Schematic</text>
  <text x="42" y="72" font-family="Inter, system-ui, sans-serif" font-size="12" fill="#6b675a">Sagarmatha National Park · Visual Route Placeholder</text>
</svg>`;
fs.writeFileSync(path.join(outDir, "ebc-route-map.svg"), routeMapSvg, "utf8");
console.log("Generated", fs.readdirSync(outDir).length, "local SVG visuals.");
