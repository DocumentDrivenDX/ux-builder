import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = join(root, "packages/tokens");
const { values } = parseArgs({ options: { out: { type: "string", default: join(root, "build/theme-archives") } } });
if (!values.out.trim()) throw new Error("--out requires a directory");
const out = resolve(values.out);
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const pkg = readJson(join(source, "package.json"));
const projectLicences = ["LICENSE-MIT", "LICENSE-APACHE"];
// The tokens builder emits relative artwork and bundled font references as quoted URLs.
const relativeUrl = /url\("(\.{1,2}\/[^"]+)"\)/g;

function copy(from, to, file) {
  const dest = join(to, file);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(from, file), dest);
}

function writeMetadata(dest, theme) {
  mkdirSync(dest, { recursive: true });
  for (const file of pkg.files.filter((file) => file !== "dist")) {
    copy(source, dest, file);
  }
  for (const file of projectLicences) copy(root, dest, file);
  writeFileSync(join(dest, "package.json"), JSON.stringify({ ...pkg, files: [...pkg.files, ...projectLicences] }, null, 2) + "\n");

  const title = theme ? `${theme.title} theme` : "ux-builder themes";
  const usage = theme
    ? `Set \`data-theme="${theme.name}"\` and load \`dist/themes/${theme.name}.css\`
and \`dist/fonts/${theme.name}.css\`. Resolved values by appearance are under
\`dist/resolved/\`.`
    : `See \`dist/manifest.json\` for the themes and their appearances.
Set \`data-theme\` to a theme name and load that theme's CSS from \`dist/themes/\`
and \`dist/fonts/\`. The combined files are \`dist/themes.css\` and \`dist/fonts.css\`.`;
  writeFileSync(join(dest, "README.md"), `# ${title}

ux-builder theme archive, version ${pkg.version}.

${usage}

Follow CONTRACT-010 in ux-builder to verify the archive before extracting it
or installing it as a local \`.tgz\` file.

ux-builder's own files use MIT or Apache-2.0. Bundled font licences are in
\`dist/fonts/\`. Brand names and logos belong to their owners.
`);
}

function normalizeFileModes(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) normalizeFileModes(path);
    if (entry.isFile()) chmodSync(path, 0o644);
  }
}

function themePackage(full, dest, manifest, theme) {
  writeMetadata(dest, theme);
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
  normalizeFileModes(dir);
  // npm pack supplies the conventional package/ root and normalized tar metadata.
  const [packed] = JSON.parse(execFileSync("npm", [
    "pack", "--ignore-scripts", "--json",
  ], { cwd: dir, encoding: "utf8" }));
  const archive = join(dir, packed.filename);
  const files = Object.fromEntries(packed.files.map(({ path }) => path).sort()
    .map((file) => [file, sha256(join(dir, file))]));
  const manifest = { archive: name, version: pkg.version, sha256: sha256(archive), files };
  renameSync(archive, join(staging, name));
  writeFileSync(join(staging, `${name}.manifest.json`), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`${name} (${packed.size} bytes)`);
  return [name, `${name}.manifest.json`];
}

mkdirSync(out, { recursive: true });
const staging = mkdtempSync(join(out, ".build-"));
try {
  const full = join(staging, "full");
  writeMetadata(full);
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
