---
"@ux-builder/tokens": minor
"@ux-builder/ui": minor
---

`Tag` in `@ux-builder/ui`: a label for a status, a category or a brand colour, its words on a tint of its tone inside a
thin edge of it for every non-urgent state, or on the tone itself (`solid`). Solid caution and solid negative are the
two warning tags, for warnings only; solid negative takes `color.destructive` and `color.on-destructive`, so it is never
lightened for dark. Tones:
neutral, positive, caution, negative, info, category-1 to category-6, and amber, sky, arctic, agave, stone and navy from
the theme's own roles. Its look comes from the optional component tokens `tag.*` (radius, padding, type, tint, edge and
ink shares, the positive hue, and `tag.amber-tint`, `-edge` and `-fg` for the caution colour's two tags); a theme that
sets none gets the `ui.css` fallbacks.

The optional colour role `color.status-caution-ink` (default `color.status-caution`): caution as words and thin marks,
for a brand whose caution colour is a pale fill that cannot be text. The contrast gates check caution in its ink.

vk-synaptiq (owner, 2026-12-10): caution is Amber #FAB219 in both appearances, written in Iron in light; Lava is the
only red, for warnings, errors and destructive actions, and Jasper is gone from the theme; Apricot Ink is no longer a UI
colour (the mark painted flat on dark is Arctic), staying only inside the official logo artwork; and its tags take
Atlas's look (spaced capitals, 8px corners, a teal-green positive), with the caution and amber tags in dark a 10% Amber
tint inside a full Amber edge with Amber words, not a brown tint.
