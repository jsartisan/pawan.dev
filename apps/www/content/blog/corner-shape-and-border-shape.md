---
title: "Corners aren't just round anymore: corner-shape and border-shape"
date: "2026-12-23"
description: "CSS can now draw squircles, tickets, tags, speech bubbles and hexagons with real borders and real shadows. How corner-shape and border-shape work, with live demos."
---

For most of my career, a box on the web could have two kinds of corners. Square ones, and round ones.

If a designer wanted anything else, like a ticket with bites taken out of it or a hexagon avatar, I'd reach for `clip-path`. It would look great for about five minutes. Then someone would ask for a border. Or a shadow. Or a focus ring. And `clip-path` would cut all three of them off.

Look at these four. Notice that the border and the red shadow follow every bite, slant and point.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="shelf">
  <div class="item ticket">Admit one</div>
  <div class="item tag">$24</div>
  <div class="item hexagon">PK</div>
  <div class="item bubble">No SVG?</div>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape or polygon(round) isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: polygon(round 1px, 0 0, 1px 1px, 0 1px)) {
  .unsupported { display: block; }
}

.shelf {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 32px;
  padding: 20px 0;
}

.item {
  display: grid;
  place-items: center;
  width: 124px;
  height: 80px;
  border: 2px solid var(--ink);
  background: var(--paper);
  box-shadow: 5px 5px 0 var(--accent);
  font-size: 15px;
  font-weight: 600;
}

/* These two only change their corners. */
.ticket {
  border-radius: 16px;
  corner-shape: scoop;
}

.tag {
  border-radius: 0 36px 36px 0 / 0 50% 50% 0;
  corner-shape: bevel;
}

/* These two draw a whole new outline. */
.hexagon {
  width: 92px;
  border-shape: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
}

.bubble {
  height: 94px;
  padding-bottom: 18px;
  border-shape: polygon(
    round 10px,
    0 0, 100% 0, 100% calc(100% - 18px),
    50px calc(100% - 18px), 26px 100%, 26px calc(100% - 18px),
    0 calc(100% - 18px)
  );
}
```
</Sandpack>

Four plain `<div>`s. There's no SVG, no `clip-path`, and no pseudo-elements. Just two new properties:

- `corner-shape` changes the shape of the corners you already have.
- `border-shape` throws the box outline away and lets you draw your own.

This post is for you if you know `border-radius` and have fought with `clip-path` at least once. By the end you'll know which of the two to reach for, and what the numbers inside them actually do.

<Callout title="Can I see these demos?">
You need Chrome or Edge 150 or newer to see all of them. The `corner-shape` ones also work in Safari 27.3, which came out this month. Firefox has `corner-shape` only in its preview builds for now. There's more on shipping it near the end.
</Callout>

## border-radius only picks the spot

I always thought of `border-radius: 80px` as "make the corner round". That isn't wrong, but it's really two instructions squashed into one:

1. **Where the corner starts and ends.** Go 80px in from the corner along each side, and mark both spots.
2. **How to get from one spot to the other.** Follow a quarter of a circle.

For 15 years we could only change the first one. `corner-shape` is the second one.

Imagine walking along the edge of the box. At the first dot you leave the edge, and at the second dot you're back on it. `border-radius` places the dots. `corner-shape` picks your path between them. You can take the scenic way around the outside, cut straight across, or dip inwards.

Drag the slider and watch the path. The dots never move.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>corner-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <label>
    shape
    <input type="range" id="k" min="-5" max="5" step="0.1" value="1" />
  </label>
  <output id="value">superellipse(1.0)</output>
</div>
<div class="names" id="names">
  <button data-k="-5">notch</button>
  <button data-k="-1">scoop</button>
  <button data-k="0">bevel</button>
  <button data-k="1">round</button>
  <button data-k="2">squircle</button>
  <button data-k="5">square</button>
</div>
<div class="stage">
  <div class="box" id="box">
    <i class="zone"></i>
    <i class="dot" style="left: 80px; top: 0"></i>
    <i class="dot" style="left: 0; top: 80px"></i>
  </div>
</div>
<p class="note">Always <code>border-radius: 80px</code>. Only <code>corner-shape</code> changes.</p>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where corner-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (corner-shape: bevel) {
  .unsupported { display: block; }
}

output { min-width: 23ch; }

.names {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.names button[aria-pressed="true"] {
  border-color: var(--ink);
}

.stage {
  display: grid;
  place-items: center;
  padding: 32px 0 24px;
}

.box {
  position: relative;
  width: 220px;
  height: 220px;
  border-radius: 80px;
  corner-shape: superellipse(1);
  background: var(--fill);
  outline: 2px solid var(--ink);
  outline-offset: -2px;
}

/* The square that border-radius sets aside for the corner. */
.zone {
  position: absolute;
  inset: 0 auto auto 0;
  width: 80px;
  height: 80px;
  border: 1px dashed var(--accent);
}

.dot {
  position: absolute;
  width: 9px;
  height: 9px;
  margin: -4.5px;
  border-radius: 50%;
  background: var(--accent);
}
```

