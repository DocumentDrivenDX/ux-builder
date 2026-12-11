/* An info pill: a label in a brand colour, in the status pill's shape and spaced capitals but with no dot, its fill
   the colour itself in light and dark. It names a kind of thing (a type, a track, a team), never a status (use
   StatusPill) and never a warning (use Tag tone="caution" or tone="negative"). Soil, navy, iron, shadow, blackwood,
   agave and stone take white words; arctic, sky and mint take Iron words; each clears 4.5:1. There is no red: red is
   kept for warnings, errors and destructive actions. In dark, soil, iron, shadow and blackwood take a 1px edge so
   they show on a dark ground. */

/* The colours an InfoPill takes, from the brand's swatches (brand.swatch-*). */
export const INFO_PILL_COLORS = ["soil", "navy", "iron", "shadow", "blackwood", "agave", "stone", "arctic", "sky", "mint"];

export function InfoPill({ color = "navy", children }) {
  const c = INFO_PILL_COLORS.includes(color) ? color : "navy";
  return <span className={`piq-pill piq-info-pill piq-info-pill--${c}`}>{children}</span>;
}
