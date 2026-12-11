# @ux-builder/create-app

## 0.14.7

### Patch Changes

- Updated dependencies [c714078]
  - @ux-builder/tokens@2.6.0
  - @ux-builder/ui@0.23.0
  - @ux-builder/audit@0.9.7
  - @ux-builder/design@1.1.8

## 0.14.6

### Patch Changes

- Updated dependencies [7c014b3]
  - @ux-builder/ui@0.22.0
  - @ux-builder/tokens@2.5.0
  - @ux-builder/audit@0.9.6
  - @ux-builder/design@1.1.7

## 0.14.5

### Patch Changes

- Updated dependencies [cb31a8b]
- Updated dependencies [cb31a8b]
  - @ux-builder/tokens@2.4.0
  - @ux-builder/ui@0.21.0
  - @ux-builder/audit@0.9.5
  - @ux-builder/design@1.1.6

## 0.14.4

### Patch Changes

- Updated dependencies [4740800]
- Updated dependencies [cca905d]
- Updated dependencies [dce9f84]
  - @ux-builder/tokens@2.3.0
  - @ux-builder/ui@0.20.0
  - @ux-builder/audit@0.9.4
  - @ux-builder/design@1.1.5

## 0.14.3

### Patch Changes

- Updated dependencies [83040d1]
- Updated dependencies [83040d1]
- Updated dependencies [83040d1]
  - @ux-builder/tokens@2.2.0
  - @ux-builder/ui@0.19.0
  - @ux-builder/audit@0.9.3
  - @ux-builder/design@1.1.4

## 0.14.2

### Patch Changes

- Updated dependencies [fd2a663]
  - @ux-builder/tokens@2.1.0
  - @ux-builder/ui@0.18.0
  - @ux-builder/audit@0.9.2
  - @ux-builder/design@1.1.3

## 0.14.1

### Patch Changes

- Updated dependencies [9bb6d47]
- Updated dependencies [b4678d0]
- Updated dependencies [7d833cd]
- Updated dependencies [3383d93]
  - @ux-builder/ui@0.17.0
  - @ux-builder/tokens@2.0.0
  - @ux-builder/audit@0.9.1
  - @ux-builder/design@1.1.2

## 0.14.0

### Minor Changes

- cae0267: The blueprint can say what VIP List's person meant (session 2). `screens[].entry` (`link`, `scan`, `message`) marks a screen entered from outside the app: `flow.reachable` starts from it. `screens[].frame` gives one screen its own frame (a door page with no tabs). A screen may declare states of its own, with `stateNotices` saying what each shows; wireframes, prototypes and the generated app draw the notice over the screen, and a state with no notice is refused. `screens[].users` names who a screen is for, and the new rule `nav.audience` warns when a destination leads to screens for other users (agents finishing alone put promoters' screens in the guest app's tabs). The design skill asks who each part is for.
- 99979dc: After VIP List session 4 (US-174): the intake asks what each person needs to see about the others, and the blueprint rule `content.asked` warns about a person's name, phone, email, birth date or address shown but asked for nowhere. The journey walk also taps a list's first row. Status at step 4 names `step batch`, and the theme never blocks. `Logo` takes `fallback="none"`, and an app built from a design shows its own name in its header without the theme's title. Events are logged with their time of day, and a bare date never moves a measured span (the batch logged one, and session 4 read 13 minutes to its first prototype for 3).
- 8fcc754: What VIP List sessions 3 and 4 needed (US-173). `ux-builder-design step batch` records the person's one answer to steps 4 to 6. From step 5 the step check walks every journey in a browser (`walkJourneys` in `@ux-builder/audit`), and a step's first check reuses an earlier step's audited pages or the same app bundle. A report merges participants with the same problem into one finding. The lint lets a QR code or barcode marked `data-graphic` keep its own `<svg>` and black and white. In the blueprint, `stateNotices` take the `values` a state changes, and content items may be marked `compact` for phone lists (the first three otherwise); an error notice holds back the screen's main action. Drawn prototypes show each screen's other actions, a readable bar in dark, and counts that say what they count. An app built from a design takes the design's appearance and audits every designed screen; its business-rule notes show only from the prototype controls, and a form's main action follows its fields. A journey that ends where it started is no longer scored as "0 moves would do", alternatives are drawn in the design's appearance, and test-kit goals keep their verb.

### Patch Changes

