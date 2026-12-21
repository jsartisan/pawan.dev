---
title: "Every Effing thing about Buttons"
date: "2022-01-15"
description: "Building an accessible button from scratch: icons, sizes, colors, variants, and hover, focus, disabled and loading states."
---

So recently I was working on a design system for a project and  while working on the button component I realized that buttons are not that simple as they seem. There are so many things that goes into creating an accessible button. From different states to different sizes, colors and variants, there are so many things to consider. So I thought why not write an article on it. So here it is.

In this article, we will be talking about different aspects of buttons. We will be creating a button component from scratch. We will be talking about different states, sizes, colors, variants and icons in buttons. At an high level, our button should have following features:

- Icon support
- Different sizes (Small, Medium, Large)
- Different colors (Accent, Positive, Negative, Neutral, Warning)
- Different variants (Filled, Outlined, Ghost)
- Different states (Active, Hover, Focus, Disabled, Loading)

Let's start with the basics.

## The default Button

In HTML, we can use the `<button>` tag to render out a button. The default button comes with some default styles which varies depending on the browser and platform you are on.

<Sandpack template="vanilla" orientation="vertical">
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <button>Button</button>
  <button disabled>Disabled</button>
</body>

</html>
```

```js index.js hidden
import "./demo.css";
import "./styles.css";
```

```css styles.css hidden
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

Apart from the regular buttons, there are also few types of input buttons:

<Sandpack template="vanilla" orientation="vertical">
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <button>Regular Button</button>

  <!-- form buttons -->
  <button type="button">Button</button>
  <button type="submit">
    Submit button
  </button>

  <!-- input buttons -->
  <input type="file" />
  <input type="reset" value="Reset" />
  <input type="submit" value="Submit" />
</body>

</html>
```

```css styles.css hidden
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  flex-wrap: wrap;
  padding: 4rem;
  gap: 1rem;
  box-sizing: border-box;
}
```
</Sandpack>

<Callout title="Note">
Using `button` inside a form. A button without `type` attribute inside a `form` element acts as a submit button. To override this default behaviour, pass `type="button" to your button`.
</Callout>

### Can we use a div as a button?

Have you ever wondered if we can use a regular div as a button? If you think about it, a button is essentially just an element that can be clicked. And you can achieve that with a regular div using the `onclick` handler, right? So, is it possible to use a `div` to create buttons?

**Yes, you can** use a `div` as a button. However, there are several functionalities that buttons provide by default, which may require additional work when using a `div`:

1. **Buttons are focusable**, while divs are not. To make divs focusable, you need to add the `tabindex` attribute.
2. **Buttons can be triggered by pressing Enter or Space from the keyboard**. For divs, you would need to add a `keydown` event listener and check for the space or enter key.
3. **Buttons announce their role as a button to assistive technology**. For divs, you would need to add the `role="button"` attribute.

Check out the [article](https://benmyers.dev/blog/clickable-divs/) by Ben Myers for more detail around this topic.
In my opinion, it's okay to built buttons with `div` as long as your button is accessible. The choice is yours.

## Basic Styling

Let's reset the default styles that our browsers put on the buttons:

<Sandpack template="vanilla">
```html index.html active
<!DOCTYPE html>
<html>

<body>
  <button>Button</button>
  <button disabled>Disabled</button>
</body>

</html>
```

```js index.js hidden
import "./demo.css";
import "./styles.css";
```

```css styles.css active
button {
  border-radius: 6px;
  font-weight: 600;
  padding: 8px 12px;
  border-color: transparent;
  cursor: pointer
}
```

```css demo.css hidden
/* DEMO PURPOSE */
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

**Few things to note**:

1. Values for `border-radius` and `font-weight` depends on the design choices. Use the values that fits your design.
2. We added `border-color` color of transparent to override the default border color. There is an important another reason for this. Later on, we will be adding different variants of buttons like `filled`, `outlined` and `ghost`. For `outlined` buttons, we will be using border color. So, we are setting the default border color to transparent so that height and width of the button remains same when we switch to `outlined` variant. Read more about this [here](https://bradfrost.com/blog/post/transparent-borders/).
3. We added `cursor:pointer` explicity to indicate clickability for mouse users. Note that default buttons don't have cursor pointer. According to W3C specification, pointer cursor is meant for links.
4. Put a pin on the `padding` value for now. We will be talking about `padding` separately in the "Buttons and Icons" section.

Before we talk about different styles and states of a button, Let's first talk about the relationship between buttons and icons because addition of icons inside buttons affects their size. The earlier we fix the sizing/layout, the better.

## Buttons and Icons

There are two types of buttons that goes with icons: Buttons with icons and Buttons with only icons ( also known as Icon buttons ). Let's talk about them one by one.

### Buttons with Icon

Buttons with icons are very common. They are used to indicate the action that the button will perform. For e.g - a button with a trash icon will indicate that the button will delete something.
Now to add an icon, We can use `svg` or `img` tag. SVGs are better because they are scalable and also, we can change the color of svg using `fill` / `stroke` property which is not possible with `img` tag.

<Sandpack template="vanilla">
```html index.html active
<!DOCTYPE html>
<html>

<body>
  <button>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
      <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
   </svg>
    Button with Icon</button>
</body>

</html>
```

```css styles.css
button {
  border-radius: 6px;
  font-weight: 600;
  border-width: 1px;
  padding: 8px 12px;
  border-color: transparent;
  cursor: pointer; 
}

/* DEMO PURPOSE */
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

One important thing to note before we proceed further that we are using `stroke="currentColor"` and `fill="none"` in the svg. This is because we want to change the color of the icon using the `color` property of the button. If we use `fill="currentColor"`, the color of the icon will be same as the color of the text of the button.

The icon size is out of control. We need to control it. For this, we can use `em` unit. Why `em`? If you think about it, `em` unit is actually perfect for this usecase as using it, our icon will scale according to the size of the button's text. It help us later on too when we will decide to add size variants.

```css styles.css
& [data-icon] {
  width: 1.2em;
  height: 1.2em;
}
```

We are using `data-icon` attribute to target the icon. You can use class as well to target the icon.

<Sandpack template="vanilla" previewOnly>
```html index.html
<!DOCTYPE html>
<html>

<body>
  <button>
    <svg data-hidden="true" data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
      <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
   </svg>
    Button with Icon</button>
</body>

</html>
```

```css styles.css active
button {
  border-radius: 6px;
  font-weight: 600;
  border-width: 1px;
  padding: 8px 12px;
  border-style: solid;
  border-color: transparent;
  cursor: pointer;

  & [data-icon] {
    block-size: 1.2em;
    inline-size: 1.2em;
  }
}

/* DEMO PURPOSE */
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

That still does not look alright. Our icon is not centered. We can fix the layout with `flex`.

```css styles.css
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  ...
}
```

<Sandpack template="vanilla" previewOnly>
```html index.html
<!DOCTYPE html>
<html>

<body>
  <button>
    <svg  data-hidden="true" data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
      <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
   </svg>
    Button with Icon</button>
</body>

</html>
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 6px;
  font-weight: 600;
  border-width: 1px;
  padding: 8px 12px;
  border-style: solid;
  border-color: transparent;
  cursor: pointer;

  & [data-icon] {
    block-size: 1.2em;
    inline-size: 1.2em;
  }
}

/* DEMO PURPOSE */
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

This looks good but there is one tiny problem. The height of our button got increased due to the addition of icon. We can fix it by adding by adding a constant height to our button so that button's height remains same even if an icon is used in it.

```css styles.css
button {
  ...
  block-size: 32px;
  ...
}
```

Since we added a fixed height to our button, we can remove the vertical padding from our button. We can use `padding-inline` instead of `padding` to keep the horizontal padding.

```css styles.css
button {
  ...
  padding-inline: 12px;
  ...
}
```

<Sandpack template="vanilla" previewOnly>
```html index.html
<!DOCTYPE html>
<html>

<body>
  <button>
    <svg data-hidden="true" data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
      <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
   </svg>
    Button with Icon
  </button>
</body>

</html>
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 32px;
  border-radius: 6px;
  font-weight: 600;
  border-width: 1px;
  padding-inline: 12px;
  border-color: transparent;
  cursor: pointer;

  & [data-icon] {
    block-size: 1.2em;
    inline-size: 1.2em;
  }
}

/* DEMO PURPOSE */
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

<Callout title="aria-hidden for Icons">
We have to add `aria-hidden="true"` on the svg icon. Reason being the icon in button are mainly for decorative purpose and we don't want screen readers to annouce it when there is already a text available.
</Callout>

### Buttons with Only Icon

Buttons with only icon (also known as Icon Buttons) are nothing but buttons with just icons. Icon buttons are preferred to be square. So we will need to make sure our icon button is of fixed height and width, and these styles should only apply when the button is of type "icon button". To differentiate between normal button and icon button, we can add an attribute `data-icon-button` in case of icon buttons and add styles targeting `[data-icon-button]` attribute.

```css styles.css
&[data-icon-button] {
  block-size: 32px;
  inline-size: 32px;
  padding: 0;
}
```

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <button data-icon-button>
    <svg data-hidden="true" data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
      <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
   </svg>
  </button>
</body>

</html>
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 32px;
  justify-content: center;
  border-radius: 6px;
  font-weight: 600;
  border-width: 1px;
  padding-inline: 12px;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 32px;
    inline-size: 32px;
    padding: 0;
  }
}

/* DEMO PURPOSE */
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: grid;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>

Ok now our icon button looks good. But there is one accessiblity issue. There is no text in our icon button. So we need a text which can be annouced to assistive technologies.
There are around 5+ ways to address this issue as suggested by [Sara Soueidan](https://www.sarasoueidan.com/blog/accessible-icon-buttons/):

1. Using a visually hidden text
2. Using a visually hidden text with `hidden` prop and referencing it with `aria-describedby` attribute.
3. Using aria-label on the `<button>` element
4. Using aria-label on the `<svg>` icon element
5. Using aria-labelledby on the `<button>` element and referencing the `<title>` element inside svg

We will go with #3 option as it seems like simplest one.

```html index.html
<button data-label="Add to favorites" data-icon-button data-variant="filled" data-color="accent">
  <svg data-hidden="true" data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
    <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
  </svg>
  Button with Icon
</button>
```

## Size

The need for buttons of different sizes is common. For e.g - You might want to use a smaller version of your button where the space is compact.
In this section, we will creating three size variants for our buttons - "small", "medium" ( default ) and "large". Let's define the markup first.

```html index.html
<button data-size="small">Small</button>
<button data-color="medium">Medium</button>
<button data-color="large">Large</button>
```

One important thing to note is that we want to control two things for each size variants: `font-size` and sizing (`height` / `width` and `padding`).

Let's first add styles for one variant:

```css styles.css
button {
  ...

  &[data-size="small"] {
    font-size: 0.8rem;
    block-size: 24px;
    padding-inline: 6px;
  }
}
```

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <button data-size="small">Small</button>
</body>

</html>
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 32px;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 8px;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 32px;
    inline-size: 32px;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.8rem;
    block-size: 24px;
    padding-inline: 6px;
  }
}

