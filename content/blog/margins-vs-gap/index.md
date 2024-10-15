---
title: "Margin vs Gap"
description: "A comparison of margins and gaps in CSS"
published_at: "2024-02-20"
tags: ['css', 'layout']
status: published
---

Margins and gaps are very similar properties. They both add space between elements. But then why do we have two such similar properties? In this article, we will explore the differences between margins and gaps, and by the end, you will be in a position to decide when to use which property.

## Margin

The purpose of margin is to add some space around an element. The margin is applied to the element itself that needs the spacing.

Consider the following example:

```html index.html
<div class="fruits">
  <div class="apple">Apple</div>
  <div class="banana">Banana</div>
  <div class="cherry">Cherry</div>
</div>
```

We can add margin to the `.apple` div to add some space around it.

```css styles.css
.apple {
  margin: 1rem;
}
```

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.apple {
  margin: 1rem;
}
```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#ffa50094",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>

**In the case of inline elements, the margin will only be applied horizontally.** The browser will ignore the vertical margin though it will show it in the computed styles.

```html index.html
<div class="fruits">
  <span class="apple">Apple</span>
  <div class="banana">Banana</div>
  <div class="cherry">Cherry</div>
</div>
```

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <span class="apple">Apple</span>
    <div class="banana">Banana</div>
    <div class="cherry">Cherry</span> 
  </div>
</body>

</html>
```

```css styles.css
.apple {
  margin: 1rem;
}
```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#ffa50094",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>

One unusual property of margin is that **the margin between elements collapse**. When it is applied to two adjacent elements, the greater margin will be used. It's like the margin of one element collides with the other elements margin.


```css styles.css
.apple {
  margin: 1rem;
}

.banana {
  margin: 2rem;
}
```

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.apple {
  margin: 1rem;
}

.banana {
  margin: 2rem;
}
```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#ffa50094",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>

<Callout title="Margin Collapse won't happen for flex children">
When the elements are flex children, the margins will not collapse. They will work as expected.


```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
}

.apple {
  margin: 1rem;
}

.banana {
  margin: 2rem;
}
```

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
}

.apple {
  margin: 1rem;
}

.banana {
  margin: 2rem;
}
```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#ffa50094",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>
</Callout>

## Gaps

Gaps also add space between elements. But they are applied to the parent container. Also, the gap property is only applicable for multi-column, flex and grid containers.

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
```

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#ffa50094",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fruits {
  background: rgba(128, 0, 128, 0.3);
}

.fruits > * {
  background: white;
}
```
</Sandpack>

You can still apply margin to the child elements. But the gap will be applied in addition to the margin.

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.apple {
  margin: 1rem;
}
```

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.apple {
  margin: 1rem;
}
```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#FFCB84",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fruits {
  background: rgba(128, 0, 128, 0.3);
}

.fruits > * {
  background: white;
}
```
</Sandpack>

One important property of gap is that if the container has pseudo elements, the gap will be applied to the pseudo elements as well. This is in most cases not desired.

```css styles.css
.fruits::before, .fruits::after {
  content: "";
}
```

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.fruits::before, .fruits::after {
  content: "";
}

.apple {
  margin: 1rem;
}
```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#FFCB84",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fruits {
  background: rgba(128, 0, 128, 0.3);
}

.fruits > * {
  background: white;
}
```
</Sandpack>

## Ok so, which is better?

In general, margins are much more powerful than gaps. Let me explain why.

You can achieve behaviour of gaps using margins using sibling selector.

```css styles.css
.fruits * + * {
  margin-top: 1rem;
}
```


<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
}

.fruits * + * {
  margin-top: 1rem;
}

.fruits::before, .fruits::after {
  content: "";
}

```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#FFCB84",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
```
</Sandpack>

This is same as using gap but with one benefit, It does not target the pseudo elements.

Another benefit of using margins is that you can select child elements as per your need. For example, if you want to add spacing only if the child element is not empty, You can do that using margins but it is not possible using gap.

```html index.html
<div class="fruits">
  <div class="apple">Apple</div>
  <div class="banana">Banana</div>
  <div></div>
  <div class="cherry">Cherry</div>
</div>
```

```css styles.css
.fruits * + *:not(:empty) {
  margin-top: 1rem;
}
```

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div></div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
}

.fruits * + *:not(:empty) {
  margin-top: 1rem;
}

.fruits::before, .fruits::after {
  content: "";
}

```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#FFCB84",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
```
</Sandpack>

But in case of gaps, the spacing will still be applied to the empty elements 😓.

<Sandpack template="vanilla" orientation="vertical" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="fruits">
    <div class="apple">Apple</div>
    <div class="banana">Banana</div>
    <div></div>
    <div class="cherry">Cherry</div>
  </div>
</body>

</html>
```

