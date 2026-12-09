// Checks that content.en and content.cs have exactly the same keys and shapes.
// Usage: node tools/check-content.mjs
import { load } from "./load.mjs";

const { CONTENT } = load();
const problems = [];

function walk(a, b, p) {
  const ta = Array.isArray(a) ? "array" : typeof a;
  const tb = Array.isArray(b) ? "array" : typeof b;
  if (ta !== tb) return problems.push(`${p}: en is ${ta}, cs is ${tb}`);
  if (ta === "array") {
    if (a.length !== b.length) problems.push(`${p}: en has ${a.length} items, cs has ${b.length}`);
    a.forEach((x, i) => i < b.length && walk(x, b[i], `${p}[${i}]`));
  } else if (ta === "object" && a !== null && b !== null) {
    for (const k of Object.keys(a)) k in b ? walk(a[k], b[k], `${p}.${k}`) : problems.push(`${p}.${k}: missing in cs`);
    for (const k of Object.keys(b)) if (!(k in a)) problems.push(`${p}.${k}: missing in en`);
  } else if (ta === "string" && (a.trim() === "") !== (b.trim() === "")) {
    problems.push(`${p}: empty in one language only`);
  }
}

walk(CONTENT.en, CONTENT.cs, "content");

let count = 0;
(function countLeaves(o) {
  if (o && typeof o === "object") Object.values(o).forEach(countLeaves);
  else count++;
})(CONTENT.en);

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n  ` + problems.join("\n  "));
  process.exit(1);
}
console.log(`✓ en and cs match: ${count} values, same keys and shapes.`);
