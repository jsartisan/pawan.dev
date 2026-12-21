---
title: "What's the radius in border-radius about"
date: "2026-02-14"
description: "What the radius in border-radius actually is, and why nested rounded corners look off."
---

I have been writing `border-radius` for years, but I never really thought about what the *radius* part means. Turns out it's quite literal.

When you write `border-radius: 40px`, the browser puts a circle with a 40px radius in each corner of the box and uses its arc as the corner. That's it. That's the radius.

Try the slider below. The dashed circles are the ones the browser uses.

<Sandpack template="vanilla">
```html index.html
<div class="controls">
  <label>
    border-radius
    <input type="range" id="radius" min="0" max="100" value="40" />
    <output id="value">40px</output>
  </label>
</div>
<div class="stage">
  <div class="box" id="box"></div>
</div>
<p class="note">Each corner is a quarter of a circle with a <code id="r">40px</code> radius.</p>
```

```css styles.css active
:root {
  color-scheme: light dark;
  --ink: #0a0a0a;
  --muted: #737373;
  --line: #e5e5e5;
  --paper: #ffffff;
  --fill: #f5f5f5;
  --accent: #e5484d;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ink: #fafafa;
    --muted: #a3a3a3;
    --line: #262626;
    --paper: #0a0a0a;
    --fill: #171717;
    --accent: #ff6369;
  }
}

* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 20px;
  background: var(--paper);
  color: var(--ink);
  font: 13px/1.5 ui-sans-serif, system-ui, sans-serif;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}

label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 120px;
  accent-color: var(--ink);
}

output {
  min-width: 40px;
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

.stage {
  display: grid;
  place-items: center;
  padding: 32px 0 24px;
}

/* Dashed circles drawn over a corner, and their centers. */
.circle {
  position: absolute;
  border: 1px dashed var(--accent);
  border-radius: 50%;
  pointer-events: none;
}

.center {
  position: absolute;
  width: 5px;
  height: 5px;
  margin: -2.5px 0 0 -2.5px;
  border-radius: 50%;
  background: var(--accent);
}

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Wide enough for "100px", so the sentence doesn't shift as the number changes. */
#r {
  display: inline-block;
  min-width: 5ch;
  text-align: center;
}

.box {
  position: relative;
  width: 200px;
  height: 200px;
  background: var(--fill);
  outline: 1.5px solid var(--ink);
  outline-offset: -1.5px;
}

/* The top-left circle is the one we measure; the rest are dimmed. */
.circle.dim,
.center.dim { opacity: 0.35; }

.radius {
  position: absolute;
  left: 0;
  border-top: 1px solid var(--accent);
}

.radius span {
  position: absolute;
  left: 50%;
  bottom: 2px;
  transform: translateX(-50%);
  color: var(--accent);
  font: italic 12px ui-serif, Georgia, serif;
}
```

```js index.js
import "./styles.css";

const SIZE = 200;
const box = document.getElementById("box");
const slider = document.getElementById("radius");
const value = document.getElementById("value");
const label = document.getElementById("r");

function circle(x, y, r, dim) {
  const cls = dim ? " dim" : "";
  return `
    <div class="circle${cls}" style="left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px"></div>
    <div class="center${cls}" style="left:${x}px;top:${y}px"></div>`;
}

function draw(r) {
  box.style.borderRadius = r + "px";
  value.textContent = label.textContent = r + "px";
  if (r === 0) {
    box.innerHTML = "";
    return;
  }
  const far = SIZE - r;
  box.innerHTML =
    circle(r, r, r, false) +
    circle(far, r, r, true) +
    circle(r, far, r, true) +
    circle(far, far, r, true) +
    `<div class="radius" style="top:${r}px;width:${r}px"><span>r</span></div>`;
}

slider.addEventListener("input", () => draw(Number(slider.value)));
draw(Number(slider.value));
```
</Sandpack>

So a bigger radius means a bigger circle, and a rounder corner. If you set the radius to half the size of the box, all four circles touch each other and you get a circle. That's why `border-radius: 50%` turns a square into a circle.

