---
title: "CSS can roll dice now: creative uses of random()"
date: "2026-12-21"
description: "CSS has a random() function now. Dice, a lunch picker, loot drops, ransom notes, card hands, generative art, confetti and more, with the code for each."
---

Every time I wanted something random in CSS, I had three bad options.

1. Write some JS that loops over elements and sets inline styles.
2. Use Sass `random()`, which picks a number once at build time. So it's random exactly once, and then it's the same for everyone forever.
3. Fake it with `:nth-child(3n + 1)`, `:nth-child(5n + 2)` and hope nobody notices the pattern.

Now CSS just has `random()`. It shipped in Safari 26.2, Chrome 156 and Firefox 161, so as of this year it works in all the major browsers.

Most posts about it stop at confetti and star fields. I wanted to see how far it goes, so I went through what people have been building with it and tried a bunch of ideas of my own. This post is the stuff that worked: a few games, some type and layout tricks, some motion, and two things I'd actually ship in a product.

Every demo is live, and the code is one click away under "Show code".

## The two-minute version

You give `random()` a min, a max, and an optional step.

```css
width: random(40px, 120px);        /* anything from 40px to 120px */
width: random(40px, 120px, 20px);  /* 40, 60, 80, 100 or 120 */
rotate: random(-6deg, 6deg, 2deg);
```

The way I think about it: every `random()` is a dice roll. The first time the browser works out an element's styles, it rolls that element's dice and writes the results down. After that it just reads what it wrote.

That one idea explains almost everything below. Hovering doesn't reroll. Adding a class doesn't reroll. Only a reload or a brand new element gets fresh dice. So whenever a demo has a "Roll again" button, all it does is swap the element for a copy.

The other thing you need is `@property`. A normal custom property stores `random(1, 6)` as text, so every `var()` rolls again. A registered one rolls once and stores the number, and its children inherit that number:

```css
@property --face {
  syntax: "<integer>";
  inherits: true;
  initial-value: 1;
}
```

That's the whole toolkit. Let's play.

## Games

### Roll the dice

This is the one that made me want to write the post. The dice pick their own numbers in CSS:

```css
.dice {
  --face: random(1, 6, 1);
}

.faces {
  translate: 0 calc((var(--face) - 1) * var(--size) * -1);
}
```

All six faces sit in a column inside each dice, and the column slides up to the face it rolled. The step of `1` makes sure it's a whole number, and `@property` makes sure the dice and its faces agree on it.

Click "Roll" a few times and notice each dice rolls on its own.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="roll">Roll</button>
</div>
<div class="table" id="table">
  <div class="dice">
    <div class="faces">
      <div class="face"><i class="p5"></i></div>
      <div class="face"><i class="p1"></i><i class="p9"></i></div>
      <div class="face"><i class="p1"></i><i class="p5"></i><i class="p9"></i></div>
      <div class="face"><i class="p1"></i><i class="p3"></i><i class="p7"></i><i class="p9"></i></div>
      <div class="face"><i class="p1"></i><i class="p3"></i><i class="p5"></i><i class="p7"></i><i class="p9"></i></div>
      <div class="face"><i class="p1"></i><i class="p3"></i><i class="p4"></i><i class="p6"></i><i class="p7"></i><i class="p9"></i></div>
    </div>
  </div>
  <div class="dice">
    <div class="faces">
      <div class="face"><i class="p5"></i></div>
      <div class="face"><i class="p1"></i><i class="p9"></i></div>
      <div class="face"><i class="p1"></i><i class="p5"></i><i class="p9"></i></div>
      <div class="face"><i class="p1"></i><i class="p3"></i><i class="p7"></i><i class="p9"></i></div>
      <div class="face"><i class="p1"></i><i class="p3"></i><i class="p5"></i><i class="p7"></i><i class="p9"></i></div>
      <div class="face"><i class="p1"></i><i class="p3"></i><i class="p4"></i><i class="p6"></i><i class="p7"></i><i class="p9"></i></div>
    </div>
  </div>
