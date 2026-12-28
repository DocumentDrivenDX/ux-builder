/* Left-to-right graph layout (ADR-042): @dagrejs/dagre orders the boxes of one level into columns; the
   regions around them and the lines between them are ours. A region is laid out on its own, then placed
   as one box in the level above it, so its padding is exact and its boxes stay together. Lines are then
   routed one at a time on a grid of tracks around the boxes, each paying for its length, its bends, the
   lines it crosses and the lines it runs beside. Same input, same drawing: nothing here is random. */

import dagre from "@dagrejs/dagre";
import { orthogonal, placeLabels, segmentBoxes } from "./route.mjs";

const COLUMN = 64, ROW = 28;                      // the room between columns, and between boxes in a column
const STUB = 16, CLEAR = 10, TRACK = 12;          // a line's straight ends, its distance from boxes, and between lines
const LABEL = 23;                                 // lines this far apart each have room for a label
const COST = { bend: 40, beside: 3, over: 60, title: 90, region: 0.25, late: 0.05 };
/* No one price for a crossing, and for running near another line, suits every drawing: each of these is
   tried, and the drawing with the fewest crossings and the most room for labels is kept. */
const TRIES = [[220, 0], [220, 0.5], [220, 1], [150, 0.3], [400, 0.3], [400, 1], [900, 0.1]].map(([cross, near]) => ({ ...COST, cross, near }));

/**
 * @param {object} graph
 * @param {{id:string, w:number, h:number, parent?:string, above?:{w:number,h:number}}[]} graph.nodes
 *   above: room over the box that lines keep out of where they can
 * @param {{id:string, parent?:string, pad:{top:number,side:number,bottom:number}, minWidth?:number}[]} graph.groups
 * @param {{id:string, from:string, to:string, label?:{w:number,h:number}, fromY?:number, toY?:number}[]} graph.edges
 *   an end may be a box or a region; fromY and toY fix the height an end leaves or enters at, from its box's top
 * @param {{top:number,left:number,bottom:number,right:number}} graph.margin
 * @param {number} [graph.column] the room between columns
 * @param {number} [graph.width] fold rows of columns so the drawing fits this width, where it can
 * @returns {{width:number, height:number, boxes:Map<string,object>, routes:Map<string,{points:number[][]}>}}
 */
