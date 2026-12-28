---
"@ux-builder/audit": minor
---

An app without HELIX documents: `assess init` and `assess validate` name the missing documents, strongly recommend creating them before a full assessment, and say the assessment is less definitive without them. The app's owner can choose to go on (`assess init --without-helix`, `helix.assessWithout: true`), with journeys that state a `goal` in place of a story. The report says at its top when an assessment is limited, and why, also when only some documents are missing.
