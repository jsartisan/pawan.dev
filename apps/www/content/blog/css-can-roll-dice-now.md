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

## The basics

You give it a min, a max, and an optional step.

```css
width: random(40px, 120px);        /* anything from 40px to 120px */
width: random(40px, 120px, 20px);  /* 40, 60, 80, 100 or 120 */
opacity: random(0.2, 1);
rotate: random(0deg, 1turn, 45deg);
```

Both ends have to be the same kind of thing. Two lengths, two angles, two numbers. The units can be different though, so `random(0deg, 1turn)` is fine. `random(2rem, 100px)` is also fine since both are lengths. `random(10px, 50%)` on a width works too, but `random(1, 10px)` doesn't.

The step is more useful than it looks. Random values with lots of decimals look like bugs. `rotate: 2.3817deg` reads as "someone forgot to fix this". `rotate: 4deg` reads as "on purpose".

Now the thing that surprised me. Once a value is picked, it stays. Add a class, hover, change some other style, the roll doesn't change. You only get a new roll on reload, or on a new element. Try both buttons below.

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

Hit "Load again" a few times. The left one is the same every time. The right one is a little different every time, which is what real content does too.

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

Since each new element gets a new roll, every click looks different.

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

This is the part that took me a while.

By default every `random()` is its own roll, even two on the same element. So this gives you rectangles, not squares:

```css
.square {
  width: random(16px, 56px);
  height: random(16px, 56px);
}
```

To share a roll, you give it a name. And here's the catch. A name on its own shares the roll with *every* element on the page. If you want one roll per element, you have to add `element-scoped` too.

```css
.square {
  width: random(--size element-scoped, 16px, 56px);
  height: random(--size element-scoped, 16px, 56px);
}
```

I expected it to work the other way round. Here are all three:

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

There's also `property-scoped`, which gives every element the same value for a property. I haven't found a use for that one yet.

### Custom properties don't save a roll

The first thing I tried was this:

```css
.square {
  --size: random(16px, 56px);
  width: var(--size);
  height: var(--size);
}
```

Rectangles again. A normal custom property just stores text. `var(--size)` pastes `random(16px, 56px)` in twice, and that's two rolls.

If you register the property with `@property`, the browser works out the value once and stores the result:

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

`random()` takes a `fixed` seed between 0 and 1, which always gives the same answer. `fixed 0.5` is always the middle of the range. The seed can come from a variable, so you can flip it for the whole page:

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

There's also `random-item()` coming, which picks one item from a list, like `random-item(--pick, red, blue, green)`. Right now only Safari has it, so I'm waiting on that one.

That's it. CSS finally rolls its own dice. Go make something a little messy.
