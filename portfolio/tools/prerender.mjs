// Writes the English page into index.html as static markup, so the site works
// without JavaScript and search engines see English.
// Run after editing assets/content.js:  node tools/prerender.mjs
// (Optional. The live site renders from content.js either way.)
import fs from "node:fs";
import path from "node:path";
import { load, ROOT } from "./load.mjs";

const { CONTENT, Site } = load();
const file = path.join(ROOT, "index.html");
const html = fs.readFileSync(file, "utf8");
const start = html.indexOf("<!-- render:start");
const startEnd = html.indexOf("-->", start) + 3;
const end = html.indexOf("<!-- render:end -->");
if (start < 0 || end < 0) throw new Error("render markers not found in index.html");

const out = html.slice(0, startEnd) + "\n" + Site.renderMain(CONTENT.en) + "\n" + html.slice(end)
  .replace(/(<span data-updated>)[^<]*(<\/span>)/, `$1${Site.monthYear(CONTENT.en, CONTENT.en.meta.updated)}$2`);
fs.writeFileSync(file, out);
console.log("✓ index.html updated with the English content.");
