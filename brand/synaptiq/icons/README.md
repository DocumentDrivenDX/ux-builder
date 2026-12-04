# Synaptiq icons

Copied from the Synaptiq brand kit (2026-11-19) for the SDK's "synaptiq" icon set: packages/ui/scripts/gen-synaptiq-icons.mjs
turns `library/` into `<Icon name="syn-NN-MMM" />` and into the shared names on a theme whose icon.set is "synaptiq"
(vk-synaptiq). The contact sheet and its build script stay in the brand kit.

- `library/sNN-MMM.svg`: one file per icon from the deck (581 in all), plus the additions below. `NN` is the slide in the brand deck. `MMM` is the icon's place on that slide, counting left to right and top to bottom. Every icon is a filled vector shape in Charcoal (#302A28), so it opens in Illustrator and can be recolored.
- `contact-sheet.pdf`: every icon with its number, one page per slide. Rebuild it with `node build/icon-sheet.js`.

| Slide | Icons | What's on it |
|---|---|---|
| 59 | 81 | Social logos in circles (59-001 to 59-033) and general line icons |
| 60 | 187 | Thin-line arrows, maps, weather, documents, check marks and charts |
| 61 | 129 | Thin-line devices, media, science, layout and office icons |
| 62 | 85 | Money, shopping carts, cloud, social logos in squares and file types |
| 63 | 99 | A slightly heavier business set: awards, people, buildings and tools |
| A | 3 | Additions: icons the deck lacks, drawn for Synaptiq in the style of slides 60–62 (A-001 a double helix, A-002 a bold check for small sizes, A-003 a chevron) |

Slides 60–62 share one line weight. Pick a paper's icons from those slides so the icons match, preferably slide 60, which every section icon in the sample paper comes from. Slide 62's money icons (coins, banknotes, wallets: 62-001 to 62-007, 62-018 to 62-021) have solid filled marks and look heavier than the rest; for cost or pricing, use the price tag 60-186 instead.

To put an icon on a section heading, see "Section icons" in the main README (`# Heading {icon=60-124}` in Markdown).

## Additions

`library/sA-MMM.svg` are icons drawn for Synaptiq where the deck has nothing that fits. They are not in the brand deck, so
they are numbered apart from its slides (`A-001`, `A-002`, …), and drawn to match slides 60–62: filled shapes in Charcoal
(#302A28) on a 25.33-unit square, lines 1.06 units wide, with round ends. Use them like any other icon
(`# Heading {icon=A-001}`).

| Number | What it is | Made by |
|---|---|---|
| A-001 | A double helix (DNA): first drawn for the HELIX skills in Atlas, 2026-11-24 | `python3 build/draw-helix.py 1 6.0 0.06,0.38,0.5,0.62,0.94 1.7 brand/icons/library/sA-001.svg` |
| A-002 | A bold check mark: 60-102's check, its line 3.6 units wide instead of 1.06, for small sizes. **Use it only where the icon is drawn 20 px or smaller** (first for the done marks in Atlas's client portal, white in a green disc, 2026-11-25); above 20 px, use 60-102, whose line weight matches the rest of the set | `python3 build/draw-bold-check.py 3.6 brand/icons/library/sA-002.svg` |
| A-003 | An open chevron pointing right (>): 60-011's chevron, without its circle, at the size of 60-016's triangle (the same box, height and 1.06-unit line, round ends). For the end of a row or link that opens something (first in Atlas, in place of the triangle, 2026-12-03) | `python3 build/draw-chevron.py brand/icons/library/sA-003.svg` |
