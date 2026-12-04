/* The Synaptiq icon set (vk-synaptiq, 2026-11-19), from the brand's icon library in brand/synaptiq/icons/library
   (sNN-MMM.svg: NN the slide of the brand deck, MMM the icon's place on it; see the README there).

     node scripts/gen-synaptiq-icons.mjs          write the two modules below
     node scripts/gen-synaptiq-icons.mjs --check  the committed modules match (a test runs this)

   src/icons/synaptiq-shared.generated.js  the shared names (search, close, ...) drawn with brand icons: the set a
                                           theme gets with icon.set "synaptiq"; small, in every bundle
   src/icons/synaptiq-library.generated.js every icon of the library as syn-NN-MMM; loaded only when an app draws one
                                           (Icon loads it on first use), or imported from @ux-builder/ui/icons/synaptiq

   Every icon is a filled shape in the brand's Charcoal; here it takes the text colour. Path coordinates are rounded
   to 0.01 of the icon's own units (each icon is about 25 units across), which no screen can show. */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const LIB = resolve(HERE, "../../../brand/synaptiq/icons/library");
const OUT_SHARED = resolve(HERE, "../src/icons/synaptiq-shared.generated.js");
const OUT_LIBRARY = resolve(HERE, "../src/icons/synaptiq-library.generated.js");

/* The shared names (ICON_NAMES) in the brand's icons: slide 60 throughout, as the library's README asks, so the line
   weights match. The picks Atlas made where it had one (2026-11-19), the closest drawing otherwise. */
export const SHARED = {
  add: ["60-113", "a plus in a circle"],
  "arrow-left": ["60-005", "an arrow to the left"],
  "arrow-right": ["60-006", "an arrow to the right"],
  calendar: ["60-149", "a calendar"],
  check: ["60-102", "a check mark"],
  "check-circle": ["60-103", "a check in a circle"],
  // An open chevron (A-003, the library's addition), turned for each direction: the deck's 60-013 to 60-016 are
  // triangles, which read as play or disclosure marks, not as "opens" or "more" (owner, Atlas, 2026-12-03).
  "chevron-down": ["A-003", "an open chevron pointing down", 90],
  "chevron-left": ["A-003", "an open chevron pointing left", 180],
  "chevron-right": ["A-003", "an open chevron pointing right"],
  "chevron-up": ["A-003", "an open chevron pointing up", -90],
  close: ["60-104", "a cross"],
  copy: ["60-098", "two pages"],
  delete: ["60-169", "a bin"],
  download: ["60-160", "an arrow into a tray"],
  edit: ["60-123", "a pencil"],
  error: ["60-141", "an exclamation mark in a circle"],
  "external-link": ["60-020", "an arrow out of a box"],
  filter: ["60-167", "a funnel"],
  help: ["60-140", "a question mark in a circle"],
  home: ["60-078", "a house"],
  info: ["60-139", "an i in a circle"],
  lock: ["60-081", "a closed padlock"],
  menu: ["60-129", "three lines"],
  more: ["60-137", "three dots"],
  refresh: ["60-025", "arrows going round"],
  search: ["60-164", "a magnifier"],
  settings: ["60-094", "a cog"],
  "sort-ascending": ["60-004", "an arrow up"],
  "sort-descending": ["60-003", "an arrow down"],
  upload: ["60-161", "an arrow out of a tray"],
  user: ["60-136", "a person in a circle"],
  view: ["60-157", "an eye"],
  warning: ["60-168", "an exclamation mark in a triangle"],
};

const UNSAFE = /<script|\son\w+\s*=|\shref\s*=|<foreignObject|<image/i;
const round = (s) => s.replace(/-?\d+\.\d{3,}/g, (n) => String(Number(Number(n).toFixed(2))));

/* A glyph turned by a quarter or half turn about its centre: the box turns with it, so a chevron drawn pointing right
   in a tall box points down in a wide one. */
export function turned({ viewBox, body }, deg) {
  if (!deg) return { viewBox, body };
  const [x, y, w, h] = viewBox.split(" ").map(Number);
  const r = (n) => String(Number(n.toFixed(2)));
  const cx = x + w / 2, cy = y + h / 2;
  const box = deg % 180 ? [cx - h / 2, cy - w / 2, h, w] : [x, y, w, h];
  return { viewBox: box.map(r).join(" "), body: `<g transform="rotate(${deg} ${r(cx)} ${r(cy)})">${body}</g>` };
}

export function glyph(file) {
  const svg = readFileSync(resolve(LIB, file), "utf8").trim();
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1];
  const inner = /^<svg[^>]*>([\s\S]*)<\/svg>$/.exec(svg)?.[1];
  if (!viewBox || !inner || UNSAFE.test(svg) || !inner.includes('fill="#302A28"')) throw new Error(`${file} is not a library icon as expected`);
  const body = round(inner.replace(/\s*\n\s*/g, " ").replaceAll('fill="#302A28"', 'fill="currentColor"'));
  return { viewBox: viewBox.split(/\s+/).map((v) => String(Number(Number(v).toFixed(2)))).join(" "), body };
}

/* sNN-MMM from the brand deck, and sA-MMM the library's additions (drawn for Synaptiq where the deck has nothing). */
const files = () => readdirSync(LIB).filter((f) => /^s(\d{2}|A)-\d{3}\.svg$/.test(f)).sort();
const HEAD = `/* Generated by scripts/gen-synaptiq-icons.mjs from brand/synaptiq/icons/library (the Synaptiq brand icon library).
   Do not edit: run node scripts/gen-synaptiq-icons.mjs in packages/ui. */\n`;
const SET = { package: "brand/synaptiq/icons", version: "2026-11-19", license: "Synaptiq brand asset", svg: { fill: "currentColor" } };

export function renderShared() {
  const lines = Object.entries(SHARED).map(([name, [num, what, deg]]) => `  // ${num}${deg ? `, turned ${deg}°` : ""}: ${what}\n  ${JSON.stringify(name)}: ${JSON.stringify(turned(glyph(`s${num}.svg`), deg))},`);
  return `${HEAD}
export const SYNAPTIQ_SET = ${JSON.stringify(SET)};

export const SYNAPTIQ_SHARED = {
${lines.join("\n")}
};
`;
}

export function renderLibrary() {
  const lines = files().map((f) => `  ${JSON.stringify(`syn-${f.slice(1, -4)}`)}: ${JSON.stringify(glyph(f))},`);
  return `${HEAD}
/* Every icon of the library by its number in the brand deck, syn-NN-MMM, and its additions as syn-A-MMM (${lines.length} icons). */
export const SYNAPTIQ_LIBRARY = {
${lines.join("\n")}
};
`;
}

const check = process.argv.includes("--check");
const outputs = [[OUT_SHARED, renderShared()], [OUT_LIBRARY, renderLibrary()]];
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let stale = 0;
  for (const [path, text] of outputs) {
    if (check) { if (readFileSync(path, "utf8") !== text) { stale++; console.log(`out of date: ${path}`); } }
    else { writeFileSync(path, text); console.log(`wrote ${path} (${(text.length / 1024).toFixed(0)} KB)`); }
  }
  if (check) { console.log(stale ? "synaptiq icons: run node scripts/gen-synaptiq-icons.mjs" : "synaptiq icons: up to date"); process.exit(stale ? 1 : 0); }
}