/* DEMO PURPOSE */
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

We can improvise here. We are updating three values here to the size variant. Wouldn't be cool if we just update the font-size and everything else is updated as well? To do so, we can do use `em` unit for `padding` and `block-size`. ( I am telling you `em` is an underated css unit).

```css styles.css
button {
  block-size: 2em;
  padding-inline: 0.6em;
  ...

  [data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
}
```

<Sandpack template="vanilla" previewOnly>
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button data-size="small">Small</button>
    <button>Medium</button>
    <button data-size="large">Large</button>
  </div>
  <div class="wrapper">
    <button data-size="small" data-icon-button>
       <svg data-hidden="true" data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
        <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
       </svg>
    </button>
   <button data-icon-button>
       <svg data-hidden="true" data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
        <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
       </svg>
    </button>
    <button data-size="large" data-icon-button>
       <svg data-hidden="true" data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none">
        <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" stroke-width="0" fill="currentColor" />
       </svg>
    </button>
  </div>
</body>

</html>
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
}

/* DEMO PURPOSE */
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}

body {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1em;
}

.wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>

## Colors

Buttons as an element can have different jobs, and sometimes they're about doing important things, like deleting a record. So, it's crucial to make sure they're clear about what they do. One way to do this is by using semantic colors that can indicate the intent of the action. For e.g - we can use red tone color for destructive actions like "Delete Account" or "Cancel Subscription". This way, users would know what they're getting into before they click.

So, we will define multiple semantic colors for our button. You may not need all of them. Just include the one as per your needs.

<Sandpack template="vanilla">
```html index.html active
<!DOCTYPE html>
<html>

<body>
  <button data-color="accent">Accent</button>
  <button data-color="positive">Positive</button>
  <button data-color="negative">Negative</button>
  <button data-color="neutral">Neutral</button>
  <button data-color="warning">Warning</button>
</body>

</html>
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }

  &[data-color="accent"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);
  }

  &[data-color="positive"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);
  }
  
  &[data-color="negative"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);
  }

  &[data-color="neutral"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);
  }

  &[data-color="warning"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);
  }
}

/* DEMO PURPOSE */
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
  flex-direction: column;
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: black;
  --color-fg-onwarning: #4c310e;
}

```
</Sandpack>

<Callout title="Background color vs Text color">
When deciding colors for buttons, make sure that there is enough contrast between background and text of the buton so that the text color is properly readable. Use [APCA contrast](https://www.achecks.org/apca-wcag-3-accessible-colour-contrast-checker/) guidelines for this.
</Callout>

## Variants

Apart from different intents of a button, Buttons can also have different priority. For e.g - Submit button in a form would have more priority then a cancel button. So they need to look different. The way we create the difference is by creating variants of different styles. For e.g - Filled Background button would hold more priroty than a outlined transaprent button.

Usually, buttons variants are created with names like `primary`, `secondary`, or `tertiary`. But there's a better way: `filled`, `outlined`, and `ghost`. These names are way clearer - you can actually picture how your button will look!

Here's the lowdown on each style's importance level:

- **Filled**: Denoting primary actions, filled buttons utilize a solid background color to create a visually prominent and impactful element.
- **Outlined**: Emphasize secondary or alternative actions. Outlined buttons utilize a border to delineate their shape while maintaining a less visually dominant presence compared to filled buttons.
- **Ghost**:  Communicate subtle or less critical actions. Ghost buttons employ a transparent background and often rely solely on a border or text color for definition, making them visually understated.

For each variant, we will need 5 semantic color styles. That is total of 15 styles for buttons if we do all the permutation and combinations.

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button data-variant="filled" data-color="accent">Filled</button>
    <button data-variant="outlined" data-color="accent">Outlined</button>
    <button data-variant="ghost" data-color="accent">Ghost</button>

    <button data-variant="filled" data-color="positive">Filled</button>
    <button data-variant="outlined" data-color="positive">Outlined</button>
    <button data-variant="ghost" data-color="positive">Ghost</button>

    <button data-variant="filled" data-color="negative">Filled</button>
    <button data-variant="outlined" data-color="negative">Outlined</button>
    <button data-variant="ghost" data-color="negative">Ghost</button>

    <button data-variant="filled" data-color="neutral">Filled</button>
    <button data-variant="outlined" data-color="neutral">Outlined</button>
    <button data-variant="ghost" data-color="neutral">Ghost</button>

    <button data-variant="filled" data-color="warning">Filled</button>
    <button data-variant="outlined" data-color="warning">Outlined</button>
    <button data-variant="ghost" data-color="warning">Ghost</button>
  </div>
</body>

</html>
```

```js index.js hidden
import "./demo.css";
import "./styles.css";
```

```css demo.css hidden
/* DEMO PURPOSE */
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: grid;
  align-items: center;
  justify-content: center;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);
  }
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;
}
```
</Sandpack>

## States

### Hover and Active State

There should be a clear distinguishen between normal states vs hover/active (pressed) state. The difference can be showed by change in background color or by a subtle motion. CSS provides us pseudo selectors to target these states with `:hover` and `:active` selectors.

```css styles.css
&, &[data-variant="filled"] {
  background-color: var(--color-bg-accent);
  color: #fff;

  &:hover {
    background-color: var(--color-bg-accent-hover)
  }

  &:active {
    background-color: var(--color-bg-accent-active);
  }
}
```

Similarly we can add the styles for other variants too.

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button data-variant="filled" data-color="accent">Filled</button>
    <button data-variant="outlined" data-color="accent">Outlined</button>
    <button data-variant="ghost" data-color="accent">Ghost</button>

    <button data-variant="filled" data-color="positive">Filled</button>
    <button data-variant="outlined" data-color="positive">Outlined</button>
    <button data-variant="ghost" data-color="positive">Ghost</button>

    <button data-variant="filled" data-color="negative">Filled</button>
    <button data-variant="outlined" data-color="negative">Outlined</button>
    <button data-variant="ghost" data-color="negative">Ghost</button>

    <button data-variant="filled" data-color="neutral">Filled</button>
    <button data-variant="outlined" data-color="neutral">Outlined</button>
    <button data-variant="ghost" data-color="neutral">Ghost</button>

    <button data-variant="filled" data-color="warning">Filled</button>
    <button data-variant="outlined" data-color="warning">Outlined</button>
    <button data-variant="ghost" data-color="warning">Ghost</button>
  </div>
</body>

</html>
```

