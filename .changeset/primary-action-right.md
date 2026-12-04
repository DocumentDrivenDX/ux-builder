---
"@ux-builder/ui": patch
---

`action.button-order` now names the order: in every row of actions (a dialog or panel footer, a form, a card, a
banner) the primary button is the right-most, and the row grows to the left with the secondary button or buttons, then
the tertiary or text buttons. A lone action sits on the right too; in a right-to-left language, right is the left. It
replaces "following the platform's convention", and its scope widens from dialogs and form footers to every row of
actions. The catalogue, AGENTS.md and the ux-builder-ui skill say the same.
