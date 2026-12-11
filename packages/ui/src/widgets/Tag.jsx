/* A short label that sorts or flags a thing: its status, its category or a brand colour. It is a label, never a
   target, and it always says what it means in words, so colour is never the only signal. Its words sit on a tint of
   its tone with a thin edge of it, for every non-urgent state. solid puts them on the tone itself: tone="caution"
   solid and tone="negative" solid are the two warning tags (the caution colour, and the destructive fill, never
   lightened for dark), for warnings only; info, amber, sky, arctic and navy may be solid for the one tag on a screen
   that marks where someone is (the step in progress). tone="negative", tinted or solid, is for warnings and errors
   only, never a plain category: red is kept for warnings, errors and destructive actions. A category takes
   category-1 to category-6 or a brand tone, and a label in a brand colour may be an InfoPill. */

/* The tones a Tag takes: statuses, six categories (the theme's categorical series, none of them a status), and
   brand colours from the theme's own roles. */
export const TAG_TONES = [
  "neutral", "positive", "caution", "negative", "info",
  "category-1", "category-2", "category-3", "category-4", "category-5", "category-6",
  "amber", "sky", "arctic", "agave", "stone", "navy",
];

/* The tones that may be solid: the statuses that ask for attention and the brand tones whose fill carries words at
   4.5:1. The others stay tinted, whatever solid says. */
export const SOLID_TAG_TONES = ["caution", "negative", "info", "amber", "sky", "arctic", "navy"];

export function Tag({ tone = "neutral", solid = false, children }) {
  const t = TAG_TONES.includes(tone) ? tone : "neutral";
  return <span className={`piq-tag piq-tag--${t}${solid && SOLID_TAG_TONES.includes(t) ? " piq-tag--solid" : ""}`}>{children}</span>;
}
