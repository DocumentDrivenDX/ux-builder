/* An info pill: a label in a brand colour, in the status pill's shape and spaced capitals but with no dot, its fill
   the colour itself in light and dark. It names a kind of thing (a type, a track, a team), never a status (use
   StatusPill) and never a warning (use Tag tone="caution" or tone="negative"). Navy, iron, violet, pink, orange,
   agave and stone take white words; arctic, sky and mint take Iron words; each clears 4.5:1. Violet and pink are
   the hues of Tag's category-1 and category-2; orange is category-4's moved toward amber, so it reads apart from
   Lava. Lava is never a label: it is kept for warnings, errors and destructive actions. In dark, iron, the one
   near-black fill, takes a 1px edge so it shows on a dark ground. A colour the list does not name, including the
   removed soil, shadow and blackwood, falls back to navy. */

/* The colours an InfoPill takes, from the brand's swatches (brand.swatch-*). */
export const INFO_PILL_COLORS = ["navy", "iron", "violet", "pink", "orange", "agave", "stone", "arctic", "sky", "mint"];

export function InfoPill({ color = "navy", children }) {
  const c = INFO_PILL_COLORS.includes(color) ? color : "navy";
  return <span className={`piq-pill piq-info-pill piq-info-pill--${c}`}>{children}</span>;
}
