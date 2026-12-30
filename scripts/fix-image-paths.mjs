import fs from "fs";
import path from "path";

const root = process.cwd();

function fixFile(relPath, replacerFn) {
  const full = path.join(root, relPath);
  const before = fs.readFileSync(full, "utf8");
  const after = replacerFn(before);
  fs.writeFileSync(full, after, "utf8");
  const remaining = (after.match(/\/images\/\.jpg/g) || []).length;
  console.log(`${relPath}: remaining broken="/images/.jpg" => ${remaining}`);
}

// 1. src/data/trips.ts — map each trip line cleanly by slug/title keywords
fixFile("src/data/trips.ts", (text) => {
  return text
    .split("\n")
    .map((line) => {
      if (!line.includes("/images/.jpg")) return line;
      const lower = line.toLowerCase();
      let img = "/images/ebc-trek.jpg";
      if (lower.includes("bhutan-vistas")) img = "/images/punakha-dzong.jpg";
      else if (lower.includes("paro-tshechu") || lower.includes("tsechu") || lower.includes("tshechu") || lower.includes("yakchoe") || lower.includes("choepa") || lower.includes("tangbi")) img = "/images/bhutan-festival.jpg";
      else if (lower.includes("druk-path")) img = "/images/langtang-ridge.jpg";
      else if (lower.includes("bhutan")) img = "/images/bhutan-tigers-nest.jpg";
      else if (lower.includes("kailash")) img = "/images/kailash-tibet.jpg";
      else if (lower.includes("tibet") || lower.includes("lhasa")) img = "/images/tibet-potala.jpg";
      else if (lower.includes("heli") || lower.includes("flight")) img = "/images/everest-heli.jpg";
      else if (lower.includes("luxury") || lower.includes("vip") || lower.includes("deluxe")) img = "/images/luxury-lodge.jpg";
      else if (lower.includes("peak") || lower.includes("lobuche") || lower.includes("ama-dablam") || lower.includes("passes") || lower.includes("dhaulagiri") || lower.includes("kanchenjunga")) img = "/images/peak-climbing.jpg";
      else if (lower.includes("biking")) img = "/images/mountain-biking.jpg";
      else if (lower.includes("annapurna") || lower.includes("poon-hill") || lower.includes("khopra") || lower.includes("paragliding")) img = "/images/abc-trek.jpg";
      else if (lower.includes("manaslu") || lower.includes("tsum") || lower.includes("mustang") || lower.includes("dolpo") || lower.includes("nar-phu")) img = "/images/manaslu-trek.jpg";
      else if (lower.includes("langtang") || lower.includes("mardi") || lower.includes("shivapuri") || lower.includes("jamacho") || lower.includes("rafting")) img = "/images/langtang-ridge.jpg";
      else if (lower.includes("kathmandu") || lower.includes("heritage") || lower.includes("nepal-vista") || lower.includes("glimpse") || lower.includes("experience-nepal")) img = "/images/kathmandu-heritage.jpg";
      else if (lower.includes("volunteer") || lower.includes("safari")) img = "/images/community-sambhav.jpg";
      else if (lower.includes("multi country")) img = "/images/hero-ama-dablam.jpg";
      return line.replaceAll("/images/.jpg", img);
    })
    .join("\n")
    // Fix EBC gallery array nicely with 5 distinct images
    .replace(
      `      ? [\n          "/images/ebc-trek.jpg",\n          "/images/ebc-trek.jpg",\n          "/images/ebc-trek.jpg",\n          "/images/ebc-trek.jpg",\n          "/images/ebc-trek.jpg",\n        ]`,
      `      ? [\n          "/images/ebc-trek.jpg",\n          "/images/hero-ama-dablam.jpg",\n          "/images/peak-climbing.jpg",\n          "/images/everest-heli.jpg",\n          "/images/solo-female-trekker.jpg",\n        ]`
    )
    .replace(
      `: [img, "/images/ebc-trek.jpg", "/images/ebc-trek.jpg", "/images/ebc-trek.jpg", "/images/ebc-trek.jpg"]`,
      `: [img, "/images/hero-ama-dablam.jpg", "/images/nepal-stupa.jpg", "/images/langtang-ridge.jpg", "/images/abc-trek.jpg"]`
    );
});