```css styles.css
.fruits {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
```

```js index.js hidden
import "./demo.css";
import "./styles.css";

function getDocumentHeightAndWidth(){let e=document.body,t=document.documentElement,l=Math.max(e.scrollHeight,e.offsetHeight,t.clientHeight,t.scrollHeight,t.offsetHeight),n=document.body.offsetWidth;return{height:l,width:n}}function createCanvas(){var e=document.createElement("canvas");setCanvasWidthAndHeight(e),e.style.position="absolute",e.style.left="0",e.style.top="0",e.style.zIndex="100000",e.style.pointerEvents="none",document.body.appendChild(e);let t=e.getContext("2d");return t.globalAlpha=.5,{canvas:e,context:t}}function setCanvasWidthAndHeight(e){let{height:t,width:l}=getDocumentHeightAndWidth();e.style.width=`${l}`,e.style.height=`${t}`,e.width=l,e.height=t}function pxToNumber(e){return parseInt(e.replace("px",""))}function drawMarginBorderPadding(e,t){let l=getComputedStyle(t),{top:n,left:o,right:i,bottom:r,width:c,height:d}=t.getBoundingClientRect(),{marginTop:s,marginBottom:f,marginLeft:a,marginRight:u,paddingTop:h,paddingBottom:m,paddingLeft:g,paddingRight:p,borderBottomWidth:x,borderTopWidth:$,borderLeftWidth:b,borderRightWidth:y,display:R}=l;n+=window.scrollY,o+=window.scrollX,r+=window.scrollY,i+=window.scrollX;let N=pxToNumber(s),T=pxToNumber(f),w=pxToNumber(a),C=pxToNumber(u),H=pxToNumber(h),v=pxToNumber(m),A=pxToNumber(g),E=pxToNumber(p),S=pxToNumber($),W=pxToNumber(x),B=pxToNumber(b),D=pxToNumber(y),z=d+T+N;e.fillStyle="#FFCB84",e.fillRect(o,n-N,c,N),e.fillRect(o,r,c,T),e.fillRect(o-w,n-N,w,z),e.fillRect(i,n-N,C,z);let M=c-B-D,P=d-v-v-S-W;e.fillStyle="#00800040",e.fillRect(o+B,n+S,M,H),e.fillRect(o+B,r-v-W,M,v),e.fillRect(o+B,n+H+S,A,P),e.fillRect(i-E-D,n+H+S,E,P);let X=d-S-W;e.fillStyle="#0000ff1a",e.fillRect(o,n,c,S),e.fillRect(o,r-W,c,W),e.fillRect(o,n+S,B,X),e.fillRect(i-D,n+S,D,X)}const rowComponentSelector="*";function findComponentsByDefinition(e){return document.querySelectorAll(e)}const{canvas:e,context:ctx}=createCanvas(),rows=findComponentsByDefinition("*");function drawSelectedElements(t){let{height:l,width:n}=getDocumentHeightAndWidth();ctx.clearRect(0,0,n,l),setCanvasWidthAndHeight(e),t.forEach(e=>{drawMarginBorderPadding(ctx,e)})}drawSelectedElements(rows),window.addEventListener("resize",()=>{drawSelectedElements(rows)});
```

```css demo.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fruits {
  background: rgba(128, 0, 128, 0.3);
}

.fruits > * {
  background: white;
}
```
</Sandpack> 

You can do all sorts of things using margins that you cannot do using gaps. You can target specific child elements and apply margins to them as per your need. But with gaps, the spacing is applied uniformly to all child elements. There is no way to target specific child elements and alter spacing to them.

Fun fact: Tailwind CSS's `space-x` and `space-y` classes are based on margins.

## Conclusion

In conclusion, I would say margins are more powerful than gaps. You can do whatever gaps can do with more control and flexibility. The downside is that the syntax is a bit more complex as you will need to use sibling selectors and it looks weird as start. Gaps are more intuitive to use and understand.

So, which one to use?

Well, it depends on the use case. If you need the spacing to be applied uniformly to all child elements, use gaps. If you need more control and flexibility, use margins.

If you feel I missed out on something or you have any suggestions, feel free to reach out to me on Twitter [@pawankumar2901](https://x.com/pawankumar2901).

