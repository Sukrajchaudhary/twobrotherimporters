// node --env-file=.env --experimental-strip-types scripts/import-electronics.mjs
import { storage } from "../app/api/shop/b2.ts";
const taxonomy =
  "https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt";
const sources = [
  "pixelphone/answer/7158570",
  "googlepixelwatch/answer/12651869",
  "googlepixelbuds/answer/10595435",
].map((p) => "https://support.google.com/" + p + "?hl=en");
const [txt, ...pages] = await Promise.all(
  [taxonomy, ...sources].map(async (url) => {
    const r = await fetch(url);
    if (!r.ok) throw Error("Unable to fetch " + url);
    return r.text();
  }),
);
const categories = txt.split(/\r?\n/).flatMap((line) => {
  const match = line.match(/^(\d+) - (Electronics(?: > .*)?)$/);
  return match
    ? [{ id: match[1], path: match[2], name: match[2].split(" > ").at(-1) }]
    : [];
});
const models = [];
function add(i, name, category, description = "") {
  const title = "Google " + name;
  if (!models.some((m) => m.title === title))
    models.push({
      title,
      brand: "Google",
      category,
      description,
      source: sources[i],
    });
}
for (const [, name, body] of pages[0].matchAll(
  /<caption[^>]*>(Pixel [\w ]+) tech specs<\/caption>([\s\S]*?)<\/table>/gi,
)) {
  const text = body
    .replace(/<sup[^>]*>[\s\S]*?<\/sup>/g, "")
    .replace(/<[^>]+>|&nbsp;/g, " ")
    .replace(/\s+/g, " ");
  const ram = text.match(/\b\d+\s*GB RAM\b/i)?.[0];
  const chip = text.match(/Google Tensor(?: G\d+)?\b/)?.[0];
  add(0, name, "Smartphones", [chip, ram].filter(Boolean).join(" · "));
}
const plain = pages.map((s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
for (const name of new Set(pages[1].match(/Pixel Watch [1-9]\b/g)))
  add(1, name, "Smartwatches");
for (const name of [
  "Pixel Buds Pro 2",
  "Pixel Buds 2a",
  "Pixel Buds A-Series",
  "Pixel Buds Pro",
])
  if (plain[2].includes(name)) add(2, name, "Earbuds");
if (categories.length < 300 || models.length < 24)
  throw Error("Incomplete reference data");
const db = await storage();
const key = "reference/google-electronics";
await db.put(key, { taxonomy, categories, models, updated: Date.now() });
const saved = await (await db.read(key)).json();
console.log(
  saved.categories.length,
  saved.models.length,
  saved.models.filter((m) => m.description).length,
  saved.models.slice(-9).map((m) => m.title),
);
