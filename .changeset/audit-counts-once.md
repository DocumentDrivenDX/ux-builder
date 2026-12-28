---
"@ux-builder/audit": minor
---

The audit counts a stylesheet's rule once. `token-overrides` and `widget-overrides` were reported again for every page that loads the stylesheet; each is now one finding, with its pages in `urls`, shown once in the report under *On several pages*. A baseline written before this still covers them. `line-length` counts characters on the lines as drawn, a block of text at a time, so a card's title, tags, text and hidden parts no longer add up to one long line.
