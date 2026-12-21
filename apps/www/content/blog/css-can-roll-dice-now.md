---
title: "CSS can roll dice now"
date: "2026-12-21"
description: "CSS has a random() function now. How it works, how to share a roll, and the places I'd actually use it."
---

Every time I wanted something random in CSS, I had three bad options.

1. Write some JS that loops over elements and sets inline styles.
2. Use Sass `random()`, which picks a number once at build time. So it's random exactly once, and then it's the same for everyone forever.
3. Fake it with `:nth-child(3n + 1)`, `:nth-child(5n + 2)` and hope nobody notices the pattern.

Now CSS just has `random()`. It shipped in Safari 26.2, Chrome 156 and Firefox 161, so as of this year it works in all the major browsers.

```css
.thing {
  rotate: random(-10deg, 10deg);
}
```

That's a random angle between -10 and 10 degrees, and every `.thing` on the page gets its own.

This post is for you if you're comfortable with CSS custom properties and animations. By the end you'll have one simple way to think about `random()` that explains every weird thing it does, four places I'd actually use it in a real UI, and a way to switch it off for tests.

## One die per element

Here's how I think about it. Every `random()` in your CSS is a die. The first time the browser works out the styles for an element, it rolls that element's dice and writes the results down. After that, it just reads what it wrote down.

That's the whole model. Keep it in your head, because almost every surprise later in this post falls straight out of it.

## The basics

You give it a min, a max, and an optional step.

```css
width: random(40px, 120px);        /* anything from 40px to 120px */
width: random(40px, 120px, 20px);  /* 40, 60, 80, 100 or 120 */
opacity: random(0.2, 1);
rotate: random(0deg, 1turn, 45deg);
```

Both ends have to be the same kind of thing. Two lengths, two angles, two numbers. The units can be different though, so `random(0deg, 1turn)` is fine. `random(2rem, 100px)` is also fine since both are lengths. `random(10px, 50%)` on a width works too, but `random(1, 10px)` doesn't.

The step is more useful than it looks. Below, both sets of bars get a random height between 12px and 96px. The only difference is the step on the right. The number above each bar is the real height the browser picked. Click "New bars" a few times and notice the numbers on the left.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="again">New bars</button>
</div>
<div class="pair">
  <figure>
    <div class="bars" id="loose"></div>
    <figcaption><code>random(12px, 96px)</code></figcaption>
  </figure>
  <figure>
    <div class="bars" id="stepped"></div>
    <figcaption><code>random(12px, 96px, 12px)</code></figcaption>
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

.pair {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
  margin-top: 16px;
}

figure { margin: 0; }

figcaption {
  margin-top: 8px;
  color: var(--muted);
  text-align: center;
}

figcaption code {
  color: var(--ink);
  font-family: ui-monospace, monospace;
}

.bars {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 128px;
  padding-top: 20px;
  border-bottom: 1px solid var(--line);
}

.bar {
  position: relative;
  flex: 1;
  height: 48px;
  background: var(--ink);
  border-radius: 3px 3px 0 0;
}

#loose .bar { height: random(12px, 96px); }
#stepped .bar { height: random(12px, 96px, 12px); }

/* The JS writes the real computed height in here. */
.bar span {
  position: absolute;
  bottom: 100%;
  left: 50%;
  translate: -50% -4px;
  color: var(--muted);
  font: 10px ui-monospace, monospace;
  white-space: nowrap;
}

#stepped .bar span { color: var(--accent); }
```

```js index.js
import "./styles.css";

function fill(id) {
  const box = document.getElementById(id);
  const bars = Array.from({ length: 6 }, () => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.append(document.createElement("span"));
    return bar;
  });
  box.replaceChildren(...bars);
  for (const bar of bars) {
    const h = parseFloat(getComputedStyle(bar).height);
    bar.firstChild.textContent = Number.isInteger(h) ? h : h.toFixed(1);
  }
}