```js index.js
import "./styles.css";

const box = document.getElementById("box");
const slider = document.getElementById("k");
const value = document.getElementById("value");
const names = document.querySelectorAll("#names button");

function draw() {
  const k = Number(slider.value);
  // The two ends of the slider stand in for infinity.
  const arg = k === 5 ? "infinity" : k === -5 ? "-infinity" : k.toFixed(1);
  box.style.cornerShape = `superellipse(${arg})`;
  value.textContent = `superellipse(${arg})`;
  for (const name of names) {
    name.setAttribute("aria-pressed", String(Number(name.dataset.k) === k));
  }
}

slider.addEventListener("input", draw);
for (const name of names) {
  name.addEventListener("click", () => {
    slider.value = name.dataset.k;
    draw();
  });
}
draw();
```
</Sandpack>

The buttons are the six keywords you get. And they're all the same thing underneath: one dial, called `superellipse()`, at six different settings.

| Keyword | Dial | The path |
| --- | --- | --- |
| `notch` | `-infinity` | straight in, then straight out |
| `scoop` | `-1` | a circle, bending inwards |
| `bevel` | `0` | a straight line |
| `round` | `1` | the circle you know |
| `squircle` | `2` | hugs the corner, then turns |
| `square` | `infinity` | all the way into the corner |

Zero is a straight cut. Positive numbers bulge out, negative numbers bite in, and the further you get from zero the closer you are to a right angle. That's all of `corner-shape`. And `round` is the default, so every rounded box you've ever made was already using it.

<Callout title="What does the number mean?">
A circle is `x² + y² = 1`. Swap that 2 for a bigger power and the circle starts turning into a square. That family of curves is called a superellipse. The number in `superellipse()` picks the power, but in doublings: `1` gives you a power of 2 (a circle), `2` gives you 4 (a squircle), `3` gives you 8. You never need this to use it, but it explains why going from 1 to 2 is a big visual jump and going from 4 to 5 barely shows.
</Callout>

## No radius, no corner

Here's an easy one to trip on. You write `corner-shape: scoop` on a card, save, and nothing happens.

Before you touch the slider below, guess what the box looks like when the radius is `0`. Then guess what happens at `50%`.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>corner-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <label>
    border-radius
    <input type="range" id="radius" min="0" max="50" value="14" />
  </label>
  <output id="value">14%</output>
</div>
<div class="stage">
  <div class="box" id="box"></div>
</div>
<p class="note">Always <code>corner-shape: scoop</code>. Only the radius changes.</p>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where corner-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (corner-shape: bevel) {
  .unsupported { display: block; }
}

output { min-width: 4ch; }

.stage {
  display: grid;
  place-items: center;
  padding: 28px 0 24px;
}

.box {
  width: 200px;
  height: 200px;
  border: 2px solid var(--ink);
  border-radius: 14%;
  corner-shape: scoop;
  background: var(--fill);
}
```

```js index.js
import "./styles.css";

const box = document.getElementById("box");
const slider = document.getElementById("radius");
const value = document.getElementById("value");

slider.addEventListener("input", () => {
  box.style.borderRadius = slider.value + "%";
  value.textContent = slider.value + "%";
});
```
</Sandpack>

At `0` both dots sit right on the corner, so there's no path to walk and nothing to shape. At `50%` the dots of neighbouring corners meet in the middle of each side, and four scoops turn into a star.

So the two properties always come as a pair. If `corner-shape` seems to do nothing, check the radius first.

## A squircle needs a bigger radius

This one confuses a lot of people. [Aias asked about it on X](https://x.com/redcliffrecord/status/2134354529932165532) a few days ago: why does `squircle` look so much less rounded than `round` at the same `border-radius`?

You have everything you need to answer it now. Same radius means same dots. But the squircle's path stays close to the corner for longer, so it cuts less off. Less cut off looks like less rounded.

So the fix is to move the dots further apart. This is one corner, zoomed way in. The dashed red line is a normal `round` corner with a 100px radius. Drag until the squircle's corner touches it.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>corner-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <label>
    squircle radius
    <input type="range" id="m" min="1" max="2.4" step="0.02" value="1" />
  </label>
  <output id="value">100px (1.00×)</output>
</div>
<div class="window">
  <div class="corner squircle" id="squircle"></div>
  <div class="corner round"></div>
</div>
<p class="note" id="note">Same radius. The squircle sticks out past the round corner.</p>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where corner-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (corner-shape: bevel) {
  .unsupported { display: block; }
}

output { min-width: 14ch; }

/* A window onto the top-left corner of two very big boxes. */
.window {
  position: relative;
  height: 230px;
  margin: 20px 0 16px;
  overflow: hidden;
}

.corner {
  position: absolute;
  left: 20px;
  top: 20px;
  width: 1200px;
  height: 800px;
}

.squircle {
  border: 2px solid var(--ink);
  border-radius: 100px;
  corner-shape: squircle;
  background: var(--fill);
}

.round {
  border: 2px dashed var(--accent);
  border-radius: 100px;
}

/* Two lines tall on phones, so the text can change without a jump. */
.note { min-height: 3em; }
```

