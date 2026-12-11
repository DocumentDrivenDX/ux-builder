---
"@ux-builder/ui": minor
"@ux-builder/tokens": minor
---

InfoPill in @ux-builder/ui: a label in a brand colour, in the status pill's shape and spaced capitals with no dot,
its fill the colour itself in light and dark. `<InfoPill color="…">` takes soil, navy, iron, shadow, blackwood,
agave and stone (white words) or arctic, sky and mint (Iron words); `INFO_PILL_COLORS` lists them. No red: red is
kept for warnings, errors and destructive actions.

The fills and words come from optional brand tokens `brand.swatch-*` (CONTRACT-001); a brand that sets none gets
the accent and the primary fill with their own words. The optional `pill.info-edge` draws a 1px edge, inside the
pill, around soil, iron, shadow and blackwood; vk-synaptiq sets it to `color.highlight` (Arctic) in dark only. The
contrast gate checks each swatch with its words and the edge on the ground and a card.

vk-synaptiq sets the ten swatches and white, the same in both appearances; every pair clears 4.5:1 (Stone
deepened #7A736D, 4.67:1, is the lowest). The Tag docs now say that tone="negative", tinted or solid, is for
warnings and errors only, never a plain category.