function both() {
  fill("loose");
  fill("stepped");
}

document.getElementById("again").addEventListener("click", both);
both();
```
</Sandpack>

The left ones come out like `61.7` and `23.4`. That's fine for a bar, but put those numbers into `rotate` or `padding` and they read as "someone forgot to fix this". The right ones are always a multiple of 12, so they look like someone chose them.

### The roll sticks

Now the thing that surprised me, until I thought about the dice. Once a value is picked, it stays. Add a class, hover, change some other style, the roll doesn't change. The browser already wrote it down. You only get a new roll on reload, or on a new element.

Each dot below is `scale: random(0.15, 1)`. Click "Change a class" and notice the dots change color but keep their size. Then click "New elements".

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="toggle">Change a class</button>
  <button id="again">New elements</button>
</div>
<div class="field" id="field"></div>
<p class="note">Each dot is <code>scale: random(0.15, 1)</code>.</p>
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

.field {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 6px;
  max-width: 420px;
  margin: 24px auto 16px;
}

.dot {
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--ink);
  scale: 0.5;
  scale: random(0.15, 1);
  transition: background 0.2s;
}

.field.alt .dot { background: var(--accent); }
```

```js index.js
import "./styles.css";

const field = document.getElementById("field");

function fill() {
  const dots = Array.from({ length: 48 }, () => {
    const dot = document.createElement("span");
    dot.className = "dot";
    return dot;
  });
  field.replaceChildren(...dots);
}

document.getElementById("toggle").addEventListener("click", () => {
  field.classList.toggle("alt");
});
document.getElementById("again").addEventListener("click", fill);
fill();
```
</Sandpack>

I actually like this. A card that rerolls its tilt every time you hover over it would be awful.

## Where I'd actually use it

Every `random()` demo out there is confetti or a star field. I'll do confetti too, don't worry. But I wanted to know where this is useful in a normal product UI, so I went looking. A few ideas kept coming up.

### Skeleton loaders that look like text

Most skeleton screens are a stack of full-width bars with a shorter one at the end. It looks like a barcode. Real paragraphs are ragged, and the skeleton should hint at that.

I used to hardcode widths with `:nth-child`. Now it's one line:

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

The left one is the same every time. The right one is a little different every time, which is what real content does too.

### Things that pulse shouldn't pulse together

Online dots, live map pins, "recording" indicators. Put twenty of them on one screen with the same animation and they all blink together. It looks like a screensaver.

The fix is a random delay and a slightly random duration:

```css
.status::after {
  animation: ping 2s ease-out infinite;
  animation-delay: random(-3s, 0s);
  animation-duration: random(1.6s, 2.8s);
}
```

The delay is negative on purpose. A negative delay starts the animation partway through, so nothing sits still on page load waiting for its turn.

Watch the dots for a few seconds. Then click "Use random()" and notice them drift out of sync.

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

Same idea works for floating badges, background blobs, loading dots, anything that loops. You barely notice the randomness. You just stop noticing the sync.

### A little mess on purpose

Sticky notes, photos on a wall, stickers on a laptop. These look fake when they're perfectly lined up. A couple of degrees of tilt fixes it.

```css
.sticky {
  rotate: random(-6deg, 6deg, 2deg);
  translate: random(-6px, 6px) random(-6px, 6px);
}

.sticky:hover,
.sticky:focus-visible {
  rotate: 0deg;
  translate: 0 0;
}
```

The two `random()` calls in `translate` get different values, so the notes move both sideways and up or down. And they straighten up on hover and focus, because reading tilted text you are about to click is annoying.

Hover a note, or tab through them, and notice it goes straight. When you leave, it goes back to the same tilt. Same die, same result.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="board">
  <div class="sticky" tabindex="0">Fix the Safari bug</div>
  <div class="sticky" tabindex="0">Reply to the PR comments</div>
  <div class="sticky" tabindex="0">Update deps (again)</div>
  <div class="sticky" tabindex="0">Write the random() post</div>
  <div class="sticky" tabindex="0">Don't deploy on Friday</div>
  <div class="sticky" tabindex="0">Buy coffee</div>
