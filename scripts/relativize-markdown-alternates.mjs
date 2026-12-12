import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Next resolves alternates against metadataBase, which makes the markdown
// mirror absolute. Root-relative hrefs stay on the host that served the page.
const pattern =
  /(<link rel="alternate" type="text\/markdown" href=")https:\/\/micap\.pro(\/[^"]+\.md)/g;

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (name.endsWith(".html")) files.push(path);
  }
  return files;
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "out");
let updated = 0;
for (const file of walk(root)) {
  const html = readFileSync(file, "utf8");
  const next = html.replace(pattern, "$1$2");
  if (next !== html) {
    writeFileSync(file, next);
    updated += 1;
  }
}

if (updated === 0) {
  console.error("No markdown alternate links were rewritten.");
  process.exit(1);
}

console.log(`Rewrote markdown alternate hrefs in ${updated} HTML files.`);
