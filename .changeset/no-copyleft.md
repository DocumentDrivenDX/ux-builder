---
"@ux-builder/audit": minor
"@ux-builder/visuals": minor
---

Nothing ux-builder ships is under a copyleft licence any more.

- `@ux-builder/audit` no longer depends on axe-core (MPL-2.0). It has its own text contrast check, WCAG 1.4.3, with the
  same `contrast` findings. It also measures text on a button with a one-colour tint over it, which was skipped, so an
  app may see new findings. A finding's selector may read differently: a baseline that holds contrast findings needs
  writing again (`--write-baseline`). The check adds no script to the page, so it works under a strict content security policy.
- `@ux-builder/visuals` no longer depends on elkjs (EPL-2.0 OR GPL-3.0-or-later). `@dagrejs/dagre` (MIT) places the boxes
  and our own code routes the lines. Networks, pipelines, state machines, entities and trees are arranged differently than
  before: look over any drawing you keep as a picture. A pipeline given a width now fits much narrower ones.
