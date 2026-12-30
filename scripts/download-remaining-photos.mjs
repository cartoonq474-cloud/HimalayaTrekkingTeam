import fs from "fs";
import path from "path";

const outDir = path.join(process.cwd(), "public", "images");
const UA = "AceHimalayaCloneBuilder/1.0 (https://localhost:3000; educational-reconstruction)";

const REMAINING = [
  { file: "nepal-stupa.jpg", query: "Boudhanath Stupa Kathmandu", width: 1000 },
  { file: "everest-heli.jpg", query: "Mount Everest Khumbu Glacier Nepal", width: 1000 },
  { file: "luxury-lodge.jpg", query: "Namche Bazaar Khumbu Nepal", width: 1000 },
  { file: "peak-climbing.jpg", query: "Island Peak Imja Tse Nepal", width: 1000 },
  { file: "solo-female-trekker.jpg", query: "Trekking Annapurna Himalaya Nepal", width: 1000 },
  { file: "langtang-ridge.jpg", query: "Langtang Valley Kyanjin Nepal", width: 1000 },
  { file: "community-sambhav.jpg", query: "Gorkha Nepal village Himalaya", width: 1000 },
  { file: "bhutan-festival.jpg", query: "Paro Tshechu Bhutan dance", width: 1000 },
  { file: "kailash-tibet.jpg", query: "Mount Kailash north face Tibet", width: 1000 },
  { file: "kathmandu-heritage.jpg", query: "Bhaktapur Durbar Square", width: 1000 },
  { file: "mountain-biking.jpg", query: "Annapurna mountain bike Nepal", width: 1000 },
];

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const attrPath = path.join(outDir, "ATTRIBUTION.md");
let attrContent = fs.existsSync(attrPath) ? fs.readFileSync(attrPath, "utf8") : "# Local Himalayan Image Attributions\n\n";

for (const t of REMAINING) {
  try {
    const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(t.query)}&srnamespace=6&srlimit=8&format=json`;
    const data = await fetchJson(searchUrl);
    const hit = (data?.query?.search ?? []).find((s) => /\.(jpe?g|png)$/i.test(s.title) && !/map|logo|icon|flag/i.test(s.title));
    if (!hit) {
      console.log("NO HIT:", t.file);
      continue;
    }
    const infoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(hit.title)}&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=${t.width}&format=json`;
    const info = await fetchJson(infoUrl);
    const ii = Object.values(info?.query?.pages ?? {})[0]?.imageinfo?.[0];
    if (!ii) continue;
    const dlUrl = ii.thumburl || ii.url;
    const imgRes = await fetch(dlUrl, { headers: { "User-Agent": UA } });
    if (!imgRes.ok) {
      console.log("HTTP ERR:", t.file, imgRes.status);
      continue;
    }
    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 15000) continue;
    fs.writeFileSync(path.join(outDir, t.file), buf);
    const license = ii.extmetadata?.LicenseShortName?.value || "Wikimedia Commons";
    const artist = (ii.extmetadata?.Artist?.value || "Wikimedia Contributor").replace(/<[^>]+>/g, "").trim();
    attrContent += `- **${t.file}**: [${hit.title}](${ii.descriptionurl}) — ${artist} (${license})\n`;
    console.log(`SAVED: ${t.file} (${Math.round(buf.length / 1024)} KB) <- ${hit.title}`);
  } catch (e) {
    console.log("ERR:", t.file, e.message);
  }
}

fs.writeFileSync(attrPath, attrContent, "utf8");
console.log("All JPGs:", fs.readdirSync(outDir).filter((f) => f.endsWith(".jpg")).join(", "));
