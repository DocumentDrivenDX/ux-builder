/* Small generic documents for the layout tests, built inline. */

export const visual = (id, kind, form, body) => ({
  umf: "0.10.0", id: `visual:${id}`, vocabularies: { "umf.visual": { version: "1.0.0" } }, modules: [],
  extensions: { "umf.visual": { id, kind, form, title: id, question: "What is drawn?", takeaway: "This drawing.", audience: "executive", source: { path: "test" }, ...body } },
});

const node = (id, label, extra = {}) => ({ id, label, role: "own", ...extra });

/** A roadmap of three periods; `emphasis` is set on the second span (and the third when `muted`). */
export const roadmap = (second, third) => visual("roadmap", "timeline", "roadmap", { timeline: {
  scale: { kind: "period", periods: [{ id: "p1", label: "One" }, { id: "p2", label: "Two" }, { id: "p3", label: "Three" }] },
  lanes: [{ id: "l1", label: "Lane" }],
  spans: [
    { id: "a", label: "First thing", start: "p1", end: "p1", lane: "l1", status: "built" },
    { id: "b", label: "Second thing", start: "p2", end: "p2", lane: "l1", status: "built", ...(second ? { emphasis: second } : {}) },
    { id: "c", label: "Third thing", start: "p3", end: "p3", lane: "l1", status: "built", ...(third ? { emphasis: third } : {}) },
  ],
} });

/** A five-step pipeline in two groups; `back` adds a labelled return from the last step to the second. */
export const pipeline = (back) => visual("pipeline", "flow", "pipeline", {
  groups: [{ id: "g1", label: "First group", role: "phase" }, { id: "g2", label: "Second group", role: "phase" }],
  nodes: [node("learn", "Learn", { group: "g1" }), node("assess", "Assess", { group: "g1" }), node("engage", "Engage", { group: "g2" }), node("build", "Build", { group: "g2" }), node("run", "Run", { group: "g2" })],
  edges: [
    { id: "learn--assess", from: "learn", to: "assess" }, { id: "assess--engage", from: "assess", to: "engage" },
    { id: "engage--build", from: "engage", to: "build" }, { id: "build--run", from: "build", to: "run" },
    ...(back ? [{ id: "run--assess", from: "run", to: "assess", label: "go round again each year", kind: "return" }] : []),
  ],
});

/** A state machine whose main path is a line, with two ways back and one self-transition. */
export const machine = () => visual("machine", "state", "machine", { state: {
  initial: "visitor", final: ["alumnus"],
  transitions: [
    { id: "t1", from: "visitor", to: "member", event: "creates free account", path: "main" },
    { id: "t2", from: "member", to: "lead", event: "books a call", path: "main" },
    { id: "t3", from: "lead", to: "client", event: "signs a contract", path: "main" },
    { id: "t4", from: "client", to: "alumnus", event: "contract ends", path: "main" },
    { id: "t6", from: "client", to: "client", event: "new statement of work", path: "alternate" },
    { id: "t5", from: "lead", to: "member", event: "not now", path: "alternate" },
    { id: "t7", from: "alumnus", to: "lead", event: "re-assesses", path: "alternate" },
  ],
}, nodes: [node("visitor", "Visitor"), node("member", "Member"), node("lead", "Lead"), node("client", "Client"), node("alumnus", "Alumnus")] });
