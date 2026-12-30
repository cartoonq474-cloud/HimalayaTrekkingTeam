import fs from "fs";
import path from "path";

const outDir = path.join(process.cwd(), "public", "images");
fs.mkdirSync(outDir, { recursive: true });

// Freely licensed Wikimedia Commons Himalayan photographs (fetched via official MediaWiki API)
const TARGETS = [
  { file: "hero-ama-dablam.jpg", query: "Himalayas, Ama Dablam, Nepal.jpg", width: 1600 },
  { file: "ebc-trek.jpg", query: "Everest Base Camp from Kala Patther.jpg", width: 1000 },
  { file: "abc-trek.jpg", query: "Annapurna Base Camp Sunrise.jpg", width: 1000 },
  { file: "manaslu-trek.jpg", query: "Nyingmapa monastery, manaslu region.JPG", width: 1000 },
  { file: "nepal-stupa.jpg", query: "Boudhanath Stupa Kathmandu Nepal", width: 1000, isSearch: true },
  { file: "bhutan-tigers-nest.jpg", query: "Paro Taktsang, Bhutan (edited).jpg", width: 1000 },
  { file: "tibet-potala.jpg", query: "Potala Palace in Lhasa, Tibet.jpg", width: 1000 },
  { file: "everest-heli.jpg", query: "Mount Everest Kala Patthar helicopter OR Khumbu", width: 1000, isSearch: true },
  { file: "luxury-lodge.jpg", query: "Namche Bazaar Nepal Himalaya", width: 1000, isSearch: true },
  { file: "peak-climbing.jpg", query: "Island Peak Nepal climbers", width: 1000, isSearch: true },
  { file: "solo-female-trekker.jpg", query: "Trekking Nepal Himalaya mountain trail", width: 1000, isSearch: true },
  { file: "langtang-ridge.jpg", query: "Langtang Valley Nepal Himalaya", width: 1000, isSearch: true },
  { file: "community-sambhav.jpg", query: "Gorkha Nepal village school mountain", width: 1000, isSearch: true },
  { file: "bhutan-festival.jpg", query: "Paro Tsechu Bhutan festival mask dance", width: 1000, isSearch: true },
  { file: "kailash-tibet.jpg", query: "Mount Kailash Tibet", width: 1000, isSearch: true },
  { file: "kathmandu-heritage.jpg", query: "Bhaktapur Durbar Square Nepal", width: 1000, isSearch: true },
];

const UA = "AceHimalayaCloneBuilder/1.0 (https://localhost:3000; educational-reconstruction)";

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function resolveFileUrl(target) {
  let title = target.isSearch ? null : `File:${target.query}`;
  if (target.isSearch) {
    const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(target.query + " filetype:bitmap")}&srnamespace=6&srlimit=5&format=json`;
    const data = await fetchJson(searchUrl);
    const hit = (data?.query?.search ?? []).find((s) => /\.(jpe?g|png|webp)$/i.test(s.title));
    if (!hit) return null;
    title = hit.title;
  }

  const infoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=${target.width}&format=json`;
  const info = await fetchJson(infoUrl);
  const pages = Object.values(info?.query?.pages ?? {});
  const ii = pages[0]?.imageinfo?.[0];
  if (!ii) return null;
  return {
    title,
    downloadUrl: ii.thumburl || ii.url,
    descriptionUrl: ii.descriptionurl,
    license: ii.extmetadata?.LicenseShortName?.value || "Wikimedia Commons",
    artist: (ii.extmetadata?.Artist?.value || "Wikimedia Contributor").replace(/<[^>]+>/g, "").trim(),
  };
}

const attributions = ["# Local Himalayan Image Attributions (Wikimedia Commons)\n"];

for (const target of TARGETS) {
  try {
    const meta = await resolveFileUrl(target);
    if (!meta || !meta.downloadUrl) {
      console.log(`SKIP (not found): ${target.file}`);
      continue;
    }
    const imgRes = await fetch(meta.downloadUrl, { headers: { "User-Agent": UA } });
    if (!imgRes.ok) {
      console.log(`SKIP (HTTP ${imgRes.status}): ${target.file}`);
      continue;
    }
    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 15000) {
      console.log(`SKIP (too small ${buf.length}B): ${target.file}`);
      continue;
    }
    fs.writeFileSync(path.join(outDir, target.file), buf);
    console.log(`SAVED: ${target.file} (${Math.round(buf.length / 1024)} KB) <- ${meta.title}`);
    attributions.push(
      `- **${target.file}**: [${meta.title}](${meta.descriptionUrl}) — ${meta.artist} (${meta.license})`
    );
  } catch (err) {
    console.log(`ERR ${target.file}:`, err.message);
  }
}

fs.writeFileSync(path.join(outDir, "ATTRIBUTION.md"), attributions.join("\n") + "\n", "utf8");
console.log("Done.");