export function layered({ nodes, groups = [], edges, margin, column = COLUMN, width }) {
  const parent = new Map([...groups, ...nodes].map((n) => [n.id, n.parent ?? null]));
  const inside = (id, region) => { for (let p = parent.get(id); p; p = parent.get(p)) if (p === region) return true; return false; };
  const childOf = (id, level) => { let c = id; while (parent.get(c) !== level) { c = parent.get(c); if (c === null || c === undefined) return null; } return c; };

  /* One level: its boxes and regions, placed from 0,0. `room` is the width it should fit. */
  function level(id, room) {
    const kids = [
      ...groups.filter((g) => (g.parent ?? null) === id).map((g) => {
        const inner = level(g.id, room && room - 2 * g.pad.side);
        return { id: g.id, w: Math.max(g.minWidth ?? 0, inner.w + 2 * g.pad.side), h: inner.h + g.pad.top + g.pad.bottom, inner, pad: g.pad };
      }),
      ...nodes.filter((n) => (n.parent ?? null) === id).map((n) => ({ id: n.id, w: n.w, h: n.h })),
    ];
    if (!kids.length) return { w: 0, h: 0, at: new Map() };
    const g = new dagre.graphlib.Graph({ multigraph: true });
    g.setGraph({ rankdir: "LR", ranksep: column, nodesep: ROW, edgesep: 20 });
    g.setDefaultEdgeLabel(() => ({}));
    for (const k of kids) g.setNode(k.id, { width: k.w, height: k.h });
    const lifted = edges.map((e) => ({ e, a: childOf(e.from, id), b: childOf(e.to, id) })).filter(({ a, b }) => a !== null && b !== null && a !== b);
    // A line that returns to an earlier box has no say in the columns, so it cannot bend the row it returns along.
    const returns = returning(kids.map((k) => k.id), lifted);
    for (const l of lifted) {
      const { e, a, b } = l;
      if (returns.has(l)) continue;
      g.setEdge(a, b, e.label ? { width: e.label.w + 2 * STUB, height: e.label.h, labelpos: "c" } : { width: 0, height: 0 }, e.id);
    }
    dagre.layout(g);
    const at = new Map(kids.map((k) => { const p = g.node(k.id); return [k.id, { x: p.x - k.w / 2, y: p.y - k.h / 2, w: k.w, h: k.h }]; }));
    if (room) fold(at, room);
    const size = normalise(at);
    for (const k of kids) {
      if (!k.inner) continue;
      const box = at.get(k.id);
      for (const [cid, c] of k.inner.at) at.set(cid, { ...c, x: c.x + box.x + k.pad.side, y: c.y + box.y + k.pad.top });
    }
    return { ...size, at };
  }

  const placed = level(null, width && width - margin.left - margin.right);
  const boxes = placed.at;
  const regions = new Set(groups.map((g) => g.id));
  const routes = routeAll({ boxes, edges, regions, inside, keep: [
    ...groups.map((g) => ({ ...boxes.get(g.id), h: Math.min(28, g.pad.top), w: g.minWidth ?? 0 })),
    ...nodes.filter((n) => n.above).map((n) => { const b = boxes.get(n.id); return { x: b.x + (b.w - n.above.w) / 2, y: b.y - n.above.h, ...n.above }; }),
  ] });

  // Everything drawn, lines included, moved to start at the margin.
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  const see = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  for (const b of boxes.values()) { see(b.x, b.y); see(b.x + b.w, b.y + b.h); }
  for (const { points } of routes.values()) for (const [x, y] of points) see(x, y);
  const dx = margin.left - x0, dy = margin.top - y0;
  for (const b of boxes.values()) { b.x += dx; b.y += dy; }
  for (const r of routes.values()) r.points = r.points.map(([x, y]) => [x + dx, y + dy]);
  return { width: x1 + dx + margin.right, height: y1 + dy + margin.bottom, boxes, routes };
}

/* The lines that close a cycle, found walking from the boxes in the order they are given. */
function returning(ids, lines) {
  const out = new Map(ids.map((id) => [id, []])), state = new Map(), found = new Set();
  for (const l of lines) out.get(l.a).push(l);
  const walk = (id) => {
    state.set(id, 1);
    for (const l of out.get(id)) if (state.get(l.b) === 1) found.add(l); else if (!state.has(l.b)) walk(l.b);
    state.set(id, 2);
  };
  for (const id of ids) if (!state.has(id)) walk(id);
  return found;
}

function normalise(at) {
  const x = Math.min(...[...at.values()].map((b) => b.x)), y = Math.min(...[...at.values()].map((b) => b.y));
  for (const b of at.values()) { b.x -= x; b.y -= y; }
  return { w: Math.max(...[...at.values()].map((b) => b.x + b.w)), h: Math.max(...[...at.values()].map((b) => b.y + b.h)) };
}

/* Columns too wide for the room are cut into rows, read like lines of text. */
function fold(at, room) {
  const columns = [];
  for (const b of [...at.values()].sort((a, c) => a.x + a.w / 2 - (c.x + c.w / 2))) {
    const mid = b.x + b.w / 2, last = columns.at(-1);
    if (last && Math.abs(last.mid - mid) < 1) last.boxes.push(b); else columns.push({ mid, boxes: [b] });
  }
  const left = (c) => Math.min(...c.boxes.map((b) => b.x)), right = (c) => Math.max(...c.boxes.map((b) => b.x + b.w));
  const rows = [];
  for (const c of columns) {
    const row = rows.at(-1);
    if (row && right(c) - left(row[0]) <= room) row.push(c); else rows.push([c]);
  }
  if (rows.length < 2) return;
  let y = 0;
  for (const row of rows) {
    const boxes = row.flatMap((c) => c.boxes), x = left(row[0]), top = Math.min(...boxes.map((b) => b.y));
    const h = Math.max(...boxes.map((b) => b.y + b.h)) - top;
    for (const b of boxes) { b.x -= x; b.y += y - top; }
    y += h + COLUMN;
  }
}

