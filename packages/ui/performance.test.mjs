/* Performance budgets for blueprint checks.

   This file runs after the concurrent test suites via npm run test:timed. */

import assert from "node:assert/strict";
import { test } from "node:test";
import { checkBlueprint, skeleton } from "@ux-builder/ui/blueprint";

const app = (over = {}) => ({ ...skeleton("app"), ...over });
const appWithScreens = (screens, over = {}) => ({ ...skeleton("app"), destinations: [{ id: "home", label: "Home", screen: screens[0].id }], screens, ...over });

// @covers US-053-AC8
test("AC8: a 50-screen blueprint is checked in under one second", () => {
  const screens = Array.from({ length: 50 }, (_, i) => ({
    id: `screen-${i}`, title: `Screen ${i}`, pattern: ["CollectionList", "RecordDetail", "WorkQueue", "SettingsPage", "FormPage"][i % 5],
    primaryAction: { label: "Save" }, destructiveActions: [{ label: "Delete", safeguard: "undo" }], states: ["empty", "loading", "error"],
    modals: [{ id: `edit-${i}`, title: "Edit", kind: "dialog", dismiss: "cancel", editsData: true, guardsUnsavedChanges: true }],
  }));
  const bp = app({ destinations: screens.slice(0, 5).map((s) => ({ id: s.id, label: s.title, screen: s.id })), screens });
  const start = performance.now();
  const f = checkBlueprint(bp);
  const ms = performance.now() - start;
  assert.deepEqual(f, [], "the 50-screen blueprint is valid");
  assert.ok(ms < 1000, `took ${ms.toFixed(1)} ms`);
});

// @covers US-053-AC8
test("a 50-screen blueprint with ai on every screen is checked in under one second, the same each time", () => {
  const screens = Array.from({ length: 50 }, (_, i) => ({
    id: `screen-${i}`, title: `Screen ${i}`, pattern: ["CollectionList", "RecordDetail", "WorkQueue", "SettingsPage", "FormPage"][i % 5], states: ["empty", "loading", "error"],
    ai: { roles: [["generative", "assistant", "agent"][i % 3]], acts: i % 2 === 0, highImpactActions: [{ label: "Send", approval: i % 4 ? "each" : "none" }], renders: ["Wizard", "CollectionList", i % 7 ? "DataTable" : "ListDetail"], dataLeavesDevice: true, consent: `consent-${i}`, fallback: "screen-0" },
    modals: [{ id: `consent-${i}`, title: "Share?", kind: "dialog", dismiss: "cancel" }],
  }));
  const bp = appWithScreens(screens, { destinations: screens.slice(0, 5).map((s) => ({ id: s.id, label: s.title, screen: s.id })) });
  const start = performance.now();
  const first = checkBlueprint(bp);
  const ms = performance.now() - start;
  assert.ok(ms < 1000, `took ${ms.toFixed(1)} ms`);
  assert.ok(first.length > 10 && first.every((f) => f.severity === "warning"));
  assert.equal(JSON.stringify(checkBlueprint(structuredClone(bp))), JSON.stringify(first));
});

// @covers US-053-AC8
test("a 50-screen blueprint with actions, modal actions, journeys and ai is checked in under one second, the same each time", () => {
  const n = 50;
  const allStates = ["empty", "loading", "error"];
  const screens = Array.from({ length: n }, (_, i) => ({
    id: `s${i}`, title: `Screen ${i}`, pattern: ["CollectionList", "RecordDetail", "WorkQueue", "SettingsPage", "FormPage"][i % 5], states: allStates,
    ...(i % 3 === 0 ? { ai: { roles: ["agent"], acts: true, highImpactActions: [{ label: "Send", approval: "each" }] } } : {}),
    actions: [
      { id: "next", label: "Next", to: `s${(i + 1) % n}`, primary: true }, { id: "back", label: "Back", to: "back" },
      { id: "edit", label: "Edit", to: `modal:edit-${i}` }, { id: "delete", label: "Delete", to: "state:empty", destructive: i % 4 ? "undo" : "none" },
    ],
    modals: [{ id: `edit-${i}`, title: "Edit", kind: "dialog", dismiss: "cancel", editsData: true, guardsUnsavedChanges: true, actions: [{ id: "save", label: "Save", to: "back" }] }],
  }));
  const journeys = Array.from({ length: 20 }, (_, k) => ({
    id: `J-walk-${k}`, story: `US-${k + 1}`, criteria: [`US-${k + 1}-AC1`], entry: "s0",
    steps: [...Array.from({ length: 10 }, (_, i) => ({ screen: `s${i}`, action: "next" })), { screen: "s10", action: "edit" }, { screen: "modal:edit-10", action: "save" }, { screen: "s10" }],
    alternates: [{ from: 3, steps: [{ screen: "s3", state: "error", action: "delete" }, { screen: "s3" }] }],
  }));
  const bp = { ...skeleton("app"), destinations: screens.slice(0, 5).map((s) => ({ id: s.id, label: s.title, screen: s.id })), screens, journeys };
  const helix = { stories: Object.fromEntries(journeys.map((j) => [j.story, { criteria: [`${j.story}-AC1`] }])) };
  const start = performance.now();
  const first = checkBlueprint(bp, { helix });
  const ms = performance.now() - start;
  assert.ok(ms < 1000, `took ${ms.toFixed(1)} ms`);
  assert.ok(first.some((f) => f.rule === "journey.covers-errors") && first.some((f) => f.rule === "action.destructive-safeguard"), "the checks ran");
  assert.equal(JSON.stringify(checkBlueprint(structuredClone(bp), { helix })), JSON.stringify(first));
});