- Updated dependencies [2ec1925]
- Updated dependencies [cae0267]
- Updated dependencies [f62eff9]
- Updated dependencies [01510d3]
- Updated dependencies [aeb208e]
- Updated dependencies [3eadaa1]
- Updated dependencies [718f5be]
- Updated dependencies [b691719]
- Updated dependencies [0199ed8]
- Updated dependencies [d339f87]
- Updated dependencies [580f22d]
- Updated dependencies [a8cac87]
- Updated dependencies [ff74560]
- Updated dependencies [569c525]
- Updated dependencies [e341be5]
- Updated dependencies [f37696a]
- Updated dependencies [d1b433a]
- Updated dependencies [d406dd0]
- Updated dependencies [99979dc]
- Updated dependencies [8fcc754]
  - @ux-builder/design@1.1.0
  - @ux-builder/ui@0.16.0
  - @ux-builder/audit@0.9.0
  - @ux-builder/tokens@1.9.0

## 0.13.0

### Minor Changes

- 2fea36b: ux-builder writes into HELIX's documents and keeps none of its own (ADR-042; needs HELIX v0.20.0's UX types and sections).
  
  `@ux-builder/design` (breaking): UX decisions are proposed as HELIX ADRs tagged area:ui (`decision add`, `decision status`), experiments are DDx beads (`experiment start|end`), experience principles go in principles.md (`principle add`), users, needs and tasks are rows of the PRD's User Segments and User Needs and a feature's Task Model (`segment add`, `need add`, `task add`), and research is a study's HELIX research plan (`evidence add|claim|excerpt --study`, `test-kit --study`, `transcript add --study`, `observe import --study`). Test-session material, evaluation reports and insight exports are run output in the gitignored `docs/ux-builder/runs/`; `insights` proposes Journey Funnels for the metrics dashboard; approving the coverage map proposes the solution design's Experience Traceability; the brief is compiled from HELIX and says where each section comes from. Every change to HELIX is a proposal the person applies. The baseline command and the users, jobs, ux-decision, research-evidence, test-kit, usability-evaluation-report, insights, experiment and baseline document types are gone; `migrate` proposes an app's old documents into HELIX. A person sees HELIX's IDs and names only.
  
  `@ux-builder/ui`: `ux-builder-blueprint propose` fills HELIX's user-flow, wireframe and user-journey-map types and DESIGN.md's modalities, size classes and app frame; its draft types are gone. Blueprint tasks take their Task Model key and cite needs and users by name; journeys may be named without the `J-` prefix; a project rule names its principle by its words. The layout gains `runs`.
  
  `@ux-builder/audit`: `reports.html` lists every run by path, copying nothing in; journeys may be named without `J-`. The assessment's `report.md` is a ux-builder usability assessment report (`ux-builder:` frontmatter, `type: usability-assessment-report`) rather than claiming a HELIX type, and is no longer drafted from a HELIX template.
  
  `@ux-builder/create-app`: a created app gitignores `docs/ux-builder/assessments/` and `docs/ux-builder/runs/`, never overwrites an existing concerns.md, and names its starter journey `start`.
  
  `@ux-builder/trace`: a decision event's `ux` may be a HELIX ADR (`ADR-<nnn>`); older `UXD-<n>` traces stay valid.
  
  `@ux-builder/mcp`: `trace` describes study task keys and ADR IDs.

### Patch Changes

- Updated dependencies [2fea36b]
  - @ux-builder/design@1.0.0
  - @ux-builder/ui@0.15.0
  - @ux-builder/audit@0.8.0
  - @ux-builder/trace@0.3.0

## 0.12.1

### Patch Changes

- da1fcba: Allow explicit marketplace plugin guidance with UX_BUILDER_SKILLS=plugin; persist the selection and skip project-local skill copies while retaining project mode by default.
- Updated dependencies [da1fcba]
  - @ux-builder/design@0.6.1

## 0.12.0

### Minor Changes

- 4350756: The app frame is the person's choice (US-162, ADR-041). AppShell takes `frame`: `screen` (the content alone), `top-bar` (no navigation), `top-nav` (destinations across the top, a bottom bar on phones) or `side-nav` (the default). The blueprint records it in `supports.frame` and `check` warns when it no longer fits the destinations; wireframes, prototypes and the built app are drawn in it; `ux-builder-design modality` asks for it with the modality and recommends one from the destinations; the audit judges it by outcome.

