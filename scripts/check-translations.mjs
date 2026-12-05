// Fails if any locale lacks a key that exists in dictionaries/en.json, or has an empty string.
// Run: node scripts/check-translations.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "dictionaries");
const LOCALES = ["sv", "de", "fi", "fr", "it", "es", "pt"];
const EMPTY_OK = new Set(["concierge.preamble"]);   // intentionally empty in en.json
const load = (l) => JSON.parse(readFileSync(join(dir, `${l}.json`), "utf8"));

const flat = (v, p = "", out = {}) => {
  if (Array.isArray(v)) v.forEach((x, i) => flat(x, `${p}.${i}`, out));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) flat(x, p ? `${p}.${k}` : k, out);
  else out[p] = v;
  return out;
};
const isMeta = (k) => k.split(".").some((s) => s === "_status");

const en = flat(load("en"));
let problems = 0;
for (const l of LOCALES) {
  const d = flat(load(l));
  const missing = Object.keys(en).filter((k) => !isMeta(k) && !(k in d));
  const empty = Object.entries(d).filter(([k, v]) => !isMeta(k) && typeof v === "string" && v.trim() === "" && !EMPTY_OK.has(k)).map(([k]) => k);
  const extra = Object.keys(d).filter((k) => !isMeta(k) && !(k in en));
  console.log(`${l}: ${Object.keys(en).length - missing.length}/${Object.keys(en).length} keys, ${missing.length} missing, ${empty.length} empty, ${extra.length} extra`);
  for (const k of missing) console.error(`  MISSING ${l}: ${k}`);
  for (const k of empty) console.error(`  EMPTY   ${l}: ${k}`);
  for (const k of extra) console.error(`  extra   ${l}: ${k}`);
  problems += missing.length + empty.length;
}
if (problems) { console.error(`\n${problems} problem(s)`); process.exit(1); }
console.log("\nAll locales complete.");
