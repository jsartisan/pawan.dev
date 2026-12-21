---
title: "What's the radius in border-radius about"
date: "2026-02-14"
description: "The value you pass to border-radius is the radius of an actual circle. Here's what that looks like."
---

Have you ever wondered what the *radius* in `border-radius` means?

The value you pass is the radius of an actual circle that the browser places at each corner. The arc of that circle replaces the sharp edge. `border-radius: 20px` means a 20px-radius circle at every corner.

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <div class="controls">
    <label for="slider">radius</label>
    <input type="range" id="slider" min="0" max="100" value="40" />
    <code id="value">40px</code>
  </div>
  <canvas id="canvas" width="540" height="280"></canvas>
  <div class="legend">
    <span class="legend-item"><span class="dot red"></span> Circle with radius <em>r</em></span>
    <span class="legend-item"><span class="line red"></span> The arc that rounds the corner</span>
    <span class="legend-item"><span class="line gray"></span> Original sharp corner</span>
  </div>
</body>
</html>
```
```css styles.css
* { margin: 0; box-sizing: border-box; }
html { overflow: hidden; }

body {
  font-family: system-ui, sans-serif;
  padding: 24px;
  background: #fafafa;
}

.controls {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

label {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

input[type="range"] {
  width: 180px;
  accent-color: #3b82f6;
}

code {
  font-size: 13px;
  font-weight: 600;
  color: #3b82f6;
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 4px;
  font-variant-numeric: tabular-nums;
  min-width: 48px;
  text-align: center;
}

canvas {
  display: block;
}

.legend {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 12px;
  font-size: 12px;
  color: #6b7280;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.dot.red { background: #dc2626; }

.line {
  width: 16px;
  height: 3px;
  display: inline-block;
  border-radius: 2px;
}

.line.red { background: #dc2626; }
.line.gray { background: #94a3b8; }
```
```js index.js active
import "./styles.css";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const slider = document.getElementById("slider");
const valueEl = document.getElementById("value");

// HiDPI fix
const dpr = window.devicePixelRatio || 1;
canvas.width = 540 * dpr;
canvas.height = 280 * dpr;
canvas.style.width = "540px";
canvas.style.height = "280px";
ctx.scale(dpr, dpr);

// Box config
const bx = 30, by = 20, bw = 200, bh = 200;

function draw(r) {
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, 540, 280);

  // -- Draw box with rounded top-left corner --
  ctx.beginPath();
  ctx.moveTo(bx + r, by);
  ctx.lineTo(bx + bw, by);
  ctx.lineTo(bx + bw, by + bh);
  ctx.lineTo(bx, by + bh);
  ctx.lineTo(bx, by + r);
  if (r > 0) {
    ctx.arc(bx + r, by + r, r, Math.PI, 1.5 * Math.PI);
  } else {
    ctx.lineTo(bx, by);
  }
  ctx.closePath();
  ctx.fillStyle = "#bfdbfe";
  ctx.fill();
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 2;
  ctx.stroke();

  // -- CSS property label --
  ctx.fillStyle = "#64748b";
  ctx.font = "13px ui-monospace, monospace";
  ctx.fillText("border-radius: " + r + "px;", bx, by + bh + 24);

  // -- Right side: always show the four-corner box --
  const sx = 320, sy = 30, sw = 160, sh = 160;
  const sr = Math.min(r, sw / 2, sh / 2);

  ctx.beginPath();
  if (sr > 0) {
    ctx.moveTo(sx + sr, sy);
    ctx.lineTo(sx + sw - sr, sy);
    ctx.arc(sx + sw - sr, sy + sr, sr, 1.5 * Math.PI, 0);
    ctx.lineTo(sx + sw, sy + sh - sr);
    ctx.arc(sx + sw - sr, sy + sh - sr, sr, 0, 0.5 * Math.PI);
    ctx.lineTo(sx + sr, sy + sh);
    ctx.arc(sx + sr, sy + sh - sr, sr, 0.5 * Math.PI, Math.PI);
    ctx.lineTo(sx, sy + sr);
    ctx.arc(sx + sr, sy + sr, sr, Math.PI, 1.5 * Math.PI);
  } else {
    ctx.rect(sx, sy, sw, sh);
  }
  ctx.closePath();
  ctx.fillStyle = "#eff6ff";
  ctx.fill();
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#64748b";
  ctx.font = "12px system-ui, sans-serif";
  ctx.fillText(r > 0 ? "Same circle at every corner" : "No radius — sharp corners", sx, sy + sh + 24);

  // -- Circle annotations (only when r > 0) --
  if (r > 0) {
    const cx = bx + r;
    const cy = by + r;

    // Ghost sharp corner
    ctx.beginPath();
    ctx.moveTo(bx, cy);
    ctx.lineTo(bx, by);
    ctx.lineTo(cx, by);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // Full circle (dashed)
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // The arc (bold)
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 1.5 * Math.PI);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Radius line: horizontal
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(bx, cy);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Radius line: vertical
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, by);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Center dot
    ctx.beginPath();
    ctx.arc(cx, cy, 3.5, 0, 2 * Math.PI);
    ctx.fillStyle = "#dc2626";
    ctx.fill();

    // Radius label
    ctx.fillStyle = "#dc2626";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText("r = " + r + "px", cx + 8, cy - 8);

    // Circles at all 4 corners of the right box
    const corners = [
      [sx + sr, sy + sr],
      [sx + sw - sr, sy + sr],
      [sx + sw - sr, sy + sh - sr],
      [sx + sr, sy + sh - sr],
    ];

    corners.forEach(([ccx, ccy]) => {
      ctx.beginPath();
      ctx.arc(ccx, ccy, sr, 0, 2 * Math.PI);
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = "rgba(220, 38, 38, 0.4)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(ccx, ccy, 2.5, 0, 2 * Math.PI);
      ctx.fillStyle = "rgba(220, 38, 38, 0.5)";
      ctx.fill();
    });
  }

  ctx.restore();
}

slider.addEventListener("input", () => {
  const r = parseInt(slider.value, 10);
  valueEl.textContent = r + "px";
  draw(r);
});

draw(parseInt(slider.value, 10));
```
</Sandpack>

Bigger radius, bigger circle, rounder corner. Set it to half the element's size and the arcs meet — you get a full circle.

## Nested corners

This is something I got wrong for a long time. Say you have a rounded container with a rounded child inside it, and you give both the same `border-radius`. It looks fine at first glance, but look at the corners — the gap between the two boxes is uneven. Thicker at the corners, thinner on the sides.

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <div class="controls">
    <div class="control">
      <label for="padding-slider">padding</label>
      <input type="range" id="padding-slider" min="8" max="40" value="16" />
      <code id="padding-value">16px</code>
    </div>
  </div>
  <div class="demo">
    <div class="outer-box" id="problem-outer">
      <div class="inner-box" id="problem-inner"></div>
    </div>
    <div class="info">
      <code id="code-outer">outer: border-radius: 24px</code>
      <code id="code-inner">inner: border-radius: 24px</code>
      <p>Same radius on both. Look at the corners — the spacing isn't uniform.</p>
    </div>
  </div>
</body>
</html>
```
```css styles.css
* { margin: 0; box-sizing: border-box; }
html { overflow: hidden; }

body {
  font-family: system-ui, sans-serif;
  padding: 24px;
  background: #fafafa;
}

.controls {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  align-items: center;
}

.control {
  display: flex;
  align-items: center;
  gap: 10px;
}

label {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
}

input[type="range"] {
  width: 160px;
  accent-color: #3b82f6;
}

code {
  font-size: 12px;
  font-weight: 600;
  color: #3b82f6;
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 4px;
  font-variant-numeric: tabular-nums;
  display: block;
}

.demo {
  display: flex;
  gap: 24px;
  align-items: center;
  flex-wrap: wrap;
}

.outer-box {
  background: #3b82f6;
  border-radius: 24px;
  padding: 16px;
  transition: padding 0.2s;
}

.inner-box {
  background: white;
  width: 160px;
  height: 160px;
  border-radius: 24px;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 220px;
}

.info p {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.5;
  margin-top: 4px;
}
```
```js index.js active
import "./styles.css";

const paddingSlider = document.getElementById("padding-slider");
const paddingValue = document.getElementById("padding-value");
const outerBox = document.getElementById("problem-outer");
const codeOuter = document.getElementById("code-outer");
const codeInner = document.getElementById("code-inner");

function update() {
  const p = parseInt(paddingSlider.value, 10);
  paddingValue.textContent = p + "px";
  outerBox.style.padding = p + "px";
  codeOuter.textContent = "outer: border-radius: 24px";
  codeInner.textContent = "inner: border-radius: 24px";
}

paddingSlider.addEventListener("input", update);
update();
```
</Sandpack>

Drag the padding up to make it more obvious. Both boxes have `border-radius: 24px`, but the curves don't run parallel. The corner gap bulges outward.

The fix is simple. The inner radius should be the outer radius minus the padding.

```
inner-radius = outer-radius − padding
```


That way both curves share the same center point, and the gap stays uniform everywhere.

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <div class="controls">
    <div class="control">
      <label for="radius-slider">outer radius</label>
      <input type="range" id="radius-slider" min="0" max="60" value="32" />
      <code id="radius-value">32px</code>
    </div>
    <div class="control">
      <label for="padding-slider">padding</label>
      <input type="range" id="padding-slider" min="0" max="40" value="16" />
      <code id="padding-value">16px</code>
    </div>
  </div>
  <canvas id="canvas" width="280" height="280"></canvas>
  <div class="formula" id="formula"></div>
</body>
</html>
```
```css styles.css
* { margin: 0; box-sizing: border-box; }
html { overflow: hidden; }

body {
  font-family: system-ui, sans-serif;
  padding: 24px;
  background: #fafafa;
}

.controls {
  display: flex;
  gap: 24px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.control {
  display: flex;
  align-items: center;
  gap: 10px;
}

label {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  min-width: 80px;
}

input[type="range"] {
  width: 120px;
  accent-color: #3b82f6;
}

code {
  font-size: 12px;
  font-weight: 600;
  color: #3b82f6;
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 4px;
  font-variant-numeric: tabular-nums;
  min-width: 40px;
  text-align: center;
}

canvas { display: block; }

.formula {
  margin-top: 8px;
  font-size: 13px;
  font-family: ui-monospace, monospace;
  color: #6b7280;
  line-height: 1.6;
}
```
```js index.js active
import "./styles.css";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const radiusSlider = document.getElementById("radius-slider");
const paddingSlider = document.getElementById("padding-slider");
const radiusValue = document.getElementById("radius-value");
const paddingValue = document.getElementById("padding-value");
const formulaEl = document.getElementById("formula");

// HiDPI
const dpr = window.devicePixelRatio || 1;
canvas.width = 280 * dpr;
canvas.height = 280 * dpr;
canvas.style.width = "280px";
canvas.style.height = "280px";
ctx.scale(dpr, dpr);

function draw() {
  const outerR = parseInt(radiusSlider.value, 10);
  const padding = parseInt(paddingSlider.value, 10);
  const innerR = Math.max(0, outerR - padding);

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, 280, 280);

  const ox = 20, oy = 20, ow = 240, oh = 240;
  const or = Math.min(outerR, ow / 2, oh / 2);

  // Outer box
  ctx.beginPath();
  roundRect(ctx, ox, oy, ow, oh, or);
  ctx.fillStyle = "#bfdbfe";
  ctx.fill();
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner box
  const ix = ox + padding;
  const iy = oy + padding;
  const iw = ow - padding * 2;
  const ih = oh - padding * 2;
  const ir = Math.max(0, Math.min(innerR, iw / 2, ih / 2));

  if (iw > 0 && ih > 0) {
    ctx.beginPath();
    roundRect(ctx, ix, iy, iw, ih, ir);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#3b82f6";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Draw the outer radius circle at top-left
  if (or > 0) {
    const ocx = ox + or;
    const ocy = oy + or;

    ctx.beginPath();
    ctx.arc(ocx, ocy, or, 0, 2 * Math.PI);
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = "rgba(220, 38, 38, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(ocx, ocy, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "#dc2626";
    ctx.fill();

    // Outer radius line
    ctx.beginPath();
    ctx.moveTo(ocx, ocy);
    ctx.lineTo(ox, ocy);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#dc2626";
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.fillText("R = " + outerR, ocx + 6, ocy - 10);
  }

  // Draw the inner radius circle at top-left
  if (ir > 0 && iw > 0 && ih > 0) {
    const icx = ix + ir;
    const icy = iy + ir;

    ctx.beginPath();
    ctx.arc(icx, icy, ir, 0, 2 * Math.PI);
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = "rgba(21, 128, 61, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(icx, icy, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "#15803d";
    ctx.fill();

    // Inner radius line
    ctx.beginPath();
    ctx.moveTo(icx, icy);
    ctx.lineTo(ix, icy);
    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#15803d";
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.fillText("r = " + innerR, icx + 6, icy + 16);
  }

  // Padding annotation
  if (padding > 0 && iw > 0) {
    const midX = ox + ow / 2;
    ctx.beginPath();
    ctx.moveTo(midX, oy);
    ctx.lineTo(midX, oy + padding);
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([]);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(midX - 4, oy);
    ctx.lineTo(midX + 4, oy);
    ctx.moveTo(midX - 4, oy + padding);
    ctx.lineTo(midX + 4, oy + padding);
    ctx.stroke();

    ctx.fillStyle = "#b45309";
    ctx.font = "bold 10px system-ui, sans-serif";
    ctx.fillText("p=" + padding, midX + 6, oy + padding / 2 + 4);
  }

  ctx.restore();

  // Formula text
  formulaEl.innerHTML =
    '<span style="color:#dc2626">R</span> = ' + outerR + 'px (outer)<br>' +
    '<span style="color:#b45309">p</span> = ' + padding + 'px (padding)<br>' +
    '<span style="color:#15803d">r</span> = ' + outerR + ' − ' + padding + ' = <strong>' + innerR + 'px</strong>';
}

function roundRect(ctx, x, y, w, h, r) {
  if (r <= 0) { ctx.rect(x, y, w, h); return; }
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arc(x + w - r, y + r, r, 1.5 * Math.PI, 0);
  ctx.lineTo(x + w, y + h - r);
  ctx.arc(x + w - r, y + h - r, r, 0, 0.5 * Math.PI);
  ctx.lineTo(x + r, y + h);
  ctx.arc(x + r, y + h - r, r, 0.5 * Math.PI, Math.PI);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI);
  ctx.closePath();
}

radiusSlider.addEventListener("input", () => {
  radiusValue.textContent = radiusSlider.value + "px";
  draw();
});

paddingSlider.addEventListener("input", () => {
  paddingValue.textContent = paddingSlider.value + "px";
  draw();
});

draw();
```
</Sandpack>

Both circles share the same center, so the curves stay concentric. The red circle is the outer radius, the green one is the inner. Drag the sliders to see how the formula keeps the gap uniform.