### Patch Changes

- 88942e5: The guided design holds up in a real session (US-161): a re-wrapped paragraph or moved bold marker keeps an approval; core-2 leads to step 5; a changed item or the coverage map is approved again only after it is shown; metrics count the person's approvals per answer, start testing only at a step 7 the loop stays at, and count format-only reopenings; `evidence claim contradict` records a contradiction and asks; `validate` warns about unasked contradictions and a brief calling a dropped story confirmed. The prototype toolbar is folded and names journeys by goal, and a screen with no sample of its own is drawn from its content.
- Updated dependencies [4350756]
- Updated dependencies [88942e5]
  - @ux-builder/ui@0.14.0
  - @ux-builder/design@0.6.0
  - @ux-builder/audit@0.7.0

## 0.11.0

### Minor Changes

- f11e073: Lessons from the first guided session (FEAT-018 GDL-82). `ux-builder-design explain <ID>` says what an ID such as U-1, J-1, J-find, T-2 or BR-1 names and where it lives, and `explain ids` lists every kind; the overview mentions them and the guide never shows a bare ID. HELIX stories are read without a type tag, and a near-miss tag such as `user-story` is read as `user-stories` and reported; the guides never hand the person a command to edit HELIX or guess a HELIX field. Asked for an audit, the guides ask whether the person wants the UI audit, the usability assessment, or both. The assessment's manifest and runs and the UI audit's report now live under `docs/ux-builder/` (`ux-assessment.yml`, `assessments/`, `audit-report/`), the manifest's paths still relative to the app; an app that keeps them at its top keeps working, `status` lists them and `ux-builder-design migrate` moves them.
- 309ec20: The person's time goes to decisions (FEAT-018 GDL-83, ADR-040). Review comes in three tiers: the foundations (brief, target users, jobs, stories, business rules, decisions) a table per kind (`ux-builder-design review table <kind>`, `review approve --kind <kind>`); what is built from them as one coverage map with its exceptions (`review map`, `review approve map [--accept <exception>]`); records need no approval. An approval holds through changes of frontmatter and formatting, and a change of meaning comes back as a diff. `intake` asks the open questions together after reading what exists, and `status` shows the decisions left before the first prototype. `evidence claim add|verify` grounds each claim in its source, and `validate` warns about an unchecked one that changes the design's direction. `proposals preview` and `proposals apply --accepted <ids>` apply HELIX proposals all or nothing, renumbering a clashing ID. `advance --until-decision` does the safe work and names the next decision. `metrics` measures the session against its targets. The build in place generates a working journey skeleton from the chosen blueprint (`create-app --prototype` regenerates it) and no longer adds starter HELIX documents that clash with the design's. The responsive-web verdict is judged by outcome at the chosen size classes (`ux-builder-audit --size-classes`); every report is listed on `docs/ux-builder/reports.html` (`ux-builder-audit reports`); and `ux-builder-audit doctor` checks the installed packages agree.

### Patch Changes

- Updated dependencies [f11e073]
- Updated dependencies [309ec20]
  - @ux-builder/design@0.5.0
  - @ux-builder/audit@0.6.0
  - @ux-builder/ui@0.13.0

## 0.10.0

### Minor Changes

- 8477bbe: Design first, the app last (FEAT-018 GDL-81). `npm create @ux-builder/app <dir>` without `--modality` now asks nothing and writes a design folder: the guide, its skill and state, a starting blueprint and HELIX's skill, with no app code. The modality is asked during the design; when the design is ready the guide asks for the theme, pointing to the theme builder when no released theme carries the brand, and `npm create @ux-builder/app . -- --theme <name>` builds the app in that folder from the recorded modality and the designed blueprint, keeping every design document. `--modality` still makes the app at once; the starter no longer prompts for modalities. `ux-builder-design status` says what a design folder's build needs, and the glossary explains *theme*.

### Patch Changes

- Updated dependencies [8477bbe]
  - @ux-builder/design@0.4.0

## 0.9.0

### Minor Changes

- f701d1a: The design work lives under `docs/ux-builder/` (FEAT-018 GDL-80): the design documents, the blueprint and its alternatives (`blueprint/`), exploratory prototypes (`prototypes/`), HELIX proposals (`helix-proposals/`), comparisons, drawings and wireframes. New apps from create-app put the blueprint at `docs/ux-builder/blueprint/app.blueprint.json`, and the blueprint CLI, the audit and the MCP server look there by default. An app on the old layout keeps working where it is, each command says so, and `ux-builder-design migrate [--dry-run]` moves it with `git mv` and rewrites the app's references. `ux-builder-design modality` records the person's answer on modality and screen sizes; in a guided app `ux-builder-blueprint wireframes` and `prototype --explore` wait for it, and ask again when the blueprint's supports change.

