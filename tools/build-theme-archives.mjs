import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = join(root, "packages/tokens");
const { values } = parseArgs({ options: { out: { type: "string", default: join(root, "build/theme-archives") } } });
const out = resolve(values.out);
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const pkg = readJson(join(source, "package.json"));
// The tokens builder emits relative artwork and bundled font references as quoted URLs.
const relativeUrl = /url\("(\.{1,2}\/[^"]+)"\)/g;

function copy(from, to, file) {
  const dest = join(to, file);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(from, file), dest);
}

function copyMetadata(dest) {
  for (const file of ["package.json", "README.md", "CHANGELOG.md", ...pkg.files.filter((file) => file !== "dist")]) {
    copy(source, dest, file);
  }
}

function themePackage(full, dest, manifest, theme) {
  copyMetadata(dest);
  const brand = manifest.brands.find(({ name }) => name === theme.brand);
  const designSystems = manifest.designSystems.filter(({ name }) => name === theme.designSystem);
  const css = [
    `themes/${theme.name}.css`,
    `fonts/${theme.name}.css`,
    `brands/${theme.brand}.css`,
    ...designSystems.map(({ name }) => `design-systems/${name}.css`),
    ...readdirSync(join(full, "dist/bridges")).sort().map((surface) => `bridges/${surface}/${theme.name}.css`),
  ];
  for (const appearance of theme.appearances) {
    copy(full, dest, `dist/resolved/${theme.name}.${appearance}.json`);
  }

  const assets = new Set();
  for (const file of css) {
    copy(full, dest, `dist/${file}`);
    const text = readFileSync(join(full, "dist", file), "utf8");
    const absoluteInDist = (url) => posix.normalize(posix.join(posix.dirname(file), url));
    for (const [, url] of text.matchAll(relativeUrl)) {
      const asset = absoluteInDist(url);
      assets.add(asset);
      if (asset.startsWith("fonts/") && asset.endsWith(".woff2")) {
        const family = /^(.+)-latin(?:-ext)?-\d+-normal\.woff2$/.exec(asset)?.[1];
        if (!family) throw new Error(`Cannot identify bundled font licence for ${asset}`);
        assets.add(`${family}.LICENSE`);
      }
    }
    if (file.startsWith("themes/") || file.startsWith("fonts/")) {
      // Keep the aggregate imports available, with URLs relative to dist/.
      const relocated = text.replace(relativeUrl, (_, url) => `url("./${absoluteInDist(url)}")`);
      writeFileSync(join(dest, "dist", `${posix.dirname(file)}.css`), relocated);
    }
  }
  for (const asset of assets) copy(full, dest, `dist/${asset}`);
  writeFileSync(join(dest, "dist/manifest.json"), JSON.stringify({
    ...manifest, themes: [theme], brands: [brand], designSystems, previewPairs: [],
  }, null, 2) + "\n");
}

function pack(dir, staging, name) {
  // npm pack supplies the conventional package/ root and normalized tar metadata.
  const [packed] = JSON.parse(execFileSync("npm", [
    "pack", "--ignore-scripts", "--json",
  ], { cwd: dir, encoding: "utf8" }));
  const archive = join(dir, packed.filename);
  const files = Object.fromEntries(packed.files.map(({ path }) => path).sort()
    .map((file) => [file, sha256(join(dir, file))]));
  const manifest = { archive: name, sha256: sha256(archive), files };
  renameSync(archive, join(staging, name));
  writeFileSync(join(staging, `${name}.manifest.json`), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`${name} (${packed.size} bytes)`);
  return [name, `${name}.manifest.json`];
}

mkdirSync(out, { recursive: true });
const staging = mkdtempSync(join(out, ".build-"));
try {
  const full = join(staging, "full");
  mkdirSync(full);
  copyMetadata(full);
  execFileSync(process.execPath, [join(source, "build.mjs"), "--out", join(full, "dist")], { stdio: "inherit" });
  const manifest = readJson(join(full, "dist/manifest.json"));
  const outputs = pack(full, staging, `ux-builder-tokens-${pkg.version}.tgz`);
  for (const theme of manifest.themes) {
    const dir = join(staging, "theme", theme.name);
    themePackage(full, dir, manifest, theme);
    outputs.push(...pack(dir, staging, `ux-builder-theme-${theme.name}-${pkg.version}.tgz`));
  }
  for (const file of outputs) renameSync(join(staging, file), join(out, file));
} finally {
  rmSync(staging, { recursive: true, force: true });
}
