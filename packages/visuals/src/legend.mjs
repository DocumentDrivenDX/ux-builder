/* A legend for the statuses a drawing uses (opt-in: `legend: true`). Statuses say how settled a thing
   is: built is drawn plain, a decided thing with a dashed outline, a placeholder with its own tint, an
   unknown with a dotted outline. A reader cannot guess that from the drawing, so a row of swatches
   under it names each one the drawing uses, painted as a node of that status is. */

import { TOKENS, TYPE, WEIGHT, nodePaint } from "./grammar.mjs";

const ORDER = ["built", "decided", "placeholder", "unknown"];
const WORDS = { built: "Built", decided: "Decided, not built yet", placeholder: "Placeholder", unknown: "Unknown" };
const SWATCH = { w: 28, h: 16 }, GAP = 22, MARGIN = 24, ROW = 34;

/** The statuses the scene's items carry, in a fixed order. */
export const statusesUsed = (scene) => ORDER.filter((s) => scene.items.some((it) => it.data?.status === s));

/**
 * The scene with a legend row under it, or the scene itself when it uses no status but built.
 * @param {object} scene a layout scene
 * @param {object} m the text measure
 * @param {object} theme the theme
 */
export function withLegend(scene, m, theme) {
  const used = statusesUsed(scene);
  if (!used.some((s) => s !== "built")) return scene;
  const sw = theme.px("piq-size-diagram-stroke");
  const y = scene.height - 8;
  const shapes = [];
  let x = MARGIN;
  for (const status of used) {
    const p = nodePaint({ status });
    const label = WORDS[status], w = m.width(label, TYPE.label, WEIGHT.regular);
    shapes.push({ t: "rect", x, y: y + (ROW - SWATCH.h) / 2, w: SWATCH.w, h: SWATCH.h, r: 4, fill: p.fill, stroke: p.stroke, sw, dash: p.dash, on: TOKENS.ground });
    shapes.push({ t: "text", x: x + SWATCH.w + 8, y: y + ROW / 2 + TYPE.label * 0.35, text: label, size: TYPE.label, weight: WEIGHT.regular, fill: TOKENS.text, on: TOKENS.ground, w, owner: null });
    x += SWATCH.w + 8 + w + GAP;
  }
  return { ...scene, width: Math.ceil(Math.max(scene.width, x - GAP + MARGIN)), height: Math.ceil(y + ROW + 4),
    items: [...scene.items, { id: null, cls: "uxb-legend", data: {}, shapes }] };
}