/* ------------------------------------------------------------------ lines */

const uniq = (list) => [...new Set(list.map((n) => Math.round(n * 100) / 100))].sort((a, b) => a - b);

function routeAll({ boxes, edges, regions, inside, keep }) {
  const solids = [...boxes].filter(([id]) => !regions.has(id)).map(([, b]) => b);
  const ends = ports(boxes, edges, inside);
  const extent = [...boxes.values()];
  const [L, T] = [Math.min(...extent.map((b) => b.x)), Math.min(...extent.map((b) => b.y))];
  const [R, B] = [Math.max(...extent.map((b) => b.x + b.w)), Math.max(...extent.map((b) => b.y + b.h))];
  // Tracks: beside every box, across every gap between boxes, around the outside, and through every line's end.
  const tracks = (lo, hi, starts, stops, extra) => {
    const beside = uniq([...starts.map((v) => v - CLEAR), ...stops.map((v) => v + CLEAR), ...extra]);
    const between = beside.slice(1).flatMap((v, i) => { const gap = v - beside[i], n = Math.min(8, Math.floor(gap / TRACK)); return Array.from({ length: Math.max(0, n - 1) }, (_, k) => beside[i] + (gap * (k + 1)) / n); });
    const around = Array.from({ length: Math.min(8, edges.length) }, (_, k) => [lo - CLEAR - (k + 1) * TRACK, hi + CLEAR + (k + 1) * TRACK]).flat();
    return uniq([...beside, ...between, ...around]);
  };
  const all = [...ends.values()].flatMap((e) => [...e.from, ...e.to]);
  const xs = tracks(L, R, solids.map((b) => b.x), solids.map((b) => b.x + b.w), all.map((p) => p.stub[0]));
  const ys = tracks(T, B, solids.map((b) => b.y), solids.map((b) => b.y + b.h), all.map((p) => p.stub[1]));
  const grid = { xs, ys, xi: new Map(xs.map((v, i) => [v, i])), yi: new Map(ys.map((v, i) => [v, i])) };
  const blocked = walls(grid, solids);

  const lengthOf = (e) => { const a = boxes.get(e.from), b = boxes.get(e.to); return Math.abs(a.x + a.w / 2 - b.x - b.w / 2) + Math.abs(a.y + a.h / 2 - b.y - b.h / 2); };
  const queue = edges.map((e, i) => ({ e, i })).sort((a, b) => lengthOf(a.e) - lengthOf(b.e) || a.i - b.i).map(({ e }) => e);
  const attempt = (price) => {
    const drawn = new Map();
    // Each line is drawn against those already there; then twice more against all of them.
    for (let pass = 0; pass < 3; pass++) {
      for (const e of queue) {
        drawn.delete(e.id);
        const others = [...drawn.values()].flatMap(segmentBoxes);
        const strange = [...regions].filter((id) => id !== e.from && id !== e.to && !inside(e.from, id) && !inside(e.to, id)).map((id) => boxes.get(id));
        drawn.set(e.id, trace(grid, blocked, ends.get(e.id), others, keep, strange, price));
      }
    }
    return drawn;
  };
  let drawn = null, least = Infinity;
  for (const price of TRIES) {
    const next = attempt(price), s = score(next) + 2000 * clashes(next, edges, solids);
    if (s < least) { least = s; drawn = next; }
  }
  return new Map(edges.map((e) => [e.id, { points: drawn.get(e.id) }]));
}

/* How many labels find no place of their own on these lines. */
function clashes(drawn, edges, solids) {
  const chips = [...placeLabels(edges.filter((e) => e.label).map((e) => ({ id: e.id, points: drawn.get(e.id), size: e.label })), solids).values()];
  const meet = (a, b) => a.x < b.x + b.w + 2 && b.x < a.x + a.w + 2 && a.y < b.y + b.h + 2 && b.y < a.y + a.h + 2;
  return chips.reduce((n, a, i) => n + chips.slice(i + 1).filter((b) => meet(a, b)).length + solids.filter((b) => meet(a, b)).length, 0);
}

