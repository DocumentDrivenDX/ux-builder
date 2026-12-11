# @ux-builder/ui

## 0.23.1

### Patch Changes

- 005aba1: vk-synaptiq's `brand.swatch-orange` moves toward amber so the orange info pill reads apart from Lava (owner,
  2026-12-11): #C55120 becomes #AD6220, series 2 (#D8561F) mixed with 40% Amber (#FAB219), then 70% of that over
  Iron. White words measure 4.62:1. The ui change is to InfoPill's comment and story only.
- Updated dependencies [005aba1]
  - @ux-builder/tokens@2.6.1

## 0.23.0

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

### Patch Changes

- Updated dependencies [c714078]
  - @ux-builder/tokens@2.6.0

## 0.22.0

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

### Patch Changes

- Updated dependencies [7c014b3]
  - @ux-builder/tokens@2.5.0

## 0.21.0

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

### Patch Changes

- Updated dependencies [cb31a8b]
- Updated dependencies [cb31a8b]
  - @ux-builder/tokens@2.4.0

## 0.20.3

### Patch Changes

- 8fc6439: A new rule, `action.toggle-stays-put`: a control that opens and closes something in place (a drop-down, an expandable
  card, row or section, an accordion, Show more or Expand all) keeps its place and its size, closed and open. What it opens
  appears beyond it; a label that changes with the state is as wide as the longer; a badge that goes once open leaves its
  room. The rules workbook has it too (300 rules), and is brought up to date with `rules.json` for the eleven rules changed
  since it was last synced (`action.button-order`, nine `theme.*` rules and `color.red-reserved`).

## 0.20.2

### Patch Changes

- 1f2c82f: `action.button-order` now names the order: in every row of actions (a dialog or panel footer, a form, a card, a
  banner) the primary button is the right-most, and the row grows to the left with the secondary button or buttons, then
  the tertiary or text buttons. A lone action sits on the right too; in a right-to-left language, right is the left. It
  replaces "following the platform's convention", and its scope widens from dialogs and form footers to every row of
  actions. The catalogue, AGENTS.md and the ux-builder-ui skill say the same.

## 0.20.1

### Patch Changes

- af1d9bd: vk-synaptiq: the chevrons (`chevron-right`, `chevron-down`, `chevron-up`, `chevron-left`) are the Synaptiq brand's open
  chevron, A-003 (60-011's chevron without its circle, at the size of 60-016's triangle), turned for each direction, in
  place of the filled triangles. The brand library's additions A-001 (a double helix), A-002 (a bold check for 20 px and
  below) and A-003 are in `brand/synaptiq/icons/library`, as `syn-A-001` to `syn-A-003`.

## 0.20.0

### Minor Changes

- dce9f84: Ten of the proposed theme and colour rules get an automated check, a new `theme` kind of check that measures a theme's resolved tokens in each appearance: `color.red-reserved`, `theme.focus-ring`, `theme.small-text-floor`, `theme.contrast-margin`, `theme.text-tiers`, `theme.structure-accent-distinct`, `theme.surface-separation`, `theme.dark-appearance`, `theme.weights` and `theme.families-limited`. They stay proposed and keep their review check for what a theme's tokens cannot show; the token-level lint checks they were waiting for leave their planned checks. `npm run theme-rules` runs them on every theme, original and vk- alike, and reports what each one finds; what the themes did when the checks arrived is recorded in a baseline that can only shrink.

### Patch Changes

- Updated dependencies [4740800]
- Updated dependencies [cca905d]
  - @ux-builder/tokens@2.3.0

## 0.19.0

### Minor Changes