```js index.js hidden
import "./demo.css";
import "./styles.css";
```

```css demo.css hidden
/* DEMO PURPOSE */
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: grid;
  align-items: center;
  justify-content: center;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
```
</Sandpack>

That's a lot of styles! But it's worth it. Now, users can easily distinguish between different buttons and their actions.

<Callout title="Simplifying the code">
Also, if you are using `styled-components` or CSS modules, you can use a loop to generate these styles. For e.g - With CSS modules and with the help of few plugins, you can do something like this:

```css styles.css
@value colors: accent, neutral, negative, warning, positive;

@each $color in colors {
  &[data-variant="filled"][data-color="$(color)"] {
    background-color: var(--color-bg-$(color));
    color: var(--color-fg-on-$(color));

    &:hover:not([data-loading]) {
      background-color: var(--color-bg-$(color)-hover);
    }

    &:active:not([data-loading]) {
      background-color: var(--color-bg-$(color)-active);
    }
  }

  &[data-variant="outlined"][data-color="$(color)"] {
    background-color: transparent;
    color: var(--color-fg-$(color));

    &:hover:not([data-loading]) {
      background-color: var(--color-bg-$(color)-subtle-hover);
    }

    &:active:not([data-loading]) {
      background-color: var(--color-bg-$(color)-subtle-active);
    }
  }

  &[data-variant="ghost"][data-color="$(color)"] {
    background: transparent;
    color: var(--color-fg-$(color));

    &:hover:not([data-loading]) {
      background: var(--color-bg-$(color)-subtle-hover);
    }

    &:active:not([data-loading]) {
      background: var(--color-bg-$(color)-subtle-active);
    }
  }
}
```
</Callout>

### Focus State

By default, `<button>` element comes with some focus styles that is dictated by the browsers. So if you focus on any of the previous button above, you will see a some focus styles depending on the browser you are using. We can update the focus styles to match our design.

```css styles.css
&:focus:not(:focus-visible) {
  outline: none;
}

&:focus-visible {
  outline: 2px solid #1d83f7;
  outline-offset: 2px;
}
```

<Sandpack template="vanilla" previewOnly>
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button data-variant="filled" data-color="accent">Focus me</button>
  </div>
</body>

</html>
```

```js index.js hidden
import "./demo.css";
import './styles.css';
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>

