---
"@ux-builder/tokens": minor
"@ux-builder/ui": minor
---

InfoPill colours (owner, 2026-12-11): too many were near-black. `soil`, `shadow` and `blackwood` are removed, and
`violet`, `pink` and `orange` are added: the hues of Tag's category-1, category-2 and category-4 (series 7, and
series 5 and 2 deepened to 88% and 89% over Iron), each with white words and the same in light and dark. The list
is now navy (the default), iron, violet, pink, orange, agave, stone, arctic, sky and mint. A removed colour, like
any colour the list does not name, now falls back to navy.

The brand tokens follow: `brand.swatch-soil`, `-shadow` and `-blackwood` are replaced by `brand.swatch-violet`,
`-pink` and `-orange` (CONTRACT-001, the brand schema, vk-synaptiq). A brand that sets none still gets the accent
with its words. `pill.info-edge` now draws only around `iron`, the one near-black fill left.

vk-synaptiq's measured words-on-fill contrast: violet 5.77:1, pink 4.63:1, orange 4.59:1; the rest are unchanged.
