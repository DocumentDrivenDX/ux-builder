---
ddx:
  id: CONTRACT-010
  type: contract
  status: draft
  links:
    - kind: informed_by
      to: FEAT-005
    - kind: informed_by
      to: CONTRACT-003
---

# Theme release archives

## Files and names

Release archives are the distribution channel for themes and assets. Each set
uses the SemVer in `packages/tokens/package.json` and the existing release tag
`@ux-builder/tokens@<version>`. A published version and its files are immutable.

- `ux-builder-tokens-<version>.tgz` contains the full tokens package. It includes
  all theme and preview CSS and JSON, bridges, the theme manifest, bundled
  fonts with licences, and the current brand artwork.
- `ux-builder-theme-<theme>-<version>.tgz` contains the named theme, its
  appearance JSON, bridges, brand and shared design-system CSS, referenced
  local artwork, and its font CSS and bundled font files with licences.
  `themes.css` and `fonts.css` contain only the selected theme's output.
  Its `dist/manifest.json` lists the included theme, brand, and any shared
  design system. It preserves the common token name list and has no preview pairs.
- Every archive has a companion `<archive>.manifest.json`. Its `archive` is
  the archive filename, `sha256` is the lowercase hex digest of the compressed
  bytes, and `files` maps every regular file path to its lowercase hex SHA-256.
  Paths use forward slashes and are relative to the tarball's `package/` root.

Both kinds retain `package/package.json`, the name `@ux-builder/tokens`, and
the existing `package/dist/` layout and exports. For example,
`@ux-builder/tokens/themes/praxis.css` resolves to `dist/themes/praxis.css`
after installation. Use the full archive if the app needs multiple themes
or preview pairs. Fonts declared as externally hosted keep their CSS URLs.

Build locally with `npm run build:theme-archives -- --out <folder>`. The default
folder is `build/theme-archives`. Use an empty folder for a release set. The
command runs the tokens build once. With the same inputs and toolchain, the
archive and manifest bytes are reproducible.

## Version changes

A major release covers removals, renames, or incompatible changes to archive
names, file paths and exports, manifest or resolved JSON shape, theme and
appearance selectors, and public token names or value types. A supported
theme or appearance disappearing is also breaking. Use a minor version for
compatible additions and a patch version for compatible fixes, including
corrections to existing token values. Apps should review visual changes when
updating even across patch releases.

## Checking and updating an app

Pin the version, archive name or URL, and archive SHA-256 from the trusted
release. Check the compressed bytes against the pin before installing or
extracting. Validate that the tarball has exactly the listed regular files
under `package/` and compare their SHA-256 digests with the inventory. Reject
duplicate paths, paths escaping that directory, links and special files.

- With JavaScript tooling, install the verified `.tgz` from a local file, or
  use its pinned release URL as a direct dependency. Commit the dependency
  and lockfile, which records archive integrity. Use the existing package
  imports. To update, verify the new release, change the dependency and digest,
  and regenerate the lockfile.
- Without JavaScript tooling, download and verify with any HTTPS client and
  SHA-256 and tar tools. Copy the needed files, preserving their relative
  paths so CSS can find fonts and artwork. Record the release and archive
  digest along with the paths and digests of the copied files in the app's
  lock file. Compare the copy with that record to detect local edits, and
  compare its version with available releases to find updates. To update,
  verify the new release and replace the files and their lock record together.
