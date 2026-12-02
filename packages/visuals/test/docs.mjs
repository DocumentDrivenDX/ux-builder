/* Small generic documents for tests that need one shape of drawing, built inline. */

export const visual = (id, kind, form, body) => ({
  umf: "0.10.0", id: `visual:${id}`, vocabularies: { "umf.visual": { version: "1.0.0" } }, modules: [],
  extensions: { "umf.visual": { id, kind, form, title: id, question: "What is drawn?", takeaway: "This drawing.", audience: "executive", source: { path: "test" }, ...body } },
});

/** A sequence with two phases, the first with a long title over narrow columns. */
export const phased = (title = "Collect and approve the weekly figures") => visual("phased", "sequence", "lifelines", {
  sequence: {
    participants: [{ id: "a", label: "A", role: "actor" }, { id: "b", label: "B", role: "own" }, { id: "c", label: "C", role: "store" }],
    messages: [
      { id: "m1", from: "a", to: "b", label: "asks", kind: "call", group: "one" },
      { id: "m2", from: "b", to: "c", label: "reads", kind: "call", group: "one" },
      { id: "m3", from: "c", to: "b", label: "answers", kind: "return", group: "two" },
    ],
  },
  groups: [{ id: "one", label: title, role: "phase" }, { id: "two", label: "Reply", role: "phase" }],
});

/** A zoned drawing whose left-hand lower zone is fed from the last box of the middle tier. */
export const zoned = () => visual("zoned", "flow", "zoned", {
  groups: [
    { id: "top", label: "Top", role: "zone", tier: 1 }, { id: "mid", label: "Middle", role: "zone", tier: 2 },
    { id: "low-a", label: "Lower left", role: "zone", tier: 3 }, { id: "low-b", label: "Lower right", role: "zone", tier: 3 },
  ],
  nodes: [
    { id: "t", label: "Entry", role: "own", group: "top" },
    { id: "s", label: "Saved", role: "own", group: "mid" }, { id: "w", label: "Work", role: "own", group: "mid" },
    { id: "x", label: "Extra", role: "own", group: "mid" }, { id: "c", label: "Catalog", role: "own", group: "mid" },
    { id: "p", label: "Products", role: "platform", group: "low-a" }, { id: "r", label: "Records", role: "store", group: "low-b" },
  ],
  edges: [
    { id: "t--s", from: "t", to: "s", label: "sign up" }, { id: "c--p", from: "c", to: "p", label: "same sign-in" },
    { id: "w--r", from: "w", to: "r", label: "link" }, { id: "x--r", from: "x", to: "r", label: "link" },
  ],
});
