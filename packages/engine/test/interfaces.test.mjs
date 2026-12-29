/* What a tool built on the engine may import: composition and the theme checks, by name. */
import test from "node:test";
import assert from "node:assert/strict";
import { composeOn, resolveAll } from "@ux-builder/engine/compose";
import { CHECKS, checkAppearance, checkTheme, isRed, ratio, solid } from "@ux-builder/engine/checks";

test("composition and the theme checks are the engine's published interface", () => {
  for (const f of [composeOn, resolveAll, checkAppearance, checkTheme, isRed, ratio, solid]) assert.equal(typeof f, "function");
  assert.ok(Object.values(CHECKS).every((rule) => /^(theme|color)\./.test(rule)));
  assert.ok(ratio(solid("#000000"), solid("#ffffff")) > 20.9);
  assert.equal(isRed("#CC0000"), true);
});
