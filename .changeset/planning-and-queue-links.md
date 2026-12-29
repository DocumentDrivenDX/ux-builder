---
"@ux-builder/ui": minor
---

Board and WorkQueue items can link to their own page (`href`, `onOpen`); a Board card can be fixed in its column (`movable: false`); WorkQueue names its two decisions (`approveLabel`, `rejectLabel`) and says which each item allows, leaving out an action the app gives no handler (`onApprove`, `onReject`, `onAssign`) in place of a button that does nothing; Wizard's review links to each step; ExportDialog takes a `description`.