```js index.js
import "./styles.css";

const squircle = document.getElementById("squircle");
const slider = document.getElementById("m");
const value = document.getElementById("value");
const note = document.getElementById("note");

slider.addEventListener("input", () => {
  const m = Number(slider.value);
  const px = Math.round(m * 100);
  squircle.style.borderRadius = px + "px";
  value.textContent = `${px}px (${m.toFixed(2)}×)`;
  note.textContent =
    m < 1.76
      ? "The squircle still sticks out past the round corner."
      : m <= 1.92
        ? "There it is. Same cut at the corner, but a slower start and end."
        : "Now the squircle cuts more than the round corner.";
});
```
</Sandpack>

It lands at about **1.84×**. That's not a taste thing, it falls out of the maths. A circle cuts 29% of the radius off at the deepest point, a squircle cuts 16%, and 0.29 / 0.16 is 1.84.

I just use 1.8 and call it the squircle tax:

```css
.card {
  --radius: 16px;
  border-radius: var(--radius);
}

@supports (corner-shape: squircle) {
  .card {
    border-radius: calc(var(--radius) * 1.8);
    corner-shape: squircle;
  }
}
```

The `@supports` part matters here. Without it, browsers that don't know `corner-shape` would get a plain round corner that's almost twice as round as you wanted.

## Every corner can be different

`corner-shape` takes up to four values, in the same order as `border-radius`: top left, top right, bottom right, bottom left. Since a radius can also be different per corner, and even different for each axis, you can get pretty far with only these two.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>corner-shape</code> yet, so this demo won't look right.</p>
<div class="grid">
  <figure>
    <div class="coupon">20% off</div>
    <figcaption>Coupon</figcaption>
  </figure>
  <figure>
    <nav class="steps"><span>Cart</span><span>Pay</span><span>Done</span></nav>
    <figcaption>Steps</figcaption>
  </figure>
  <figure>
    <div class="note-card">Buy milk</div>
    <figcaption>Cut corner</figcaption>
  </figure>
  <figure>
    <div class="gem"></div>
    <figcaption>Gem</figcaption>
  </figure>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where corner-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (corner-shape: bevel) {
  .unsupported { display: block; }
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 28px 20px;
}

figure {
  display: grid;
  grid-template-rows: 100px auto;
  place-items: center;
  gap: 10px;
  margin: 0;
}

figcaption { color: var(--muted); }

/* Four bites. */
.coupon {
  display: grid;
  place-items: center;
  width: 170px;
  height: 88px;
  border: 2px dashed var(--ink);
  border-radius: 18px;
  corner-shape: scoop;
  font-size: 20px;
  font-weight: 700;
}

/* Two bevels, each half as tall as the box, make a point. */
.steps {
  display: flex;
}

.steps span {
  padding: 10px 22px 10px 26px;
  margin-right: -12px;
  border: 2px solid var(--paper);
  border-radius: 0 16px 16px 0 / 0 50% 50% 0;
  corner-shape: bevel;
  background: var(--ink);
  color: var(--paper);
  font-weight: 600;
}

/* Earlier steps sit on top of later ones. */
.steps span:nth-child(1) { z-index: 3; padding-left: 16px; }
.steps span:nth-child(2) { z-index: 2; }
.steps span:nth-child(3) { background: var(--accent); }

/* Three squircles and one bevel. */
.note-card {
  width: 150px;
  height: 88px;
  padding: 14px 16px;
  border: 2px solid var(--ink);
  border-radius: 20px 34px 20px 20px;
  corner-shape: squircle bevel squircle squircle;
  font-size: 15px;
  font-weight: 600;
}

/* A bevelled box inside a bevelled box. The facets are one gradient. */
.gem {
  position: relative;
  width: 150px;
  height: 100px;
  border-radius: 34px;
  corner-shape: bevel;
  background: conic-gradient(
    from -34deg,
    #ffb3b5 0 68deg,
    #f2777b 0 107deg,
    #d93d42 0 141deg,
    #a1252a 0 180deg,
    #7a1a1e 0 214deg,
    #7a1a1e 0 248deg,
    #a1252a 0 287deg,
    #d93d42 0 321deg,
    #f2777b 0
  );
}

.gem::after {
  content: "";
  position: absolute;
  inset: 20px;
  border-radius: 22px;
  corner-shape: bevel;
  background: #e5484d;
}
```
</Sandpack>

The steps are my favourite. Each one is a box with two bevelled corners on the right, and each bevel is exactly half as tall as the box. They meet in the middle and make a point:

```css
.step {
  border-radius: 0 16px 16px 0 / 0 50% 50% 0;
  corner-shape: bevel;
}
```

The bit after the `/` is the vertical radius. It works for any height, because `50%` is always half.

The gem idea comes from [Solo Cube's bevelled gem](https://codepen.io/editor/solo_cube/pen/01a24119-ea62-77d2-982d-500ec3958698), which is a much nicer one with proper colour controls. If you want to poke at every value on real components, [Jon Sabutis' corner-shape lab](https://codepen.io/editor/jsabutis/pen/01a20987-f752-7301-b8db-9e2159d30b80) is the best playground I've found.

## Shapes on a dial can be animated

Because all six keywords are positions on one dial, the browser knows what's halfway between `notch` and `square`. So you can transition between them like any other number. Halfway from `round` to `scoop` is `bevel`, exactly like you saw on the slider.

Here are 40 boxes running the same animation, each starting a bit later than the one before. Then hover or focus the two buttons under them.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>corner-shape</code> yet, so this demo won't look right.</p>
<div class="wave" id="wave"></div>
<div class="buttons">
  <button class="shape one">Hover me</button>
  <button class="shape two">Me too</button>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where corner-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (corner-shape: bevel) {
  .unsupported { display: block; }
}

.wave {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 4px;
  max-width: 440px;
  margin: 0 auto;
}

.wave i {
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--ink);
  animation: dial 2.4s ease-in-out infinite alternate;
  animation-delay: calc(sibling-index() * -0.12s);
}

@keyframes dial {
  from { corner-shape: notch; }
  to { corner-shape: square; }
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 28px;
}

.shape {
  padding: 12px 26px;
  border: 2px solid var(--ink);
  border-radius: 16px;
  font-size: 15px;
  font-weight: 600;
  transition: corner-shape 0.3s;
}

.shape:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.one { corner-shape: squircle; }
.one:is(:hover, :focus-visible) { corner-shape: scoop; }

.two { corner-shape: bevel; }
.two:is(:hover, :focus-visible) { corner-shape: bevel round; }

@media (prefers-reduced-motion: reduce) {
  .wave i { animation-play-state: paused; }
  .shape { transition: none; }
}
```