</div>
<p class="note">Hover or focus a note to straighten it. Reload for a new mess.</p>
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

.board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 120px));
  justify-content: center;
  gap: 18px;
  margin: 12px 0 20px;
}

.sticky {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  padding: 12px;
  background: var(--fill);
  border: 1px solid var(--line);
  box-shadow: 0 6px 12px -8px rgb(0 0 0 / 0.35);
  font: italic 14px/1.3 ui-serif, Georgia, serif;
  text-align: center;
  outline: none;

  /* Fallback first, for browsers without random(). */
  rotate: -2deg;
  rotate: random(-6deg, 6deg, 2deg);
  translate: random(-6px, 6px) random(-6px, 6px);
  transition: rotate 0.2s, translate 0.2s, scale 0.2s;
}

.sticky:hover,
.sticky:focus-visible {
  rotate: 0deg;
  translate: 0 0;
  scale: 1.06;
  position: relative;
  z-index: 1;
}

.sticky:focus-visible {
  border-color: var(--ink);
}
```
</Sandpack>

### Confetti

OK, confetti. The nice part here is how little JS there is. It just adds 40 empty `<span>`s on click and removes them when they're done. Size, shape, direction, spin and speed all come from CSS.

```css
.bit {
  width: random(4px, 9px);
  --dx: random(-200px, 200px);
  --dy: random(-90px, 90px);
  --spin: random(-3turn, 3turn);
  animation: burst random(0.7s, 1.3s) forwards;
}
```

New elements get new dice, so every click looks different. Click it a few times.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="stage">
  <button id="ship" class="ship">Ship it</button>
</div>
<p class="note">JS only adds the pieces. Size, direction, spin and speed come from <code>random()</code>.</p>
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

.stage {
  position: relative;
  display: grid;
  place-items: center;
  height: 200px;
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

.bit {
  position: absolute;
  left: 50%;
  top: 50%;
  width: random(4px, 9px);
  height: 10px;
  background: var(--ink);
  border-radius: random(0px, 3px);
  opacity: 0;
  --dx: random(-200px, 200px);
  --dy: random(-90px, 90px);
  --spin: random(-3turn, 3turn);
  animation: burst random(0.7s, 1.3s) cubic-bezier(0.15, 0.7, 0.3, 1) forwards;
}

/* A few red ones. */
.bit:nth-child(4n) { background: var(--accent); }

@keyframes burst {
  0% { translate: -50% -50%; rotate: 0turn; opacity: 1; }
  70% { opacity: 1; }
  100% {
    translate: calc(-50% + var(--dx)) calc(-50% + var(--dy));
    rotate: var(--spin);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bit { display: none; }
}
```

