import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join, posix } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const build = join(root, "build");
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const sha256 = (data) => createHash("sha256").update(data).digest("hex");
const version = readJson(join(root, "packages/tokens/package.json")).version;
let work;
let first;

function buildArchives(out) {
  execFileSync(process.execPath, [join(root, "tools/build-theme-archives.mjs"), "--out", out], { cwd: root });
}

before(() => {
  mkdirSync(build, { recursive: true });
  work = mkdtempSync(join(build, "theme-archive-test-"));
  first = join(work, "first");
  buildArchives(first);
});
after(() => {
  if (work) rmSync(work, { recursive: true, force: true });
});

test("the release set is identical when built twice", () => {
  const second = join(work, "second");
  buildArchives(second);
  const files = readdirSync(first).sort();
  assert.deepEqual(files, readdirSync(second).sort());
  for (const file of files) {
    assert.equal(sha256(readFileSync(join(first, file))), sha256(readFileSync(join(second, file))), file);
  }
});

function verifyArchive(name) {
  const archive = join(first, name);
  const inventory = readJson(`${archive}.manifest.json`);
  assert.equal(inventory.archive, name);
  assert.equal(inventory.sha256, sha256(readFileSync(archive)));

  const members = execFileSync("tar", ["-tzf", archive], { encoding: "utf8" }).trimEnd().split("\n").sort();
  assert.deepEqual(members, Object.keys(inventory.files).sort().map((file) => `package/${file}`));
  const extract = join(work, name);
  mkdirSync(extract);
  execFileSync("tar", ["-xzf", archive, "-C", extract]);

  const pkg = join(extract, "package");
  for (const [file, hash] of Object.entries(inventory.files)) {
    assert.equal(sha256(readFileSync(join(pkg, file))), hash, `${name}: ${file}`);
  }
  return { pkg, files: inventory.files, manifest: readJson(join(pkg, "dist/manifest.json")) };
}

test("inventories cover the full package and each self-contained theme", () => {
  const full = verifyArchive(`ux-builder-tokens-${version}.tgz`);
  assert.ok(full.manifest.themes.length > 1);
  assert.equal(readdirSync(first).length, 2 * (1 + full.manifest.themes.length));
  for (const theme of full.manifest.themes) {
    const { pkg, files, manifest } = verifyArchive(`ux-builder-theme-${theme.name}-${version}.tgz`);
    assert.deepEqual(manifest.themes, [theme]);
    assert.deepEqual(manifest.brands.map(({ name }) => name), [theme.brand]);
    assert.deepEqual(manifest.previewPairs, []);
    assert.deepEqual(Object.keys(files).filter((file) => file.startsWith("dist/themes/")), [`dist/themes/${theme.name}.css`]);
    const resolved = theme.appearances.map((appearance) => `dist/resolved/${theme.name}.${appearance}.json`).sort();
    assert.deepEqual(Object.keys(files).filter((file) => file.startsWith("dist/resolved/")), resolved);
    assert.equal(files["package.json"], full.files["package.json"]);
    assert.ok(Object.keys(files).length < Object.keys(full.files).length);

    const assets = new Set();
    for (const file of Object.keys(files).filter((file) => file.endsWith(".css"))) {
      const text = readFileSync(join(pkg, file), "utf8");
      for (const [, url] of text.matchAll(/url\("(\.{1,2}\/[^"]+)"\)/g)) {
        const asset = posix.normalize(posix.join(posix.dirname(file), url));
        assert.ok(files[asset], `${theme.name}: ${file} requires ${asset}`);
        assets.add(asset);
      }
    }
    assert.deepEqual(Object.keys(files).filter((file) => file.startsWith("dist/brand/") || file.endsWith(".woff2")),
      [...assets].filter((file) => file.startsWith("dist/brand/") || file.endsWith(".woff2")).sort());
  }
});