</div>
<p class="note">Each dice is <code>--face: random(1, 6, 1)</code>. No JS picks the number.</p>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

/* Registered, so it rolls once and every child reads the same number. */
@property --face {
  syntax: "<integer>";
  inherits: true;
  initial-value: 1;
}

.table {
  display: flex;
  justify-content: center;
  gap: 32px;
  margin: 28px 0 20px;
}

.dice {
  --face: random(1, 6, 1);
  --size: 88px;
  width: var(--size);
  height: var(--size);
  overflow: hidden;
  border: 2px solid var(--ink);
  border-radius: 18px;
  background: var(--paper);
  animation: tumble 0.6s cubic-bezier(0.2, 0.8, 0.3, 1.2);
}

/* All six faces sit in a column, which slides to the rolled face. */
.faces {
  translate: 0 calc((var(--face) - 1) * var(--size) * -1);
}

.face {
  display: grid;
  grid-template: repeat(3, 1fr) / repeat(3, 1fr);
  width: var(--size);
  height: var(--size);
  padding: 14px;
}

.face i {
  width: 14px;
  height: 14px;
  place-self: center;
  border-radius: 50%;
  background: var(--ink);
}

.p1 { grid-area: 1 / 1; }
.p3 { grid-area: 1 / 3; }
.p4 { grid-area: 2 / 1; }
.p5 { grid-area: 2 / 2; }
.p6 { grid-area: 2 / 3; }
.p7 { grid-area: 3 / 1; }
.p9 { grid-area: 3 / 3; }

@keyframes tumble {
  from { rotate: -200deg; scale: 0.6; }
}

@media (prefers-reduced-motion: reduce) {
  .dice { animation: none; }
}
```

```js index.js
import "./styles.css";

// A roll sticks to its element, so rolling again means new dice.
const table = document.getElementById("table");

document.getElementById("roll").addEventListener("click", () => {
  table.replaceChildren(...[...table.children].map((dice) => dice.cloneNode(true)));
});
```
</Sandpack>

The JS in this demo is three lines, and it never touches a number. It only clones the dice, because new elements get new rolls.

### Who's paying for lunch

Same trick, but now the number picks a row. The box slides down to row `--pick`:

```css
.picker {
  --pick: random(1, var(--count), 1);
}

.pointer {
  top: calc((var(--pick) - 1) * var(--row));
}
```

Click "Pick again" and watch the box land on someone.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="again">Pick again</button>
</div>
<div class="picker" id="picker">
  <ol class="names">
    <li>Aman</li>
    <li>Priya</li>
    <li>Rahul</li>
    <li>Sara</li>
    <li>Dev</li>
    <li>Neha</li>
  </ol>
  <div class="pointer">pays today</div>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

@property --pick {
  syntax: "<integer>";
  inherits: true;
  initial-value: 1;
}

.picker {
  --count: 6;
  --row: 32px;
  --pick: random(1, var(--count), 1);
  position: relative;
  width: 240px;
  margin: 24px auto 8px;
}

.names {
  margin: 0;
  padding: 0;
  list-style: none;
}

.names li {
  height: var(--row);
  padding: 0 12px;
  line-height: var(--row);
  font-size: 15px;
}

/* The box slides down to row number --pick. */
.pointer {
  position: absolute;
  left: 0;
  right: 0;
  top: calc((var(--pick) - 1) * var(--row));
  height: var(--row);
  padding-right: 12px;
  border: 1.5px solid var(--ink);
  border-radius: 8px;
  color: var(--accent);
  line-height: calc(var(--row) - 3px);
  text-align: right;
  font-weight: 600;
  animation: land 0.9s cubic-bezier(0.2, 0.9, 0.3, 1);
}

@keyframes land {
  from { top: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .pointer { animation: none; }
}
```

```js index.js
import "./styles.css";

document.getElementById("again").addEventListener("click", () => {
  const picker = document.getElementById("picker");
  picker.replaceWith(picker.cloneNode(true));
});
```
</Sandpack>