- 83040d1: Optional colour roles `color.selected` (default `color.structure`) and `color.stance-recommended`, `-conditional`,
  `-watch` and `-avoid` (defaults: the positive, info, caution and negative statuses), and the component token
  `button.height-small` (default 26px). A theme that sets none looks as before. vk-synaptiq takes the Synaptiq Figma
  library's decisions: a darkened-Arctic selection (#527693) for checks, radios and switches with a white thumb, 8px
  control, notice and menu corners, a 2px invalid-field edge, a brighter dark card outline (#616161), 32px small buttons,
  and its stance colours (Agave, darkened Arctic, deepened Stone, Lava).

### Patch Changes

- 83040d1: Two optional colour roles, `color.destructive` and `color.on-destructive`: the body of a destructive action's button
  (a delete confirmation) and the words on it. A brand that sets neither looks as before (they equal
  `color.status-negative` and `color.on-accent`). vk-synaptiq sets Lava #DB1F26 with white in both appearances, so its
  destructive buttons stay Lava in dark while its red text keeps the lighter, readable tint.
- Updated dependencies [83040d1]
- Updated dependencies [83040d1]
- Updated dependencies [83040d1]
  - @ux-builder/tokens@2.2.0

## 0.18.0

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

### Patch Changes

- Updated dependencies [fd2a663]
  - @ux-builder/tokens@2.1.0

## 0.17.0

### Minor Changes

- 9bb6d47: The interaction rules grow from 107 to 299. 192 proposed rules (marked `status: "proposed"`, reviewed until their planned checks are built) cover forms, input, text, trust and dark patterns, data display, search, media, notifications, AI and agents, the guided session, and the theme review's findings. Every rule now has a priority from P0 (Gate) to P6 (Refinement), and may name the rules it depends on and the rules it takes precedence over; `rules.json` describes the levels and the order that settles a clash, and the rules check fails a missing rule, a dependency cycle or a rule that takes precedence over a higher-priority one.
- 7d833cd: On the vk/adjustments branch, only the vk- themes remain: vk-databricks, vk-plain, vk-praxis, vk-praxis-carbon, vk-praxis-fluentui, vk-praxis-material and vk-synaptiq. The original themes, vk-ux-builder-databricks, vk-praxis-v2-databricks, vk-img-8593-databricks and the brands only they used are removed; the SDK's defaults (wireframes, prototypes, create-app, lint, Storybook, the site) now name vk- themes. The vk- themes on a shared design system sit on vk- copies of it (vk-databricks, vk-material, vk-fluent, vk-carbon), so their shape and spacing can change without touching the shared ones. A theme's icon set now comes from its design system's icon.set token (manifest iconSet), so a renamed copy keeps its set.

### Patch Changes

- Updated dependencies [b4678d0]
- Updated dependencies [7d833cd]
- Updated dependencies [3383d93]
  - @ux-builder/tokens@2.0.0

## 0.16.0

### Minor Changes

- cae0267: The blueprint can say what VIP List's person meant (session 2). `screens[].entry` (`link`, `scan`, `message`) marks a screen entered from outside the app: `flow.reachable` starts from it. `screens[].frame` gives one screen its own frame (a door page with no tabs). A screen may declare states of its own, with `stateNotices` saying what each shows; wireframes, prototypes and the generated app draw the notice over the screen, and a state with no notice is refused. `screens[].users` names who a screen is for, and the new rule `nav.audience` warns when a destination leads to screens for other users (agents finishing alone put promoters' screens in the guest app's tabs). The design skill asks who each part is for.
- 3eadaa1: `ux-builder-blueprint prototype --explore` no longer waits for the modality: before the person chooses it (step 5), an alternative is drawn on the step prototypes' defaults and the command says so, so alternatives can be clicked at step 4. `wireframes` still waits. `@ux-builder/design` exports `withDefaults`.
- 718f5be: Finish for me (US-171, ADR-043): `ux-builder-design finish --answer "<their words>"` writes everything downstream from the agent's draft when the person stops being guided: the brief, wireframes, a step prototype and its check, a test kit, and the HELIX documents, applied directly and marked `ux-builder.assumed: true` with a note under the title. It refuses a blueprint with errors or a job no task serves, skips the core checkpoints not answered (never passes them), and writes `docs/ux-builder/finish-summary.md`: what the person confirmed, what was assumed, what to check first, what was not done. `status` says the design was finished with assumptions. `@ux-builder/ui` exports `./blueprint/wireframes`.
- b691719: The person's time goes where only they can help (VIP List session 2). `intake` also asks how often each kind of person comes back and on what device, what each must and must not give, and the business rules (confirmed instead when HELIX defines them). The new `ux-builder-design scope` lists the stories with their criteria, the screens, the destinations and what people must and may give, for the person to cut before the design grows. The skill makes steps 1 to 3 the person's and runs steps 4 to 6 as one batch of defaults with the prototype at the end. `@ux-builder/ui` exports `./blueprint/samples`.
- 0199ed8: One prototype that grows (VIP List session 2, where the step prototype showed "Item 1" and "Field 1" and stopped changing after step 3). Wireframes and step prototypes draw each screen with its own content: list columns and rows, detail fields and form fields from its content labels, with product-neutral sample values (names, phones, dates, times, cities, counts) and form controls by what each label asks for. Once the app is built, `ux-builder-design prototype --step` builds it and the check audits its routes, so from step 6 the prototype the person uses is the one checked. The audit's `serveFolder` serves an app's routes (`spa`).
- d406dd0: A prototype ends every guided step (US-170, ADR-043). `ux-builder-design prototype --step` draws the current step's prototype in `docs/ux-builder/prototypes/step-<n>/`, assuming the modality, size classes, input types, frame, theme (`plain`) and appearance the person has not chosen yet and recording each as an assumption, instead of refusing. `--check` serves the prototype locally, runs the UI audit on every page (its own toolbar left out) and the deterministic heuristics, and writes `check-<round>.json`; from step 5 it asks for the journey walk too. Wireframes and exploratory prototypes take an appearance; the audit exports `serveFolder`; `resolveAppearance` takes the themes to resolve against.
- 99979dc: After VIP List session 4 (US-174): the intake asks what each person needs to see about the others, and the blueprint rule `content.asked` warns about a person's name, phone, email, birth date or address shown but asked for nowhere. The journey walk also taps a list's first row. Status at step 4 names `step batch`, and the theme never blocks. `Logo` takes `fallback="none"`, and an app built from a design shows its own name in its header without the theme's title. Events are logged with their time of day, and a bare date never moves a measured span (the batch logged one, and session 4 read 13 minutes to its first prototype for 3).
- 8fcc754: What VIP List sessions 3 and 4 needed (US-173). `ux-builder-design step batch` records the person's one answer to steps 4 to 6. From step 5 the step check walks every journey in a browser (`walkJourneys` in `@ux-builder/audit`), and a step's first check reuses an earlier step's audited pages or the same app bundle. A report merges participants with the same problem into one finding. The lint lets a QR code or barcode marked `data-graphic` keep its own `<svg>` and black and white. In the blueprint, `stateNotices` take the `values` a state changes, and content items may be marked `compact` for phone lists (the first three otherwise); an error notice holds back the screen's main action. Drawn prototypes show each screen's other actions, a readable bar in dark, and counts that say what they count. An app built from a design takes the design's appearance and audits every designed screen; its business-rule notes show only from the prototype controls, and a form's main action follows its fields. A journey that ends where it started is no longer scored as "0 moves would do", alternatives are drawn in the design's appearance, and test-kit goals keep their verb.

### Patch Changes

- 01510d3: `ux-builder-blueprint prototype --explore --alternative <name>` of the chosen alternative draws the app's blueprint when it has changed since the choice, and says so, instead of the stale alternative file (VIP List session 1 prototyped an out-of-date copy and had to rebuild it).
- d339f87: `ux-builder-blueprint propose` fills every placeholder in HELIX 0.20's document locations (`{n}`, `{nn}`, `{feature}`, `{view}` as well as `{id}`, `{name}`, `{screen}`), so journey maps and wireframes get real file names and each view its own file; a location left with a placeholder is reported and not written. `finish` had written journey maps as `UJM-{n}-….md` and every wireframe to one path.
- ff74560: A journey step may name a state of the screen's own (such as `already-used`), as long as the screen declares it; the blueprint check now understands `anyOf` in its schema, so a badly named state (not lowercase with dashes) is refused instead of passing unchecked. Found in VIP List session 3.
- Updated dependencies [569c525]
  - @ux-builder/tokens@1.9.0

## 0.15.0

### Minor Changes

- 2fea36b: ux-builder writes into HELIX's documents and keeps none of its own (ADR-042; needs HELIX v0.20.0's UX types and sections).
  
  `@ux-builder/design` (breaking): UX decisions are proposed as HELIX ADRs tagged area:ui (`decision add`, `decision status`), experiments are DDx beads (`experiment start|end`), experience principles go in principles.md (`principle add`), users, needs and tasks are rows of the PRD's User Segments and User Needs and a feature's Task Model (`segment add`, `need add`, `task add`), and research is a study's HELIX research plan (`evidence add|claim|excerpt --study`, `test-kit --study`, `transcript add --study`, `observe import --study`). Test-session material, evaluation reports and insight exports are run output in the gitignored `docs/ux-builder/runs/`; `insights` proposes Journey Funnels for the metrics dashboard; approving the coverage map proposes the solution design's Experience Traceability; the brief is compiled from HELIX and says where each section comes from. Every change to HELIX is a proposal the person applies. The baseline command and the users, jobs, ux-decision, research-evidence, test-kit, usability-evaluation-report, insights, experiment and baseline document types are gone; `migrate` proposes an app's old documents into HELIX. A person sees HELIX's IDs and names only.
  
  `@ux-builder/ui`: `ux-builder-blueprint propose` fills HELIX's user-flow, wireframe and user-journey-map types and DESIGN.md's modalities, size classes and app frame; its draft types are gone. Blueprint tasks take their Task Model key and cite needs and users by name; journeys may be named without the `J-` prefix; a project rule names its principle by its words. The layout gains `runs`.
  
  `@ux-builder/audit`: `reports.html` lists every run by path, copying nothing in; journeys may be named without `J-`. The assessment's `report.md` is a ux-builder usability assessment report (`ux-builder:` frontmatter, `type: usability-assessment-report`) rather than claiming a HELIX type, and is no longer drafted from a HELIX template.
  
  `@ux-builder/create-app`: a created app gitignores `docs/ux-builder/assessments/` and `docs/ux-builder/runs/`, never overwrites an existing concerns.md, and names its starter journey `start`.
  
  `@ux-builder/trace`: a decision event's `ux` may be a HELIX ADR (`ADR-<nnn>`); older `UXD-<n>` traces stay valid.
  
  `@ux-builder/mcp`: `trace` describes study task keys and ADR IDs.