<Callout title="focus-visible">
Note how we used `:focus-visible` pseudo selector instead of `:focus`. The reason is that for buttons, `:focus-visible` gets active when button receives focus using keyboard whereas `:focus` gets active when button receives focus even on clicking. [Read more about `:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible#focus_vs_focus-visible)
</Callout>

### Disabled State

Disabled state is the most misundestood state in buttons. What people generally do to mark a button as disabled is pass the `disabled` attribute.

```html index.html
<button disabled>Disabled Button</button>
```

<Sandpack template="vanilla" previewOnly>
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button disabled data-color="accent" data-variant="filled">Disabled</button>
  </div>
</body>

</html>
```

```js index.js hidden
import "./demo.css";
import './styles.css';
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>

Passing the `disabled` attribute does two things for us:

- It stops click/press event from being triggered.
- It prevents the button from being focused.

Note that using `disabled` attribute won't stop `:hover` or `:active` styles. They continue work as usual.

Using `disabled` attribute may seem useful but there are one major problem with it. Special-abled people who use keyboard to navigate the websites will not be able to navigate to the button. Worse, they might not even know there exists a button that is disabled. So we have to make sure that we avoid using `disabled` attribute in our button. But wait, then how do we tell our users that the button is disabled without using `disabled` attribute? 🤔  

Well, There are two solutions to this problem as suggested by [Sandrina Pereira](https://css-tricks.com/making-disabled-buttons-more-inclusive/).

#### Solution #1 Use tooltips

In this approach, we avoid using disabled attribute, instead pass a `aria-disabled` attribute and style our buttons targetting with [aria-disabled] selector.

```css styles.css
&[aria-disabled] {
  opacity: 0.6;
  cursor: not-allowed;
}
```

Note that using the `aria-disabled` does not actually do anything except helping us annoucing to assitive technologies that button is disabled. We can still click on button and trigger the onclick events. So we will need to tweak our onclick function so that nothing happens on click when button is disabled.

```js index.js
const onClick = () => {
  const isDisabled = elButtonSubmit.getAttribute('aria-disabled') === 'true';

  if (isDisabled) return;

  // Do some async work here...
}
```

But wait, there is still one UX problem. We are not telling our users why the button is disabled. We can't simply leave our users guessing right? So to solve this, We can use tooltip on our button to tell users why the button is disabled. When using tooltips on button, we need to make sure we are using proper aria attributes to enhance the experience for assistive technologies.

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button aria-disabled data-tooltip="The item is out of stock">Disabled</button>
  </div>
</body>

</html>
```

```json package.json
{
  "dependencies": {
    "@floating-ui/dom": "latest",
    "generate-unique-id": "latest"
  },
  "main": "index.js",
  "devDependencies": {}
}
```

```js index.js
import "./demo.css";
import './styles.css';
import { computePosition, offset, flip, shift } from '@floating-ui/dom';
import generateUniqueId from 'generate-unique-id';

function update(button, tooltip) {
  computePosition(button, tooltip, {
    placement: 'top',
    middleware: [offset(6), flip(), shift({ padding: 5 })],
  }).then(({x, y}) => {
    Object.assign(tooltip.style, {
      left: `${x}px`,
      top: `${y}px`,
    });
  });  
}

function showTooltip(e) {
  const button = e.currentTarget;

  const existingTooltip = document.querySelector(`#${button.getAttribute('aria-describedby')}`);

  if (existingTooltip) return; 

  // create the tooltip and show it
  const tooltip = document.createElement('div');
  tooltip.id = generateUniqueId({ length: 6, useNumbers: false  });
  tooltip.textContent = button.dataset.tooltip;
  tooltip.setAttribute('role', 'tooltip');
  tooltip.classList.add('tooltip');
  button.setAttribute('aria-describedby', tooltip.id);
  document.body.append(tooltip);
  update(button, tooltip);
  tooltip.style.display = 'block';
}
 
function hideTooltip(e) {
  const button = e.currentTarget;
  const tooltip = document.querySelector(`#${button.getAttribute('aria-describedby')}`);
  
  if (!tooltip) return;

  tooltip.style.display = 'none';
  button.removeAttribute('aria-describedby');
  tooltip.remove();
}

