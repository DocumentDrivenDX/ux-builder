/* Small generic documents for the width and legend tests, built inline. */

export const visual = (id, kind, form, body) => ({
  umf: "0.10.0", id: `visual:${id}`, vocabularies: { "umf.visual": { version: "1.0.0" } }, modules: [],
  extensions: { "umf.visual": { id, kind, form, title: id, question: "What is drawn?", takeaway: "This drawing.", audience: "executive", source: { path: "test" }, ...body } },
});

const STEPS = ["Discover a paper", "Assess it", "See the result", "Save and compare", "Ask for help", "Hold a conversation", "Seventh step", "Eighth step"];

/** A straight pipeline of eight steps (about 1600px on one row). */
export const wide = (status = {}) => visual("wide", "flow", "pipeline", {
  nodes: STEPS.map((label, i) => ({ id: `n${i}`, label, detail: "what happens here", role: "own", ...(status[i] ? { status: status[i] } : {}) })),
  edges: STEPS.slice(1).map((_, i) => ({ id: `e${i}`, from: `n${i}`, to: `n${i + 1}` })),
});

/** A network of two nodes. */
export const small = (a, b) => visual("small", "flow", "network", {
  nodes: [{ id: "a", label: "One", role: "own", ...(a ? { status: a } : {}) }, { id: "b", label: "Two", role: "own", ...(b ? { status: b } : {}) }],
  edges: [{ id: "a--b", from: "a", to: "b", label: "leads to" }],
});
