/* Performance budgets for palette analysis.

   This file runs after the concurrent test suites via npm run test:timed. */

import assert from "node:assert/strict";
import { test } from "node:test";
import { deflateSync } from "node:zlib";
import { MIN_OPTIONS, analyse, designSystems, generate, inflate } from "./node.js";

const DS = designSystems();

test("performance: four options for a 1 MB PNG in under 2 s", async () => {
  // A 600 x 600 noisy PNG with a large brand-coloured block: about 1 MB.
  const w = 600, raw = Buffer.alloc((w * 3 + 1) * w);
  let seed = 7;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) & 0xff; };
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
    const i = y * (w * 3 + 1) + 1 + x * 3;
    const brand = x > 100 && x < 500 && y > 100 && y < 500;
    raw[i] = brand ? 30 + (rnd() & 7) : rnd(); raw[i + 1] = brand ? 90 + (rnd() & 7) : rnd(); raw[i + 2] = brand ? 200 + (rnd() & 7) : rnd();
  }
  const chunk = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length); b.write(t, 4, "ascii"); d.copy(b, 8); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(w, 4); ihdr[8] = 8; ihdr[9] = 2;
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 1 })), chunk("IEND", Buffer.alloc(0))]);
  assert.ok(png.length > 800_000, `${png.length} bytes`);   // about 1 MB; zlib versions differ a little
  const t0 = performance.now();
  const r = await generate(await analyse(new Uint8Array(png), { inflate }), {}, { designSystems: DS });
  const ms = performance.now() - t0;
  assert.ok(r.options.length >= MIN_OPTIONS);
  assert.ok(ms < 2000, `${ms.toFixed(0)} ms`);
});
