/* The text contrast check (contrast.js, US-022): what it measures, and what it leaves alone. */

import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright";
import { installAppOwned } from "../collect.js";
import { contrastChecks } from "../contrast.js";

let browser, page;
before(async () => { browser = await chromium.launch(); page = await browser.newPage({ viewport: { width: 1000, height: 700 } }); });
after(() => browser?.close());

const check = async (body, { head = "", exclude = [] } = {}) => {
  await page.setContent(`<!doctype html><html lang="en"><head>${head}<style>body{margin:0;background:#fff;color:#111;font:16px sans-serif}.faint{color:#999}</style></head><body>${body}</body></html>`);
  await page.evaluate(installAppOwned);
  const found = await page.evaluate(contrastChecks, { exclude });
  return new Map(found.map((f) => [f.selector.replace(/^#/, ""), f]));
};

// @covers US-022-AC5
test("US-022-AC5: text is held to 4.5:1, and large or large bold text to 3:1", async () => {
  const f = await check(`
    <p id="ok" style="color:#767676">4.54</p><p id="low" style="color:#777">4.47</p>
    <p id="large-ok" style="font-size:24px;color:#949494">3.03</p><p id="large-low" style="font-size:24px;color:#9a9a9a">2.81</p>
    <p id="bold-ok" style="font-size:19px;font-weight:700;color:#949494">bold</p><p id="bold-small" style="font-size:18px;font-weight:700;color:#949494">bold, too small</p>
    <input id="field" class="faint" style="background:#fff" value="typed words">`);
  assert.deepEqual([...f.keys()], ["low", "large-low", "bold-small", "field"]);
  assert.deepEqual([f.get("low").ratio, f.get("low").required, f.get("low").fg, f.get("low").bg], [4.47, "4.5:1", "#777777", "#ffffff"]);
  assert.equal(f.get("large-low").required, "3:1");
});

// @covers US-022-AC5
test("US-022-AC5: opacities are composited, and what is behind the text is found by paint order", async () => {
  const f = await check(`
    <div style="opacity:.6;background:#fff"><p id="faded" style="color:#444">faded with its group</p></div>
    <div style="background:#000"><div style="background:rgba(255,255,255,.5)"><p id="veil" style="color:#fff">white on half white over black</p></div></div>
    <div style="position:relative;height:40px"><div style="position:absolute;inset:0;background:#000"></div><p id="over-sibling" style="position:relative;margin:0;color:#222">over a sibling</p></div>
    <div style="position:relative;z-index:0;height:40px"><p id="over-negative" style="margin:0;color:#111">over a negative layer</p><div style="position:absolute;inset:0;background:#000;z-index:-1"></div></div>
    <button id="tinted" class="faint" style="border:0;background:#eee linear-gradient(rgba(0,0,0,0),rgba(0,0,0,0))">a tint of one colour</button>
    <span style="color:oklch(0.75 0 0)" id="oklch">another colour space</span>`);
  assert.deepEqual([...f.keys()], ["faded", "veil", "over-sibling", "over-negative", "tinted", "oklch"]);
  assert.deepEqual([f.get("faded").fg, f.get("veil").bg, f.get("over-sibling").bg, f.get("tinted").bg], ["#8f8f8f", "#808080", "#000000", "#eeeeee"]);
});

// @covers US-022-AC5
test("US-022-AC5: a chip scrolled out of its container is measured on its own background", async () => {
  const f = await check(`<div style="height:30px;overflow:auto"><div style="height:200px"></div><span id="fine" style="background:#124;color:#fff">white on navy</span> <span id="low" style="background:#124;color:#345">navy on navy</span></div>`);
  assert.deepEqual([...f.keys()], ["low"]);
});

// @covers US-022-AC5
test("US-022-AC5: exempt, unseen and unknowable text is left alone", async () => {
  const f = await check(`
    <button disabled class="faint">a disabled button</button><label class="faint">its label <input disabled value="words" class="faint"></label><p aria-disabled="true" class="faint">said to be disabled</p>
    <span class="faint" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">for screen readers</span>
    <p class="faint" style="visibility:hidden">hidden</p><p class="faint" style="position:absolute;left:-9999px">off the page</p><p class="faint">x</p><p class="faint">★★★</p>
    <div style="background:linear-gradient(#000,#fff)"><p class="faint">on a gradient</p></div>
    <div style="position:relative;height:40px"><p class="faint" style="margin:0">under a sheet</p><div style="position:absolute;inset:0;background:#fff"></div></div>
    <details><summary>open me</summary><p class="faint">closed away</p></details><p class="faint skip">excluded</p>`, { exclude: [".skip"] });
  assert.deepEqual([...f.keys()], []);
});

// @covers US-022-AC5
test("US-022-AC5: the check needs no script tag, so a strict content security policy does not stop it, and it leaves the page as it was", async () => {
  const f = await check('<p id="low" class="faint">too faint</p>', { head: `<meta http-equiv="Content-Security-Policy" content="script-src 'none'">` });
  assert.deepEqual([...f.keys()], ["low"]);
  assert.equal(await page.evaluate(() => document.body.children.length), 1);
});
