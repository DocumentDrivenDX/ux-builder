#!/usr/bin/env node
/* Every acceptance criterion is exercised by a test that says so (HELIX
   traceability).

     npm run coverage

   Lists every criterion ID (US-<n>-AC<m>) in docs/helix/01-frame/user-stories/,
   finds "@covers <ID>" citations in tests and checks (anywhere under tools/,
   packages/ and apps/), and fails on a criterion with none, unless
   tools/coverage-exceptions.json lists it with a reason (a criterion checked
   by review or by an on-demand run rather than in CI). A story whose
   frontmatter says "status: deprecated" is retired: what it describes was
   removed, so its criteria are left out, and a test that still cites one is a
   stray. An exception for a
   criterion that is now cited, or that no longer exists, also fails, so the
   list only shrinks. */

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SEARCH = ["tools", "packages", "apps"];
const SKIP = new Set(["node_modules", "dist", "fixtures", "storybook-static", "test-results", "build"]);

/* Only the status in the frontmatter's `ddx` block retires a story: another
   block's status, or a line of the body, says nothing about it. */
export function retired(text) {
  const front = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
  return front ? parse(front[1])?.ddx?.status === "deprecated" : false;
}

export function criteria(root = ROOT) {
  const out = new Map(), STORIES = join(root, "docs/helix/01-frame/user-stories");
  for (const f of readdirSync(STORIES).filter((x) => x.endsWith(".md")).sort()) {
    const story = readFileSync(join(STORIES, f), "utf8");
    if (retired(story)) continue;
    for (const [, id, text] of story.matchAll(/\*\*(US-\d+-AC\d+)\*\* — (.*)/g)) out.set(id, { story: f, text });
  }
  return out;
}

export function citations(root = ROOT) {
  const out = new Map();
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (SKIP.has(e.name) || e.name.startsWith(".")) continue;
      const p = join(dir, e.name);
      if (e.isDirectory()) { walk(p); continue; }
      if (!/\.(m?js|jsx)$/.test(e.name)) continue;
      const text = readFileSync(p, "utf8");
      // One criterion per tag, the pattern HELIX's align check reads.
      for (const [, id] of text.matchAll(/@covers\s+(US-\d+-AC\d+)/g)) {
        if (!out.has(id)) out.set(id, new Set());
        out.get(id).add(relative(root, p));
      }
    }
  };
  for (const d of SEARCH) if (existsSync(join(root, d))) walk(join(root, d));
  return out;
}

export function report(root = ROOT) {
  const acs = criteria(root), cited = citations(root);
  const exceptions = JSON.parse(readFileSync(join(root, "tools/coverage-exceptions.json"), "utf8")).exceptions;
  const excepted = new Map(exceptions.map((e) => [e.id, e]));
  const problems = [];
  for (const [id, { story }] of acs) if (!cited.has(id) && !excepted.has(id)) problems.push(`UNCOVERED  ${id} (${story}): no test cites it`);
  for (const e of exceptions) {
    if (!String(e.reason ?? "").trim()) problems.push(`EXCEPTION  ${e.id}: no reason given`);
    if (!acs.has(e.id)) problems.push(`EXCEPTION  ${e.id}: no such criterion; remove it from tools/coverage-exceptions.json`);
    else if (cited.has(e.id)) problems.push(`EXCEPTION  ${e.id}: now cited by ${[...cited.get(e.id)].join(", ")}; remove it from tools/coverage-exceptions.json`);
  }
  for (const id of cited.keys()) if (!acs.has(id)) problems.push(`STRAY      ${id}: cited by ${[...cited.get(id)].join(", ")}, but no story defines it`);
  return { total: acs.size, cited: [...acs.keys()].filter((id) => cited.has(id)).length, excepted: exceptions.length, problems };
}

/* The same counts, story by story, for the project site's traceability page
   (apps/theme-builder/microsite-data.mjs): each criterion with the tests
   that cite it, or the reason it is excepted. */
export function coverage() {
  const acs = criteria(), cited = citations();
  const exceptions = JSON.parse(readFileSync(join(ROOT, "tools/coverage-exceptions.json"), "utf8")).exceptions;
  const excepted = new Map(exceptions.map((e) => [e.id, e.reason]));
  const byStory = {};
  for (const [id, { story, text }] of acs) {
    (byStory[story] ??= []).push({ id, text, tests: [...(cited.get(id) ?? [])].sort(), exception: excepted.get(id) ?? null });
  }
  return { total: acs.size, cited: [...acs.keys()].filter((id) => cited.has(id)).length, excepted: exceptions.length, byStory, exceptions };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = report();
  for (const p of r.problems) console.log(p);
  console.log(`\n${r.total} acceptance criteria: ${r.cited} cited by tests, ${r.excepted} excepted with a reason.`);
  if (r.problems.length) process.exit(1);
}