## 0.14.1

### Patch Changes

- 7f35781: Add the `img-8593-databricks` theme: the `img-8593` brand (made in the theme builder from the client's logo) on the databricks design system, light by default. Select it with `data-theme="img-8593-databricks"`. `@ux-builder/ui`'s catalogue and agent guidance list it.
- Updated dependencies [7f35781]
  - @ux-builder/tokens@1.8.0

## 0.14.0

### Minor Changes

- 4350756: The app frame is the person's choice (US-162, ADR-041). AppShell takes `frame`: `screen` (the content alone), `top-bar` (no navigation), `top-nav` (destinations across the top, a bottom bar on phones) or `side-nav` (the default). The blueprint records it in `supports.frame` and `check` warns when it no longer fits the destinations; wireframes, prototypes and the built app are drawn in it; `ux-builder-design modality` asks for it with the modality and recommends one from the destinations; the audit judges it by outcome.

### Patch Changes

- 88942e5: The guided design holds up in a real session (US-161): a re-wrapped paragraph or moved bold marker keeps an approval; core-2 leads to step 5; a changed item or the coverage map is approved again only after it is shown; metrics count the person's approvals per answer, start testing only at a step 7 the loop stays at, and count format-only reopenings; `evidence claim contradict` records a contradiction and asks; `validate` warns about unasked contradictions and a brief calling a dropped story confirmed. The prototype toolbar is folded and names journeys by goal, and a screen with no sample of its own is drawn from its content.

## 0.13.0

### Minor Changes

- f11e073: Lessons from the first guided session (FEAT-018 GDL-82). `ux-builder-design explain <ID>` says what an ID such as U-1, J-1, J-find, T-2 or BR-1 names and where it lives, and `explain ids` lists every kind; the overview mentions them and the guide never shows a bare ID. HELIX stories are read without a type tag, and a near-miss tag such as `user-story` is read as `user-stories` and reported; the guides never hand the person a command to edit HELIX or guess a HELIX field. Asked for an audit, the guides ask whether the person wants the UI audit, the usability assessment, or both. The assessment's manifest and runs and the UI audit's report now live under `docs/ux-builder/` (`ux-assessment.yml`, `assessments/`, `audit-report/`), the manifest's paths still relative to the app; an app that keeps them at its top keeps working, `status` lists them and `ux-builder-design migrate` moves them.
- 309ec20: The person's time goes to decisions (FEAT-018 GDL-83, ADR-040). Review comes in three tiers: the foundations (brief, target users, jobs, stories, business rules, decisions) a table per kind (`ux-builder-design review table <kind>`, `review approve --kind <kind>`); what is built from them as one coverage map with its exceptions (`review map`, `review approve map [--accept <exception>]`); records need no approval. An approval holds through changes of frontmatter and formatting, and a change of meaning comes back as a diff. `intake` asks the open questions together after reading what exists, and `status` shows the decisions left before the first prototype. `evidence claim add|verify` grounds each claim in its source, and `validate` warns about an unchecked one that changes the design's direction. `proposals preview` and `proposals apply --accepted <ids>` apply HELIX proposals all or nothing, renumbering a clashing ID. `advance --until-decision` does the safe work and names the next decision. `metrics` measures the session against its targets. The build in place generates a working journey skeleton from the chosen blueprint (`create-app --prototype` regenerates it) and no longer adds starter HELIX documents that clash with the design's. The responsive-web verdict is judged by outcome at the chosen size classes (`ux-builder-audit --size-classes`); every report is listed on `docs/ux-builder/reports.html` (`ux-builder-audit reports`); and `ux-builder-audit doctor` checks the installed packages agree.

## 0.12.1

### Patch Changes

- a2aef96: Alignment fixes for the guided design (FEAT-018). `ux-builder-design step` no longer moves past a step that `core-1`, `core-2` or `core-3` closes until that checkpoint has passed or been skipped (exit 2), as CONTRACT-008 says. In an app on the `docs/ux-builder/` layout, `ux-builder-audit assess heuristics` and `assess hierarchy` now find the blueprint there instead of silently running without one. The package exports `./artifacts/*`; its output schema covers every command; messages and the MCP `design_status` description no longer name `docs/ux/`. The SDK's agent guidance names the blueprint's current path, and the skill's activity table uses the eight steps' names.

## 0.12.0

### Minor Changes

- f701d1a: The design work lives under `docs/ux-builder/` (FEAT-018 GDL-80): the design documents, the blueprint and its alternatives (`blueprint/`), exploratory prototypes (`prototypes/`), HELIX proposals (`helix-proposals/`), comparisons, drawings and wireframes. New apps from create-app put the blueprint at `docs/ux-builder/blueprint/app.blueprint.json`, and the blueprint CLI, the audit and the MCP server look there by default. An app on the old layout keeps working where it is, each command says so, and `ux-builder-design migrate [--dry-run]` moves it with `git mv` and rewrites the app's references. `ux-builder-design modality` records the person's answer on modality and screen sizes; in a guided app `ux-builder-blueprint wireframes` and `prototype --explore` wait for it, and ask again when the blueprint's supports change.

### Patch Changes

- 3a6a4c0: Business rules in the task model (FEAT-018 GDL-78): rules stay defined once in HELIX as `**BR-<n>** — <rule>`; blueprint tasks and journey steps cite them (`rules`), and the blueprint's `businessRules` says how the user meets each (trigger, before, blocked, recover), in the blueprint schema. `ux-builder-design validate` fails a cited rule HELIX does not define or whose experience is not designed; `test-kit` adds a task per rule in its trigger situation; `report` shows how people fared with each rule and lists untested ones; `trace` and `impact` follow rules to their tasks, journeys and screens.

## 0.11.1

### Patch Changes

- 4887401: Target users are evidence-backed records (FEAT-018 GDL-77): `docs/ux/users.md` holds a row per user (`U-<n>`) with its context, needs, the jobs it holds with an importance for each, and evidence, confidence and status, checked by `validate`. The brief's Target users comes from it; blueprint tasks name the users they serve (`tasks[].users`, in the blueprint schema); the test kit's screener asks about each user and its context, scenarios say who each task is for, and the observation sheet has a `user` column, which the evaluation report breaks its measures down by; `trace U-<n>` follows a user to its jobs, tasks and journeys; `status` counts target users.

## 0.11.0

### Minor Changes

- b621adc: `ux-builder-blueprint alternative new|choose` makes alternative blueprints (`app.blueprint.<name>.json`) and records the choice and its reason in the design state; `score` gives each journey's predicted effort; `compare` writes one page comparing alternatives for the same tasks, marking the best per task and dimension, with the agent's judgments labelled preliminary. MCP gains `score_blueprint` and `compare_blueprints`.
- 041e1b1: Screens may declare `purpose`, `content` (the information on them, highest priority first) and `interactionKinds`. New warnings: `screen.purpose` (once a blueprint models tasks or content) and `consistency.same-kind` (two tasks handle the same kind of interaction with different patterns). Wireframes show each screen's content in its order, and `propose`'s wireframe drafts list its purpose and content.
- 73599b0: `ux-builder-blueprint check --diff <base>` reports the complexity a change adds per journey (screens, steps, required inputs and decisions added and removed) and warns, with the new rule `simplicity.delta-decided`, when a journey grows with no recorded decision naming the addition. Journey steps may declare `inputs` (`required`, `inferable`), `decision` and `system`. `complexityDelta`, `deltaFindings`, `journeyLoad` and `stepKey` are exported from `@ux-builder/ui/blueprint`.
- 11e98a6: Blueprints may hold a task model, `tasks[]` (goal, jobs, trigger, inputs, system and user actions, success criteria, exceptions, subtasks, interaction kinds), and journeys name the task they realize. New checks: `journey.task-exists` (error) and `task.realized` (warning). `ux-builder-blueprint simplify` (and MCP `simplify_blueprint`) proposes inputs to infer, decisions to default, steps to combine and hops to remove, changing nothing.
- 0e3e6e7: `@ux-builder/ui/blueprint/prototype` and `@ux-builder/ui/blueprint/propose` are exported for the guided design loop. MCP gains `design_impact` and `design_trace` when the app has `@ux-builder/design`. The site's rules table shows every rule on one page.
- 75582cf: `ux-builder-blueprint check` applies an app's experience principles from `.ux-builder/principles.json` as project rules (`no-step-before`, `max-required-inputs`, `max-steps`, `no-modal-in`); each finding is `project.<PR-id>` and names the principle. `principleFindings` is exported from `@ux-builder/ui/blueprint`.
- b719e23: `ux-builder-blueprint prototype --explore` writes a disposable, clickable prototype under `prototype/<name>/` (each screen, state and size class, with a prototype banner, a state and size switcher and every action linked), optionally once per `--design-system`; `--archive <name>` puts one away. The new lint rule `ux-builder/no-prototype-import` (on in the recommended config and in new apps) keeps app code from importing prototypes. Wireframes can render in any theme.
- de6f614: The catalogue carries the UX quality rubric (`interaction.rubric`): nine dimensions, each with its question, measures and sources; task effectiveness and accessibility are baselines (FEAT-018).
- 0cda9d7: Journey events (FEAT-018, ADR-038): `JourneyProvider` hands the app's own `sink` the moments a journey passes through — `journey-start`, `step`, `complete`, `abandon`, `error-shown`, `empty-result` and `no-results-search`, each with journey, screen and step IDs and a timestamp, never user content. `useJourneyStep(journeyId, step)` marks a step; `StatePanel` reports its error, empty and no-results states. No sink, no events; the SDK sends nothing anywhere.

### Patch Changes

- db0c69e: From trying the guided design loop end to end: `ux-builder-blueprint check` reads app.blueprint.json when no file is given, like the other commands; an exploratory prototype's own buttons and navigation lead where the blueprint says, not only the prototype bar's links; `ux-builder-trace decide` accepts `--assumption` as well as `--assumptions`.
- 1e4ac6b: An exploratory prototype page says when the window shows another size class's layout than its own, and offers to open the page at its size class's width.

## 0.10.0

### Minor Changes

- d9967eb: The operator's decisions on AR-2026-10-22 (D-1, D-2, D-4, D-6):
  
  - **Adaptive Card tones use the status colours** (D-1). A `Container` or `Column` styled `good`, `warning` or `attention`, and an action styled `destructive`, now draw with `--piq-color-status-positive`, `-caution` and `-negative` (FEAT-017), not the availability colours (`--piq-state-live`, `-limited`, `-closed`). Cards look different in themes where the two families differ.
  - **New rule `genui.inline-compact`** (D-2, US-080-AC7). A `Wizard` or `FormPage` rendered inline in a conversation whose region includes `compact` gets a blueprint warning: show one short step at a time with its progress, keep the composer and Stop reachable, and move a longer task to a screen of its own. A region that is never compact gets none.
  - **A screen may declare `partial`** (D-4, US-104-AC5). `screens[].states` accepts `"partial"`; `draw` and `wireframes` already draw it with its retry. `screen.states` still asks only for empty, loading and error.
  - **`checkCard` writes the episode trace** (D-6, US-106-AC2). In Node, each call also writes a `card` check event to the trace of the app at or above `{ trace: <dir> }` (default: the working directory), after it returns; `traceWritten()` resolves when that is done. `{ trace: false }`, a browser, or an app without `.ux-builder/` writes nothing, and the findings never change.
  - `@ux-builder/mcp`: `check_card` calls `checkCard` with `trace: false` and writes the event itself, for the app it serves, so a call is recorded once.

## 0.9.0

### Minor Changes

- 690a14d: The episode trace (FEAT-016, CONTRACT-007), written by the tools themselves
  with `@ux-builder/trace`:
  
  - **create-app**: a new app's trace starts with its create episode (`start`
    with trigger `create`, the agent and model from `--agent` and `--model` or
    `UX_BUILDER_AGENT` and `UX_BUILDER_MODEL`, the SDK and HELIX versions;
    `created`; the guidance written to `AGENTS.md`; the starter blueprint's
    check; then its close). The app gets `@ux-builder/trace` as a
    devDependency, a `.gitignore` that ignores only `.ux-builder/trace/current`,
    a Claude Code session-end hook in `.claude/settings.json` that attaches the
    transcript, `npm run lint` through `ux-builder-trace lint` (one lint check
    per run), and `AGENTS.md` instructions to open an episode, record each
    decision, add the `UX-Episode:` trailer and end the episode.
  - **mcp**: every tool writes a `guidance` event to the open episode of the
    app it serves (its working directory, or `UX_BUILDER_APP`); `check_blueprint`
    and `check_card` also write a `check` event. New tools: `start_episode`,
    `record_decision` (`chose` and `why` required, `why` masked) and
    `end_episode`.
  - **audit**: each `ux-builder-audit` run in an app that keeps a trace writes
    an `audit` check with its status, attempt, findings per rule, verdicts and
    report path.
  - **ui**: `ux-builder-blueprint check` writes a `blueprint` check; the SDK's
    guidance (`AGENTS.md` and the `ux-builder-ui` skill) says how to record the
    build.