## Nested corners

This is the part I got wrong for a long time.

Let's say you have a card with some padding and a rounded box inside it. The obvious thing to do is to give both of them the same radius. I did this everywhere. But look closely at the corners below. The gap between the two boxes is wider at the corners than on the sides.

<Sandpack template="vanilla">
```html index.html
<div class="controls">
  <label>
    padding
    <input type="range" id="padding" min="4" max="40" value="16" />
    <output id="value">16px</output>
  </label>
</div>
<div class="stage">
  <div class="outer" id="outer">
    <div class="inner"></div>
  </div>
</div>
<p class="note">Both boxes use <code>border-radius: 24px</code>, so their circles have different centers.</p>
```

```css styles.css active
:root {
  color-scheme: light dark;
  --ink: #0a0a0a;
  --muted: #737373;
  --line: #e5e5e5;
  --paper: #ffffff;
  --fill: #f5f5f5;
  --accent: #e5484d;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ink: #fafafa;
    --muted: #a3a3a3;
    --line: #262626;
    --paper: #0a0a0a;
    --fill: #171717;
    --accent: #ff6369;
  }
}

* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 20px;
  background: var(--paper);
  color: var(--ink);
  font: 13px/1.5 ui-sans-serif, system-ui, sans-serif;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}

label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 120px;
  accent-color: var(--ink);
}

output {
  min-width: 40px;
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

.stage {
  display: grid;
  place-items: center;
  /* Room for the box at the largest padding (160 + 2 × 40), so the note
     below stays put while you drag. */
  min-height: calc(32px + 240px + 24px);
  padding: 32px 0 24px;
}

/* Dashed circles drawn over a corner, and their centers. */
.circle {
  position: absolute;
  border: 1px dashed var(--accent);
  border-radius: 50%;
  pointer-events: none;
}

.center {
  position: absolute;
  width: 5px;
  height: 5px;
  margin: -2.5px 0 0 -2.5px;
  border-radius: 50%;
  background: var(--accent);
}

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

.outer {
  position: relative;
  padding: 16px;
  border-radius: 24px;
  background: var(--ink);
}

.inner {
  width: 160px;
  height: 160px;
  border-radius: 24px;
  background: var(--paper);
}
```

```js index.js
import "./styles.css";

const RADIUS = 24;
const outer = document.getElementById("outer");
const slider = document.getElementById("padding");
const value = document.getElementById("value");
const overlay = document.createElement("div");
outer.append(overlay);

function circle(x, y, r) {
  return `
    <div class="circle" style="left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px"></div>
    <div class="center" style="left:${x}px;top:${y}px"></div>`;
}

function draw(padding) {
  outer.style.padding = padding + "px";
  value.textContent = padding + "px";
  // Outer corner circle, then the inner box's corner circle.
  overlay.innerHTML =
    circle(RADIUS, RADIUS, RADIUS) +
    circle(padding + RADIUS, padding + RADIUS, RADIUS);
}

slider.addEventListener("input", () => draw(Number(slider.value)));
draw(Number(slider.value));
```
</Sandpack>

Increase the padding and it gets more obvious. Both boxes have `border-radius: 24px`, so both corner circles are the same size. But the inner box starts further in, so its circle is pushed in too. Two circles with two different centers will never run parallel.

The fix is simple. The inner radius should be the outer radius minus the padding.

```
inner radius = outer radius - padding
```

Now both circles share the same center. Play with the sliders, the gap stays the same all the way around.

<Sandpack template="vanilla">
```html index.html
<div class="controls">
  <label>
    outer radius
    <input type="range" id="radius" min="0" max="80" value="40" />
    <output id="radius-value">40px</output>
  </label>
  <label>
    padding
    <input type="range" id="padding" min="0" max="40" value="16" />
    <output id="padding-value">16px</output>
  </label>
</div>
<div class="stage">
  <div class="outer" id="outer">
    <div class="inner" id="inner"></div>
  </div>
</div>
<p class="note"><code id="formula">inner = 40 − 16 = 24px</code></p>
```

