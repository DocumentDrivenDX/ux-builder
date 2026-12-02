---
"@ux-builder/visuals": minor
---

A pipeline given a `width` it is wider than wraps into rows that fit it (ELK's wrapping, tried from two rows up, never with a line through a node); any drawing still wider than the `width` it was asked for returns a `WIDTH_EXCEEDED` warning. New opt-in `legend: true` (CLI `--legend`) draws a key under the drawing for the statuses it uses (built, decided, placeholder, unknown), when it uses any but built.