```js index.js
import "./styles.css";

document.getElementById("wave").innerHTML = "<i></i>".repeat(40);
```
</Sandpack>

The JS only makes the 40 empty tags. The wave is one keyframe rule with two lines in it.

Okay, that's corners. But look at what they can't do. A hexagon, maybe, if you squint. A speech bubble, no. There's no corner where the tail is, so there's nothing to shape. For that we need the other property.

## clip-path is scissors, border-shape is a pen

The usual recipe for a hexagon with a border is `clip-path`, plus a second, slightly bigger hexagon behind it. We've all done it.

The trouble is what `clip-path` really is. It's a pair of scissors. The browser paints your box first, with a square border and a square shadow, and then the scissors cut a hexagon out of the finished picture. Most of the border was in the parts that fell on the floor.

`border-shape` is a pen. It changes the outline *before* anything gets painted. The background fills your outline, the border runs along it, and the shadow falls from it.

These two buttons have the same polygon, the same border and the same shadow. Then press Tab to see the focus ring too.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="pair">
  <figure>
    <button class="hex scissors">Play</button>
    <figcaption><code>clip-path</code></figcaption>
  </figure>
  <figure>
    <button class="hex pen">Play</button>
    <figcaption><code>border-shape</code></figcaption>
  </figure>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: circle(50%)) {
  .unsupported { display: block; }
}

.pair {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px 56px;
  padding: 12px 0;
}

figure {
  display: grid;
  justify-items: center;
  gap: 18px;
  margin: 0;
}

figcaption code { font-family: ui-monospace, monospace; }

.hex {
  --hexagon: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
  width: 130px;
  height: 113px;
  padding: 0;
  border: 4px solid var(--ink);
  border-radius: 0;
  background: var(--fill);
  box-shadow: 6px 6px 0 var(--accent);
  font-size: 16px;
  font-weight: 600;
}

.hex:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 5px;
}

.scissors { clip-path: var(--hexagon); }
.pen { border-shape: var(--hexagon); }
```
</Sandpack>

On the left, the slanted sides have no border, the shadow is gone, and the focus ring is gone too. That last one isn't only ugly. Keyboard users can't see where they are.

On the right, everything just works. And the only thing that changed is the property name.

If you already have `clip-path` shapes in your codebase, this is the best news in the post. `border-shape` takes the same shape functions, so `polygon()`, `circle()`, `inset()`, `path()` and `shape()` all carry over.

<Callout title="So is clip-path dead?">
No. Scissors are still the right tool when you want to cut, like a reveal effect that wipes an image in. Use `border-shape` when the thing *is* that shape, and `clip-path` when you want to hide part of it. [Temani Afif says the same](https://css-tip.com/border-shape/), and he has generators for a lot of fancy shapes there.
</Callout>

## One shape is a line, two shapes are a frame

You can give `border-shape` one shape or two, and they behave differently.

With **one shape**, the pen draws along the outline, and `border-width` is how thick the pen is.

With **two shapes**, the first is the outer edge and the second is the inner edge. The border is whatever's between them, like a picture frame. How thick is it? As thick as the gap between your two shapes.

Drag the slider and notice that only the left one cares about `border-width`.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <label>
    border-width
    <input type="range" id="width" min="1" max="24" value="6" />
  </label>
  <output id="value">6px</output>
</div>
<div class="pair">
  <figure>
    <div class="shape line"></div>
    <figcaption>One shape</figcaption>
  </figure>
  <figure>
    <div class="shape frame"></div>
    <figcaption>Two shapes</figcaption>
  </figure>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: circle(50%)) {
  .unsupported { display: block; }
}

output { min-width: 4ch; }

.pair {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px 48px;
  padding: 24px 0 4px;
}

figure {
  display: grid;
  justify-items: center;
  gap: 12px;
  margin: 0;
}

figcaption { color: var(--muted); }

.shape {
  width: 140px;
  height: 140px;
  border: var(--width, 6px) solid var(--ink);
  background: var(--accent);
}

.line { border-shape: circle(50%); }

/* A round frame with a star-shaped window. */
.frame {
  border-shape:
    circle(50%) border-box
    polygon(
      50% 12%, 60% 38%, 87% 39%, 66% 56%, 73% 82%,
      50% 67%, 27% 82%, 34% 56%, 13% 39%, 40% 38%
    ) border-box;
}
```