## 0.8.0

### Minor Changes

- ce02a66: An app declares its modalities, and they choose its shell, rules and components (FEAT-014, ADR-032; US-096 to US-098):
  
  - `npm create @ux-builder/app` asks which modalities the app has (`responsive-web`, `chat`, `hybrid-chat`) as a multi-select in a terminal, and takes `--modality <list>` otherwise; without a terminal it is required. Unknown and future (native) modalities are refused, and a `--blueprint` whose `supports.modalities` disagrees exits 1 naming both.
  - The starter is the empty shell for the modalities, with no sample domain: an `AppShell` with an empty Home screen, a full-screen `Conversation`, a `Conversation` that draws Adaptive Card parts, or an `AppShell` with Home and Assistant. Its HELIX FEAT-001 and US-001 describe the shell, and its e2e test cites them.
  - The blueprint gains `supports.modalities` and `screens[].path`. `blueprint.valid` fails a future modality and warns when `sizeClasses` or `inputs` miss what the modalities derive; a screen may use the assistant's `Conversation` as its pattern.
  - `rulesFor({ modalities })` and MCP `get_rules` with `modalities` expand them to size classes, inputs and AI roles and keep their rule families; the `card.*` rules apply to `hybrid-chat` only. `get_guidance` with `modalities`, `AGENTS.md` and the skill name each modality's components and rule families.

