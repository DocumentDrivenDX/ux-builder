/* Themes are what apps select (ADR-018, CONTRACT-002 and CONTRACT-003 as
   amended): one brand plus a shared design system or the theme's own anatomy.

     npm test */

import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { ComposeError, anatomyOf, defaultAppearance, load, resolvedJson, themeAppearances, themeCss } from "../../packages/tokens/compose.mjs";
import { ratio, solid } from "../contrast.mjs";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const src = load(join(ROOT, "tokens"), join(ROOT, "brand"));

// A copy of tokens/ and brand/ with one file written or edited, then loaded.
function loadWith(file, make, ...more) {
  const d = mkdtempSync(join(tmpdir(), "themes-"));
  try {
    cpSync(join(ROOT, "tokens"), join(d, "tokens"), { recursive: true });
    cpSync(join(ROOT, "brand"), join(d, "brand"), { recursive: true });
    // More [file, make] pairs edit further files the same way.
    for (const [f, m] of [[file, make], ...more]) {
      const p = join(d, "tokens", f);
      let current = null;
      try { current = JSON.parse(readFileSync(p, "utf8")); } catch { /* a new file */ }
      writeFileSync(p, JSON.stringify(m(current)));
    }
    return load(join(d, "tokens"), join(d, "brand"));
  } finally { rmSync(d, { recursive: true, force: true }); }
}

describe("the model", () => {
  test("the shared design systems are material, fluent, carbon and databricks, each with its vk- copy; praxis and plain are not", () => {
    const shared = ["carbon", "databricks", "fluent", "material"];
    assert.deepEqual([...src.designSystems.keys()].sort(), [...shared, ...shared.map((d) => `vk-${d}`)]);
    for (const t of ["vk-praxis", "vk-plain"]) assert.ok(!src.designSystems.has(t), `${t} is a theme, not a design system`);
  });

  test("the six 0.x names are themes; praxis and plain carry their own anatomy", () => {
    for (const t of ["vk-praxis", "vk-plain"]) assert.ok(src.themes.get(t).anatomy, `${t} has its own anatomy`);
    for (const [t, ds] of [["vk-praxis-material", "vk-material"], ["vk-praxis-fluentui", "vk-fluent"], ["vk-praxis-carbon", "vk-carbon"]]) {
      assert.equal(src.themes.get(t).designSystem, ds);
      assert.equal(anatomyOf(src, src.themes.get(t)), src.designSystems.get(ds));
    }
  });

  test("a theme's default appearance is its own, else dark where its brand has dark", () => {
    assert.equal(defaultAppearance(src, src.themes.get("vk-praxis")), "dark");
    assert.equal(defaultAppearance(src, src.themes.get("vk-plain")), "light");
    assert.equal(defaultAppearance(src, src.themes.get("vk-synaptiq")), "light");
    assert.deepEqual(themeAppearances(src, src.themes.get("vk-synaptiq")), ["dark", "light"]);
  });
});