// 2. src/data/destinations.ts
fixFile("src/data/destinations.ts", (text) => {
  const destImages = [
    "/images/nepal-stupa.jpg", // nepal
    "/images/bhutan-festival.jpg", // bhutan
    "/images/tibet-potala.jpg", // tibet
    "/images/hero-ama-dablam.jpg", // multi-country
    // activities (21)
    "/images/ebc-trek.jpg", // trekking-in-nepal
    "/images/peak-climbing.jpg", // climbing
    "/images/kathmandu-heritage.jpg", // cultural nepal
    "/images/mountain-biking.jpg", // biking nepal
    "/images/luxury-lodge.jpg", // luxury treks
    "/images/luxury-lodge.jpg", // luxury tours
    "/images/everest-heli.jpg", // day trips
    "/images/community-sambhav.jpg", // voluntourism
    "/images/abc-trek.jpg", // extend trip
    "/images/everest-heli.jpg", // other activities
    "/images/langtang-ridge.jpg", // trekking bhutan
    "/images/punakha-dzong.jpg", // cultural bhutan
    "/images/bhutan-festival.jpg", // festival bhutan
    "/images/mountain-biking.jpg", // cycling bhutan
    "/images/bhutan-tigers-nest.jpg", // motorcycling bhutan
    "/images/peak-climbing.jpg", // trekking tibet
    "/images/tibet-potala.jpg", // cultural tibet
    "/images/kailash-tibet.jpg", // cycling tibet
    "/images/tibet-potala.jpg", // nepal-and-tibet
    "/images/bhutan-tigers-nest.jpg", // nepal-and-bhutan
    "/images/hero-ama-dablam.jpg", // nepal-tibet-and-bhutan
    // regions (9)
    "/images/ebc-trek.jpg", // everest
    "/images/abc-trek.jpg", // annapurna
    "/images/langtang-ridge.jpg", // langtang
    "/images/manaslu-trek.jpg", // manaslu
    "/images/manaslu-trek.jpg", // mustang
    "/images/peak-climbing.jpg", // dhaulagiri
    "/images/manaslu-trek.jpg", // dolpo
    "/images/peak-climbing.jpg", // kanchenjunga
    "/images/kathmandu-heritage.jpg", // kathmandu-valley
  ];
  let i = 0;
  return text.replace(/\/images\/\.jpg/g, () => destImages[i++] || "/images/ebc-trek.jpg");
});

// 3. src/data/site.ts (VIDEO_REVIEWS + EBC_POPULAR_OPTIONS)
fixFile("src/data/site.ts", (text) => {
  const siteImgs = [
    "/images/abc-trek.jpg",
    "/images/abc-trek.jpg",
    "/images/langtang-ridge.jpg",
    "/images/ebc-trek.jpg",
    "/images/abc-trek.jpg",
    "/images/manaslu-trek.jpg",
    "/images/solo-female-trekker.jpg",
    "/images/langtang-ridge.jpg",
    "/images/ebc-trek.jpg",
    "/images/solo-female-trekker.jpg",
    "/images/everest-heli.jpg",
    "/images/ebc-trek.jpg",
    "/images/peak-climbing.jpg",
    "/images/manaslu-trek.jpg",
    "/images/solo-female-trekker.jpg",
    "/images/ebc-trek.jpg",
    // EBC_POPULAR_OPTIONS (3)
    "/images/ebc-trek.jpg",
    "/images/everest-heli.jpg",
    "/images/luxury-lodge.jpg",
  ];
  let i = 0;
  return text.replace(/\/images\/\.jpg/g, () => siteImgs[i++] || "/images/ebc-trek.jpg");
});

// 4. src/data/blog.ts
fixFile("src/data/blog.ts", (text) => {
  const blogImgs = [
    "/images/solo-female-trekker.jpg",
    "/images/langtang-ridge.jpg",
    "/images/nepal-stupa.jpg",
    "/images/ebc-trek.jpg",
    "/images/hero-ama-dablam.jpg",
    "/images/kathmandu-heritage.jpg",
    "/images/luxury-lodge.jpg",
    "/images/abc-trek.jpg",
    "/images/ebc-trek.jpg",
    "/images/everest-heli.jpg",
    "/images/manaslu-trek.jpg",
    "/images/abc-trek.jpg",
    "/images/manaslu-trek.jpg",
    "/images/manaslu-trek.jpg",
    "/images/manaslu-trek.jpg",
  ];
  let i = 0;
  return text.replace(/\/images\/\.jpg/g, () => blogImgs[i++] || "/images/ebc-trek.jpg");
});

// 5. src/components/home/HomeSections.tsx (4 Community photos)
fixFile("src/components/home/HomeSections.tsx", (text) => {
  const cmnImgs = [
    "/images/community-sambhav.jpg",
    "/images/nepal-stupa.jpg",
    "/images/manaslu-trek.jpg",
    "/images/abc-trek.jpg",
  ];
  let i = 0;
  return text.replace(/\/images\/\.jpg/g, () => cmnImgs[i++] || "/images/community-sambhav.jpg");
});

// 6. src/app/about-us/page.tsx & src/app/team/page.tsx
fixFile("src/app/about-us/page.tsx", (t) => t.replace(/\/images\/\.jpg/g, "/images/ebc-trek.jpg"));
fixFile("src/app/team/page.tsx", (t) => t.replace(/\/images\/\.jpg/g, "/images/abc-trek.jpg"));
