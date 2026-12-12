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
`@ux-builder/tokens@<version>`.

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
  the archive filename, `version` is the tokens version, `sha256` is the
  lowercase hex digest of the compressed bytes, and `files` maps every
  regular file path to its lowercase hex SHA-256.
  Paths use forward slashes and are relative to the tarball's `package/` root.

Both kinds retain `package/package.json`, the name `@ux-builder/tokens`, and
the existing `package/dist/` layout and exports. For example,
`@ux-builder/tokens/themes/praxis.css` resolves to `dist/themes/praxis.css`
after installation. Use the full archive if the app needs multiple themes
or preview pairs. Fonts declared as externally hosted keep their CSS URLs.
Both kinds include `LICENSE-MIT` and `LICENSE-APACHE` for ux-builder's own
files and each bundled font's licence beside its font files. Brand names and
logos belong to their owners and the ux-builder licence grants no rights to
them.

Build locally with `npm run build:theme-archives -- --out <folder>`. The default
folder is `build/theme-archives`. Use an empty folder for a release set. The
command runs the tokens build once. With the same inputs and toolchain, the
archive and manifest bytes are reproducible. Archived files have mode
`0644`. Build releases from a clean checkout of the release source.

## Version changes

Use a Changeset for `@ux-builder/tokens` for every released change, including
changes that touch only `tokens/` or `brand/`. A change is compatible when
existing valid imports, JSON readers and theme selections still work with
the same meaning. Apps should review visual changes at every update.

- **Major** covers incompatible changes to archive names, public file paths
  and exports, manifest or resolved JSON, and public token names or types.
  Removing or renaming a supported theme or appearance or changing a theme's
  default appearance is major.
- **Minor** covers compatible additions and intentional visual redesigns,
  including a full rebrand that preserves the public interface.
- **Patch** covers compatible corrections to existing theme values, logos
  or fonts. Filenames under `dist/brand/` and font binaries and their
  licences under `dist/fonts/` are implementation details unless documented
  as direct app imports. A compatible fix may rename those files when it
  updates their references. Font stylesheets are public entry points.

## Release authority

The authoritative source is the immutable GitHub release in
`DocumentDrivenDX/ux-builder` for the exact tokens version tag. The
repository's `.github/workflows/release.yml` must build from that tag's
commit and attest the exact bytes of each archive and each companion
manifest with GitHub artifact build provenance. The workflow must attach
both files and their Sigstore bundles (`<file>.sigstore.json`) before
publishing the immutable release. The verified provenance identifies the
source commit. For local builds that share a version, use the archive
digest to distinguish their contents. **Enable immutable releases and wire
up attachment and attestation before the first release that distributes
these archives.** [GitHub artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations)

## Verifying an archive

Set `version` from the app pin and `archive` to the expected filename for its
full or single-theme archive. Download it and its manifest from that exact
release. Verify provenance for both files before accepting the hash list.
With the GitHub CLI, check the immutable release and both attestations.

```sh
repo=DocumentDrivenDX/ux-builder
tag="@ux-builder/tokens@$version"
gh release verify "$tag" --repo "$repo" || exit 1
for file in "$archive" "$archive.manifest.json"; do
  gh attestation verify "$file" --repo "$repo" \
    --signer-workflow "$repo/.github/workflows/release.yml" \
    --source-ref "refs/tags/$tag" || exit 1
done
```

See [GitHub release verification](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/verify-release-integrity) and the [GitHub CLI attestation reference](https://cli.github.com/manual/gh_attestation_verify).

Without `gh`, confirm that the release is marked immutable on GitHub and
download the two Sigstore bundles from the same release. Verify them with
Cosign 3 using Sigstore's public trust roots. [Sigstore guidance for GitHub attestations](https://blog.sigstore.dev/cosign-verify-bundles/)

```sh
repo=DocumentDrivenDX/ux-builder
tag="@ux-builder/tokens@$version"
for file in "$archive" "$archive.manifest.json"; do
  cosign verify-blob-attestation "$file" --bundle "$file.sigstore.json" \
    --type slsaprovenance1 \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    --certificate-identity "https://github.com/$repo/.github/workflows/release.yml@refs/tags/$tag" || exit 1
done
```

Compare the manifest name and version with the app's request. Compare the
archive SHA-256 with the digest from the authenticated manifest and with
any digest already pinned by the app for this release. For example, with
`jq` and `sha256sum`, failing any step stops the update.

```sh
digest=$(jq -er --arg archive "$archive" --arg version "$version" '
  select(.archive == $archive and .version == $version)
  | .sha256 | select(test("^[a-f0-9]{64}$"))
' "$archive.manifest.json") || exit 1
test -z "${pinned_sha256:-}" || test "$digest" = "$pinned_sha256" || exit 1
printf '%s  %s\n' "$digest" "$archive" | sha256sum --check --status || exit 1
tar -xOzf "$archive" package/package.json |
  jq -e --arg version "$version" '.name == "@ux-builder/tokens" and .version == $version' || exit 1
```

Before installing or extracting to disk, check that the tarball has
exactly the listed regular files under `package/`, each with the listed
SHA-256. Reject duplicate paths, paths escaping that directory, links and
special files.

## Updating an app

Pin the version, archive filename and verified SHA-256 in the app. Compare
the pinned version with available releases to find updates.

- With JavaScript tooling, install from the verified local `.tgz` file.
  npm and pnpm record integrity in their lockfiles after resolving the
  archive. The SHA-256 check above is required before installation. Commit
  the dependency and regenerated lockfile, and use the existing imports.
- Without JavaScript tooling, copy the files the app needs, preserving
  their relative paths so CSS can find fonts and artwork. Record the paths
  and digests of the copied files in the app's lock file as well. Compare
  the copy with that record to detect local edits, and replace the files
  and the lock record together when updating.