### Patch Changes

- Updated dependencies [3a6a4c0]
- Updated dependencies [5fb8cf7]
- Updated dependencies [f701d1a]
  - @ux-builder/design@0.3.0
  - @ux-builder/ui@0.12.0
  - @ux-builder/audit@0.5.1

## 0.8.1

### Patch Changes

- Updated dependencies [4887401]
  - @ux-builder/design@0.2.0
  - @ux-builder/ui@0.11.1

## 0.8.0

### Minor Changes

- 6774ee6: New apps get the guided design loop: `@ux-builder/design` as a dev dependency, the `ux-builder-design` skill and an empty design state, with `CLAUDE.md`, `AGENTS.md` and the Home screen pointing to `/ux-builder-design`. `--mcp` also writes `.mcp.json` for the ux-builder MCP server; without it none is written.
- b719e23: `ux-builder-blueprint prototype --explore` writes a disposable, clickable prototype under `prototype/<name>/` (each screen, state and size class, with a prototype banner, a state and size switcher and every action linked), optionally once per `--design-system`; `--archive <name>` puts one away. The new lint rule `ux-builder/no-prototype-import` (on in the recommended config and in new apps) keeps app code from importing prototypes. Wireframes can render in any theme.

### Patch Changes

- Updated dependencies [d808143]
- Updated dependencies [1c2759b]
- Updated dependencies [b621adc]
- Updated dependencies [041e1b1]
- Updated dependencies [73599b0]
- Updated dependencies [11e98a6]
- Updated dependencies [eb4111f]
- Updated dependencies [0e3e6e7]
- Updated dependencies [db0c69e]
- Updated dependencies [75582cf]
- Updated dependencies [b719e23]
- Updated dependencies [de6f614]
- Updated dependencies [0cda9d7]
- Updated dependencies [1e4ac6b]
  - @ux-builder/audit@0.5.0
  - @ux-builder/ui@0.11.0
  - @ux-builder/trace@0.2.0
  - @ux-builder/design@0.1.1

## 0.7.1

### Patch Changes

- Updated dependencies [d9967eb]
  - @ux-builder/ui@0.10.0
  - @ux-builder/audit@0.4.1

## 0.7.0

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

### Patch Changes

- Updated dependencies [690a14d]
  - @ux-builder/audit@0.4.0
  - @ux-builder/ui@0.9.0

## 0.6.0

### Minor Changes

- ce02a66: An app declares its modalities, and they choose its shell, rules and components (FEAT-014, ADR-032; US-096 to US-098):
  
  - `npm create @ux-builder/app` asks which modalities the app has (`responsive-web`, `chat`, `hybrid-chat`) as a multi-select in a terminal, and takes `--modality <list>` otherwise; without a terminal it is required. Unknown and future (native) modalities are refused, and a `--blueprint` whose `supports.modalities` disagrees exits 1 naming both.
  - The starter is the empty shell for the modalities, with no sample domain: an `AppShell` with an empty Home screen, a full-screen `Conversation`, a `Conversation` that draws Adaptive Card parts, or an `AppShell` with Home and Assistant. Its HELIX FEAT-001 and US-001 describe the shell, and its e2e test cites them.
  - The blueprint gains `supports.modalities` and `screens[].path`. `blueprint.valid` fails a future modality and warns when `sizeClasses` or `inputs` miss what the modalities derive; a screen may use the assistant's `Conversation` as its pattern.
  - `rulesFor({ modalities })` and MCP `get_rules` with `modalities` expand them to size classes, inputs and AI roles and keep their rule families; the `card.*` rules apply to `hybrid-chat` only. `get_guidance` with `modalities`, `AGENTS.md` and the skill name each modality's components and rule families.

### Patch Changes

- Updated dependencies [ce02a66]
- Updated dependencies [319544e]
- Updated dependencies [63176cc]
  - @ux-builder/ui@0.8.0
  - @ux-builder/audit@0.3.0

## 0.5.0

### Minor Changes