/* How hard a set of lines is to read: its crossings first, then lines too close for a label each, bends and length. */
function score(drawn) {
  const lines = [...drawn.values()].map(segmentBoxes);
  let sum = 0;
  lines.forEach((a, i) => {
    sum += 20 * a.length;
    for (const s of a) {
      sum += (s.w + s.h) / 4;
      for (const b of lines.slice(i + 1)) for (const t of b) {
        if ((s.h === 0) === (t.h === 0)) {
          const flat = s.h === 0, apart = flat ? Math.abs(s.y - t.y) : Math.abs(s.x - t.x);
          const shared = flat ? Math.min(s.x + s.w, t.x + t.w) - Math.max(s.x, t.x) : Math.min(s.y + s.h, t.y + t.h) - Math.max(s.y, t.y);
          if (apart < LABEL && shared > 0) sum += apart < 4 ? 200 + shared * 5 : flat ? shared : shared / 4;
        } else {
          const [h, v] = s.h === 0 ? [s, t] : [t, s];
          if (v.x > h.x && v.x < h.x + h.w && h.y > v.y && h.y < v.y + v.h) sum += 2000;
        }
      }
    }
  });
  return sum;
}

/* Where each line may leave and enter: { at, stub, dir, cost }. A line going right leaves the right side and
   enters the left; any other may use the top or the bottom. Lines sharing a side are spread along it in the
   order of their other ends, so they do not cross on the way out. */
function ports(boxes, edges, inside) {
  const side = new Map();                          // "id right" → the ends on it
  const put = (id, where, end) => { const k = `${id} ${where}`; if (!side.has(k)) side.set(k, []); side.get(k).push(end); };
  const mid = (b) => [b.x + b.w / 2, b.y + b.h / 2];
  const plan = new Map();
  for (const e of edges) {
    const a = boxes.get(e.from), b = boxes.get(e.to);
    const within = inside(e.to, e.from) ? "in" : inside(e.from, e.to) ? "out" : null;
    const right = !within && e.from !== e.to && b.x - (a.x + a.w) >= 2 * STUB;
    const kind = within ?? (e.from === e.to ? "self" : right ? "right" : "back");
    const p = { e, kind, from: null, to: null };
    plan.set(e.id, p);
    if (kind === "right") { put(e.from, "right", { p, end: "from", key: mid(b)[1], far: b.x }); put(e.to, "left", { p, end: "to", key: mid(a)[1], far: -a.x }); }
    else if (kind === "self") { put(e.from, "right", { p, end: "from", key: mid(a)[1] - 1, far: 0 }); put(e.to, "right", { p, end: "to", key: mid(a)[1], far: 0 }); }
    else if (kind === "back") {
      // Loops nest: of the lines heading one way, the nearest turns first.
      const key = (from, to) => { const d = mid(to)[0] - mid(from)[0]; return d <= 0 ? -1e6 - d : 1e6 - d; };
      put(e.from, "flat", { p, end: "from", key: key(a, b), far: 0 }); put(e.to, "flat", { p, end: "to", key: key(b, a), far: 1 });
    } else if (kind === "in") { put(e.from, "leftin", { p, end: "from", key: mid(b)[1], far: 0 }); put(e.to, "left", { p, end: "to", key: mid(a)[1], far: 0 }); }
    else { put(e.from, "right", { p, end: "from", key: mid(b)[1], far: 0 }); put(e.to, "rightin", { p, end: "to", key: mid(a)[1], far: 0 }); }
  }
  for (const [k, list] of side) {
    const b = boxes.get(k.slice(0, k.lastIndexOf(" "))), flat = k.endsWith(" flat");
    list.sort((p, q) => p.key - q.key || p.far - q.far);
    list.forEach((s, i) => { s.p[s.end] = { v: flat ? b.x + (b.w * (i + 1)) / (list.length + 1) : b.y + (b.h * (i + 1)) / (list.length + 1), only: list.length === 1, count: list.length }; });
  }
  const out = new Map();
  for (const { e, kind, from, to } of plan.values()) {
    const a = boxes.get(e.from), b = boxes.get(e.to);
    const fixedFrom = e.fromY !== undefined, fixedTo = e.toY !== undefined;
    if (fixedFrom) { from.v = a.y + e.fromY; from.only = false; }
    if (fixedTo) { to.v = b.y + e.toY; to.only = false; }
    if (kind === "right" && from.v !== to.v) {
      // One straight line where an end is free to move level with the other.
      const holds = (box, y) => y >= box.y + 8 && y <= box.y + box.h - 8;
      if (to.only && holds(b, from.v)) to.v = from.v; else if (from.only && holds(a, to.v)) from.v = to.v;
    }
    const L = (box, y, cost = 0) => ({ at: [box.x, y], stub: [box.x - STUB, y], dir: 0, cost });
    const Rt = (box, y, cost = 0) => ({ at: [box.x + box.w, y], stub: [box.x + box.w + STUB, y], dir: 0, cost });
    const flat = (box, x) => [{ at: [x, box.y], stub: [x, box.y - STUB], cost: 0 }, { at: [x, box.y + box.h], stub: [x, box.y + box.h + STUB], cost: 0 }];
    let f, t;
    if (kind === "right") { f = [Rt(a, from.v)]; t = [L(b, to.v)]; }
    else if (kind === "self") { f = [Rt(a, from.v)]; t = [Rt(a, to.v)]; }
    else if (kind === "in") { f = [{ at: [a.x, from.v], stub: [a.x + 4, from.v], cost: 0 }]; t = [L(b, to.v)]; }
    else if (kind === "out") { f = [Rt(a, from.v)]; t = [{ at: [b.x + b.w, to.v], stub: [b.x + b.w - 4, to.v], cost: 0 }]; }
    else {
      // An end fixed to a row of its box keeps to the sides.
      f = fixedFrom ? [Rt(a, from.v), L(a, from.v)] : flat(a, from.v);
      t = fixedTo ? [L(b, to.v), Rt(b, to.v)] : flat(b, to.v);
    }
    // Lines fanning out turn as soon as they leave, and lines gathering turn just before they arrive, so each
    // has a stretch to itself, where its label goes.
    out.set(e.id, { from: f.map(round), to: t.map(round), turn: kind !== "right" ? null : from.count >= to.count ? a.x + a.w + STUB : b.x - STUB });
  }
  return out;
}