This is also the most useful pattern in the whole post. Swap the names for tips, testimonials or hero images and you have a "different one on every visit" block with zero JS. [Kilian Valkhof does it with links](https://kilianvalkhof.com/2026/css-html/my-take-on-a-link-to-a-random-post-with-only-html-css/) to make a "random post" button.

### Loot drops with real odds

A step gives you whole numbers, but a game wants odds. 70% common, 25% rare, 5% legendary.

The trick is `sign()`. It gives `-1` for anything below zero and `1` for anything above. So if you roll 1 to 100 and subtract the cut-off, `sign()` tells you which side of the line you landed on. Add two of those together and you get a tier of 0, 1 or 2:

```css
.loot {
  --roll: random(1, 100, 1);
  --tier: calc((sign(var(--roll) - 70.5) + sign(var(--roll) - 95.5) + 2) / 2);
}
```

Then the tier slides a column of labels, like the dice. Keep opening chests until you get a legendary. It glows.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="open">Open a chest</button>
</div>
<div class="stage" id="stage">
  <div class="loot">
    <div class="roll"></div>
    <div class="tiers">
      <span>Common</span>
      <span>Rare</span>
      <span>Legendary</span>
    </div>
  </div>
</div>
<p class="note"><code>1–70</code> common, <code>71–95</code> rare, <code>96–100</code> legendary.</p>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

@property --roll {
  syntax: "<integer>";
  inherits: true;
  initial-value: 1;
}

@property --tier {
  syntax: "<integer>";
  inherits: true;
  initial-value: 0;
}

.stage {
  display: grid;
  place-items: center;
  margin: 24px 0 16px;
}

.loot {
  --roll: random(1, 100, 1);
  /* sign() is -1 below a line and 1 above it, so this is 0, 1 or 2. */
  --tier: calc((sign(var(--roll) - 70.5) + sign(var(--roll) - 95.5) + 2) / 2);
  display: grid;
  justify-items: center;
  gap: 4px;
  width: 180px;
  padding: 20px 16px 16px;
  border: 1.5px solid var(--ink);
  border-radius: 14px;
  animation: pop 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.4);
}

/* Show the number the browser rolled. */
.roll {
  counter-reset: roll var(--roll);
  font: 600 40px/1 ui-monospace, monospace;
}

.roll::after { content: counter(roll); }

/* Same trick as the dice: slide a column of labels. */
.tiers {
  height: 24px;
  overflow: hidden;
}