- 524c781: A new app starts on the latest HELIX (FEAT-010).
  
  - `@ux-builder/create-app`: creating an app fetches the latest HELIX release's plugin package from GitHub, verifies it (GitHub's SHA-256 digest, its version, its contents; a strict tar reader that refuses links and paths outside it), and installs HELIX's skill and catalogue as the app's project skill in `.claude/skills/helix/`, with `HELIX-VERSION.json`. It writes `.helix.yml` and drafts the app's HELIX documents from that release's own templates: product vision, PRD, concerns, FEAT-001 and US-001 for the starter screen, `DESIGN.md`, the test plan and STP-001, with the starter's facts filled in and the owner's decisions left as placeholders. The app also gets `ux-assessment.yml`, a Playwright test citing US-001's criteria (`npm run test:e2e`) and guidance that puts HELIX first. Offline, the HELIX bundled at publish is used, with the reason; `--helix-version <tag>` pins a release, `--helix-offline` makes no request, `--no-helix` leaves HELIX out.
  - `@ux-builder/audit`: the assessment also finds HELIX installed as a project skill (`.claude/skills/helix/references`).
- 7c493b0: Interaction and IA rules, a blueprint check, and audit checks for them (FEAT-008).
  
  - `@ux-builder/ui`: 29 interaction and IA rules (navigation by size class, modals, safeguards on destructive actions, states, emphasis, embedded views), each in the SDK's own words with links to Apple's HIG, Material 3, WCAG 2.2 and the WAI-ARIA APG, plus 8 recipes. They are in `catalogue.json` (`interaction`) and `AGENTS.md`. The new entry point `@ux-builder/ui/blueprint` exports `rulesFor`, `checkBlueprint`, `blueprintSchema`, `findRecipes` and `skeleton`. The new command `ux-builder-blueprint` has `init` and `check`, which checks an `app.blueprint.json` against the rules.
  - `@ux-builder/audit`: five new checks, warnings for this minor release: `one-modal`, `modal-contract`, `one-primary-action`, `nav-per-breakpoint` (with `--width`) and `line-length`. Their findings carry `ruleId` and `sources`. `--write-baseline` and `--baseline` let an existing app fail only on new findings; findings that are fixed are listed as resolved.
  - `@ux-builder/mcp`: five new tools, `get_rules`, `list_recipes`, `get_recipe`, `get_blueprint_schema` and `check_blueprint`. The guidance states the plan, check, build, lint and audit loop.
  - `@ux-builder/create-app`: a new app gets `app.blueprint.json`, a `check:blueprint` script and a CI step for it. `--blueprint <file>` starts from your own plan, and a plan with an error is refused.
  
  ux-builder is not affiliated with or endorsed by Apple or Google.

### Patch Changes

- 226efbf: HELIX in a new app, aligned with FEAT-010. The release request honours `HTTPS_PROXY`, `HTTP_PROXY` and `NO_PROXY` through undici's `EnvHttpProxyAgent`; `undici` is now a dependency (MIT). If the bundled HELIX is missing or bad when it is needed, the app is created without HELIX, and the output says why, instead of creation failing. `--helix-offline` with `--helix-version` is refused. With `--no-helix`, the app's `e2e/starter.spec.js` cites no criteria. A missing template in the installed HELIX is printed, naming its type. The app's `ux-assessment.yml` lists the `lint` and `audit` test commands as well as `e2e`.
- Updated dependencies [56cb554]
- Updated dependencies [b5f8a50]
- Updated dependencies [5dd7190]
- Updated dependencies [72051df]
- Updated dependencies [47b71f8]
- Updated dependencies [f02139a]
- Updated dependencies [062d20f]
- Updated dependencies [525f771]
- Updated dependencies [524c781]
- Updated dependencies [7c493b0]
- Updated dependencies [1777df9]
- Updated dependencies [b51a231]
- Updated dependencies [a329b1f]
  - @ux-builder/ui@0.7.0
  - @ux-builder/audit@0.2.0

## 0.4.2

### Patch Changes

- 2d312a3: Fix `npm create @ux-builder/app` doing nothing: run through npm's symlinked bin, the starter exited without writing the app or printing anything. It now scaffolds the app as documented.
- Updated dependencies [7bee056]
- Updated dependencies [4803047]
  - @ux-builder/ui@0.6.2
  - @ux-builder/audit@0.1.1
  - @ux-builder/tokens@1.6.0