```js index.js
import "./styles.css";

const slider = document.getElementById("width");
const value = document.getElementById("value");

slider.addEventListener("input", () => {
  document.body.style.setProperty("--width", slider.value + "px");
  value.textContent = slider.value + "px";
});
```
</Sandpack>

Most of the time you'll want one shape. Two shapes are for when the inside and the outside are different, like that star window or a camera viewfinder. [ICS MEDIA built that viewfinder](https://ics.media/en/entry/261204/) in their write-up, and it's worth a look.

<Callout title="What's that border-box after each shape?">
It says which box the percentages are measured from. With two shapes, the inner one is measured from the padding box by default, which is the area inside the border. That means `border-width` would still nudge it. I set both to `border-box` so the demo is honest.
</Callout>

## Things you can draw with a pen

### A speech bubble with a tail that moves

The classic speech bubble is a rounded box plus a rotated square hiding behind it. Add a border and you're lining up pixels all afternoon.

Now it's one outline. `polygon()` has a new `round` option that rounds every point for you, so the whole bubble is seven points:

```css
.bubble {
  --tail: 18px;
  border-shape: polygon(
    round 12px,
    0 0,
    100% 0,
    100% calc(100% - var(--tail)),
    calc(var(--tip) + 14px) calc(100% - var(--tail)),
    var(--tip) 100%,
    calc(var(--tip) - 14px) calc(100% - var(--tail)),
    0 calc(100% - var(--tail))
  );
}
```

The three points in the middle are the tail, and they all hang off `--tip`. Drag it.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <label>
    --tip
    <input type="range" id="tip" min="18" max="82" value="28" />
  </label>
  <output id="value">28%</output>
</div>
<div class="stage">
  <div class="bubble" id="bubble">My tail is part of my border now. No hidden square behind me.</div>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape or polygon(round) isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: polygon(round 1px, 0 0, 1px 1px, 0 1px)) {
  .unsupported { display: block; }
}

output { min-width: 4ch; }

.stage {
  display: grid;
  place-items: center;
  padding: 28px 0 16px;
}

.bubble {
  --tip: 28%;
  --tail: 18px;
  width: 270px;
  padding: 18px 20px calc(18px + var(--tail));
  border: 2px solid var(--ink);
  background: var(--paper);
  box-shadow: 0 10px 18px -6px rgb(0 0 0 / 0.35);
  font-size: 15px;
  border-shape: polygon(
    round 12px,
    0 0,
    100% 0,
    100% calc(100% - var(--tail)),
    calc(var(--tip) + 14px) calc(100% - var(--tail)),
    var(--tip) 100%,
    calc(var(--tip) - 14px) calc(100% - var(--tail)),
    0 calc(100% - var(--tail))
  );
}
```

```js index.js
import "./styles.css";

const bubble = document.getElementById("bubble");
const slider = document.getElementById("tip");
const value = document.getElementById("value");

slider.addEventListener("input", () => {
  bubble.style.setProperty("--tip", slider.value + "%");
  value.textContent = slider.value + "%";
});
```
</Sandpack>

One thing to remember: the tail lives *inside* the box. The box is still a rectangle, and the tail uses up the bottom 18px of it. That's why the bubble has 18px of extra bottom padding.

### A card that makes room for its checkbox

I stole this idea from [Yashraj's checkbox card](https://x.com/theyashraj7/status/2130942043748999424). The card's corner steps out of the way of the checkbox, and the size of that step comes from the checkbox itself:

```css
.option {
  --check: 1.7em;
  --gap: 0.45em;
  --cut: calc(var(--check) + var(--gap));
  border-shape: polygon(
    round 0.8em,
    0 0,
    calc(100% - var(--cut)) 0,
    calc(100% - var(--cut)) var(--cut),
    100% var(--cut),
    100% 100%,
    0 100%
  );
}
```

Everything is in `em`, so it all grows with the text. Pick an option, then drag the text size.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <label>
    font-size
    <input type="range" id="size" min="12" max="20" value="15" />
  </label>
  <output id="value">15px</output>
</div>
<div class="options" id="options">
  <label class="option">
    <input type="checkbox" checked />
    <b>Squircles</b>
    <span>For every card</span>
  </label>
  <label class="option">
    <input type="checkbox" />
    <b>Hexagons</b>
    <span>For the avatars</span>
  </label>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape or polygon(round) isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: polygon(round 1px, 0 0, 1px 1px, 0 1px)) {
  .unsupported { display: block; }
}

output { min-width: 5ch; }

.options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  align-content: center;
  gap: 16px;
  /* Room for the largest text, so nothing below moves. */
  min-height: 260px;
  max-width: 460px;
  margin: 12px auto 0;
  font-size: 15px;
}

@media (min-width: 480px) {
  .options { min-height: 150px; }
}

.option {
  --check: 1.7em;
  --gap: 0.45em;
  --cut: calc(var(--check) + var(--gap));
  position: relative;
  display: grid;
  gap: 0.1em;
  padding: 1.1em 3em 1.1em 1.2em;
  border: 2px solid var(--line);
  background: var(--paper);
  cursor: pointer;
  border-shape: polygon(
    round 0.8em,
    0 0,
    calc(100% - var(--cut)) 0,
    calc(100% - var(--cut)) var(--cut),
    100% var(--cut),
    100% 100%,
    0 100%
  );
}

.option:has(:checked) {
  border-color: var(--ink);
  background: var(--fill);
}

.option span { color: var(--muted); }

/* Sits in the space the card gave up. -2px undoes the card's border. */
.option input {
  appearance: none;
  position: absolute;
  top: -2px;
  right: -2px;
  display: grid;
  place-items: center;
  width: var(--check);
  height: var(--check);
  margin: 0;
  border: 2px solid var(--muted);
  border-radius: 50%;
  background: var(--paper);
  font: inherit;
  cursor: pointer;
}

.option input:checked {
  border-color: var(--accent);
  background: var(--accent);
}

.option input:checked::after {
  content: "";
  width: 0.7em;
  height: 0.36em;
  border: solid #fff;
  border-width: 0 0 0.17em 0.17em;
  rotate: -45deg;
  translate: 0 -0.08em;
}

.option input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
```

