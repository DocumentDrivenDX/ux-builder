/* App modalities (FEAT-014, ADR-032; CONTRACT-005 `supports.modalities`).

   A modality is the kind of experience an app gives its users. Each one
   expands to the axes the rules already use (size classes, inputs, AI roles)
   and names its shell, the components to build with, the rule families that
   apply and the widths the audit inspects (FEAT-014's matrix). */

export const MODALITIES = {
  "responsive-web": {
    label: "Responsive web app (phone to desktop)",
    sizeClasses: ["compact", "medium", "expanded", "large"],
    inputs: ["coarse", "fine"],
    aiRoles: [],
    shell: "AppShell with an empty Home screen",
    components: ["@ux-builder/ui", "@ux-builder/ui/patterns"],
    ruleFamilies: ["nav", "layout", "container", "modal", "action", "feedback", "loading", "screen", "emphasis", "input", "text", "view", "pattern", "flow", "journey", "theme", "form", "data", "search", "auth", "help", "onboarding", "notify", "perf", "platform", "color", "motion", "media", "trust"],
    widths: [390, 768, 1280],
  },
  chat: {
    label: "Chat app (the conversation is the interface)",
    sizeClasses: ["compact", "medium", "expanded"],
    inputs: ["coarse", "fine"],
    aiRoles: ["assistant"],
    shell: "a full-screen Conversation",
    components: ["@ux-builder/ui/assistant"],
    ruleFamilies: ["ai", "feedback", "input", "text", "theme", "color", "motion", "media", "trust"],
    widths: [390, 1280],
  },
  "hybrid-chat": {
    label: "Hybrid chat app (replies include Adaptive Cards and inline UI)",
    sizeClasses: ["compact", "medium", "expanded"],
    inputs: ["coarse", "fine"],
    aiRoles: ["assistant"],
    shell: "a Conversation that renders Adaptive Card parts",
    components: ["@ux-builder/ui/assistant", "@ux-builder/ui/adaptive-cards"],
    ruleFamilies: ["ai", "feedback", "input", "text", "genui", "card", "theme", "color", "motion", "media", "trust"],
    widths: [390, 1280],
  },
};

/* Reserved for later and refused today (ADR-032 rule 1). */
export const FUTURE_MODALITIES = ["ios", "android", "macos", "windows"];

/* Read when a blueprint names none (FEAT-014 edge case). */
export const DEFAULT_MODALITIES = ["responsive-web"];

/* Problems with a list of modality names, as plain-English lines. */
export function modalityProblems(names) {
  if (!Array.isArray(names) || names.length === 0) return [`Name at least one modality: ${Object.keys(MODALITIES).join(", ")}.`];
  const out = [];
  for (const n of names) {
    if (FUTURE_MODALITIES.includes(n)) out.push(`"${n}" is a future modality (native apps are not supported yet). Available now: ${Object.keys(MODALITIES).join(", ")}.`);
    else if (!MODALITIES[n]) out.push(`"${n}" is not a modality. Available now: ${Object.keys(MODALITIES).join(", ")}.`);
  }
  return out;
}

const union = (lists) => [...new Set(lists.flat())];

/* The union of the modalities' axes, components, rule families and widths. */
export function expandModalities(names = DEFAULT_MODALITIES) {
  const ms = names.map((n) => MODALITIES[n]).filter(Boolean);
  return {
    modalities: names.filter((n) => MODALITIES[n]),
    sizeClasses: union(ms.map((m) => m.sizeClasses)),
    inputs: union(ms.map((m) => m.inputs)),
    aiRoles: union(ms.map((m) => m.aiRoles)),
    components: union(ms.map((m) => m.components)),
    ruleFamilies: union(ms.map((m) => m.ruleFamilies)),
    widths: union(ms.map((m) => m.widths)).sort((a, b) => a - b),
  };
}

/* Rule families that apply whatever the modality: the blueprint's own
   validity, the complexity a change adds (FEAT-018 GDL-12), and how the
   design is made, measured, reviewed and audited (the guided session's
   rules) (rulesFor with modalities keeps them; FEAT-014 MOD-06). */
export const SHARED_FAMILIES = ["blueprint", "simplicity", "task", "consistency", "measure", "trace", "audit", "review", "research", "guide", "prototype"];

/* The app frames a person chooses from (US-162; the blueprint's
   supports.frame, AppShell's frame), each with what it is in plain words. */
export const FRAMES = {
  screen: "Just the screen: no top bar or menus; the screen fills the window",
  "top-bar": "A top bar with the app's name and actions (account, theme); no menu",
  "top-nav": "The destinations across a top bar; a bottom bar on phones",
  "side-nav": "A side menu on desktop, a rail on tablets, a bottom bar on phones",
};
/* The frame to recommend for a number of top-level destinations: none or
   one, just the screen; up to five, across the top; more, at the side. The
   person decides. */
export const frameFor = (destinations = 0) => (destinations <= 1 ? "screen" : destinations <= 5 ? "top-nav" : "side-nav");

/* The width the audit inspects each size class at (FEAT-014's matrix). */
export const SIZE_CLASS_WIDTHS = { compact: 390, medium: 768, expanded: 1280, large: 1600 };
export const sizeClassOfWidth = (w) => Object.keys(SIZE_CLASS_WIDTHS).find((k) => SIZE_CLASS_WIDTHS[k] === w) ?? (w < 600 ? "compact" : w < 840 ? "medium" : w < 1440 ? "expanded" : "large");

/* The widths to audit: the modalities' widths, only those of the size
   classes the app chose (CONTRACT-005 supports.sizeClasses) when it names
   any; when none of the modalities' widths is a chosen size class's, the
   chosen ones' own widths. A size class not chosen is never audited. */
export function widthsFor(names = DEFAULT_MODALITIES, sizeClasses = null) {
  const all = expandModalities(names).widths;
  if (!Array.isArray(sizeClasses) || !sizeClasses.length) return all;
  const kept = all.filter((w) => sizeClasses.includes(sizeClassOfWidth(w)));
  return kept.length ? kept : sizeClasses.map((s) => SIZE_CLASS_WIDTHS[s]).filter(Boolean).sort((a, b) => a - b);
}