const r2 = (n) => Math.round(n * 100) / 100;
/* A port on the grid's two decimals, and which way the line heads as it leaves the box: 0 right, 1 down, 2 left, 3 up. */
const round = (p) => {
  const at = p.at.map(r2), stub = p.stub.map(r2);
  return { at, stub, cost: p.cost, dir: stub[0] > at[0] ? 0 : stub[0] < at[0] ? 2 : stub[1] > at[1] ? 1 : 3 };
};

/* The steps between neighbouring tracks that would pass through a box or too close to one. */
function walls({ xs, ys }, solids) {
  const W = xs.length, H = ys.length, across = new Uint8Array(W * H), down = new Uint8Array(W * H);
  const near = CLEAR - 0.02;
  for (const b of solids) {
    const [l, r, t, m] = [b.x - near, b.x + b.w + near, b.y - near, b.y + b.h + near];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      if (i + 1 < W && ys[j] > t && ys[j] < m && xs[i + 1] > l && xs[i] < r) across[j * W + i] = 1;
      if (j + 1 < H && xs[i] > l && xs[i] < r && ys[j + 1] > t && ys[j] < m) down[j * W + i] = 1;
    }
  }
  return { across, down };
}

const STEP = [[1, 0], [0, 1], [-1, 0], [0, -1]];

