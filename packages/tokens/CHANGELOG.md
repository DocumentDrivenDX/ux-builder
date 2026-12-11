# @ux-builder/tokens

## 2.6.1

### Patch Changes

- 005aba1: vk-synaptiq's `brand.swatch-orange` moves toward amber so the orange info pill reads apart from Lava (owner,
  2026-12-11): #C55120 becomes #AD6220, series 2 (#D8561F) mixed with 40% Amber (#FAB219), then 70% of that over
  Iron. White words measure 4.62:1. The ui change is to InfoPill's comment and story only.

## 2.6.0

### Minor Changes

- c714078: InfoPill colours (owner, 2026-12-11): too many were near-black. `soil`, `shadow` and `blackwood` are removed, and
  `violet`, `pink` and `orange` are added: the hues of Tag's category-1, category-2 and category-4 (series 7, and
  series 5 and 2 deepened to 88% and 89% over Iron), each with white words and the same in light and dark. The list
  is now navy (the default), iron, violet, pink, orange, agave, stone, arctic, sky and mint. A removed colour, like
  any colour the list does not name, now falls back to navy.
  
  The brand tokens follow: `brand.swatch-soil`, `-shadow` and `-blackwood` are replaced by `brand.swatch-violet`,
  `-pink` and `-orange` (CONTRACT-001, the brand schema, vk-synaptiq). A brand that sets none still gets the accent
  with its words. `pill.info-edge` now draws only around `iron`, the one near-black fill left.
  
  vk-synaptiq's measured words-on-fill contrast: violet 5.77:1, pink 4.63:1, orange 4.59:1; the rest are unchanged.

## 2.5.0

### Minor Changes

