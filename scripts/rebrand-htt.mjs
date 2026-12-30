import fs from "fs";
import path from "path";

const root = process.cwd();

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, results);
    else if (/\.(ts|tsx)$/.test(entry.name)) results.push(full);
  }
  return results;
}

const files = walk(path.join(root, "src"));
let updatedCount = 0;

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  const orig = content;

  content = content
    .replaceAll("info@acethehimalaya.com", "info@himalayatrekkingteam.com")
    .replaceAll("https://www.acethehimalaya.com", "https://www.himalayatrekkingteam.com")
    .replaceAll("acethehimalaya.com", "himalayatrekkingteam.com")
    .replaceAll("Ace the Himalaya", "Himalaya Trekking Team")
    .replaceAll("Ace the Himalayas", "Himalaya Trekking Team")
    .replaceAll("Ace Himalayas", "Himalaya Trekking Team")
    .replaceAll("ACE the Himalayas", "Himalaya Trekking Team")
    .replaceAll("Why Ace?", "Why Choose Us?")
    .replaceAll("WHY ACE?", "WHY CHOOSE US?")
    .replaceAll("19 Reasons to Choose Ace", "19 Reasons to Trek With Us")
    .replaceAll("Partner with ACE", "Partner with Us")
    .replaceAll("with Ace!", "with Himalaya Trekking Team!")
    .replaceAll("with Ace?", "with Himalaya Trekking Team?")
    .replaceAll("with Ace thanks", "with Himalaya Trekking Team thanks")
    .replaceAll("find Ace?", "find Himalaya Trekking Team?")
    .replaceAll("Choose Ace", "Choose Himalaya Trekking Team")
    .replaceAll("They ACED It!", "Traveler Stories")
    .replaceAll("THEY ACED IT!", "TRAVELER STORIES")
    .replaceAll("Ace team", "Himalaya Trekking Team")
    .replaceAll("Ace guides", "our local guides")
    .replaceAll("Ace trekking guide", "Himalaya Trekking Team trekking guide")
    .replaceAll("Ace staff", "our team")
    .replaceAll("Ace YouTube", "Himalaya Trekking Team YouTube")
    .replaceAll("ACE-", "HTT-");

  if (content !== orig) {
    fs.writeFileSync(file, content, "utf8");
    updatedCount++;
  }
}

console.log(`Rebranded ${updatedCount} files to Himalaya Trekking Team.`);