## 0.7.0

### Minor Changes

- 56cb554: Adaptive Cards, `@ux-builder/ui/adaptive-cards` (ADR-029, FEAT-011 AIC-01 to AIC-04; US-083 to US-085; CONTRACT-004 *Adaptive Cards*):
  
  - `AdaptiveCard` (`card`, `onAction`) draws a card of the open-source schema 1.6 with the SDK's own components, in the nearest theme: `Card`, text in the type scale with the card markdown subset (never HTML), images with their alt text, `video` or `audio` with captions, containers on the surface and status tokens, a `Grid` for a ColumnSet (one column at compact), `DescriptionList` for a FactSet, `DataTable` for a Table, buttons in a `Cluster` with a More actions menu, disclosures for Action.ShowCard and Action.ToggleVisibility, and the SDK's fields for every input, with their label, required state and error message. An element outside 1.6 shows its `fallback`, or a plain notice; a card above 1.6 says so. The card is marked `data-piq-ai="generated"`.
  - Action.Submit and Action.Execute call `onAction({ type, id, verb, data, inputs })` once the inputs are valid. An action marked `"data": { "ux-builder": { "highImpact": true, "consequence" } }` asks for approval first (the assistant's `ApprovalCard`): `onAction` only after Approve, never after Deny, with the marker removed from `data`. Then the card's actions are no longer current, and activating one again is refused. A destructive action asks to confirm. Action.OpenUrl is a link that leaves the app. Nothing in the card, or claimed by a tool, approves anything.
  - `checkCard(card)` checks a payload against the vendored Adaptive Cards 1.6 JSON Schema (`cardSchema`, MIT, in `adaptive-cards/schema-1.6/`) and the eleven `card.*` rules with an automatic check, returning findings with a JSON Pointer into the card. It is also at `@ux-builder/ui/adaptive-cards/check`, with no React, for Node tools. The rules name it (`"kind": "card"`).
  - In a `Conversation`, a part `{ type: "adaptive-card", card }` renders the card; `onCardAction` and `onCardDecide` report what the user does, and the user's choice is kept with the message. The AI SDK and assistant-ui adapters turn a tool result `{ type: "adaptive-card", card }`, or a card itself, into that part.
  - `catalogue.json` gains `adaptiveCards[]`; `AGENTS.md` gains an "Adaptive Cards" section. The styles are in `patterns.css`.
  - `@ux-builder/mcp` adds `check_card` (`card`), which returns the same findings as `checkCard`.
- b5f8a50: New ESLint rule `ux-builder/ai-neutral-voice` (a warning, US-081): it flags copy that presents the AI as a person ("I think", "I feel", "I understand", "I believe"; rule `ai.not-a-person`) or as the actor ("Copilot, summarize"; rule `ai.user-initiates`, write "Summarize" or "Summarize with Copilot"). English only. Opt a string out with `// ux-builder-ai-persona` on the line before it. The plugin now has `configs.recommended`, with all four rules and this one as a warning.
- 47b71f8: The SDK's own assistant, `@ux-builder/ui/assistant` (FEAT-007; US-046 to US-048; CONTRACT-004 *Assistant and generative UI*):
  
  - `Conversation`: the messages as a log, with each finished reply announced once (never token by token) and "Replying…" in text while one streams. The composer sends on Enter, adds a line on Shift+Enter, keeps focus, and says in text why it cannot send. It has Stop (the partial reply stays, marked "Stopped"), Retry on a failed reply, Regenerate, suggestions and "Jump to latest". Replies render from sanitised markdown: no HTML or script, links marked as opening a new tab, and code with a copy control.
  - The assistant's work and its actions: reasoning behind a disclosure ("Reasoned for 6 seconds"), tool calls with their status in text, numbered sources linked from each citation, and an approval card. Nothing passes to the app until the user approves or denies. The choice is announced and recorded, only the latest request for an action can be decided, and no approval is ever read from a tool result. Artifacts open beside the conversation from the expanded size class, and full screen below it.
  - `AssistantPanel`: a side panel beside the page from the expanded size class, and a full-screen sheet below it.
  - Generated UI: `GenerativeComponent` renders only the catalogue's renderable components (`RENDERABLE`, `checkRenderable`), with props that pass their schema; anything else is a plain notice. `InlineForm` keeps the user's edits when its reply is regenerated, and shows what was submitted, read only.
  - Every part carries CONTRACT-005's AI markers (`data-piq-ai` generated, status, plan, step, approval; `data-piq-ai-control`, `data-piq-ai-label`, `data-piq-ai-actor`).
  - Adapters: `@ux-builder/ui/assistant/ai-sdk` (`useAiSdkConversation`, `fromAiSdk`) and `@ux-builder/ui/assistant/assistant-ui` (`useAssistantUiConversation`, `fromAssistantUi`). Each reads the runtime object the app already has and imports no AI library. `ai` and `@assistant-ui/react` are optional peer dependencies, and nothing contacts a vendor or reports usage.
  - `catalogue.json` gains `assistant[]`, and `renderable: true` with a `propsSchema` on each component an agent may render. `AGENTS.md` gains an "Assistant" section. The styles are in `patterns.css`.
  - `@ux-builder/mcp` adds `list_renderable`.
- 525f771: `ux-builder-blueprint` drafts and draws from a blueprint's flow and journeys (FEAT-012, US-089, US-090):
  
  - `ux-builder-blueprint propose` writes HELIX proposals as patches in `helix-proposals/`, and applies nothing. It drafts each journey's story *Walkthrough*, a Mermaid *Screen Flow* in the solution design, the first journey's sequence diagram as architecture's *Data Flow*, `DESIGN.md`'s *Destinations by Size Class*, and *Journey Scenarios* in each story test plan. Where HELIX already says something else, there is no patch, and `report.md` shows both texts. It needs the `.helix.yml` marker (exit 2 without it). Review the patches, then `git apply` the ones you accept.
  - `ux-builder-blueprint draw` writes the IA map, the flow and each journey as Mermaid (`.mmd`) and SVG, in `blueprint-drawings/`.
  - `ux-builder-blueprint wireframes` renders each screen's pattern with placeholder content in the `plain` theme, at each supported size class, as HTML and PNG, in `blueprint-wireframes/`. PNGs need `playwright` and its Chromium.
  - `@ux-builder/mcp`: the new `propose_from_blueprint` tool returns the same proposals and writes nothing.
- 7c493b0: Interaction and IA rules, a blueprint check, and audit checks for them (FEAT-008).
  
  - `@ux-builder/ui`: 29 interaction and IA rules (navigation by size class, modals, safeguards on destructive actions, states, emphasis, embedded views), each in the SDK's own words with links to Apple's HIG, Material 3, WCAG 2.2 and the WAI-ARIA APG, plus 8 recipes. They are in `catalogue.json` (`interaction`) and `AGENTS.md`. The new entry point `@ux-builder/ui/blueprint` exports `rulesFor`, `checkBlueprint`, `blueprintSchema`, `findRecipes` and `skeleton`. The new command `ux-builder-blueprint` has `init` and `check`, which checks an `app.blueprint.json` against the rules.
  - `@ux-builder/audit`: five new checks, warnings for this minor release: `one-modal`, `modal-contract`, `one-primary-action`, `nav-per-breakpoint` (with `--width`) and `line-length`. Their findings carry `ruleId` and `sources`. `--write-baseline` and `--baseline` let an existing app fail only on new findings; findings that are fixed are listed as resolved.
  - `@ux-builder/mcp`: five new tools, `get_rules`, `list_recipes`, `get_recipe`, `get_blueprint_schema` and `check_blueprint`. The guidance states the plan, check, build, lint and audit loop.
  - `@ux-builder/create-app`: a new app gets `app.blueprint.json`, a `check:blueprint` script and a CI step for it. `--blueprint <file>` starts from your own plan, and a plan with an error is refused.
  
  ux-builder is not affiliated with or endorsed by Apple or Google.

### Patch Changes

- 1777df9: ListDetail: the pane that holds focus is recorded in every layout, so focus moved just after the window widens is no longer lost when it narrows again (US-026-AC4).
- b51a231: The interaction rules and the blueprint check agree with FEAT-008 (AR-2026-10-21, B1 to B7).
  
  - `nav.compact-destinations` applies at the compact size class only, as the audit's check below 600 px does. An app that supports medium but not compact may have more than five destinations.
  - A new rule, `view.states`: every screen of an embedded view declares its empty, loading and error states, whatever its pattern. In a view it reports instead of `screen.states`.
  - `checkBlueprint` orders findings by path, then rule, in plain string order on every platform. It used locale order for the rule.
  - CONTRACT-005 now lists the `getRecipe`, `rules`, `recipes` and `limits` exports. `CHECKS` and `nearestPattern` are internal.

## 0.6.3

### Patch Changes

- 9f52368: The agent guidance (`AGENTS.md`, the `ux-builder-ui` skill, `catalogue.json` rules) now says to put each screen inside a `Page` within `AppShell`. Neither `AppShell`'s content area nor the screen patterns have a page gutter of their own, so an agent that placed a `Dashboard` straight into `AppShell` got a screen flush against the navigation and the window edge.

## 0.6.2

### Patch Changes

- 7bee056: Fix the favicon for a theme whose mark a bundler inlines as a `data:` URI (Vite does for files under 4 KB, as with `ux-builder-databricks`): `ThemeProvider` cut the URI at its first quote or bracket, so the tab showed no icon or a broken one. The audit now reads the URI whole too, and checks the favicon on the provider's element rather than a `data-theme` that the app's `index.html` puts on `<html>`, as the starter does.
- Updated dependencies [4803047]
  - @ux-builder/tokens@1.6.0

## 0.6.1

### Patch Changes

- 9e12240: Add the `ux-builder-databricks` theme: the `ux-builder` brand (made in the theme builder from the client's logo) on the databricks design system, light by default. Select it with `data-theme="ux-builder-databricks"`. `@ux-builder/ui`'s catalogue and agent guidance list it.
- Updated dependencies [9e12240]
  - @ux-builder/tokens@1.5.0
