/* check reports what it used to miss: a phase title over a lifeline, a line meeting a group's title,
   and edge crossings in a zoned drawing. */

import assert from "node:assert/strict";
import { test } from "node:test";
import { check, createTheme, draw, loadTheme } from "../node.mjs";
import { phased, zoned } from "./docs.mjs";

const theme = createTheme(loadTheme("vk-praxis"));

const lifelinesOf = (layout) => layout.boxes.filter((b) => b.kind === "lifeline");
const over = (t, l) => t.x < l.x + l.width && l.x < t.x + t.width;

test("@covers US-163-AC4 a phase title stands clear of every lifeline, and check finds one that does not", async () => {
  const { layout } = await draw(phased("Ask"), { theme: "vk-praxis" });
  const lifelines = lifelinesOf(layout);
  assert.equal(lifelines.length, 3);
  const title = layout.texts.find((x) => x.box === "one");
  assert.ok(lifelines.every((l) => !over(title, l)), "clear of every lifeline");
  assert.deepEqual(check(layout, { theme }), []);
  // Put the title over the first lifeline, as it was drawn before: found.
  const bad = structuredClone(layout);
  bad.texts.find((x) => x.box === "one").x = lifelines[0].x - 10;
  const found = check(bad, { theme });
  assert.ok(found.some((f) => f.code === "TEXT_OVER_LINE" && f.ids.includes("one")), JSON.stringify(found));
});

test("@covers US-163-AC4 a phase title too wide for any gap between lifelines sits on a plate over them, and passes", async () => {
  const { layout } = await draw(phased(), { theme: "vk-praxis" });
  const title = layout.texts.find((x) => x.box === "one");
  assert.ok(lifelinesOf(layout).some((l) => over(title, l)), "it runs across a lifeline");
  assert.ok(lifelinesOf(layout).every((l) => l.z < title.z), "drawn after the lifelines, on a plate");
  assert.deepEqual(check(layout, { theme }), []);
});

test("@covers US-163-AC4 a line that meets a group's title is found whichever is drawn on top", () => {
  const report = (edgeZ) => ({
    width: 400, height: 300, form: "flow/zoned", font: { family: "DM Sans", standIn: false }, budget: 0,
    boxes: [{ id: "g", kind: "group", x: 0, y: 100, width: 400, height: 150 }, { id: "n", kind: "node", x: 100, y: 140, width: 100, height: 40 }],
    texts: [{ id: "g", z: 1, text: "GROUP TITLE", box: "g", x: 20, y: 108, width: 160, height: 12, size: 12 }],
    edges: [{ id: "e", z: edgeZ, from: "x", to: "n", points: [[150, 0], [150, 140]], label: null }],
    colors: [],
  });
  for (const z of [0, 2]) {
    const found = check(report(z), { theme });
    assert.ok(found.some((f) => f.code === "EDGE_THROUGH_LABEL" && f.ids.includes("g")), `z ${z}: ${JSON.stringify(found)}`);
  }
  const near = report(2);
  near.edges[0].points = [[182, 0], [182, 140]];
  assert.ok(check(near, { theme }).some((f) => f.code === "EDGE_THROUGH_LABEL"), "within 3px of the title");
  near.edges[0].points = [[240, 0], [240, 140]];
  assert.deepEqual(check(near, { theme }), []);
});

test("@covers US-163-AC4 a zoned drawing is held to no edge crossings", async () => {
  const { layout } = await draw(zoned(), { theme: "vk-praxis" });
  const found = check(layout, { theme });
  assert.deepEqual(found.map((f) => f.code), ["CROSSINGS"], JSON.stringify(found));
});