```js index.js
import "./styles.css";

const options = document.getElementById("options");
const slider = document.getElementById("size");
const value = document.getElementById("value");

slider.addEventListener("input", () => {
  options.style.fontSize = slider.value + "px";
  value.textContent = slider.value + "px";
});
```
</Sandpack>

### Comic book panels

Comic panels are never neat rectangles. The gutters slant. So let neighbouring panels share a slanted edge: the left one leans in at the bottom, and the right one leans the same way.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="page">
  <div class="panel a"><p>Meanwhile, in a stylesheet...</p></div>
  <div class="panel b"><strong>SNIP!</strong></div>
  <div class="panel c"><strong>WHERE'S MY BORDER?!</strong></div>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: circle(50%)) {
  .unsupported { display: block; }
}

.page {
  --slant: 36px;
  --gutter: 10px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 460px;
  margin: 0 auto;
  gap: var(--gutter);
}

.panel {
  display: grid;
  place-items: center;
  height: 150px;
  overflow: hidden;
  border: 3px solid var(--ink);
  text-align: center;
}

.panel p {
  margin: 0 var(--slant) auto 0;
  padding: 4px 8px;
  background: var(--ink);
  color: var(--paper);
  font-weight: 600;
}

.panel strong {
  font-size: 26px;
  font-weight: 900;
  font-style: italic;
  line-height: 1.1;
  rotate: -6deg;
}

/* Leans in at the bottom... */
.a {
  background: radial-gradient(var(--muted) 1.5px, transparent 2px) 0 0 / 10px 10px, var(--fill);
  border-shape: polygon(0 0, 100% 0, calc(100% - var(--slant)) 100%, 0 100%);
}

/* ...and its neighbour moves over by the same amount. */
.b {
  margin-left: calc(var(--slant) * -1);
  background: var(--accent);
  color: #fff;
  border-shape: polygon(var(--slant) 0, 100% 0, 100% 100%, 0 100%);
}

.c {
  grid-column: 1 / -1;
  background: repeating-conic-gradient(var(--fill) 0 9deg, var(--paper) 0 18deg);
  border-shape: polygon(0 0, 100% 14%, 100% 100%, 0 100%);
}
```
</Sandpack>

The second panel has a negative margin, so the two rectangles overlap. You can't tell, because neither of them paints outside its shape. Clicks respect the shape too, so the overlap doesn't steal them.

If you like this one, look at [Temani Afif's mosaic grid](https://codepen.io/editor/t_afif/pen/01a23b63-5c74-7fe9-8ad6-72013cc275b3). It does this for a whole responsive photo grid and picks the slants with `random()`.

### A page corner you can peel

You can animate from one polygon to another as long as both have the same number of points. Or skip the keyframes and move the points with a variable, like the tail earlier. Here the page loses its corner and a little triangle takes its place. Both read the same `--fold`.

Peel it.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <label>
    --fold
    <input type="range" id="fold" min="8" max="110" value="44" />
  </label>
  <output id="value">44px</output>
</div>
<div class="stage">
  <div class="under">
    <span>psst</span>
    <div class="paper" id="paper">
      <h3>Chapter 1</h3>
      <i></i><i></i><i></i><i></i><i></i>
    </div>
  </div>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: circle(50%)) {
  .unsupported { display: block; }
}

output { min-width: 5ch; }

.stage {
  display: grid;
  place-items: center;
  padding: 24px 0 8px;
}

.under {
  position: relative;
  width: 210px;
  height: 260px;
  background: var(--accent);
}

.under span {
  position: absolute;
  top: 14px;
  right: 14px;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
}

.paper {
  --fold: 44px;
  position: absolute;
  inset: 0;
  padding: 24px;
  border: 2px solid var(--ink);
  background: var(--paper);
  /* The page loses its top-right corner. */
  border-shape: polygon(
    0 0, calc(100% - var(--fold)) 0, 100% var(--fold), 100% 100%, 0 100%
  );
}

/* The part that folded over. */
.paper::after {
  content: "";
  position: absolute;
  top: -2px;
  right: -2px;
  width: var(--fold);
  height: var(--fold);
  border: 2px solid var(--ink);
  background: var(--fill);
  border-shape: polygon(0 0, 100% 100%, 0 100%);
}

.paper h3 {
  margin: 0 0 90px;
  font: 600 18px/1.3 ui-serif, Georgia, serif;
}

.paper i {
  display: block;
  height: 6px;
  margin-bottom: 10px;
  background: var(--line);
}

.paper i:last-child { width: 60%; }
```

