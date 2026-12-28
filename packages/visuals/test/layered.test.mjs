/* The graph layout (layered.mjs, ADR-042): regions hold their boxes, lines keep off them, and a width folds the row. */

import assert from "node:assert/strict";
import { test } from "node:test";
import { layered } from "../src/layout/layered.mjs";

const margin = { top: 24, left: 24, bottom: 24, right: 24 };
const box = (id, parent) => ({ id, w: 120, h: 40, parent });
const edge = (from, to, more) => ({ id: `${from}>${to}`, from, to, ...more });
const through = (points, b) => points.slice(1).some((p, i) => {
  const [[x1, y1], [x2, y2]] = [points[i], p];
  return Math.max(x1, x2) > b.x + 1 && Math.min(x1, x2) < b.x + b.w - 1 && Math.max(y1, y2) > b.y + 1 && Math.min(y1, y2) < b.y + b.h - 1;
});
const clear = (out, nodes) => { for (const [id, { points }] of out.routes) for (const n of nodes) assert.ok(!through(points, out.boxes.get(n.id)), `${id} passes through ${n.id}`); };

test("@covers US-163-AC1 lines are orthogonal, start and end on their boxes and pass through none, returns and self-references included", () => {
  const nodes = ["a", "b", "c", "d", "e"].map((id) => box(id));
  const out = layered({ nodes, margin, edges: [edge("a", "b"), edge("b", "c"), edge("a", "c"), edge("c", "a"), edge("b", "d"), edge("d", "e"), edge("e", "b"), edge("d", "d")] });
  clear(out, nodes);
  for (const [id, { points }] of out.routes) {
    for (let i = 1; i < points.length; i++) assert.ok(Math.abs(points[i][0] - points[i - 1][0]) < 0.01 || Math.abs(points[i][1] - points[i - 1][1]) < 0.01, `${id} is orthogonal`);
    const on = ([x, y], b) => x >= b.x - 0.01 && x <= b.x + b.w + 0.01 && y >= b.y - 0.01 && y <= b.y + b.h + 0.01;
    const [from, to] = id.split(">");
    assert.ok(on(points[0], out.boxes.get(from)) && on(points.at(-1), out.boxes.get(to)), `${id} joins its boxes`);
  }
  for (const b of out.boxes.values()) assert.ok(b.x >= 24 - 0.01 && b.y >= 24 - 0.01 && b.x + b.w <= out.width && b.y + b.h <= out.height, "inside the drawing");
});

test("@covers US-163-AC1 a region holds its boxes and nothing else's, nested regions too, and a line may end on a region", () => {
  const nodes = [box("a"), box("b", "in"), box("c", "in"), box("d", "out"), box("e")];
  const pad = { top: 34, side: 16, bottom: 16 };
  const out = layered({ nodes, groups: [{ id: "out", pad }, { id: "in", parent: "out", pad }], margin, edges: [edge("a", "b"), edge("b", "c"), edge("c", "d"), edge("out", "e"), edge("in", "b")] });
  const holds = (r, b) => b.x >= r.x + 15.9 && b.y >= r.y + 33.9 && b.x + b.w <= r.x + r.w - 15.9 && b.y + b.h <= r.y + r.h - 15.9;
  const at = (id) => out.boxes.get(id);
  for (const [r, b] of [["in", "b"], ["in", "c"], ["out", "in"], ["out", "d"]]) assert.ok(holds(at(r), at(b)), `${r} holds ${b}`);
  for (const id of ["a", "e"]) assert.ok(at(id).x >= at("out").x + at("out").w || at(id).x + at(id).w <= at("out").x, `${id} is outside`);
  clear(out, nodes);
});

test("@covers US-163-AC1 a width folds the row into rows that fit it, and the same input gives the same drawing", () => {
  const nodes = Array.from({ length: 8 }, (_, i) => box(`n${i}`)), edges = nodes.slice(1).map((n, i) => edge(`n${i}`, n.id, { label: { w: 60, h: 18 } }));
  const row = layered({ nodes, edges, margin }), folded = layered({ nodes, edges, margin, width: 700 });
  assert.ok(row.width > 1200 && folded.width <= 700, `${row.width}px, then ${folded.width}px`);
  clear(folded, nodes);
  assert.deepEqual(layered({ nodes, edges, margin, width: 700 }), folded);
});
