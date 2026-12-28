---
"@ux-builder/tokens": minor
"@ux-builder/ui": minor
"@ux-builder/visuals": patch
---

vk-synaptiq matches the Synaptiq Design System in Figma again.

- Fields: a soft 1px edge, the surface as their fill while focused, 16px corners when multi-line, quieter example text, and
  hints and errors at 18px.
- Fields are 48px high (were 44px), the same as buttons, so the two line up side by side; multi-line fields start at 96px
  (were 88px).
- Segmented controls are 48px high with their outline (were 42px), the same as buttons and fields.
- Text buttons are a deeper blue in light (#446075, was #4D728F), so they read at 4.5:1 or more on grey and tinted panels.
- Tables: 20px text in 62px rows, 18px sentence-case column names, white rows and an edge with 8px corners.
- Notices take the status colours (blue, green, Amber, Lava), with an Iron mark on Amber.
- Secondary buttons have an outline of 3:1 or more in light; menus 8px above and below their rows; counts are 14px, and a
  tab's count is the count badge.
- Text runs to about 70 characters a line, not 77 (`size.measure` is 56ch, also in synaptiq); dialogs are narrower with it.
- Spacing keeps to a 16px grid (`theme.spacing-grid`): 16, 32, 48, 64 and 80px, with 8px between closely related items.
  `space.4` is 32px (was 24px); cards and buttons pad 32px (were 27px), fields 16px (were 15.75px), segmented controls
  16px (were 18px). Page margins on a phone are 16px (were 24px).
- Headings use Zilla Slab's real SemiBold; the browser was thickening the 500 weight.

New optional tokens under `field`, `notice`, `tabs` and `table` (CONTRACT-001); a theme that sets none looks as before.
