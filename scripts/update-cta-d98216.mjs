import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("src");

function walk(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, list);
    else if (/\.(tsx?|css|svg)$/.test(entry.name)) list.push(full);
  }
  return list;
}

const files = walk(ROOT);
let updated = 0;

for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  let after = before
    .replaceAll("#d17804", "#D98216")
    .replaceAll("#D17804", "#D98216")
    .replaceAll("rgba(209, 120, 4,", "rgba(217, 130, 22,")
    .replaceAll("rgba(209,120,4,", "rgba(217,130,22,")
    .replaceAll("#e68a0e", "#e89226");

  if (after !== before) {
    fs.writeFileSync(file, after, "utf8");
    updated++;
    console.log("Updated:", path.relative(process.cwd(), file));
  }
}

console.log(`Done. Updated ${updated} files to #D98216 CTA/amber accent.`);