document.querySelectorAll('[data-tooltip]').forEach((el) => {
  el.addEventListener('mouseenter', showTooltip);
  el.addEventListener('mouseleave', hideTooltip);
  el.addEventListener('focus', showTooltip);
  el.addEventListener('blur', hideTooltip);
});
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &, &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }

  &[aria-disabled] {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.tooltip {
  display: none;
  width: max-content;
  position: absolute;
  top: 0;
  left: 0;
  background: #222;
  color: white;
  font-weight: bold;
  padding: 5px;
  border-radius: 4px;
  font-size: 90%;
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
```
</Sandpack>

Our hover and active styles are still working . They shouldn't work on disabled buttons right?. So we will need to tweak our selector in our styles a bit.

```css styles.css
button {
  ...
  &:not([aria-disabled]):hover {
    ...
  }

  &:not([aria-disabled]):active {
    ...
  }
}
```

<Callout title="Can't we just use pointer-events: none">
`pointer-events: none` has the same problem that `disabled` attribute has. It stops all click events along with focus events. So users can't navigate to the button using keyboard. Special-abled people won't be able to notice that the button exists if we use `pointer-events:none`. So avoid using `pointer-events: none` too.
</Callout>

#### Solution #2 Don't use disabled buttons at all

Solution #1 works great but our users will be uncertain about button why its disabled until they hover. Also, we altered styles and made it little dim which might not look good visually.

Another way to solve issues with disabled buttons is avoid using them at all. Instead of disabling the button, we allows click and show a feedback on click.

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button id="disabled-button">Disabled</button>
    <div id="message"></div>
  </div>
</body>

</html>
```

```js index.js
import "./demo.css";
import './styles.css';

const message = document.querySelector('#message');

function onClick() {
  const isValid = false;

  if (!isValid) {
    message.innerHTML = "You can't click this button";

    return;
  }
}

document.querySelector('#disabled-button').addEventListener('click', onClick);
```

```css styles.css active
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &, &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.5rem;
}

#message {
  font-size: 0.8rem;
  height: 0.8rem;
  font-family: sans-serif;
}
```
</Sandpack>

## Loading State

Buttons can be used to do some async tasks. When doing async tasks on button clicks, it's wise to show some feedback to the user that some async task is happening. The most common way of showing a feedback is to show a loader icon on the button. Let's add a loader icon to our button.

First, we need a to change structure of our button a little. We need to put our button label in a span, our loader icon in another span and add a `data-loader` and `data-content` attribute to them respectively.

```html index.html
<button>
  <span data-content>Do something</span>
  <span data-loader aria-hidden="true"> 
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z"></path></svg>
  </span>
</button>
```

As we learnt in "Button with only Icon" section, screen readers can't tell from the icon what does it mean, We will use `aria-hidden` attribute on the icon span to hide the loader icon from screen readers.

So by default this loader will be hidden.

```css styles.css
& [data-loader] {
  display: none;
}

& [data-loader] [data-icon] {
  animation: spin .5s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
```

And, when the loader goes into loading state, we will show the loader and hide the content.
Note we need something that can represent our loading state so that we can target that state and use in CSS to show/hide the loader. It can a class like `.loading` or `.is-loading` or a data attribute like `[data-loading]`. We will go with data attribute.

```css styles.css

button {
  position: relative;
  ...

  &[data-loading]  {
    & [data-content] {
      visibility: hidden;
    }

    & [data-loader] {
      display: flex;
      position: absolute;
      inset: 0;
      justify-content: center;
      align-items: center;
      border-radius: inherit;
    }
  }
}

```

<Callout title="display:none vs visibility: hidden">
You might be thinking, why not simply do `display: none` on content. Well, we can't do that because we need to keep the button's size same when it goes into loading state.

<Sandpack template="vanilla" previewOnly>
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button id="loading-button">
      <span data-content>Do something</span>
      <span data-loader aria-hidden="true" > 
        <svg data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z"></path></svg>
      </span>
    </button>
  </div>
</body>

</html>
```

```js index.js
import "./demo.css";
import './styles.css';

const onClick = (e) => {
  const currentButton = e.currentTarget;
  const isLoading = currentButton.hasAttribute("data-loading");

  if (isLoading) return;

  currentButton.setAttribute("data-loading", "");

  // Note: We are using setTimeout to simulate the async work
  setTimeout(() => {
    currentButton.removeAttribute("data-loading");
  }, 3000);
}

document.querySelector('#loading-button').addEventListener('click', onClick);
```

```css styles.css active
button {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &, &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }

  & [data-loader] {
    display: none;
  }

  & [data-loader] [data-icon] {
    animation: spin .5s linear infinite;
  }

  &[data-loading]  {
    & [data-content] {
      display: none;
    }

    & [data-loader] {
      display: flex;
      position: absolute;
      inset: 0;
      justify-content: center;
      align-items: center;
      border-radius: inherit;
    }
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.5rem;
}
```
</Sandpack>

So we will use `visibility: hidden` on content and `position: absolute` on loader to keep the button's size same.
</Callout>

So on click, we toggle our `data-loading` data-attribute.

```js index.js
const onClick = (e) => {
  const currentButton = e.currentTarget;
  const isLoading = currentButton.hasAttribute('data-loading');

  if (isLoading) return;

  elButtonSubmit.setAttribute('data-loading');

  // Note: We are using setTimeout to simulate the async work
  setTimeout() => {
    elButtonSubmit.removeAttribute('data-loading');
  }, 3000);
}
```

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button id="loading-button">
      <span data-content>Do something</span>
      <span data-loader aria-hidden="true" > 
        <svg data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z"></path></svg>
      </span>
    </button>
  </div>
</body>

</html>
```

```js index.js
import "./demo.css";
import './styles.css';

const onClick = (e) => {
  const currentButton = e.currentTarget;
  const isLoading = currentButton.hasAttribute("data-loading");

  if (isLoading) return;

  currentButton.setAttribute("data-loading", "");

  // Note: We are using setTimeout to simulate the async work
  setTimeout(() => {
    currentButton.removeAttribute("data-loading");
  }, 3000);
}

document.querySelector('#loading-button').addEventListener('click', onClick);
```

```css styles.css active
button {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &, &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }

  & [data-loader] {
    display: none;
  }

  & [data-loader] [data-icon] {
    animation: spin .5s linear infinite;
  }

  &[data-loading]  {
    & [data-content] {
      visibility: hidden;
    }

    & [data-loader] {
      display: flex;
      position: absolute;
      inset: 0;
      justify-content: center;
      align-items: center;
      border-radius: inherit;
    }
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.5rem;
}
```
</Sandpack>

There is still one major problem we didn't tackle. Our button is not accessible for loading state.
Since we used `aria-hidden` for our `[data-loader]`, our button is not annoucing to the assistive technologies that it is doing some aync task. For this, we will use a visually hidden text to annouce to assistive technologies that button is in loading state.

```html
<button>
  <span data-content aria-hidden="true">Add to Cart</span>
  <span data-loader aria-hidden="true"> 
     <svg data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z"></path></svg>
  </span>
  <span class="visually-hidden" aria-live="assertive"></span>
</button>
```

The way aria-live works is as soon as the content of live region ( div with `aria-live`) changes, the screen readers will start annoucing. So we will need to change the content with javascript.

```js index.js
const onClick = (e) => {
  const currentButton = e.currentTarget;
  const isLoading = currentButton.hasAttribute('data-loading');
  
  if (isLoading) return;

  currentButton.setAttribute('data-loading', "");
  currentButton.querySelector('[aria-live]').textContent = 'Wait, Adding to cart.';

  // Note: We are using setTimeout to simulate the async work
  setTimeout(() => {
    currentButton.removeAttribute('data-loading');
    currentButton.querySelector('[aria-live]').textContent = ''; 
  }, 3000);
}

document.querySelector('button').addEventListener('click', onClick);
```

Ok now, If you use voiceover or ndva, you will see that when our button goes in loading state, it annouces the state. But what about post loading state? We should also announce that async work is done. This is mostly handled by another live region that can render a toast or simply status message outside of button.

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button id="loading-button">
      <span data-content>Do something</span>
      <span data-loader aria-hidden="true" > 
        <svg data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z"></path></svg>
      </span>
      <span class="visually-hidden" aria-live="assertive"></span>
    </button>
  </div>
</body>

</html>
```

```js index.js
import "./demo.css";
import './styles.css';

const onClick = (e) => {
  const currentButton = e.currentTarget;
  const isLoading = currentButton.hasAttribute("data-loading");

  if (isLoading) return;

  currentButton.setAttribute('data-loading', "");
  currentButton.querySelector('[aria-live]').textContent = 'Please wait, Doing the async task...';

  // Note: We are using setTimeout to simulate the async work
  setTimeout(() => {
    currentButton.removeAttribute("data-loading");
    currentButton.querySelector('[aria-live]').textContent = ''; 
  }, 3000);
}

document.querySelector('#loading-button').addEventListener('click', onClick);
```

```css styles.css active
button {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &, &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }

  & [data-loader] {
    display: none;
  }

  & [data-loader] [data-icon] {
    animation: spin .5s linear infinite;
  }

  &[data-loading]  {
    & [data-content] {
      visibility: hidden;
    }

    & [data-loader] {
      display: flex;
      position: absolute;
      inset: 0;
      justify-content: center;
      align-items: center;
      border-radius: inherit;
    }
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.visually-hidden {
  position: absolute;
  clip: rect(0 0 0 0);
  width: 1px;
  height: 1px;
  overflow: hidden;
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.5rem;
}
```
</Sandpack>

## Telling the user it's done

In the last demo, the button tells screen readers that something is happening. But once the task is done, the loader just goes away and nobody says anything. A sighted user can probably guess it worked. A screen reader user gets nothing.

This is where a toast helps. A toast is just a small message that shows up for a few seconds. The important part is not how it looks, it's the `aria-live` attribute on it.

```html index.html
<div class="toast" role="status" aria-live="polite"></div>
```

An element with `aria-live` is a live region. When its text changes, screen readers read the new text out loud, even if the focus is somewhere else. We use `polite` here because "Changes saved" is not urgent. The screen reader will wait until the user is idle and then announce it. `role="status"` says the same thing in a different way, and some screen readers like it better, so I add both.

One thing to keep in mind: the live region has to be in the page before you put text in it. If you create the element and add the text at the same time, a lot of screen readers will just skip it. So we keep an empty toast in the HTML and only change its text.

```js index.js
const showToast = (message) => {
  toast.textContent = message;
  toast.setAttribute("data-visible", "");

  setTimeout(() => {
    toast.removeAttribute("data-visible");
    toast.textContent = "";
  }, 3000);
};
```

Click the button below. After the loader is done, you will see the toast, and a screen reader will say "Changes saved".

<Sandpack template="vanilla">
```html index.html
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button id="save-button">
      <span data-content>Save changes</span>
      <span data-loader aria-hidden="true">
        <svg data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z"></path></svg>
      </span>
      <span class="visually-hidden" aria-live="assertive"></span>
    </button>
  </div>

  <div class="toast" role="status" aria-live="polite"></div>
</body>

</html>
```

```js index.js
import "./demo.css";
import "./styles.css";
import "./toast.css";

const toast = document.querySelector(".toast");
let hideTimer;

const showToast = (message) => {
  clearTimeout(hideTimer);
  toast.textContent = message;
  toast.setAttribute("data-visible", "");

  hideTimer = setTimeout(() => {
    toast.removeAttribute("data-visible");
    toast.textContent = "";
  }, 3000);
};

const onClick = (e) => {
  const currentButton = e.currentTarget;
  if (currentButton.hasAttribute("data-loading")) return;

  currentButton.setAttribute("data-loading", "");
  currentButton.querySelector("[aria-live]").textContent = "Saving...";

  // Note: We are using setTimeout to simulate the async work
  setTimeout(() => {
    currentButton.removeAttribute("data-loading");
    currentButton.querySelector("[aria-live]").textContent = "";
    showToast("Changes saved");
  }, 2000);
};

document.querySelector("#save-button").addEventListener("click", onClick);
```

```css styles.css
button {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  block-size: 2em;
  font-weight: 600;
  font-size: 0.875rem;
  justify-content: center;
  border-radius: 6px;
  border-width: 1px;
  padding-inline: 0.6em;
  border-style: solid;
  border-color: transparent;

  & [data-icon] {
    inline-size: 1.2em;
    block-size: 1.2em;
  }

  &[data-icon-button] {
    block-size: 2em;
    inline-size: 2em;
    padding: 0;
  }

  &[data-size="small"] {
    font-size: 0.75rem;
  }

  &[data-size="large"] {
    font-size: 1.25rem;
  }
 
  &, &[data-color="accent"][data-variant="filled"] {
    color: var(--color-fg-onaccent);
    background-color: var(--color-bg-accent);

    &:hover {
      background-color: var(--color-bg-accent-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-active);
    }
  }

  &[data-color="accent"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-accent);
    border-color: var(--color-bd-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="accent"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-accent);

    &:hover {
      background-color: var(--color-bg-accent-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-accent-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="filled"] {
    color: var(--color-fg-onpositive);
    background-color: var(--color-bg-positive);

    &:hover {
      background-color: var(--color-bg-positive-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-active);
    }
  }

  &[data-color="positive"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-positive);
    border-color: var(--color-bd-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="positive"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-positive);

    &:hover {
      background-color: var(--color-bg-positive-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-positive-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="filled"] {
    color: var(--color-fg-onnegative);
    background-color: var(--color-bg-negative);

    &:hover {
      background-color: var(--color-bg-negative-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-active);
    }
  }

  &[data-color="negative"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-negative);
    border-color: var(--color-bd-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="negative"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-negative);

    &:hover {
      background-color: var(--color-bg-negative-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-negative-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="filled"] {
    color: var(--color-fg-onneutral);
    background-color: var(--color-bg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-active);
    }
  }

  &[data-color="neutral"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-neutral);
    border-color: var(--color-bd-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="neutral"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-neutral);

    &:hover {
      background-color: var(--color-bg-neutral-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-neutral-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="filled"] {
    color: var(--color-fg-onwarning);
    background-color: var(--color-bg-warning);

    &:hover {
      background-color: var(--color-bg-warning-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-active);
    }
  }

  &[data-color="warning"][data-variant="outlined"] {
    background: transparent;
    color: var(--color-fg-warning);
    border-color: var(--color-bd-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &[data-color="warning"][data-variant="ghost"] {
    background: transparent;
    color: var(--color-fg-warning);

    &:hover {
      background-color: var(--color-bg-warning-subtle-hover);
    }

    &:active {
      background-color: var(--color-bg-warning-subtle-active);
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }

  & [data-loader] {
    display: none;
  }

  & [data-loader] [data-icon] {
    animation: spin .5s linear infinite;
  }

  &[data-loading]  {
    & [data-content] {
      visibility: hidden;
    }

    & [data-loader] {
      display: flex;
      position: absolute;
      inset: 0;
      justify-content: center;
      align-items: center;
      border-radius: inherit;
    }
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.visually-hidden {
  position: absolute;
  clip: rect(0 0 0 0);
  width: 1px;
  height: 1px;
  overflow: hidden;
}

:root {
  --color-bg-accent: #0d99ff;
  --color-bg-positive: #14ae5c;
  --color-bg-negative: #f24822;
  --color-bg-neutral: #ebebeb;
  --color-bg-warning: #fc9e24;

  --color-fg-accent: #0d99ff;
  --color-fg-positive: #14ae5c;
  --color-fg-negative: #f24822;
  --color-fg-neutral: #000;
  --color-fg-warning: #fc9e24;
  --color-fg-onaccent: white;
  --color-fg-onpositive: white;
  --color-fg-onnegative: white;
  --color-fg-onneutral: #000;
  --color-fg-onwarning: #4c310e;

  --color-bd-accent: #0d99ff;
  --color-bd-positive: #14ae5c;
  --color-bd-negative: #f24822;
  --color-bd-neutral: #b9b9b9;
  --color-bd-warning: #fc9e24;

  --color-bg-accent-hover: #0b86e5;
  --color-bg-accent-active: #0a7ac8;
  --color-bg-accent-subtle-hover: #e6f4ff;
  --color-bg-accent-subtle-active: #d9edff;
  --color-bg-positive-hover: #12a04e;
  --color-bg-positive-active: #0f8f44;
  --color-bg-positive-subtle-hover: #e6f7f0;
  --color-bg-positive-subtle-active: #d9f0e9;
  --color-bg-negative-hover: #e03a1e;
  --color-bg-negative-active: #d0311a;
  --color-bg-negative-subtle-hover: #f9e8e6;
  --color-bg-negative-subtle-active: #f2dedd;
  --color-bg-neutral-hover: #d6d6d6;
  --color-bg-neutral-active: #c9c9c9;
  --color-bg-neutral-subtle-hover: #f2f2f2;
  --color-bg-neutral-subtle-active: #e8e8e8;
  --color-bg-warning-hover: #f98e1e;
  --color-bg-warning-active: #f57b1e;
  --color-bg-warning-subtle-hover: #fff5e6;
  --color-bg-warning-subtle-active: #ffebd9;
}
```

```css toast.css active
.toast {
  position: fixed;
  inset-block-end: 1rem;
  inset-inline-start: 50%;
  transform: translate(-50%, 0.5rem);
  padding: 0.5em 0.9em;
  border-radius: 6px;
  background: #1e1e1e;
  color: white;
  font: 600 0.875rem system-ui, sans-serif;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s, transform 0.15s;

  &[data-visible] {
    opacity: 1;
    transform: translate(-50%, 0);
  }

  &:empty {
    padding: 0;
  }
}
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

.wrapper {
  width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.5rem;
}
```
</Sandpack>

## That's it

A button looks like the simplest thing on the page, but there is a lot hiding in it. Here's the list I go through every time I build one:

- Use a real `<button>`. You get focus, Enter and Space for free.
- Icon-only buttons need an `aria-label`.
- Show a focus ring with `:focus-visible`, not on every click.
- Use `aria-disabled` if people still need to find the button with a keyboard.
- While loading, keep the width the same and tell screen readers what's happening.
- When the task is done, tell them that too.

If I missed something, let me know.