```js index.js
import "./styles.css";

const stage = document.querySelector(".stage");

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

## Sharing one roll

This is the part that took me a while. Let's go back to the dice.

### Every random() is its own die

Quick quiz before you scroll. What shape do these come out as?

```css
.square {
  width: random(16px, 56px);
  height: random(16px, 56px);
}
```

Rectangles. Two `random()` calls means two dice, even on the same element. The width and height almost never land on the same number.

### A name on its own shares with the whole page

To share a die, you give it a name. My guess was that a name means "one die per element, shared by every property that uses it". Not quite. A name on its own means one die for *every* element on the page. If you want one die per element, you have to add `element-scoped` too.

```css
.square {
  width: random(--size element-scoped, 16px, 56px);
  height: random(--size element-scoped, 16px, 56px);
}
```

Here are all three. Notice the first row is rectangles, the second row is squares of different sizes, and the third row is squares that are all the same size.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="rows">
  <div class="row auto">
    <code>random(16px, 56px)</code>
    <div class="squares"></div>
  </div>
  <div class="row scoped">
    <code>random(--size element-scoped, 16px, 56px)</code>
    <div class="squares"></div>
  </div>
  <div class="row global">
    <code>random(--size, 16px, 56px)</code>
    <div class="squares"></div>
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

.rows {
  display: grid;
  gap: 16px;
}

.row > code {
  display: block;
  margin-bottom: 8px;
  color: var(--muted);
  font-family: ui-monospace, monospace;
}

.squares {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  min-height: 56px;
}

.sq {
  background: var(--ink);
  border-radius: 4px;
  width: 32px;
  height: 32px;
}

/* Two separate rolls: you get rectangles. */
.auto .sq {
  width: random(16px, 56px);
  height: random(16px, 56px);
}

/* One roll per element, shared by width and height: squares. */
.scoped .sq {
  width: random(--size element-scoped, 16px, 56px);
  height: random(--size element-scoped, 16px, 56px);
}

/* One roll for the whole page: same square everywhere. */
.global .sq {
  width: random(--size, 16px, 56px);
  height: random(--size, 16px, 56px);
}
```

```js index.js
import "./styles.css";

for (const row of document.querySelectorAll(".squares")) {
  row.innerHTML = '<div class="sq"></div>'.repeat(8);
}
```
</Sandpack>

<Callout title="What about property-scoped?">

There's also `property-scoped`, which gives every element the same value for a property, but a different one for each property. I haven't found a use for that one yet.

</Callout>

### var() doesn't save a roll, @property does

The first thing I tried was this:

```css
.square {
  --size: random(16px, 56px);
  width: var(--size);
  height: var(--size);
}
```

Rectangles again. A normal custom property doesn't roll anything. It just stores the text `random(16px, 56px)`, and `var(--size)` pastes that text in twice. Two copies of the text, two dice.

If you register the property with `@property`, the browser has to turn it into a real length. So it rolls once, right there, and stores the number:

```css
@property --size {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}

.card {
  --size: random(16px, 56px);
}
```

Now `var(--size)` is the same length everywhere on that element. And because it inherits, all the children get the parent's value too. So it's one roll per card, and everything inside the card can use it. IMO that's the most useful trick in this whole post.

## Turning it off

Random styles and screenshot tests don't get along. Every run looks different and every diff fails.

`random()` takes a `fixed` seed between 0 and 1. That's like a loaded die, it always lands on the same face. `fixed 0.5` is always the middle of the range. The seed can come from a variable, so you can flip it for the whole page:

```css
:root {
  --roll: auto;
}

:root[data-test] {
  --roll: fixed 0.5;
}

.sticky {
  rotate: random(var(--roll), -6deg, 6deg, 2deg);
}
```

`auto` is the default behaviour, a new roll per element. Set `data-test` on `<html>` in your test setup and everything stops moving.

And if anything you randomize is an animation, wrap it in `prefers-reduced-motion`. A page full of slightly different loops is still a page full of loops.

## So, to summarize

- Every `random()` is a die. It's rolled once per element and then it sticks.
- Use a step so the values look chosen, not leftover.
- Two `random()` calls are two dice. A name shares one die with the whole page, `element-scoped` makes it one per element.
- `var()` copies text, so it doesn't share a roll. A registered `@property` rolls once and children inherit the result.
- `fixed` is a loaded die. Put it behind a variable and you can switch randomness off for tests.

## Putting it all together

Here's a small team board that uses all of it. Each card rolls its tilt once into a registered `--tilt`. The tape on top uses the same `--tilt`, turned the other way, so it always sits level. The status dots get a random delay so they don't blink together. And everything goes through `var(--roll)`.

Click "Test mode" and notice every card straightens and every dot falls into sync. Click it again and the old tilts come back, because the dice were never rerolled.