/* The cheapest line between two sets of ports (A*). */
function trace({ xs, ys, xi, yi }, { across, down }, { from, to, turn }, others, keep, strange, COST) {
  const W = xs.length, H = ys.length;
  const hit = (b, x0, x1, y0, y1) => x0 < b.x + b.w && x1 > b.x && y0 < b.y + b.h && y1 > b.y;
  const price = new Map();
  const cost = (i, j, d) => {
    const flat = d % 2 === 0, a = d === 2 ? i - 1 : i, c = d === 3 ? j - 1 : j, key = (c * W + a) * 2 + (flat ? 0 : 1);
    if (price.has(key)) return price.get(key);
    const [x0, y0] = [xs[a], ys[c]], [x1, y1] = flat ? [xs[a + 1], y0] : [x0, ys[c + 1]], len = x1 - x0 + y1 - y0;
    let sum = len;
    for (const s of others) {
      if (flat ? s.h === 0 : s.w === 0) {
        const apart = flat ? Math.abs(s.y - y0) : Math.abs(s.x - x0);
        const shared = flat ? Math.min(x1, s.x + s.w) - Math.max(x0, s.x) : Math.min(y1, s.y + s.h) - Math.max(y0, s.y);
        if (apart < LABEL && shared > 0) sum += shared * (apart < 4 ? COST.over : apart < TRACK - 1 ? COST.beside : COST.near);
      } else if (flat ? s.x > x0 && s.x <= x1 && y0 > s.y && y0 < s.y + s.h : s.y > y0 && s.y <= y1 && x0 > s.x && x0 < s.x + s.w) sum += COST.cross;
    }
    for (const t of keep) if (hit(t, x0 - 1, x1 + 1, y0 - 1, y1 + 1)) sum += COST.title * Math.min(1, len / 20);
    for (const g of strange) if (hit(g, x0, x1, y0, y1)) sum += COST.region * len;
    price.set(key, sum);
    return sum;
  };
  const goals = new Map(to.map((p) => [yi.get(p.stub[1]) * W + xi.get(p.stub[0]), p]));
  const guess = (i, j) => Math.min(...to.map((p) => Math.abs(p.stub[0] - xs[i]) + Math.abs(p.stub[1] - ys[j])));
  const best = new Float64Array(W * H * 4).fill(Infinity), back = new Int32Array(W * H * 4).fill(-1);
  const heap = [];
  const push = (f, s) => { let i = heap.push([f, s]) - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] < f || (heap[p][0] === f && heap[p][1] <= s)) break; heap[i] = heap[p]; i = p; } heap[i] = [f, s]; };
  const less = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && less(heap[c + 1], heap[c])) c++; if (!less(heap[c], last)) break; heap[i] = heap[c]; i = c; } heap[i] = last; }
    return top;
  };
  const origin = new Map();
  for (const p of from) {
    const s = (yi.get(p.stub[1]) * W + xi.get(p.stub[0])) * 4 + p.dir;
    best[s] = p.cost; origin.set(s, p); push(p.cost + guess(xi.get(p.stub[0]), yi.get(p.stub[1])), s);
  }
  let done = null, limit = Infinity;
  while (heap.length) {
    const [f, s] = pop();
    if (f >= limit) break;
    const cell = s >> 2, d = s & 3, i = cell % W, j = (cell - i) / W, g = best[s];
    const goal = goals.get(cell);
    if (goal && d !== goal.dir) {
      // Into the box: straight on, or one last bend.
      const total = g + goal.cost + (d === (goal.dir + 2) % 4 ? 0 : COST.bend);
      if (total < limit) { limit = total; done = { s, goal }; }
    }
    for (let n = 0; n < 4; n++) {
      if (n === (d + 2) % 4) continue;
      const a = i + STEP[n][0], c = j + STEP[n][1];
      if (a < 0 || c < 0 || a >= W || c >= H) continue;
      if (n % 2 === 0 ? across[c * W + Math.min(a, i)] : down[Math.min(c, j) * W + a]) continue;
      const next = (c * W + a) * 4 + n, sum = g + cost(i, j, n) + (n === d ? 0 : COST.bend + (turn !== null && n % 2 ? COST.late * Math.abs(xs[i] - turn) : 0));
      if (sum < best[next] - 1e-9) { best[next] = sum; back[next] = s; push(sum + guess(a, c), next); }
    }
  }
  if (!done) return orthogonal([[from[0].at, from[0].stub, to[0].stub, to[0].at]]);
  const path = [];
  let s = done.s;
  for (; s !== -1; s = back[s]) { const cell = s >> 2; path.unshift([xs[cell % W], ys[Math.floor(cell / W)]]); if (back[s] === -1) break; }
  return orthogonal([[origin.get(s).at, ...path, done.goal.at]]);
}
