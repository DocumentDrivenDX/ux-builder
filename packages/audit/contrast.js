/* Whether text meets WCAG 2.2's 1.4.3 Contrast (Minimum), checked in the page
   (US-022). Runs through page.evaluate, so it is one self-contained function,
   and it reads the page without changing it: one hidden probe element comes
   and goes within the evaluation.

   For each element with text of its own it finds what is painted behind the
   text, by paint order and not only by ancestry (a menu, a dialog and a
   sticky header sit over things that do not contain them), composites the
   colours with their opacities, and measures the ratio. The formulas are
   WCAG's: relative luminance, 4.5:1, or 3:1 from 24px, or 18.66px bold.

   Not measured, because one colour cannot be known or the text is exempt:
   text over a picture or a gradient, or under something else; text in a
   blend mode or a filter; one character on its own, which is usually an
   icon; and disabled controls with their labels. */
export function contrastChecks({ exclude = [] } = {}) {
  const skip = exclude.join(",");
  const styles = new Map();
  const css = (e) => { let s = styles.get(e); if (!s) styles.set(e, s = getComputedStyle(e)); return s; };
  const parentOf = (e) => e.assignedSlot ?? e.parentElement ?? (e.getRootNode() instanceof ShadowRoot ? e.getRootNode().host : null);
  const chains = new Map();
  /* An element and its ancestors, outermost first. */
  const chain = (e) => { let c = chains.get(e); if (!c) { const p = parentOf(e); chains.set(e, c = p ? [...chain(p), e] : [e]); } return c; };

  /* ------------------------------------------------------------- colour */
  const probe = document.createElement("span");
  probe.style.display = "none";
  document.body.appendChild(probe);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const colours = new Map();
  /* A computed colour as [r, g, b, a], channels 0 to 255, alpha 0 to 1. */
  const rgba = (value) => {
    if (colours.has(value)) return colours.get(value);
    let c;
    const m = /^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/.exec(value);
    if (m) c = [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    else {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = value;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      c = [d[0], d[1], d[2], d[3] / 255];
    }
    colours.set(value, c);
    return c;
  };
  /* The one colour of a gradient that has only one, as a hover tint laid over a button does; null for any other. */
  const wash = (s) => {
    if (s.backgroundSize !== "auto" || s.backgroundImage.split("gradient(").length !== 2 || s.backgroundImage.includes("url(")) return null;
    const stops = s.backgroundImage.match(/[a-z]+\((?:[^()]*)\)/g) ?? [];
    return stops.length > 1 && stops.every((c) => c === stops[0]) ? rgba(stops[0]) : null;
  };
  const over = (top, under) => {
    const a = top[3] + under[3] * (1 - top[3]);
    return a === 0 ? [0, 0, 0, 0] : [...[0, 1, 2].map((i) => (top[i] * top[3] + under[i] * under[3] * (1 - top[3])) / a), a];
  };
  const luminance = (c) => { const [r, g, b] = c.slice(0, 3).map((n) => { const s = Math.round(n) / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const hex = (c) => `#${c.slice(0, 3).map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}`;

  /* -------------------------------------------------------- paint order */
  const stacks = (s) => s.zIndex !== "auto" || s.position === "fixed" || s.position === "sticky" || +s.opacity < 1 || s.transform !== "none" || s.filter !== "none"
    || s.backdropFilter !== "none" || s.isolation === "isolate" || s.mixBlendMode !== "normal" || s.perspective !== "none" || s.clipPath !== "none"
    || /layout|paint|strict|content/.test(s.contain) || /transform|opacity|filter/.test(s.willChange);
  /* Where a branch paints among its siblings: its z-index, then blocks, floats, inline content and positioned boxes. */
  const step = (e) => {
    const s = css(e), p = parentOf(e), item = p && /flex|grid/.test(css(p).display);
    const z = s.zIndex !== "auto" && (s.position !== "static" || item) ? +s.zIndex : 0;
    const kind = s.position !== "static" || stacks(s) ? 3 : s.float !== "none" ? 1 : s.display.startsWith("inline") ? 2 : 0;
    return [z, z === 0 ? kind : 3];
  };
  /* The boxes on the way down to an element that paint as a unit of their own, under the shared ancestor. */
  const layers = (path) => {
    const out = [];
    for (const e of path) { const [z, k] = step(e), own = stacks(css(e)); if (k === 3) { out.push([z, k, e]); if (own) return out; } }
    const last = path.at(-1);
    return out.length ? out : [[...step(last), last]];
  };
  /* Below zero when a paints under b. */
  const order = (a, b) => {
    const A = chain(a), B = chain(b);
    let i = 0;
    while (i < A.length && i < B.length && A[i] === B[i]) i++;
    if (i === A.length) { const [z] = i < B.length ? layers(B.slice(i))[0] : [0]; return z < 0 && !stacks(css(a)) ? 1 : -1; }
    if (i === B.length) { const [z] = layers(A.slice(i))[0]; return z < 0 && !stacks(css(b)) ? -1 : 1; }
    const [za, ka] = layers(A.slice(i))[0], [zb, kb] = layers(B.slice(i))[0];
    return za - zb || ka - kb || (A[i].compareDocumentPosition(B[i]) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  };

  /* ---------------------------------------------------------- the page */
  const all = [];
  const walk = (root) => { for (const e of root.querySelectorAll("*")) { all.push(e); if (e.shadowRoot) walk(e.shadowRoot); } };
  walk(document);
  /* What an element's ancestors leave visible of it: null when nothing. */
  const clips = new Map();
  const clip = (e) => {
    if (clips.has(e)) return clips.get(e);
    const p = parentOf(e);
    let c = p ? clip(p) : [-Infinity, -Infinity, Infinity, Infinity];
    const s = css(e);
    if (s.position === "fixed") c = [-Infinity, -Infinity, Infinity, Infinity];
    if (e !== document.documentElement && e !== document.body && (s.overflowX !== "visible" || s.overflowY !== "visible" || s.clipPath !== "none" || (s.clip !== "auto" && s.position !== "static"))) {
      const r = e.getBoundingClientRect();
      const x = s.overflowX !== "visible", y = s.overflowY !== "visible";
      c = [x ? Math.max(c[0], r.left) : c[0], y ? Math.max(c[1], r.top) : c[1], x ? Math.min(c[2], r.right) : c[2], y ? Math.min(c[3], r.bottom) : c[3]];
      if (/^inset\((50%|100%)/.test(s.clipPath) || /^rect\((0px,? ?){4}\)|^rect\(1px,? 1px,? 1px,? 1px\)/.test(s.clip)) c = [0, 0, 0, 0];
    }
    clips.set(e, c);
    return c;
  };
  const shown = (e) => {
    const s = css(e);
    return s.visibility === "visible" && s.display !== "none" && chain(e).every((a) => +css(a).opacity > 0) && (e.checkVisibility?.() ?? true);
  };
  const PICTURE = /^(img|video|canvas|picture|iframe|object|embed)$/;
  const root = document.documentElement, body = document.body;
  const clear = (s) => rgba(s.backgroundColor)[3] === 0 && s.backgroundImage === "none";
  // The body's background covers the whole page when <html> has none.
  const spread = clear(css(root)) ? body : root;
  const painted = [];
  for (const e of all) {
    const s = css(e), tag = e.localName;
    const picture = PICTURE.test(tag) || (tag === "svg" && !e.querySelector("text, foreignObject"));
    if ((!picture && clear(s)) || e.ownerSVGElement || !shown(e)) continue;
    if (s.backgroundClip === "text" && !picture) continue;
    const r = e.getBoundingClientRect(), c = e === spread ? [-Infinity, -Infinity, Infinity, Infinity] : clip(e);
    const box = e === spread ? c : [Math.max(r.left, c[0]), Math.max(r.top, c[1]), Math.min(r.right, c[2]), Math.min(r.bottom, c[3])];
    const tint = s.backgroundImage === "none" ? null : wash(s), fill = rgba(s.backgroundColor);
    // Wholly clipped (scrolled out of its container), it is still behind the text it contains.
    painted.push({ e, box, picture, colour: tint ? over(tint, fill) : fill, image: s.backgroundImage !== "none" && !tint });
  }
  /* A decoration drawn by ::before or ::after that lies over or under the element's text. */
  const decorated = (e) => ["::before", "::after"].some((p) => {
    const s = getComputedStyle(e, p);
    if (s.content === "none" || s.content === "normal" || s.position !== "absolute" || clear(s) || +s.opacity === 0) return false;
    const r = e.getBoundingClientRect();
    return parseFloat(s.width) * parseFloat(s.height) > 0.25 * r.width * r.height;
  });

  /* ----------------------------------------------------------- the text */
  const disabled = (e) => {
    const off = (x) => !!x && (x.matches(":disabled") || !!x.closest('[aria-disabled="true"], [inert]'));
    if (chain(e).some((a) => a.matches(":disabled, [aria-disabled='true'], [inert]"))) return true;
    if (off(e.closest("label")?.control)) return true;
    const named = e.closest("[id]");
    return !!named && [...document.querySelectorAll(`[aria-labelledby~="${CSS.escape(named.id)}"]`)].some(off);
  };
  const FIELD = /^(text|search|email|url|tel|number|date|time|month|week|datetime-local|submit|button|reset)$/;
  /* An element's own words and where the first of them is drawn. */
  const words = (e) => {
    if (e.localName === "select") return { text: e.selectedOptions[0]?.text ?? "", box: e.getBoundingClientRect() };
    if (e.localName === "textarea" || (e.localName === "input" && FIELD.test(e.type))) return { text: e.value, box: e.getBoundingClientRect() };
    let text = "", box = null;
    for (const n of e.childNodes) {
      if (n.nodeType !== 3 || !n.data.trim()) continue;
      text += n.data;
      if (box) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      box = [...range.getClientRects()].find((r) => r.width > 1 && r.height > 1) ?? null;
    }
    return { text: text.trim(), box };
  };
  /* Paint a list of layers, bottom first, each inside its faded ancestors. */
  const paint = (items, depth = 0) => {
    let out = [0, 0, 0, 0];
    for (let i = 0; i < items.length;) {
      const group = items[i].faded[depth];
      if (!group) { out = over(items[i++].colour, out); continue; }
      let j = i;
      while (j < items.length && items[j].faded[depth] === group) j++;
      const c = paint(items.slice(i, j), depth + 1);
      out = over([c[0], c[1], c[2], c[3] * +css(group).opacity], out);
      i = j;
    }
    return out;
  };
  const faded = (e) => chain(e).filter((a) => +css(a).opacity < 1);
  const selectorOf = (el) => {
    const parts = [];
    for (let e = el; e; e = e.parentElement) {
      if (e.id) { parts.unshift(`#${CSS.escape(e.id)}`); break; }
      const same = e.parentElement ? [...e.parentElement.children].filter((x) => x.localName === e.localName) : [];
      const cls = [...e.classList].filter((c) => !/^css-|^_|\d{3,}/.test(c)).slice(0, 2).map((c) => `.${CSS.escape(c)}`).join("");
      parts.unshift(`${e.localName}${cls}${same.length > 1 ? `:nth-of-type(${same.indexOf(e) + 1})` : ""}`);
      if (e === body) break;
      if (parts.length >= 4 && e.getRootNode() === document && document.querySelectorAll(parts.join(" > ")).length === 1) break;
    }
    return parts.join(" > ");
  };

  const out = [];
  const base = rgba((probe.style.color = "Canvas", probe.style.display = "none", getComputedStyle(probe).color));
  for (const e of all) {
    if (/^(script|style|noscript|template|title|option|optgroup|head)$/.test(e.localName) || e.ownerSVGElement || e.localName === "svg") continue;
    if (skip && e.closest(skip)) continue;
    const { text, box } = words(e);
    if (!box || [...text].length < 2 || !/[\p{L}\p{N}]/u.test(text) || !shown(e)) continue;
    const s = css(e), size = parseFloat(s.fontSize);
    if (!size || disabled(e)) continue;
    const x = (box.left + box.right) / 2, y = (box.top + box.bottom) / 2;
    // Moved off the page, where nobody sees it.
    if (x + scrollX < 0 || y + scrollY < 0) continue;
    const c = clip(e);
    if (c[2] - c[0] <= 1 || c[3] - c[1] <= 1) continue;
    const up = new Set(chain(e));
    if ([...up].some((a) => css(a).mixBlendMode !== "normal" || css(a).filter !== "none") || s.backgroundClip === "text") continue;
    // Scrolled out of its container, only what contains it can be behind it.
    const inView = x >= c[0] && x <= c[2] && y >= c[1] && y <= c[3];
    const here = painted.filter((p) => (up.has(p.e) ? true : inView && x >= p.box[0] && x <= p.box[2] && y >= p.box[1] && y <= p.box[3]));
    const under = [], above = [];
    for (const p of here) if (p.picture || p.image || p.colour[3] > 0) (p.e === e || order(p.e, e) < 0 ? under : above).push(p);
    if (above.length) continue;
    under.sort((p, q) => (p.e === q.e ? 0 : order(p.e, q.e)));
    // From the text down to the first solid colour: one picture or gradient on the way and no single colour is behind it.
    let from = under.length, unknown = false;
    while (from > 0) {
      const p = under[--from];
      if (p.picture || p.image) { unknown = true; break; }
      if (p.colour[3] === 1 && !faded(p.e).length) break;
    }
    if (unknown || [...up].some(decorated)) continue;
    const layersBelow = [{ colour: base, faded: [] }, ...under.slice(from).map((p) => ({ colour: p.colour, faded: faded(p.e) }))];
    const ink = { colour: rgba(s.webkitTextFillColor || s.color), faded: faded(e) };
    if (ink.colour[3] === 0) continue;
    const bg = paint(layersBelow), fg = paint([...layersBelow, ink]);
    const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
    const ratio = Math.floor(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
    const large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
    if (ratio >= (large ? 3 : 4.5)) continue;
    out.push({ selector: selectorOf(e), ratio, required: large ? "3:1" : "4.5:1", fg: hex(fg), bg: hex(bg), sdk: !globalThis.__piqAppOwned(e), preview: e.closest("[data-preview]")?.dataset.preview ?? null });
  }
  probe.remove();
  return out;
}