```js index.js
import "./styles.css";

const paper = document.getElementById("paper");
const slider = document.getElementById("fold");
const value = document.getElementById("value");

slider.addEventListener("input", () => {
  paper.style.setProperty("--fold", slider.value + "px");
  value.textContent = slider.value + "px";
});
```
</Sandpack>

[Pavel Troshkin took this all the way](https://x.com/troshkin_pavel/status/2131480793629532293) and built a full page turn you can drag with your hand, where `border-shape` draws the curl.

## The box is still a box

This is the part that will trip you up, so let's get it over with.

`border-shape` changes how the element is *painted*. It doesn't change how it's *laid out*. As far as the text inside is concerned, it's still in a rectangle.

Click "Show the real box" and notice where the text thinks its edges are. Then add some padding.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <button id="show" aria-pressed="false">Show the real box</button>
  <button id="pad" aria-pressed="false">Add padding</button>
</div>
<div class="stage">
  <div class="wrap" id="wrap">
    <div class="circle">I was told this was a circle. So why is my text walking straight through the wall?</div>
  </div>
</div>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: circle(50%)) {
  .unsupported { display: block; }
}

button[aria-pressed="true"] {
  border-color: var(--ink);
  background: var(--fill);
}

.stage {
  display: grid;
  place-items: center;
  padding: 28px 0 12px;
}

.wrap { outline: 1.5px dashed transparent; }
.wrap.show { outline-color: var(--accent); }

.circle {
  width: 210px;
  height: 210px;
  border: 3px solid var(--ink);
  background: var(--fill);
  font-size: 17px;
  line-height: 1.4;
  border-shape: circle(50%);
}

/* A square that fits inside the circle leaves about 15% on each side. */
.wrap.pad .circle { padding: 32px; font-size: 15px; }
```

```js index.js
import "./styles.css";

const wrap = document.getElementById("wrap");

for (const id of ["show", "pad"]) {
  const button = document.getElementById(id);
  button.addEventListener("click", () => {
    const on = wrap.classList.toggle(id);
    button.setAttribute("aria-pressed", String(on));
  });
}
```
</Sandpack>

`border-radius: 50%` has always worked like this too. It's just easier to forget with a shape you drew yourself.

A few more things to know:

- **`border-shape` wins.** If an element has it, `border-radius` and `corner-shape` are ignored. Want rounded points? Use `polygon(round 12px, ...)`.
- **Borders are always solid.** `dashed` and `dotted` turn into a plain line with `border-shape`. They do work with `corner-shape`, like on the coupon above.
- **One colour for the whole border.** You can't have a red top and a black bottom, because a custom outline doesn't have a top.
- **Clicks follow the shape.** With both properties, clicking the part that was cut away misses the element. Usually that's what you want, but don't cut a small button down to a tiny target.

## Using it today

Here's where things are in December 2026:

| | Chrome / Edge | Safari | Firefox |
| --- | --- | --- | --- |
| `corner-shape` | 139 | 27.3 | preview builds only |
| `border-shape` | 147 | no | no |
| `polygon(round)` | 150 | no | no |

**`corner-shape` is safe to use now.** If a browser doesn't know it, you get a normal rounded corner, and nobody will ever notice. Remember the `@supports` wrapper if you're paying the squircle tax.

**`border-shape` needs a plan B.** Without it you get a plain rectangle. So start from a rectangle that looks fine, and put the shape and anything that only makes sense with it inside `@supports`:

```css
.bubble {
  padding: 18px 20px;
  border: 2px solid;
  border-radius: 12px;
}

