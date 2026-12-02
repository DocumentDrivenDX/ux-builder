# @ux-builder/visuals

## 0.2.0

### Minor Changes

- 25f40e1: `check` now reports what it missed: a phase title over a lifeline (`TEXT_OVER_LINE`), an edge that meets a group's title, and edge crossings in a `flow/zoned` drawing (budget 0, like the other flow forms). A lifelines drawing moves a phase title clear of the lifelines, or sets it on a plate over them; a zoned header takes the spot fewest lines cross. The layout report gains each box's `z` and a `lifeline` box per participant.
- 9fbe787: A pipeline given a `width` it is wider than wraps into rows that fit it (ELK's wrapping, tried from two rows up, never with a line through a node); any drawing still wider than the `width` it was asked for returns a `WIDTH_EXCEEDED` warning. New opt-in `legend: true` (CLI `--legend`) draws a key under the drawing for the statuses it uses (built, decided, placeholder, unknown), when it uses any but built.

### Patch Changes

- 781d238: Layout fixes: a roadmap span's `emphasis` is drawn (focus in the accent, heavier, bold label; muted quiet); a pipeline's return line no longer opens a gap in the row for its label; a state machine lays out along its main path (cycles broken in the order the states are given), and a self-transition draws a loop with its label above it, not under it.
- Updated dependencies [83040d1]
- Updated dependencies [83040d1]
- Updated dependencies [83040d1]
  - @ux-builder/tokens@2.2.0

## 0.1.1

### Patch Changes

- Updated dependencies [b4678d0]
- Updated dependencies [7d833cd]
- Updated dependencies [3383d93]
  - @ux-builder/tokens@2.0.0