describe("theme CSS", () => {
  // @covers US-005-AC5
  test("the default appearance needs only data-theme; the other appearance restores what the default's anatomy overrides", () => {
    const s = loadWith("themes/vk-synaptiq.theme.json", (t) => ({ ...t, default: "dark" }));
    const css = themeCss(s, "vk-synaptiq");
    const light = css.slice(css.indexOf('[data-theme="vk-synaptiq"][data-appearance="light"]'));
    assert.match(css, /^\[data-theme="vk-synaptiq"\] \{/);
    assert.match(light, /--piq-shadow-card: 0 1px 2px rgba\(49, 42, 41, 0\.06\)/, "light restores the base card shadow that dark overrode");
    assert.match(light, /--piq-color-accent: #4D728F;/);
  });

  test("synaptiq: light by default, with its own anatomy and the brand's colours", () => {
    const css = themeCss(src, "vk-synaptiq");
    assert.match(css, /^\[data-theme="vk-synaptiq"\] \{[\s\S]*--piq-color-accent: #4D728F;/);
    // Atlas's look (2026-11-19): Sky in dark, pill buttons, a Sky primary fill, Arctic highlights, an Agave scale
    assert.match(css, /\[data-theme="vk-synaptiq"\]\[data-appearance="dark"\] \{[\s\S]*--piq-color-accent: #B5DCEC;/);
    assert.match(css, /--piq-font-heading: "Zilla Slab", Georgia, serif;/);
    assert.match(css, /--piq-button-radius: var\(--piq-pill-radius\);/);
    assert.match(css, /--piq-color-primary-fill: #B5DCEC;/);
    assert.match(css, /--piq-color-highlight: #A1B8CA;/);
    assert.match(css, /--piq-color-sequential: #5C767A;/);
    // destructive buttons: Lava in both appearances, never lightened for dark (owner, 2026-11-25)
    assert.match(css, /\[data-theme="vk-synaptiq"\]\[data-appearance="dark"\] \{[\s\S]*--piq-color-destructive: #DB1F26;/);
    assert.match(css, /--piq-color-on-destructive: #FFFFFF;/);
    // the Figma library's decisions (2026-11-19): a darkened-Arctic selection, 8px corners, the stances' colours
    assert.match(css, /--piq-color-selected: #527693;/);
    assert.match(css, /--piq-check-checked-bg: var\(--piq-color-selected\);/);
    assert.match(css, /--piq-radius-control: 8px;/);
    assert.match(css, /--piq-button-height-small: 32px;/);
    assert.match(css, /--piq-color-stance-watch: #7A736D;/);
    assert.match(css, /--piq-icon-set: synaptiq;/);
  });

  // owner, 2026-12-10: caution is Amber in both appearances, written in Iron in light; one red (Lava); no Jasper, and
  // Apricot Ink only inside the official logo artwork
  test("vk-synaptiq: Amber caution in both appearances, one red, no Jasper or Apricot Ink colour", () => {
    for (const ap of ["light", "dark"]) {
      const t = resolvedJson(src, "vk-synaptiq", ap);
      assert.equal(t["piq-color-status-caution"], "#FAB219", `${ap} caution`);
      assert.ok(ratio(solid(t["piq-color-status-caution-ink"]), solid(t["piq-color-ground"])) >= 4.5, `${ap} caution ink as words`);
      assert.ok(ratio(solid(t["piq-color-text-strong"]), "#FAB219") >= 4.5 || ap === "dark", "Iron words on Amber");
      for (const [k, v] of Object.entries(t)) assert.doesNotMatch(String(v), /#C4463F|#F7CFA5/i, `--${k} is Jasper or Apricot Ink`);
    }
    assert.equal(resolvedJson(src, "vk-synaptiq", "light")["piq-color-status-caution-ink"], "#282828");
    for (const f of ["brands/vk-synaptiq.brand.json", "themes/vk-synaptiq.theme.json"]) {
      assert.doesNotMatch(readFileSync(join(ROOT, "tokens", f), "utf8"), /jasper/i, `${f} names Jasper`);
    }
  });

  // owner, 2026-12-10: toasts and tooltips Iron with white words in light, white with Blackwood words in dark; a
  // warning tone in Lava with white; unchecked boxes white; the dropdown's chevron the brand's open chevron
  test("vk-synaptiq: toasts and tooltips, their warning tone, white checkboxes and the open chevron", () => {
    const want = { light: ["#282828", "#FFFFFF"], dark: ["#FFFFFF", "#121212"] };
    for (const ap of ["light", "dark"]) {
      const t = resolvedJson(src, "vk-synaptiq", ap);
      const g = (n) => solid(t[`piq-${n}`]);
      for (const w of ["toast", "tooltip"]) {
        assert.deepEqual([g(`${w}-bg`), g(`${w}-fg`)], want[ap], `${ap} ${w}`);
        assert.deepEqual([g(`${w}-warning-bg`), g(`${w}-warning-fg`)], ["#DB1F26", "#FFFFFF"], `${ap} warning ${w}`);
        assert.ok(ratio(g(`${w}-warning-fg`), g(`${w}-warning-bg`)) >= 4.5, `${ap} warning ${w} contrast`);
        assert.ok(ratio(g(`${w}-fg`), g(`${w}-bg`)) >= 4.5, `${ap} ${w} contrast`);
      }
      assert.equal(g("toast-action-fg"), want[ap][1], `${ap} toast action`);
      assert.equal(g("check-bg"), g("color-surface"), `${ap} unchecked box`);
      const edge = solid(/(#[0-9A-F]{6}|color-mix\(.*\))$/i.exec(t["piq-check-border"])?.[1]);
      assert.ok(edge && ratio(edge, g("color-surface")) >= 3, `${ap} a box's edge against a card: ${edge}`);
    }
    assert.equal(resolvedJson(src, "vk-synaptiq", "light")["piq-check-bg"], "#FFFFFF");
    const chevron = resolvedJson(src, "vk-synaptiq", "light")["piq-field-chevron"];
    assert.match(chevron, /^url\("data:image\/svg\+xml,.*rotate\(90\).*M2\.47 3\.127 L11\.141 12\.665/, "A-003, turned down");
  });

  test("vk-synaptiq: every tag tone's words keep 4.5:1 on its tint, and the solid tones on their fill", () => {
    const mix = (a, p, b) => solid(`color-mix(in srgb, ${a} ${p}%, ${b})`);
    for (const ap of ["light", "dark"]) {
      const t = resolvedJson(src, "vk-synaptiq", ap);
      const g = (n) => solid(t[`piq-${n}`]);
      const pct = (n) => parseFloat(t[`piq-tag-${n}`]);
      const strong = g("color-text-strong");
      // [hue, the colour the words deepen from, the words' share, the colour on it when solid]
      const tones = {
        positive: [g("color-series-3")],
        caution: [g("color-status-caution"), g("color-status-caution-ink"), , g("color-on-primary-fill")],
        negative: [g("color-status-negative"), , , g("color-on-destructive"), g("color-destructive")],
        info: [g("color-status-info"), , , g("color-on-accent")],
        ...Object.fromEntries([[1, 7], [2, 5], [3, 1], [4, 2]].map(([i, s]) => [`category-${i}`, [g(`color-series-${s}`), , pct("category-ink")]])),
        "category-5": [mix(g("color-series-7"), 50, g("color-series-1")), , pct("category-ink")],
        "category-6": [mix(g("color-series-5"), 50, g("color-series-2")), , pct("category-ink")],
        amber: [g("color-status-caution"), strong, , g("color-on-primary-fill")],
        sky: [g("color-primary-fill"), strong, , g("color-on-primary-fill")],
        arctic: [g("color-highlight"), strong, , g("color-on-primary-fill")],
        agave: [g("color-sequential")],
        stone: [g("color-stance-watch")],
        navy: [g("state-evaluation"), , , g("color-on-accent")],
      };
      // the caution and amber tags: a 22% tint with Iron words in light; in dark a 10% tint inside a full Amber edge,
      // with Amber words, so they blend in and stay yellow (owner, 2026-12-10)
      const amberTint = t["piq-tag-amber-tint"] ? parseFloat(t["piq-tag-amber-tint"]) : pct("tint");
      assert.equal(amberTint, ap === "dark" ? 10 : 22, `${ap} amber tint`);
      assert.equal(parseFloat(t["piq-tag-amber-edge"]), ap === "dark" ? 100 : 70, `${ap} amber edge`);
      assert.equal(g("tag-amber-fg"), ap === "dark" ? "#FAB219" : "#282828", `${ap} amber words`);
      if (ap === "dark") assert.equal(mix("#FAB219", 10, g("color-surface")), "#3D3627", "the dark Amber tint");
      for (const [tone, [hue, ink = hue, share = pct("ink"), on, solidFill = hue]] of Object.entries(tones)) {
        const amber = tone === "caution" || tone === "amber";
        const fill = mix(hue, amber ? amberTint : pct("tint"), g("color-surface"));
        const words = amber && t["piq-tag-amber-fg"] ? g("tag-amber-fg") : mix(ink, share, strong);
        assert.ok(ratio(words, fill) >= 4.5, `${ap} ${tone}: ${words} on ${fill} is ${ratio(words, fill).toFixed(2)}:1`);
        if (on) assert.ok(ratio(on, solidFill) >= 4.5, `${ap} solid ${tone}: ${on} on ${solidFill} is ${ratio(on, solidFill).toFixed(2)}:1`);
      }
      assert.ok(ratio(g("color-text-muted"), g("color-surface")) >= 4.5, `${ap} neutral`);
      // the two warning tags, the same in both appearances (owner, 2026-12-10): solid caution is Amber with Iron
      // words (8.0:1); solid negative is Lava, never lightened, with white words (4.96:1)
      assert.deepEqual([g("color-status-caution"), g("color-on-primary-fill")], ["#FAB219", "#282828"], `${ap} yellow warning tag`);
      assert.deepEqual([g("color-destructive"), g("color-on-destructive")], ["#DB1F26", "#FFFFFF"], `${ap} Lava warning tag`);
      assert.ok(ratio("#282828", "#FAB219") >= 8 && ratio("#FFFFFF", "#DB1F26") >= 4.9);
    }
  });

  // owner, 2026-12-11: the info pill is a brand colour, the same in light and dark, with white or Iron words; Iron is
  // the only near-black (soil, shadow and blackwood gave way to Tag's category hues); no Lava, Jasper or Apricot Ink;
  // in dark Iron takes a 1px Arctic edge
  test("vk-synaptiq: every info pill keeps 4.5:1, the same fill in both appearances, an Arctic edge on Iron in dark", () => {
    const FILLS = {
      navy: ["#494F5B", "#FFFFFF", 8.23], iron: ["#282828", "#FFFFFF", 14.74], violet: ["#6250D6", "#FFFFFF", 5.77],
      pink: ["#B3567B", "#FFFFFF", 4.63], orange: ["#AD6220", "#FFFFFF", 4.62], agave: ["#5C767A", "#FFFFFF", 4.85],
      stone: ["#7A736D", "#FFFFFF", 4.67], arctic: ["#A1B8CA", "#282828", 7.18], sky: ["#B5DCEC", "#282828", 10.12],
      mint: ["#C6E1D9", "#282828", 10.65],
    };
    const ui = readFileSync(join(ROOT, "packages/ui/src/widgets/InfoPill.jsx"), "utf8");
    assert.deepEqual(JSON.parse(/INFO_PILL_COLORS = (\[[^\]]*\])/.exec(ui)[1]), Object.keys(FILLS));
    const mix = (a, p, b) => solid(`color-mix(in srgb, ${a} ${p}%, ${b})`);
    for (const ap of ["light", "dark"]) {
      const t = resolvedJson(src, "vk-synaptiq", ap);
      // violet and pink are Tag category-1 and -2's hues (series 7 and 5), pink deepened over Iron; orange is category-4's
      // (series 2) moved toward Amber, 40% of it, then 70% over Iron, so it reads apart from Lava
      // (the light series; the fills stay the same in dark)
      if (ap === "light") {
        assert.equal(FILLS.violet[0], t["piq-color-series-7"]);
        assert.equal(FILLS.pink[0], mix(t["piq-color-series-5"], 88, "#282828"), "pink");
        assert.equal(FILLS.orange[0], mix(mix(t["piq-color-series-2"], 60, "#FAB219"), 70, "#282828"), "orange");
      }
      for (const [c, [fill, words, r]] of Object.entries(FILLS)) {
        assert.equal(t[`piq-brand-swatch-${c}`], fill, `${ap} ${c} fill`);
        const on = t[`piq-brand-swatch-${words === "#FFFFFF" ? "white" : "iron"}`];
        assert.equal(on, words, `${ap} ${c} words`);
        assert.equal(Number(ratio(on, fill).toFixed(2)), r, `${ap} ${c}: ${ratio(on, fill).toFixed(2)}:1`);
        assert.ok(ratio(on, fill) >= 4.5);
        assert.doesNotMatch(fill, /#DB1F26|#C4463F|#F7CFA5/i, `${c} is Lava, Jasper or Apricot Ink`);
      }
      for (const gone of ["soil", "shadow", "blackwood"]) assert.equal(t[`piq-brand-swatch-${gone}`], undefined, `swatch-${gone} is gone`);
      const edge = t["piq-pill-info-edge"];
      if (ap === "light") assert.equal(edge, "transparent", "no edge in light");
      else {
        assert.equal(edge, "#A1B8CA", "the dark edge is Arctic");
        assert.equal(t["piq-color-highlight"], edge, "the dark edge is color.highlight");
        for (const g of ["ground", "surface", "surface-sunken"]) assert.ok(ratio("#A1B8CA", solid(t[`piq-color-${g}`])) >= 4.5, `edge on ${g}`);
      }
    }
    // only Iron takes the edge, in ui.css
    const css = readFileSync(join(ROOT, "packages/ui/src/ui.css"), "utf8");
    const edged = [...css.matchAll(/\.piq-info-pill--([a-z]+) \{[^}]*--_edge:/g)].map((m) => m[1]);
    assert.deepEqual(edged, ["iron"]);
    assert.equal((css.match(/--_edge: var\(--piq-pill-info-edge/g) ?? []).length, 1);
  });
});

describe("vk-synaptiq text buttons", () => {
  test("the label is 4.5:1 or more on every ground and surface, at rest, hovered and pressed", () => {
    for (const ap of ["light", "dark"]) {
      const t = resolvedJson(src, "vk-synaptiq", ap), fg = solid(t["piq-button-ghost-fg"]);
      if (ap === "dark") assert.equal(fg, t["piq-color-accent"], "Sky, as links are");
      for (const g of ["ground", "surface", "surface-sunken"]) for (const layer of ["0%", t["piq-state-layer-hover"], t["piq-state-layer-press"]]) {
        const bg = solid(`color-mix(in srgb, ${fg} ${layer}, ${solid(t[`piq-color-${g}`])})`);
        assert.ok(ratio(fg, bg) >= 4.5, `${ap} ${fg} on ${g} at ${layer}: ${ratio(fg, bg).toFixed(2)}:1`);
      }
    }
  });
});

describe("adding a theme", () => {
  test("a new theme file composes with no code change", () => {
    const s = loadWith("themes/praxis-plain.theme.json", () => ({ name: "praxis-plain", title: "Praxis Plain", brand: "vk-praxis", anatomy: src.themes.get("vk-plain").anatomy }));
    const tokens = resolvedJson(s, "praxis-plain", "dark");
    for (const [k, v] of Object.entries(tokens)) assert.doesNotMatch(String(v), /[{}]|var\(/, `--${k} = ${v}`);
    assert.equal(tokens["piq-color-accent"], "#578EDB", "the brand's accent");
  });

  test("a theme naming a missing brand fails the build", () => {
    assert.throws(() => loadWith("themes/nope.theme.json", () => ({ name: "nope", title: "Nope", brand: "nope", designSystem: "carbon" })),
      (e) => e instanceof ComposeError && /no brand "nope"/.test(e.message));
  });

  test("a default appearance the brand lacks fails the build", () => {
    const lightOnly = ["brands/vk-plain.brand.json", (b) => ({ ...b, appearances: { light: b.appearances.light } })];
    assert.throws(() => loadWith("themes/vk-plain.theme.json", (t) => ({ ...t, default: "dark" }), lightOnly),
      (e) => e instanceof ComposeError && /has no dark appearance/.test(e.message));
  });
});