@supports (border-shape: polygon(round 1px, 0 0, 1px 1px, 0 1px)) {
  .bubble {
    padding-bottom: calc(18px + var(--tail));
    border-shape: polygon(/* ... */);
  }
}
```

Test for the exact thing you use. The `round` in `polygon()` is a few versions younger than `border-shape`, so checking for `circle(50%)` here would give a wrong yes in Chrome 147. And the `border-radius` can stay, because `border-shape` ignores it anyway.

## So, to summarize

- `border-radius` places two dots. `corner-shape` picks the path between them. No radius, no shape.
- All the keywords are one dial. Zero is a straight cut, positive bulges out, negative bites in.
- A squircle needs about 1.8× the radius to look as round as you're used to.
- `clip-path` cuts the painted box. `border-shape` changes the outline first, so the border, shadow and focus ring come along.
- The box is still a rectangle for layout. Give your text some padding.

And how do I pick? If it's still a box and only the corners are special, use `corner-shape`. If you'd have to draw it, use `border-shape`.

## Putting it all together

One boarding pass, using everything from this post. The pass has bites on both sides, the avatar is a hexagon, the class label is a bevelled tag, the seats are squircles and the button scoops when you hover it.

Click "Pretend it's an old browser" and notice that it's still a perfectly good boarding pass.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>border-shape</code> yet, so this demo won't look right.</p>
<div class="controls">
  <button id="old" aria-pressed="false">Pretend it's an old browser</button>
</div>
<article class="pass" id="pass">
  <header>
    <div class="avatar">PK</div>
    <div>
      <b>Pawan Kumar</b>
      <small>Flight CSS 147</small>
    </div>
    <span class="tag">Window</span>
  </header>
  <div class="route">
    <div><strong>BOX</strong><small>Square City</small></div>
    <i></i>
    <div><strong>HEX</strong><small>Port Polygon</small></div>
  </div>
  <div class="seats">
    <span>1A</span><span class="mine">1B</span><span>1C</span><span>1D</span>
  </div>
  <footer>
    <div><small>Boards</small><b>10:45</b></div>
    <button class="board">Check in</button>
  </footer>
</article>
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
  align-items: center;
  gap: 8px 16px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}

input[type="range"] {
  width: 130px;
  accent-color: var(--ink);
}

output {
  color: var(--ink);
  font-family: ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
}

button {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

button:hover { background: var(--fill); }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where border-shape isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (border-shape: circle(50%)) {
  .unsupported { display: block; }
}

#old[aria-pressed="true"] {
  border-color: var(--ink);
  background: var(--fill);
}

.pass {
  --stub: 84px;
  --bite: 14px;
  max-width: 360px;
  margin: 24px auto 16px;
  border: 2px solid var(--ink);
  border-radius: 20px;
  background: var(--paper);
  box-shadow: 0 18px 30px -14px rgb(0 0 0 / 0.4);

  /* A rounded box with a half circle bitten out of each side. */
  border-shape: shape(
    from 20px 0,
    hline to calc(100% - 20px),
    arc to 100% 20px of 20px cw,
    vline to calc(100% - var(--stub) - var(--bite)),
    arc to 100% calc(100% - var(--stub) + var(--bite)) of var(--bite) ccw,
    vline to calc(100% - 20px),
    arc to calc(100% - 20px) 100% of 20px cw,
    hline to 20px,
    arc to 0 calc(100% - 20px) of 20px cw,
    vline to calc(100% - var(--stub) + var(--bite)),
    arc to 0 calc(100% - var(--stub) - var(--bite)) of var(--bite) ccw,
    vline to 20px,
    arc to 20px 0 of 20px cw,
    close
  );
}

small {
  display: block;
  color: var(--muted);
  font-size: 12px;
}

header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 20px 0;
  font-size: 15px;
}

.avatar {
  display: grid;
  place-items: center;
  width: 48px;
  height: 42px;
  border: 2px solid var(--ink);
  border-radius: 12px;
  background: var(--fill);
  font-size: 13px;
  font-weight: 700;
  border-shape: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
}

.tag {
  margin-left: auto;
  padding: 4px 16px 4px 10px;
  border-radius: 0 10px 10px 0 / 0 50% 50% 0;
  corner-shape: bevel;
  background: var(--accent);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}

.route {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 20px 16px;
}

.route strong {
  font-size: 30px;
  line-height: 1.1;
}

.route div:last-child { text-align: right; }

.route i {
  flex: 1;
  border-top: 2px dotted var(--muted);
}

.seats {
  display: flex;
  gap: 8px;
  padding: 0 20px 22px;
}

.seats span {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 2px solid var(--line);
  border-radius: 10px;
  font-weight: 600;
}

/* The squircle tax: 1.8 times the radius, only where it's a squircle. */
@supports (corner-shape: squircle) {
  .seats span {
    border-radius: 18px;
    corner-shape: squircle;
  }
}

.seats .mine {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--paper);
}

/* The stub, below the perforated line. Its height matches --stub,
   minus the pass's own bottom border. */
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: calc(var(--stub) - 2px);
  margin: 0 20px;
  border-top: 2px dashed var(--line);
  font-size: 17px;
}

.board {
  padding: 10px 20px;
  border: 2px solid var(--ink);
  border-radius: 12px;
  corner-shape: round;
  background: var(--ink);
  color: var(--paper);
  font-size: 14px;
  font-weight: 600;
  transition: corner-shape 0.25s;
}

.board:is(:hover, :focus-visible) {
  background: var(--ink);
  corner-shape: scoop;
}

.board:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* What browsers without the two properties would show. */
.old,
.old * {
  border-shape: none !important;
  corner-shape: round !important;
}

.old .seats span { border-radius: 10px; }

@media (prefers-reduced-motion: reduce) {
  .board { transition: none; }
}
```

```js index.js
import "./styles.css";

const old = document.getElementById("old");

old.addEventListener("click", () => {
  const on = document.getElementById("pass").classList.toggle("old");
  old.setAttribute("aria-pressed", String(on));
});
```
</Sandpack>

For years the shape of a box was the one thing CSS wouldn't let us touch, so we faked it with scissors and stacked divs. Now the outline is just another value you can set, animate and put in a variable. Go cut some corners.