- 7c014b3: InfoPill in @ux-builder/ui: a label in a brand colour, in the status pill's shape and spaced capitals with no dot,
  its fill the colour itself in light and dark. `<InfoPill color="…">` takes soil, navy, iron, shadow, blackwood,
  agave and stone (white words) or arctic, sky and mint (Iron words); `INFO_PILL_COLORS` lists them. No red: red is
  kept for warnings, errors and destructive actions.
  
  The fills and words come from optional brand tokens `brand.swatch-*` (CONTRACT-001); a brand that sets none gets
  the accent and the primary fill with their own words. The optional `pill.info-edge` draws a 1px edge, inside the
  pill, around soil, iron, shadow and blackwood; vk-synaptiq sets it to `color.highlight` (Arctic) in dark only. The
  contrast gate checks each swatch with its words and the edge on the ground and a card.
  
  vk-synaptiq sets the ten swatches and white, the same in both appearances; every pair clears 4.5:1 (Stone
  deepened #7A736D, 4.67:1, is the lowest). The Tag docs now say that tone="negative", tinted or solid, is for
  warnings and errors only, never a plain category.

## 2.4.0

### Minor Changes

- cb31a8b: `Tag` in `@ux-builder/ui`: a label for a status, a category or a brand colour, its words on a tint of its tone inside a
  thin edge of it for every non-urgent state, or on the tone itself (`solid`). Solid caution and solid negative are the
  two warning tags, for warnings only; solid negative takes `color.destructive` and `color.on-destructive`, so it is never
  lightened for dark. Tones:
  neutral, positive, caution, negative, info, category-1 to category-6, and amber, sky, arctic, agave, stone and navy from
  the theme's own roles. Its look comes from the optional component tokens `tag.*` (radius, padding, type, tint, edge and
  ink shares, the positive hue, and `tag.amber-tint`, `-edge` and `-fg` for the caution colour's two tags); a theme that
  sets none gets the `ui.css` fallbacks.
  
  The optional colour role `color.status-caution-ink` (default `color.status-caution`): caution as words and thin marks,
  for a brand whose caution colour is a pale fill that cannot be text. The contrast gates check caution in its ink.
  
  vk-synaptiq (owner, 2026-12-10): caution is Amber #FAB219 in both appearances, written in Iron in light; Lava is the
  only red, for warnings, errors and destructive actions, and Jasper is gone from the theme; Apricot Ink is no longer a UI
  colour (the mark painted flat on dark is Arctic), staying only inside the official logo artwork; and its tags take
  Atlas's look (spaced capitals, 8px corners, a teal-green positive), with the caution and amber tags in dark a 10% Amber
  tint inside a full Amber edge with Amber words, not a brown tint.
- cb31a8b: A warning tone for `Toast` (`tone="warning"`, also through `useToast().show`) and `Tooltip` (`tone="warning"`), from the
  optional tokens `toast.warning-bg` / `-fg` and `tooltip.warning-bg` / `-fg` (defaults: `color.status-negative` with
  `color.on-accent`, which clear 4.5:1 in every theme). The tooltip's colours are now tokens too, `tooltip.bg` and
  `tooltip.fg`, with today's look as their fallbacks. `check.bg` fills an unchecked box or radio button (default: the
  field's fill). A theme may draw a dropdown's chevron itself with `field.chevron` (a mask image painted in the field's
  ink) and `field.chevron-width`, `-height` and `-inset`; unset, the drawn chevron stays. A theme that sets none of these
  looks as before.
  
  vk-synaptiq (owner, 2026-12-10): toasts and tooltips are Iron with white words in light and white with Blackwood words
  in dark; their warning tone is Lava with white in both; unchecked boxes and radio buttons are white (Iron in dark); and
  a dropdown's chevron is the brand's open chevron (A-003) turned down, 20px wide and 16px in from the field's end.

## 2.3.0

### Minor Changes

- 4740800: The original Praxis, Praxis v2 and Synaptiq themes stop using red for links, selection, focus and kickers, as color.red-reserved asks, taking the accents their vk- copies already have: the praxis brand (praxis, praxis-carbon, praxis-fluentui, praxis-material) #255FB1 in light and #578EDB in dark, praxis-v2 (praxis-v2-databricks) #2969C2 and #5F94DD, and synaptiq's light appearance Arctic, deepened to #4D728F. Each clears 4.7:1 on every ground and surface. Red stays for errors, destructive actions, the Praxis logo and Synaptiq's critical status.
- cca905d: The original themes are back: databricks, plain, praxis, praxis-carbon, praxis-fluentui, praxis-material, praxis-v2-databricks, synaptiq, ux-builder-databricks and img-8593-databricks, with the brands only they use (databricks, plain, praxis, praxis-v2, synaptiq, ux-builder, img-8593). 2.0.0 removed them when the vk- themes reached main; they return exactly as they were in 1.9.0, beside the vk- themes, which stay the SDK's defaults.

## 2.2.0

### Minor Changes

- 83040d1: Two optional colour roles, `color.destructive` and `color.on-destructive`: the body of a destructive action's button
  (a delete confirmation) and the words on it. A brand that sets neither looks as before (they equal
  `color.status-negative` and `color.on-accent`). vk-synaptiq sets Lava #DB1F26 with white in both appearances, so its
  destructive buttons stay Lava in dark while its red text keeps the lighter, readable tint.
- 83040d1: Optional colour roles `color.selected` (default `color.structure`) and `color.stance-recommended`, `-conditional`,
  `-watch` and `-avoid` (defaults: the positive, info, caution and negative statuses), and the component token
  `button.height-small` (default 26px). A theme that sets none looks as before. vk-synaptiq takes the Synaptiq Figma
  library's decisions: a darkened-Arctic selection (#527693) for checks, radios and switches with a white thumb, 8px
  control, notice and menu corners, a 2px invalid-field edge, a brighter dark card outline (#616161), 32px small buttons,
  and its stance colours (Agave, darkened Arctic, deepened Stone, Lava).

### Patch Changes

- 83040d1: vk-synaptiq: Secondary buttons have an Arctic (`color.highlight`) outline at rest and on hover, as in the Synaptiq Figma
  library; the Jasper label still names the button.

## 2.1.1

### Patch Changes

- 7fe3c62: vk-synaptiq keeps Atlas's sizes at the browser's 16px root: button and segmented-control words, table text and cell
  padding, card, button and field padding, badge text, menu padding, the side navigation's width and bar height, the
  content widths and the touch target are each 12.5% larger than the SDK's defaults, as Atlas drew them at its former
  18px root. The gap under a page title is 16px, on the spacing scale.

## 2.1.0

### Minor Changes

- fd2a663: vk-synaptiq takes Atlas's look: neutral greys and Iron text in light; Blackwood, Shadow and Iron with Sky in dark; Lava
  for errors; Sky primary fills, Arctic highlights and titles, and an Agave scale; a spacing scale of 8, 8, 16, 24,
  32, 48, 64 and 80px; pill controls; a major-second type scale from a 20px body; 20px card corners; edgeless fields; and
  32px checkboxes with 8px corners, checked in Arctic with a white check.
  
  Four optional brand colour roles, each defaulting to what the SDK drew before, so other brands look the same:
  color.primary-fill and color.on-primary-fill (the primary button and a chosen segment), color.highlight and
  color.sequential; and page-header.title-fg, the page title's colour.
  
  A "synaptiq" icon set: on a theme whose icon.set is "synaptiq" (vk-synaptiq), the shared names draw in the Synaptiq
  brand's icons, filled in the text colour. Every icon of the brand library (581, brand/synaptiq/icons) draws by its
  number, <Icon name="syn-60-031" />, in any theme; Icon loads the library on first use. @ux-builder/ui/icons/synaptiq
  exports it for apps that want it in the bundle from the start.

## 2.0.0

### Major Changes

- 7d833cd: On the vk/adjustments branch, only the vk- themes remain: vk-databricks, vk-plain, vk-praxis, vk-praxis-carbon, vk-praxis-fluentui, vk-praxis-material and vk-synaptiq. The original themes, vk-ux-builder-databricks, vk-praxis-v2-databricks, vk-img-8593-databricks and the brands only they used are removed; the SDK's defaults (wireframes, prototypes, create-app, lint, Storybook, the site) now name vk- themes. The vk- themes on a shared design system sit on vk- copies of it (vk-databricks, vk-material, vk-fluent, vk-carbon), so their shape and spacing can change without touching the shared ones. A theme's icon set now comes from its design system's icon.set token (manifest iconSet), so a renamed copy keeps its set.

### Minor Changes

- b4678d0: The vk- themes stop using red for links, selection, focus and kickers, as color.red-reserved asks: the vk-praxis brand (vk-praxis, vk-praxis-carbon, vk-praxis-fluentui, vk-praxis-material) and vk-praxis-v2 take a blue accent, and vk-synaptiq's light appearance takes Arctic, deepened to read as text. Each new accent clears 4.7:1 on every ground and surface in its appearance. Red stays for errors, destructive actions, the Praxis logo and Synaptiq's critical status. The original themes are unchanged.
- 3383d93: Adds a vk- copy of every theme (10) and of the brand each one uses (7), so they can be adjusted on the vk/adjustments branch without changing the originals. Each copy starts identical to its original.

## 1.9.0

### Minor Changes

- 569c525: The `plain` theme has a dark appearance (ADR-043), so a guided prototype for a product used in dark rooms can show dark before any brand theme exists. It inverts plain's grays and blue and clears 4.5:1 in every pairing.

## 1.8.0

### Minor Changes

- 7f35781: Add the `img-8593-databricks` theme: the `img-8593` brand (made in the theme builder from the client's logo) on the databricks design system, light by default. Select it with `data-theme="img-8593-databricks"`. `@ux-builder/ui`'s catalogue and agent guidance list it.

## 1.7.0

### Minor Changes

- efac8f8: Diagram and data-visualization tokens in every theme and appearance (FEAT-017; US-112, US-113). The new tokens add nothing to existing names or values:
  
  - Status: `--piq-color-status-positive`, `-caution`, `-negative`, `-info`, each with a `-subtle` fill. Each status colour clears 4.5:1 as text on the ground and a card, and 3:1 as a mark on its own fill.
  - Series: `--piq-color-series-1` … `-8`. These are blue, orange, aqua, yellow, magenta, green, violet and red, in a fixed colour-vision-safe order. Each clears 3:1 on the ground, a card and the deepest region.
  - Diagrams: `--piq-color-diagram-region-1` … `-3` (tints of the ground), `--piq-color-diagram-edge`, `-edge-strong` and `-edge-muted`, and `--piq-color-lifecycle-placeholder`, `-decided` and `-unknown`.
  - Shape: `--piq-size-diagram-stroke`, `--piq-size-diagram-stroke-strong` and `--piq-radius-diagram-node`, set per design system. Carbon draws square nodes with 1px strokes, Fluent 4px corners, Material 12px, and Databricks 8px.
  - A brand may set its own status or series colour per appearance (`appearances.<ap>.color.status-*`, `series-*`). Otherwise it gets the SDK's defaults from `tokens/dataviz.json`.
  - `npm run contrast` checks the new pairings in every theme, appearance and preview pair. It also checks that neighbouring series stay at least 8 ΔE apart under simulated protanopia and deuteranopia, and that the region tints deepen from the ground.

## 1.6.0

### Minor Changes

- 4803047: Give the `synaptiq` brand its logo, mark and favicon, from the Synaptiq logo pack: the full-colour horizontal logo and logomark in light, the Apricot and white versions in dark. `<Logo />` now draws the artwork instead of a text wordmark, and `ThemeProvider` sets the butterfly mark as the tab icon.

## 1.5.0

### Minor Changes

- 9e12240: Add the `ux-builder-databricks` theme: the `ux-builder` brand (made in the theme builder from the client's logo) on the databricks design system, light by default. Select it with `data-theme="ux-builder-databricks"`. `@ux-builder/ui`'s catalogue and agent guidance list it.
