import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("src");

function walk(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, list);
    else if (/\.(tsx?|css)$/.test(entry.name)) list.push(full);
  }
  return list;
}

const files = walk(ROOT);
let updated = 0;

for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  let after = before
    .replaceAll("bg-[#0260a5]", "bg-[#0B3150]")
    .replaceAll("rgba(2,96,165,0.98)", "rgba(11,49,80,0.98)")
    .replaceAll("--brand-bg: #0260a5;", "--brand-bg: #0B3150;")
    .replaceAll("--bg: #0260a5;", "--bg: #0B3150;")
    .replaceAll("--page: #0260a5;", "--page: #0B3150;")
    .replaceAll("--surface: #0260a5;", "--surface: #0B3150;")
    .replaceAll("background-color: #0260a5;", "background-color: #0B3150;")
    .replaceAll("#0260a5 BG", "#0B3150 BG");

  if (after !== before) {
    fs.writeFileSync(file, after, "utf8");
    updated++;
    console.log("Updated:", path.relative(process.cwd(), file));
  }
}

console.log(`Done. Updated ${updated} files to #0B3150 background.`);
