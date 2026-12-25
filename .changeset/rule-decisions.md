---
"@ux-builder/ui": minor
"@ux-builder/audit": patch
"@ux-builder/mcp": patch
---

35 new interaction rules (335 in all), decided one by one by the owner on 24 and 25 December 2026. 13 are against dark patterns:
ux-builder does not build a deceptive design whoever asks (`trust.refuse-deceptive`), declining is as easy as accepting,
the way out is as easy as the way in, recurring charges are clear before they start, and the AI does not pressure, flatter
or hide its maker's interest. 21 say when to use each component: which surface, tabs or a segmented control, which message
channel, table, list or cards, what a badge or marker means, how scores are coloured. One keeps vk-synaptiq's
spacing to a 16px grid (`theme.spacing-grid`).

The 62 proposed safety (P1) and accessibility (P2) rules are now accepted. Reworded: `auth.recovery-path` (the person signs
in after a reset, as OWASP advises), `action.looks-clickable` (a page's main link may look like a button),
`color.red-reserved` (low scores may be red) and `text.line-length`: 45 to 75 characters. The audit's `line-length` check now
warns above 75 characters a line, not 80.

The MCP trace no longer counts a rule that is only named in another rule's precedence.
