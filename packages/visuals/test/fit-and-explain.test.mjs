/* A width a drawing must fit (a pipeline wraps; a drawing still too wide warns) and a legend for statuses. */

import assert from "node:assert/strict";
import { test } from "node:test";
import { check, createTheme, draw, loadTheme, render } from "../node.mjs";
import { themes } from "./helpers.mjs";
import { small, wide } from "./fit-docs.mjs";

const theme = createTheme(loadTheme("vk-praxis"));
const codes = (r) => r.warnings.map((w) => w.code).filter((c) => c !== "FONT_STAND_IN");

test("@covers US-163-AC1 a pipeline given a width wraps into rows that fit it, with no line through a node", async () => {
  const natural = await draw(wide(), { theme: "vk-praxis" });
  assert.ok(natural.layout.width > 1500 && !codes(natural).includes("WIDTH_EXCEEDED"), "no width, no wrap, no warning");
  const fitted = await draw(wide(), { theme: "vk-praxis", width: 1100 });
  assert.ok(fitted.layout.width <= 1100, `${fitted.layout.width}px for 1100px`);
  assert.ok(fitted.layout.height > natural.layout.height, "taller: it wrapped");
  assert.deepEqual(codes(fitted), []);
  assert.deepEqual(check(fitted.layout, { theme }), []);
  const rows = new Set(fitted.layout.boxes.filter((b) => b.kind === "node").map((b) => b.y));
  assert.ok(rows.size >= 2, `${rows.size} rows`);
  const roomy = await draw(wide(), { theme: "vk-praxis", width: 2000 });
  assert.equal(roomy.layout.width, natural.layout.width, "wide enough: drawn as it was");
});

test("@covers US-163-AC1 a drawing wider than the width it was given warns, and one that fits does not", async () => {
  const tight = await draw(wide(), { theme: "vk-praxis", width: 300 });
  const warning = tight.warnings.find((w) => w.code === "WIDTH_EXCEEDED");
  assert.ok(warning && warning.message.includes("300px"), JSON.stringify(tight.warnings));
  const network = await draw(small(), { theme: "vk-praxis", width: 100 });
  assert.ok(codes(network).includes("WIDTH_EXCEEDED"), "a form with no wrapping of its own warns");
  assert.deepEqual(codes(await draw(small(), { theme: "vk-praxis", width: 1000 })), []);
  assert.deepEqual(codes(await draw(small(), { theme: "vk-praxis" })), []);
});

const legendOf = async (doc, options = {}) => {
  const r = await render(doc, { theme: "vk-praxis", ...options });
  return { r, legend: r.content.match(/<g class="uxb-legend">[\s\S]*?<\/g>/)?.[0] };
};

test("@covers US-163-AC1 the legend is opt-in, names only the statuses the drawing uses, and adds nothing when only built is used", async () => {
  const doc = small("decided", "built");
  const plain = await legendOf(doc);
  assert.equal(plain.legend, undefined, "off by default");
  const on = await legendOf(doc, { legend: true });
  assert.ok(on.legend.includes(">Built<") && on.legend.includes(">Decided, not built yet<"), on.legend);
  assert.ok(!on.legend.includes("Placeholder") && !on.legend.includes("Unknown"));
  assert.ok(on.r.layout.height > plain.r.layout.height, "a row under the drawing");
  assert.equal((await legendOf(small("built", "built"), { legend: true })).legend, undefined);
  assert.equal((await legendOf(small(), { legend: true })).legend, undefined);
  const all = await legendOf(small("placeholder", "unknown"), { legend: true });
  assert.ok(all.legend.includes("Placeholder") && all.legend.includes("Unknown") && !all.legend.includes("Built"));
});

test("@covers US-163-AC1 a legend passes check in every theme and appearance, and is drawn in the swatches' own paint", async () => {
  const doc = wide({ 0: "built", 1: "decided", 2: "placeholder", 3: "unknown" });
  for (const { name, appearances } of themes) {
    for (const appearance of [...appearances, ...(appearances.length === 2 ? ["both"] : [])]) {
      const t = createTheme(loadTheme(name, appearance), appearance);
      const { layout } = await draw(doc, { theme: name, appearance, legend: true });
      assert.deepEqual(check(layout, { theme: t }), [], `${name} ${appearance}`);
    }
  }
  const { content } = await render(doc, { theme: "vk-praxis", legend: true });
  assert.equal([...content.matchAll(/stroke-dasharray:6 4/g)].length >= 2, true, "the decided swatch is dashed, as a decided node is");
});