```css styles.css active
:root {
  color-scheme: light dark;
  --ink: #0a0a0a;
  --muted: #737373;
  --line: #e5e5e5;
  --paper: #ffffff;
  --fill: #f5f5f5;
  --accent: #e5484d;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ink: #fafafa;
    --muted: #a3a3a3;
    --line: #262626;
    --paper: #0a0a0a;
    --fill: #171717;
    --accent: #ff6369;
  }
}

* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 20px;
  background: var(--paper);
  color: var(--ink);
  font: 13px/1.5 ui-sans-serif, system-ui, sans-serif;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}

label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 120px;
  accent-color: var(--ink);
}

output {
  min-width: 40px;
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

.stage {
  display: grid;
  place-items: center;
  /* Room for the box at the largest padding (160 + 2 × 40), so the note
     below stays put while you drag. */
  min-height: calc(32px + 240px + 24px);
  padding: 32px 0 24px;
}

/* Dashed circles drawn over a corner, and their centers. */
.circle {
  position: absolute;
  border: 1px dashed var(--accent);
  border-radius: 50%;
  pointer-events: none;
}

.center {
  position: absolute;
  width: 5px;
  height: 5px;
  margin: -2.5px 0 0 -2.5px;
  border-radius: 50%;
  background: var(--accent);
}

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  /* Keeps the padding spaces, so the formula is always the same width. */
  white-space: pre;
}

.outer {
  position: relative;
  padding: 16px;
  border-radius: 24px;
  background: var(--ink);
}

.inner {
  width: 160px;
  height: 160px;
  border-radius: 24px;
  background: var(--paper);
}
```

```js index.js
import "./styles.css";

const outer = document.getElementById("outer");
const inner = document.getElementById("inner");
const radiusSlider = document.getElementById("radius");
const paddingSlider = document.getElementById("padding");
const radiusValue = document.getElementById("radius-value");
const paddingValue = document.getElementById("padding-value");
const formula = document.getElementById("formula");
const overlay = document.createElement("div");
outer.append(overlay);

function circle(x, y, r) {
  return `<div class="circle" style="left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px"></div>`;
}

function draw() {
  const radius = Number(radiusSlider.value);
  const padding = Number(paddingSlider.value);
  const innerRadius = Math.max(0, radius - padding);

  outer.style.padding = padding + "px";
  outer.style.borderRadius = radius + "px";
  inner.style.borderRadius = innerRadius + "px";

  radiusValue.textContent = radius + "px";
  paddingValue.textContent = padding + "px";
  // Padded to two digits, so the formula doesn't change width as you drag.
  const pad = (n) => String(n).padStart(2);
  formula.textContent = `inner = ${pad(radius)} − ${pad(padding)} = ${pad(innerRadius)}px`;

  // Both circles share one center, at (radius, radius).
  overlay.innerHTML =
    (radius ? circle(radius, radius, radius) : "") +
    (innerRadius ? circle(radius, radius, innerRadius) : "") +
    (radius ? `<div class="center" style="left:${radius}px;top:${radius}px"></div>` : "");
}

radiusSlider.addEventListener("input", draw);
paddingSlider.addEventListener("input", draw);
draw();
```
</Sandpack>

If the padding is bigger than the outer radius, the formula goes negative. In that case just use `0`. A square corner looks fine there.

You don't have to do this math by hand either. CSS can do it for you:

```css
.card {
  --radius: 24px;
  --padding: 16px;
  padding: var(--padding);
  border-radius: var(--radius);
}

.card > * {
  border-radius: max(0px, var(--radius) - var(--padding));
}
```

Change the radius or the padding and the inner corner follows.

You'll see this everywhere once you notice it: an image inside a card, a button inside an input, a panel inside a modal. Same fix every time. Take the outer radius, subtract the gap, and that's your inner radius.