<Sandpack template="vanilla">
```html index.html
<p class="unsupported">Your browser doesn't support <code>random()</code> yet, so this demo won't look random.</p>
<div class="controls">
  <button id="test" aria-pressed="false">Test mode: off</button>
  <button id="again">New cards</button>
</div>
<div class="board" id="board"></div>
<p class="note">Test mode sets <code>--roll: fixed 0.5</code> on the page.</p>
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

/* Registered, so the roll is stored once per card and inherited. */
@property --tilt {
  syntax: "<angle>";
  inherits: true;
  initial-value: 0deg;
}

:root {
  --roll: auto;
}

:root[data-test] {
  --roll: fixed 0.5;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 130px));
  justify-content: center;
  gap: 22px;
  margin: 28px 0 20px;
}

.card {
  position: relative;
  padding: 18px 12px 12px;
  background: var(--fill);
  border: 1px solid var(--line);
  box-shadow: 0 6px 12px -8px rgb(0 0 0 / 0.35);

  --tilt: random(var(--roll), -6deg, 6deg, 2deg);
  rotate: var(--tilt);
  transition: rotate 0.3s;
}

/* The tape undoes the card's tilt, so it always sits level. */
.tape {
  position: absolute;
  top: -9px;
  left: 50%;
  width: 46px;
  height: 16px;
  translate: -50% 0;
  rotate: calc(var(--tilt) * -1);
  background: color-mix(in srgb, var(--muted) 35%, transparent);
  transition: rotate 0.3s;
}

.who {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.status {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
}

.status::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--accent);
  animation: ping 2s ease-out infinite;
  animation-delay: random(var(--roll), -3s, 0s);
}

@keyframes ping {
  to { scale: 3; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .status::after { animation: none; }
}

.card p {
  margin: 6px 0 0;
  color: var(--muted);
}
```

```js index.js
import "./styles.css";

const PEOPLE = [
  ["Asha", "Reviewing PR"],
  ["Ben", "In a call"],
  ["Chen", "Deploying"],
  ["Dev", "Writing docs"],
  ["Ema", "On lunch"],
  ["Farid", "Fixing CI"],
];

const board = document.getElementById("board");

function fill() {
  const cards = PEOPLE.map(([name, doing]) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<span class="tape"></span>' +
      '<div class="who"><span class="status"></span></div><p></p>';
    card.querySelector(".who").append(name);
    card.querySelector("p").textContent = doing;
    return card;
  });
  board.replaceChildren(...cards);
}

const test = document.getElementById("test");
test.addEventListener("click", () => {
  const on = document.documentElement.toggleAttribute("data-test");
  test.textContent = on ? "Test mode: on" : "Test mode: off";
  test.setAttribute("aria-pressed", String(on));
});
document.getElementById("again").addEventListener("click", fill);
fill();
```
</Sandpack>

## Where I wouldn't use it

- **Anything that should stay the same for a person.** Avatar colors, which variant of an A/B test they see. You get a new roll on every page load. Use a hash of the user id for that.
- **Layout and text.** Random font sizes, line heights or column widths are just a broken page.
- **Anything that means something.** If a color or position tells the user something, it shouldn't be random.

It's best for decoration. The stuff nobody would notice is random, but would notice if it wasn't.

## Using it today

Browsers that don't know `random()` drop the whole declaration. So put a plain value right before it and you're done:

```css
.sticky {
  rotate: -2deg;
  rotate: random(-6deg, 6deg, 2deg);
}
```

For bigger chunks, there's `@supports`:

```css
@supports (rotate: random(0deg, 1deg)) {
  /* random things */
}
```

<Callout title="Coming soon: random-item()">

`random-item()` picks one item from a list, like `random-item(--pick, red, blue, green)`. Right now only Safari has it, so I'm waiting on that one.

</Callout>

That's it. Once you think of it as one die per element, rolled once, the rest stops being a list of weird rules. Sticking, names, `var()` and `fixed` are all just questions about when the die gets rolled and who shares it.

CSS finally rolls its own dice. Go make something a little messy.