.tiers span {
  display: block;
  height: 24px;
  line-height: 24px;
  text-align: center;
  translate: 0 calc(var(--tier) * -24px);
  color: var(--muted);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.tiers span:nth-child(2) { color: var(--ink); font-weight: 600; }
.tiers span:nth-child(3) { color: var(--accent); font-weight: 700; }

/* Legendary gets a glow, using the same 0, 1, 2 number. */
.loot {
  box-shadow: 0 0 calc(max(0, var(--tier) - 1) * 28px) var(--accent);
}

@keyframes pop {
  from { scale: 0.4; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .loot { animation: none; }
}
```

```js index.js
import "./styles.css";

const stage = document.getElementById("stage");

document.getElementById("open").addEventListener("click", () => {
  const loot = stage.firstElementChild;
  loot.replaceWith(loot.cloneNode(true));
});
```
</Sandpack>

<Callout title="Showing the number">
The big number is a CSS counter. `counter-reset: roll var(--roll)` turns the registered integer into something `content` can print. So the browser rolls it and prints it, and no JS ever sees it.
</Callout>

## Type and layout

### A ransom note headline

Each letter gets its own size, weight, tilt and nudge. About one in four gets cut from a "dark page", using the same `sign()` trick to turn a random number into a 0 or a 1:

```css
.ransom span span {
  --r: random(0, 1);
  --dark: calc(sign(var(--r) - 0.75) / 2 + 0.5);
  background: color-mix(in srgb, var(--ink) calc(var(--dark) * 100%), var(--fill));
  font-size: random(26px, 42px, 4px);
  rotate: random(-8deg, 8deg, 2deg);
}
```

Click "Cut again" a few times.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="again">Cut again</button>
</div>
<h2 class="ransom" id="ransom" aria-label="make it messy">
  <span aria-hidden="true"><span>m</span><span>a</span><span>k</span><span>e</span><span class="gap"></span><span>i</span><span>t</span><span class="gap"></span><span>m</span><span>e</span><span>s</span><span>s</span><span>y</span></span>
</h2>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

@property --r {
  syntax: "<number>";
  inherits: false;
  initial-value: 0;
}

.ransom {
  display: flex;
  justify-content: center;
  margin: 36px 0 28px;
}

.ransom > span {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px;
}

.ransom span span {
  /* One roll per letter. About 1 in 4 is cut from a dark page. */
  --r: random(0, 1);
  --dark: calc(sign(var(--r) - 0.75) / 2 + 0.5);

  display: inline-block;
  min-width: 0.9em;
  padding: 2px 6px;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--ink) calc(var(--dark) * 100%), var(--fill));
  color: color-mix(in srgb, var(--paper) calc(var(--dark) * 100%), var(--ink));
  text-align: center;
  text-transform: uppercase;
  font-size: random(26px, 42px, 4px);
  font-weight: random(400, 900, 100);
  rotate: random(-8deg, 8deg, 2deg);
  translate: 0 random(-5px, 5px);
}

/* random-item() isn't everywhere yet, so fonts rotate by position. */
.ransom span span:nth-child(3n) { font-family: ui-serif, Georgia, serif; }
.ransom span span:nth-child(3n + 1) { font-family: ui-monospace, monospace; }

.ransom .gap {
  min-width: 10px;
  padding: 0;
  border: 0;
  background: none;
}
```

```js index.js
import "./styles.css";

document.getElementById("again").addEventListener("click", () => {
  const word = document.querySelector("#ransom > span");
  word.replaceWith(word.cloneNode(true));
});
```
</Sandpack>

<Callout title="Don't make screen readers spell it out">
Splitting a word into one span per letter means a screen reader might read "M. A. K. E." So the heading gets an `aria-label` with the real words, and the letters get `aria-hidden`. [Brecht De Ruyte's Smashing article](https://www.smashingmagazine.com/2026/10/embracing-playful-imperfection-css-random-function/) has a good section on this.
</Callout>

### A hand of cards

This is my favourite way to use `random()`: let maths do the layout, and let `random()` add a tiny bit of mess on top.

`sibling-index()` gives each card its position, so the fan itself is exact. Then each card gets a few random degrees and pixels, so it looks like a person is holding it:

```css
.card {
  --offset: calc(sibling-index() - (sibling-count() + 1) / 2);
  rotate: calc(var(--offset) * 9deg + random(-3deg, 3deg));
  translate: random(-3px, 3px) calc(pow(var(--offset), 2) * 4px + random(-4px, 4px));
}
```

Hover a card, or tab through them. Then deal again and compare how the hand sits.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="again">Deal again</button>
</div>
<div class="hand" id="hand">
  <div class="card" tabindex="0"><b>A</b><span>♠</span></div>
  <div class="card red" tabindex="0"><b>K</b><span>♥</span></div>
  <div class="card" tabindex="0"><b>Q</b><span>♣</span></div>
  <div class="card red" tabindex="0"><b>J</b><span>♦</span></div>
  <div class="card" tabindex="0"><b>10</b><span>♠</span></div>
  <div class="card red" tabindex="0"><b>9</b><span>♥</span></div>
  <div class="card" tabindex="0"><b>8</b><span>♣</span></div>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

.hand {
  display: flex;
  justify-content: center;
  height: 190px;
  padding-top: 36px;
}

.card {
  /* Distance from the middle card: -3, -2, ... 3. */
  --offset: calc(sibling-index() - (sibling-count() + 1) / 2);

  display: grid;
  grid-template-rows: auto 1fr;
  width: 72px;
  height: 104px;
  margin: 0 -14px;
  padding: 6px 8px;
  border: 1px solid var(--ink);
  border-radius: 8px;
  background: var(--paper);
  box-shadow: 0 4px 10px -6px rgb(0 0 0 / 0.4);
  transform-origin: 50% 140%;

  /* The fan is maths. The wobble is random(). */
  rotate: calc(var(--offset) * 9deg + random(-3deg, 3deg));
  translate: random(-3px, 3px) calc(pow(var(--offset), 2) * 4px + random(-4px, 4px));

  transition: translate 0.2s, scale 0.2s;
  outline: none;
}

.card b { font-size: 15px; }

.card span {
  place-self: center;
  font-size: 30px;
}

.card.red { color: var(--accent); }

.card:hover,
.card:focus-visible {
  translate: 0 -18px;
  scale: 1.05;
  z-index: 1;
}
```

```js index.js
import "./styles.css";

document.getElementById("again").addEventListener("click", () => {
  const hand = document.getElementById("hand");
  hand.replaceWith(hand.cloneNode(true));
});
```
</Sandpack>

Without the `random()` part it looks like a diagram. With it, it looks like a hand. The idea comes from [the splayed deck demo](https://www.smashingmagazine.com/2026/10/embracing-playful-imperfection-css-random-function/) in the Smashing article, which also fans the cards out on scroll.

### Generative art

`random()` works with integers, so it works with grid lines. Every tile below picks where it starts, how far it spans, how grey it is, and how round:

```css
.tile {
  grid-column: random(1, 11, 1) / span random(1, 4, 1);
  grid-row: random(1, 7, 1) / span random(1, 3, 1);
  background: color-mix(in srgb, var(--ink) random(10%, 100%, 30%), var(--paper));
  border-radius: random(0px, 40px, 20px);
}
```

Click "New art" until you get one you'd hang on a wall.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="again">New art</button>
</div>
<div class="canvas" id="canvas"></div>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

.canvas {
  display: grid;
  grid-template: repeat(8, 1fr) / repeat(12, 1fr);
  gap: 4px;
  aspect-ratio: 3 / 2;
  max-width: 480px;
  margin: 20px auto 0;
  padding: 4px;
  border: 1px solid var(--line);
}

.tile {
  /* Random start, random size, and random grey. */
  grid-column: random(1, 11, 1) / span random(1, 4, 1);
  grid-row: random(1, 7, 1) / span random(1, 3, 1);
  background: color-mix(in srgb, var(--ink) random(10%, 100%, 30%), var(--paper));
  border-radius: random(0px, 40px, 20px);
  opacity: 0.92;
}

.tile:nth-child(9n) { background: var(--accent); }
```

```js index.js
import "./styles.css";

const canvas = document.getElementById("canvas");

function paint() {
  canvas.innerHTML = '<div class="tile"></div>'.repeat(22);
}

document.getElementById("again").addEventListener("click", paint);
paint();
```
</Sandpack>

I'd use something like this for blog post cover images, or empty states. Every visitor gets their own one, and it costs nothing to make. [WebKit's post](https://webkit.org/blog/17285/rolling-the-dice-with-css-random/) has a similar grid demo in colour.

## Motion

### Confetti with no JS at all

This one has no script tag. It's 48 empty `<i>` tags and some CSS. Each piece picks where it starts, how big it is, how fast it falls, how far it drifts and how much it spins:

```css
.sky i {
  left: random(0%, 100%, 1%);
  --drift: random(-60px, 60px);
  --spin: random(-2turn, 2turn);
  animation: fall random(3s, 7s) linear random(-7s, 0s) infinite;
}
```

The negative delay is the important bit. It starts every piece partway through its fall, so the sky is already full when the page loads instead of everything dropping at once.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="sky">
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
</div>
<p class="note">48 empty tags and a stylesheet. There's no JS in this one.</p>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

.sky {
  position: relative;
  height: 240px;
  overflow: hidden;
  border-radius: 12px;
  background: var(--fill);
}

.sky i {
  position: absolute;
  top: -12px;
  left: random(0%, 100%, 1%);
  width: random(4px, 9px);
  height: random(6px, 12px);
  background: var(--ink);
  border-radius: random(0px, 4px);
  opacity: random(0.4, 1);

  --drift: random(-60px, 60px);
  --spin: random(-2turn, 2turn);

  /* Negative delay: every piece is already mid-fall on load. */
  animation: fall random(3s, 7s) linear random(-7s, 0s) infinite;
}

.sky i:nth-child(5n) { background: var(--accent); }

.sky + .note { margin-top: 12px; }

@keyframes fall {
  to {
    translate: var(--drift) 270px;
    rotate: var(--spin);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sky i { animation: none; top: random(0%, 95%); }
}
```
</Sandpack>

[Schalk Neethling built a version of this](https://schalkneethling.com/posts/throwing-confetti-with-css-random/) too, which is where I got the negative delay idea.

### Confetti on a button click

The no-JS version rains forever. Most of the time you want the other kind: a burst when someone clicks "Ship it" or finishes a form.

Here the JS is tiny. On click it adds 40 empty `<span>`s, and removes each one when its animation ends. Everything else is CSS. Each piece rolls an angle and a distance, and `cos()` and `sin()` turn those into an x and a y:

```css
@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@property --dist { syntax: "<length>"; inherits: false; initial-value: 0px; }

.bit {
  --angle: random(0turn, 1turn);
  --dist: random(60px, 170px);
  --x: calc(cos(var(--angle)) * var(--dist));
  --y: calc(sin(var(--angle)) * var(--dist));
  animation: burst random(0.9s, 1.5s) forwards;
}
```

The `@property` part matters here. Both `--x` and `--y` use `--angle` and `--dist`. If those aren't registered, every `var()` pastes in a fresh `random()`, so the x and the y get different angles. The burst stops being a circle and turns into a lumpy square. When I tried it, about one piece in six landed outside the ring.

Click "Ship it" a few times. New pieces get new dice, so no two bursts look the same.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="stage" id="stage">
  <button id="ship" class="ship">Ship it</button>
</div>
<p class="note">Click it a few times. Every burst is different.</p>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

/* Registered, so each piece rolls once and the keyframes can reuse it. */
@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

@property --dist {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}

.stage {
  position: relative;
  display: grid;
  place-items: center;
  height: 220px;
  overflow: hidden;
}

.ship {
  position: relative;
  z-index: 1;
  padding: 8px 18px;
  border-color: var(--ink);
  background: var(--ink);
  color: var(--paper);
  font-weight: 600;
}

.ship:hover { background: var(--ink); opacity: 0.9; }
.ship:active { scale: 0.96; }

.bit {
  --angle: random(0turn, 1turn);
  --dist: random(60px, 170px);
  --x: calc(cos(var(--angle)) * var(--dist));
  --y: calc(sin(var(--angle)) * var(--dist));

  position: absolute;
  left: 50%;
  top: 50%;
  width: random(4px, 9px);
  height: random(6px, 12px);
  margin: -5px 0 0 -3px;
  background: var(--ink);
  border-radius: random(0px, 4px);
  opacity: 0;
  animation: burst random(0.9s, 1.5s) cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
}

.bit:nth-child(4n) { background: var(--accent); }

/* Out along the angle, then gravity pulls it down as it fades. */
@keyframes burst {
  0% { translate: 0 0; rotate: 0turn; opacity: 1; }
  55% { translate: var(--x) var(--y); opacity: 1; }
  100% {
    translate: var(--x) calc(var(--y) + 70px);
    rotate: random(-2turn, 2turn);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bit { display: none; }
}
```

```js index.js
import "./styles.css";

const stage = document.getElementById("stage");

// JS only adds empty pieces. Where they fly is all random() in the CSS.
document.getElementById("ship").addEventListener("click", () => {
  for (let i = 0; i < 40; i++) {
    const bit = document.createElement("span");
    bit.className = "bit";
    bit.addEventListener("animationend", () => bit.remove());
    stage.append(bit);
  }
});
```
</Sandpack>

Because they fly out in a circle and then drop, they look a lot more like real confetti than pieces that just scatter in a box.

### Pulses that don't pulse together

Online dots, live map pins, "recording" lights. Put twenty on a screen with the same animation and they blink in perfect sync, like a screensaver. A random delay and a slightly random duration fixes it:

```css
.status::after {
  animation: ping 2s ease-out infinite;
  animation-delay: random(-3s, 0s);
  animation-duration: random(1.6s, 2.8s);
}
```

Watch the dots for a few seconds. Then click "Use random()" and notice them drift apart.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="toggle" aria-pressed="false">
    <span class="off">Use random()</span>
    <span class="on">Back to in sync</span>
  </button>
</div>
<div class="team" id="team"></div>
<p class="note" id="status">All in sync. Looks like a screensaver.</p>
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
  gap: 8px 12px;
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

/* Both labels share one cell, so the button keeps its width when it flips. */
#toggle { display: inline-grid; }
#toggle > span { grid-area: 1 / 1; }
#toggle[aria-pressed="true"] .off,
#toggle[aria-pressed="false"] .on { visibility: hidden; }

.note {
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.note code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

.team {
  display: grid;
  grid-template-columns: repeat(8, 36px);
  justify-content: center;
  gap: 16px;
  margin: 28px 0 20px;
}

.avatar {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--fill);
  border: 1px solid var(--line);
}

.status {
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ink);
  box-shadow: 0 0 0 2px var(--paper);
}

.status::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1.5px solid var(--ink);
  animation: ping 2s ease-out infinite;
}

@keyframes ping {
  from { scale: 1; opacity: 0.8; }
  to { scale: 3; opacity: 0; }
}

/* Negative delays, so every dot starts mid-pulse. */
.team.random .status::after {
  animation-delay: random(-3s, 0s);
  animation-duration: random(1.6s, 2.8s);
}

@media (prefers-reduced-motion: reduce) {
  .status::after { animation: none; }
}
```

```js index.js
import "./styles.css";

const team = document.getElementById("team");
const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

team.innerHTML = '<div class="avatar"><span class="status"></span></div>'.repeat(16);

toggle.addEventListener("click", () => {
  const on = team.classList.toggle("random");
  toggle.setAttribute("aria-pressed", String(on));
  status.textContent = on
    ? "Same animation, random delay and duration."
    : "All in sync. Looks like a screensaver.";
});
```
</Sandpack>

You barely notice the randomness. You just stop noticing the sync.

## In a real product

### Skeleton loaders that look like text

Most skeleton screens are a stack of full-width bars with one short bar at the end. It looks like a barcode. Real paragraphs are ragged, so the skeleton should be too:

```css
.skeleton-line {
  width: random(55%, 100%, 5%);
}
```

Hit "Load again" a few times and compare the two sides.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="again">Load again</button>
</div>
<div class="compare">
  <div>
    <p class="label">Same widths</p>
    <div class="card same" id="same"></div>
  </div>
  <div>
    <p class="label"><code>random()</code> widths</p>
    <div class="card rand" id="rand"></div>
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
  gap: 8px 12px;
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

/* Shown only where random() isn't supported yet. */
.unsupported {
  display: none;
  margin: 0 0 12px;
  color: var(--accent);
}

@supports not (order: random(1, 2)) {
  .unsupported { display: block; }
}

.compare {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.label {
  margin: 0 0 8px;
  color: var(--muted);
}

.label code { font-family: ui-monospace, monospace; }

.card {
  display: grid;
  gap: 10px;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
}

.line {
  height: 10px;
  border-radius: 5px;
  background: linear-gradient(90deg, var(--fill) 30%, var(--line) 50%, var(--fill) 70%) 0 0 / 300% 100%;
  animation: shimmer 1.6s linear infinite;
}

.line.title {
  height: 14px;
  margin-bottom: 4px;
}

@keyframes shimmer {
  from { background-position: 100% 0; }
  to { background-position: 0 0; }
}

/* The usual way: everything full width, last line a bit shorter. */
.same .line { width: 100%; }
.same .line.title { width: 60%; }
.same .line:last-child { width: 70%; }

/* Ragged, like real text. */
.rand .line { width: random(55%, 100%, 5%); }
.rand .line.title { width: random(35%, 70%, 5%); }
```

```js index.js
import "./styles.css";

function lines() {
  const title = '<div class="line title"></div>';
  return title + '<div class="line"></div>'.repeat(6);
}

function load() {
  for (const id of ["same", "rand"]) {
    document.getElementById(id).innerHTML = lines();
  }
}

document.getElementById("again").addEventListener("click", load);
load();
```
</Sandpack>

Of everything in this post, this is the one I'd add to a real app tomorrow. It's one line and it makes loading states look less fake.

## The rules that bit me

A few things tripped me up while building these. All of them make sense once you think of `random()` as a dice roll that happens once.

- **Two `random()` calls are two dice**, even on the same element. `width: random(…)` and `height: random(…)` give you rectangles, not squares.
- **A name shares a roll.** `random(--size element-scoped, …)` in both `width` and `height` gives squares. A name *without* `element-scoped` shares one roll with every element on the page, which surprised me.
- **`var()` rolls again, `@property` doesn't.** An unregistered custom property is just text, so every `var()` pastes in a new `random()`. Register it and it rolls once.
- **Hover can't reroll.** A `random()` in a `:hover` rule uses the same roll as the one in the normal rule, so it lands on the same value. Give the hover one its own name if you want a different roll.
- **For screenshot tests, load the dice.** `random()` takes a `fixed` seed, and the seed can come from a variable:

```css
:root { --roll: auto; }
:root[data-test] { --roll: fixed 0.5; }

.card {
  rotate: random(var(--roll), -6deg, 6deg, 2deg);
}
```

## Where I wouldn't use it

- **Anything that should stay the same for a person.** Avatar colours, A/B test variants. You get a new roll on every load, so use a hash of the user id instead.
- **Anything JS needs to know.** CSS can't hand the number back. If the lunch picker had to email the winner, that number has to come from JS.
- **Body text and core layout.** A ransom note headline is fun. A ransom note paragraph is a broken page.

And if anything you randomize moves, wrap it in `prefers-reduced-motion`. Every animated demo here does.

## Using it today

Browsers that don't know `random()` throw the whole declaration away. So put a plain value first and you get a fallback for free:

```css
.card {
  rotate: -2deg;
  rotate: random(-6deg, 6deg, 2deg);
}
```

When the random value goes through a custom property, that trick stops working, so use `@supports (order: random(1, 2))` instead.

<Callout title="Coming soon: random-item()">
`random-item()` picks one value from a list, like `random-item(--pick, serif, monospace, cursive)`. Right now only Safari has it. Once it lands everywhere, the ransom note can pick a random font per letter instead of going by position.
</Callout>

## So, to summarize

- Every `random()` is a dice roll, done once per element. New element, new roll.
- A step gives you whole numbers, and whole numbers can pick a face, a row, a grid line or a tier.
- `@property` makes a roll stick and lets children share it.
- `sign()` turns a roll into odds. `sibling-index()` plus a little `random()` turns a diagram into something that looks hand-made.
- Use it for decoration and delight, not for anything a person or a script needs to rely on.

I went in expecting confetti. I came out with dice, a lunch picker and a loot system, all in a stylesheet. CSS finally rolls its own dice. Go make something a little messy.
