/* Where the blueprint commands write: docs/ux-builder/, the old layout where
   an app still has it, and never the app's source (US-151-AC9, AC10;
   US-135-AC7; FEAT-018 GDL-80; ADR-037).

     npm test --workspace @ux-builder/ui */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { writable } from "../blueprint/paths.mjs";

const BLUEPRINT = fileURLToPath(new URL("../blueprint/", import.meta.url));
const made = [];
after(() => { for (const d of made) rmSync(d, { recursive: true, force: true }); });
const blueprint = (a, args) => spawnSync(process.execPath, [join(BLUEPRINT, "cli.mjs"), ...args], { cwd: a, encoding: "utf8" });
const ok = (a, args) => { const r = blueprint(a, args); assert.equal(r.status, 0, `${args.join(" ")}\n${r.stdout}${r.stderr}`); return r; };
const st = ["empty", "loading", "error"];
const BP = { version: 1, kind: "app", name: "rivers", supports: { sizeClasses: ["compact"], inputs: ["coarse"] }, destinations: [{ id: "find", label: "Find", screen: "map" }], screens: [{ id: "map", title: "Map", pattern: "CollectionList", states: st }], tasks: [{ id: "T-1", goal: "Find a river", success: ["US-001-AC1"] }], journeys: [{ id: "J-find", task: "T-1", story: "US-001", entry: "map", steps: [{ screen: "map" }] }] };
/* A bare HELIX app: no design work yet. */
function bare() {
  const d = mkdtempSync(join(tmpdir(), "bp-paths-"));
  made.push(d);
  writeFileSync(join(d, "package.json"), JSON.stringify({ name: "rivers", private: true }));
  writeFileSync(join(d, ".helix.yml"), "flows:\n  - id: helix\n    root: docs/helix/\n");
  return d;
}
const own = new Set(["package.json", ".helix.yml"]);
const listAll = (d, rel = "") => readdirSync(join(d, rel), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? listAll(d, `${rel}${e.name}/`) : [`${rel}${e.name}`])).filter((f) => !own.has(f)).sort();

describe("US-151: the blueprint's files beside the design", () => {
  // @covers US-151-AC9
  test("AC9: in a new app, every file the blueprint commands write lands under docs/ux-builder/", () => {
    const a = bare();
    ok(a, ["init"]);
    assert.deepEqual(listAll(a), ["docs/ux-builder/blueprint/app.blueprint.json"]);
    writeFileSync(join(a, "docs/ux-builder/blueprint/app.blueprint.json"), JSON.stringify(BP));
    ok(a, ["alternative", "new", "list-first"]);
    ok(a, ["compare", "docs/ux-builder/blueprint/app.blueprint.json", "docs/ux-builder/blueprint/app.blueprint.list-first.json"]);
    ok(a, ["prototype", "--explore", "--alternative", "list-first", "--question", "List first?"]);
    ok(a, ["propose"]);
    const files = listAll(a);
    for (const f of ["blueprint/app.blueprint.list-first.json", "compare/compare.html", "prototypes/list-first/index.html", "helix-proposals/report.md"]) assert.ok(files.includes(`docs/ux-builder/${f}`), f);
    assert.deepEqual(files.filter((f) => !f.startsWith("docs/ux-builder/")), [], "nothing at the app's top");
    assert.deepEqual(files.filter((f) => !writable(f)), [], "every file is one writable() allows");
  });

  // @covers US-151-AC10
  test("AC10: an app on the old layout keeps its paths, and compare says where its files go", () => {
    const a = bare();
    writeFileSync(join(a, "app.blueprint.json"), JSON.stringify(BP));
    ok(a, ["alternative", "new", "list-first"]);
    const r = ok(a, ["compare", "app.blueprint.json", "app.blueprint.list-first.json"]);
    assert.match(r.stderr, /note: this app is on the old layout .* move it under docs\/ux-builder\/, with the blueprint at docs\/ux-builder\/blueprint\/app\.blueprint\.json/);
    ok(a, ["prototype", "--explore", "--alternative", "list-first", "--question", "List first?"]);
    ok(a, ["propose"]);
    const files = listAll(a);
    for (const f of ["app.blueprint.list-first.json", "blueprint-compare/compare.html", "prototype/list-first/index.html", "helix-proposals/report.md"]) assert.ok(files.includes(f), f);
    assert.ok(!existsSync(join(a, "docs/ux-builder")));
    assert.deepEqual(files.filter((f) => !writable(f)), [], "every file is one writable() allows");
  });
});

describe("US-135: no screen code in the app's source", () => {
  // @covers US-135-AC7
  test("AC7: no blueprint command writes screen code into the app's src/", () => {
    for (const p of ["src/Map.jsx", "package.json", "docs/helix/prd.md", "docs/ux-builder-other/x.md"]) assert.equal(writable(p), false, p);
    const sources = readdirSync(BLUEPRINT).filter((x) => x.endsWith(".mjs"));
    assert.ok(sources.includes("cli.mjs"));
    for (const f of sources) assert.doesNotMatch(readFileSync(join(BLUEPRINT, f), "utf8"), /(writeFileSync|cpSync|copyFileSync)\([^)]*["'`]src\//, `${f} writes under src/`);
  });
});
