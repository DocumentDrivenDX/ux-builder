---
"@ux-builder/tokens": minor
"@ux-builder/ui": minor
---

A warning tone for `Toast` (`tone="warning"`, also through `useToast().show`) and `Tooltip` (`tone="warning"`), from the
optional tokens `toast.warning-bg` / `-fg` and `tooltip.warning-bg` / `-fg` (defaults: `color.status-negative` with
`color.on-accent`, which clear 4.5:1 in every theme). The tooltip's colours are now tokens too, `tooltip.bg` and
`tooltip.fg`, with today's look as their fallbacks. `check.bg` fills an unchecked box or radio button (default: the
field's fill). A theme may draw a dropdown's chevron itself with `field.chevron` (a mask image painted in the field's
ink) and `field.chevron-width`, `-height` and `-inset`; unset, the drawn chevron stays. A theme that sets none of these
looks as before.

vk-synaptiq (owner, 2026-12-10): toasts and tooltips are Iron with white words in light and white with Blackwood words
in dark; their warning tone is Lava with white in both; unchecked boxes and radio buttons are white (Iron in dark); and
a dropdown's chevron is the brand's open chevron (A-003) turned down, 20px wide and 16px in from the field's end.
