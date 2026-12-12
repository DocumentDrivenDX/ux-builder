/* The coverage check (tools/check-coverage.mjs): a live criterion without a
   test fails it, and only the ddx block's status retires a story.

     node --test tools/__tests__/coverage.test.mjs */

import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { report } from "../check-coverage.mjs";

const made = [];
after(() => { for (const d of made) rmSync(d, { recursive: true, force: true }); });
// Written apart, so the check does not read this file's text as citations.
const TAG = "@" + "covers";
function repo({ front = "ddx:\n  id: US-001\n  status: draft", body = "", cite = [] } = {}) {
  const d = mkdtempSync(join(tmpdir(), "coverage-"));
  made.push(d);
  for (const p of ["docs/helix/01-frame/user-stories", "tools", "packages/x/test"]) mkdirSync(join(d, p), { recursive: true });
  writeFileSync(join(d, "tools/coverage-exceptions.json"), JSON.stringify({ exceptions: [] }));
  writeFileSync(join(d, "docs/helix/01-frame/user-stories/US-001-x.md"), `---\n${front}\n---\n\n# US-001\n\n- [ ] **US-001-AC1** — Given a, then b.\n${body}`);
  writeFileSync(join(d, "packages/x/test/x.test.mjs"), cite.map((id) => `// ${TAG} ${id}\n`).join(""));
  return d;
}
const UNCOVERED = ["UNCOVERED  US-001-AC1 (US-001-x.md): no test cites it"];

test("a live criterion fails the check once no test cites it", () => {
  assert.deepEqual(report(repo({ cite: ["US-001-AC1"] })).problems, []);
  assert.deepEqual(report(repo()).problems, UNCOVERED);
});

test("a deprecated ddx status retires the story, and a test that still cites it is stray", () => {
  const front = "ddx:\n  id: US-001\n  status: deprecated";
  assert.deepEqual(report(repo({ front })).problems, []);
  assert.match(report(repo({ front, cite: ["US-001-AC1"] })).problems.join(), /^STRAY {6}US-001-AC1/);
});

test("a deprecated status outside the ddx block retires nothing", () => {
  for (const front of [
    "ddx:\n  id: US-001\n  status: draft\nother:\n  status: deprecated",
    "other:\n  status: deprecated\nddx:\n  id: US-001\n  status: draft",
    "ddx:\n  id: US-001\n  links:\n    - kind: informed_by\n      status: deprecated",
    "status: deprecated",
  ]) assert.deepEqual(report(repo({ front })).problems, UNCOVERED, front);
  assert.deepEqual(report(repo({ body: "\n---\n  status: deprecated\n---\n" })).problems, UNCOVERED);
});
