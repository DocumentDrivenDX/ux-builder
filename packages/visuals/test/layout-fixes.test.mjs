/* Layout fixes: span emphasis on a roadmap, a pipeline's return line, a state machine's order and self-loop. */

import assert from "node:assert/strict";
import { test } from "node:test";
import { check, createTheme, draw, loadTheme, render } from "../node.mjs";
import { machine, pipeline, roadmap } from "./layout-docs.mjs";

const theme = createTheme(loadTheme("vk-praxis"));
const spanSvg = async (doc, id) => {
  const { content } = await render(doc, { theme: "vk-praxis" });
  return content.match(new RegExp(`<g id="roadmap--${id}"[^>]*>[\\s\\S]*?</g>`))[0];
};

test("@covers US-163-AC1 a roadmap span's emphasis changes how it is drawn: focus stands out, muted recedes", async () => {
  const plain = await spanSvg(roadmap(), "b");
  const focus = await spanSvg(roadmap("focus"), "b");
  const muted = await spanSvg(roadmap("muted"), "b");
  assert.notEqual(focus, plain);
  assert.notEqual(muted, plain);
  assert.match(focus, /data-emphasis="focus"/);
  assert.match(muted, /data-emphasis="muted"/);
  const accent = theme.color("piq-color-accent");
  assert.ok(focus.includes(`stroke:${accent}`) && !plain.includes(`stroke:${accent}`), "focus is outlined in the accent");
  assert.match(focus, /stroke-width:3px/);
  assert.match(focus, /font-weight:600/, "its label is bold");
  assert.ok(muted.includes(theme.color("piq-color-diagram-edge-muted")), "muted takes the quiet edge colour");
  for (const doc of [roadmap("focus", "muted")]) assert.deepEqual(check((await draw(doc, { theme: "vk-praxis" })).layout, { theme }), []);
});

test("@covers US-163-AC1 a pipeline's return line opens no gap in the row", async () => {
  const [plain, back] = await Promise.all([draw(pipeline(false), { theme: "vk-praxis" }), draw(pipeline(true), { theme: "vk-praxis" })]);
  const gaps = (layout) => {
    const n = ["learn", "assess", "engage", "build", "run"].map((id) => layout.boxes.find((b) => b.id === id));
    return n.slice(1).map((b, i) => b.x - (n[i].x + n[i].width));
  };
  const before = Math.max(...gaps(plain.layout)), after = Math.max(...gaps(back.layout));
  assert.ok(after <= before, `widest gap ${after}px with the return line, ${before}px without`);
  // The line loops outside the row: room for it at the left, nothing more.
  assert.ok(back.layout.width <= plain.layout.width + 80, `${back.layout.width}px wide with it, ${plain.layout.width}px without`);
  const line = back.layout.edges.find((e) => e.id === "run--assess");
  assert.ok(line.points.length >= 4 && back.layout.boxes.some((b) => b.id === line.label), "still drawn, with its label");
  assert.deepEqual(check(back.layout, { theme }), []);
});

test("@covers US-163-AC1 a state machine reads along its main path, and a self-transition has a loop with its label clear above it", async () => {
  const { layout } = await draw(machine(), { theme: "vk-praxis" });
  const x = (id) => layout.boxes.find((b) => b.id === id).x;
  const path = ["visitor", "member", "lead", "client", "alumnus"];
  for (let i = 1; i < path.length; i++) assert.ok(x(path[i]) > x(path[i - 1]), `${path[i]} right of ${path[i - 1]}`);
  const loop = layout.edges.find((e) => e.id === "t6"), chip = layout.boxes.find((b) => b.id === "t6#label");
  const top = Math.min(...loop.points.map(([, y]) => y)), client = layout.boxes.find((b) => b.id === "client");
  assert.ok(client.y - top >= 20, `the loop rises ${client.y - top}px`);
  assert.ok(chip.y + chip.height <= top, "the label sits above the loop, not over it");
  assert.ok(chip.y >= 0 && chip.x >= 0, "inside the drawing");
  assert.deepEqual(check(layout, { theme }), []);
});
