// Loads assets/content.js and assets/main.js in a Node sandbox (no browser needed).
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function load() {
  const ctx = { Intl, URL, console };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const f of ["assets/content.js", "assets/main.js"]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
  }
  return { CONTENT: ctx.CONTENT, Site: ctx.Site };
}
