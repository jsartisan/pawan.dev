---
title: "Every Effing thing about Buttons"
date: "2022-01-15"
description: "Default styles, resets, variants, semantic colors and icons: everything that goes into building an accessible button."
---

Buttons are everywhere on internet. They are so common that we even have a `button` html markup to create them. They may seem easy but many things goes into creating an accessible button that works for all states and usecases. So in this article, I will be sharing everything you probably need to know about creating buttons.

Let's start with the default button.

### The default Button

```js index.html active
 <button>Button</button>
```

In HTML, we can use the `<button>` tag to render out a button. Note that it comes with default hover, active and disabled styles. Depending on the browser you are on, you will see these default styles differently.

<Sandpack template="vanilla" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <button>Button</button>
  <button disabled>Disabled</button>
</body>

</html>
```



```css styles.css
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

There are few different types of buttons. 

```html index.html
<button>Regular Button</button>

<!-- form buttons -->
<button type="button">Button</button>
<button type="submit">Submit button</button>
<button type="file">File Button</button>
<button type="reset">Reset Button</button>
```

Note that when a `<button>` element is placed within a `<form>`, it automatically becomes a submit button.

### Styling
We can easily reset the default styles with a bit of CSS:

```css styles.css
button {
  border-radius: 6px;
  font-weight: 600;
  border-width: 1px;
  padding: 8px 16px;
  border-style: solid;
  border-color: transparent;
}
```

<Sandpack template="vanilla" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <button>Button</button>
</body>

</html>
```

```css styles.css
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

button {
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-style: solid;
  border-color: transparent;
}
```
</Sandpack>


<Callout variant="info" title="Do you know?">
When you change the background or border styles of a button, the default hover and active styles will no longer apply.
Note: This behavior may vary across different browsers.
</Callout>

#### Can we use a `div` to create a button?

Have you ever wondered if we can use a regular div as a button? If you think about it, a button is essentially an element that can be clicked. And you can achieve that with a regular div using the `onclick` handler, right? So, is it possible to use a `div` to create buttons? 

**Yes, you can** use a `div` as a button. However, there are several functionalities that buttons provide by default, which may require additional work when using a `div`:
1. **Buttons are focusable**, while divs are not. To make divs focusable, you need to add the `tabindex` attribute.
2. **Buttons can be triggered by pressing Enter or Space from the keyboard**. For divs, you would need to add a `keydown` event listener and check for the space or enter key.
3. **Buttons announce their role as a button to assistive technology**. For divs, you would need to add the `role="button"` attribute.

Check out the [article](https://benmyers.dev/blog/clickable-divs/) by Ben Myers for more detail around this topic.
In my opinion, it's okay to built buttons with `div` as long as your button is accessible. The choice is yours.

## Variants

Different visual styles of buttons actually show different levels of importance, helping users easily spot the most significant actions on a webpage. These different visual styles are defined by variants.
The most common pattern of naming button's variants is using names like `primary`, `secondary` and `tertiary`. There is another approach. Using names like "filled", "outlined" and "ghost" which in my opinion is more clear than the first appraoch as we can exactly tell how our button will look like which is not the case when we use words "primary" / "secondary" / "teriarty".

One important thing to note is each variant contains different weight/prominence:
- **Filled** - Filled buttons are used for the most important action on the page. For e.g: Add to cart button on product page.
- **Outlined** - Outlined buttons are alternative to primary actions. They have less prominence.  For e.g: Cancel button on a form.
- **ghost** - Ghost buttons are used for actions that are not important. For e.g: A link to terms and conditions.

Let's see how we can build these variants.

```html index.html
<button data-variant="filled">Filled</button>
<button data-variant="outlined">Outlined</button>
<button data-variant="ghost">Ghost</button>
```

So let's add our button's variant styles.

```css styles.css
&, &[data-variant="filled"] {
  background-color: var(--color-bg-accent);
  color: var(--color-bg-onaccent);
}

&[data-variant="outlined"] {
  background-color: transparent;
  color: var(--color-fg);
  border-color: var(--color-bd-accent);
}

&[data-variant="ghost"] {
  background-color: transparent;
  color: var(--color-fg-accent);
  border-color: transparent;
}
```

<Sandpack template="vanilla" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button data-variant="filled">Filled</button>
    <button data-variant="outlined">Outlined</button>
    <button data-variant="ghost">Ghost</button>
  </div>
</body>

</html>
```

```css styles.css
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}


body {
  height: 100%;
  width: 100%;
}

.wrapper {
  display: grid;
  align-items: center;
  justify-content: center;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  height: 100%;
  width: 70%;
  margin: auto;
}

button {
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-style: solid;
  border-color: transparent;

  &, &[data-variant="filled"] {
    background-color: #2b2b2b;
    color: #fff;
  }

  &[data-variant="outlined"] {
    background-color: transparent;
    color: #2b2b2b;
    border-color: #e1e1e1;
  }

  &[data-variant="ghost"] {
    background-color: transparent;
    color: #2b2b2b;
    border-color: transparent;
  }
}
```
</Sandpack>

<Callout title="Classes vs data attributes" variant="info">
You might be thinking why we went with `data-variant="filled"` instead of classes like `button--primary` or `btn primary`. The reason for it is [CSS classes are considered harmful](https://www.keithcirkel.co.uk/css-classes-considered-harmful/). Scaling with classes becomes messy quite easily.
</Callout>

## Semantic Colors
Buttons serve various purposes, and some of them may involve potentially destructive actions, such as deleting a record. So it's wise to use semantic color variants like `positive`, `negative` and `warning` for such actions to tell users about the intent of the button.

```html index.html
<button data-variant="positive">Positive</button>
<button data-variant="negative">Negative</button>
<button data-variant="warning">Warning</button>
```

<Sandpack template="vanilla" previewOnly>
```js index.html
<button data-variant="positive">Positive</button>
<button data-variant="negative">Negative</button>
<button data-variant="warning">Warning</button>
```

```css styles.css
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}


#root {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

button {
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-style: solid;
  border-color: transparent;

  &, &[data-variant="primary"] {
    background-color: #622ea5;
    color: #fff;
  }

  &[data-variant="secondary"] {
    background-color: transparent;
    color: #622ea5;
    border-color: #e1e1e1;
  }

  &[data-variant="tertiary"] {
    background-color: transparent;
    color: #622ea5;
    border-color: transparent;
  }

  &[data-variant="positive"] {
    background-color: #36b012;
    color: #e6f6f1;
  }
  
  &[data-variant="negative"] {
    background-color: #c32323;
    color: #fef2f2;
  }
  
  &[data-variant="warning"] {
    background-color: #e7b72b;
    color: #664d03;
  }
}
```
</Sandpack>

### Cursor

You might have noticed that we are using `cursor:pointer` ( the hand-cusor ). The reason is hand cursor is meant for links. A well designed button does not need a hand cursor to tell user that it can be clicked. So it's not needed on buttons. But the choice is yours. You can use hand cursor if you want.

## Buttons and Icons

### Buttons with Icon

Buttons with icon are very common on internet. Let's be honest, Buttons without icons looks boring. So let's add the support for icon to our button. For the icon, We can use `svg` or `img` tag to render the icon. SVGs are better because they are scalable and we can change the color of svg using `fill` property.

```html index.html
<button>
  <svg data-icon aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M12 2C12.5523 2 13 2.44772 13 3V6C13 6.55228 12.5523 7 12 7C11.4477 7 11 6.55228 11 6V3C11 2.44772 11.4477 2 12 2ZM12 17C12.5523 17 13 17.4477 13 18V21C13 21.5523 12.5523 22 12 22C11.4477 22 11 21.5523 11 21V18C11 17.4477 11.4477 17 12 17ZM22 12C22 12.5523 21.5523 13 21 13H18C17.4477 13 17 12.5523 17 12C17 11.4477 17.4477 11 18 11H21C21.5523 11 22 11.4477 22 12ZM7 12C7 12.5523 6.55228 13 6 13H3C2.44772 13 2 12.5523 2 12C2 11.4477 2.44772 11 3 11H6C6.55228 11 7 11.4477 7 12ZM19.0711 19.0711C18.6805 19.4616 18.0474 19.4616 17.6569 19.0711L15.5355 16.9497C15.145 16.5592 15.145 15.9261 15.5355 15.5355C15.9261 15.145 16.5592 15.145 16.9497 15.5355L19.0711 17.6569C19.4616 18.0474 19.4616 18.6805 19.0711
  19.0711ZM8.46447 8.46447C8.07394 8.85499 7.44078 8.85499 7.05025 8.46447L4.92893 6.34315C4.53841 5.95262 4.53841 5.31946 4.92893 4.92893C5.31946 4.53841 5.95262 4.53841 6.34315 4.92893L8.46447 7.05025C8.85499 7.44078 8.85499 8.07394 8.46447 8.46447ZM4.92893 19.0711C4.53841 18.6805 4.53841 18.0474 4.92893 17.6569L7.05025 15.5355C7.44078 15.145 8.07394 15.145 8.46447 15.5355C8.85499 15.9261 8.85499 16.5592 8.46447 16.9497L6.34315 19.0711C5.95262 19.4616 5.31946 19.4616 4.92893 19.0711ZM15.5355 8.46447C15.145 8.07394 15.145 7.44078 15.5355 7.05025L17.6569 4.92893C18.0474 4.53841 18.6805 4.53841 19.0711 4.92893C19.4616 5.31946 19.4616 5.95262 19.0711 6.34315L16.9497 8.46447C16.5592 8.85499 15.9261 8.85499 15.5355 8.46447Z"></path></svg>
  Button with Icon
</button>
```

We will need to add some sizing to our icon and make sure the color of icon is same as text color.
For sizing, we will use `em` unit. This is the perfect usecase of `em` where we want size of our element ( i.e icon in our case ) directly proportional to the size of the text of button.
For color, `currentColor` would do the job of making sure our text and icon color is same.

```css styles.css
& [data-icon] {
  width: 1.5em;
  height: 1.5em;

  & path {
    fill: currentColor;
  }
}
```

<Sandpack template="vanilla" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button>
      <svg data-icon aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M12 2C12.5523 2 13 2.44772 13 3V6C13 6.55228 12.5523 7 12 7C11.4477 7 11 6.55228 11 6V3C11 2.44772 11.4477 2 12 2ZM12 17C12.5523 17 13 17.4477 13 18V21C13 21.5523 12.5523 22 12 22C11.4477 22 11 21.5523 11 21V18C11 17.4477 11.4477 17 12 17ZM22 12C22 12.5523 21.5523 13 21 13H18C17.4477 13 17 12.5523 17 12C17 11.4477 17.4477 11 18 11H21C21.5523 11 22 11.4477 22 12ZM7 12C7 12.5523 6.55228 13 6 13H3C2.44772 13 2 12.5523 2 12C2 11.4477 2.44772 11 3 11H6C6.55228 11 7 11.4477 7 12ZM19.0711 19.0711C18.6805 19.4616 18.0474 19.4616 17.6569 19.0711L15.5355 16.9497C15.145 16.5592 15.145 15.9261 15.5355 15.5355C15.9261 15.145 16.5592 15.145 16.9497 15.5355L19.0711 17.6569C19.4616 18.0474 19.4616 18.6805 19.0711
      19.0711ZM8.46447 8.46447C8.07394 8.85499 7.44078 8.85499 7.05025 8.46447L4.92893 6.34315C4.53841 5.95262 4.53841 5.31946 4.92893 4.92893C5.31946 4.53841 5.95262 4.53841 6.34315 4.92893L8.46447 7.05025C8.85499 7.44078 8.85499 8.07394 8.46447 8.46447ZM4.92893 19.0711C4.53841 18.6805 4.53841 18.0474 4.92893 17.6569L7.05025 15.5355C7.44078 15.145 8.07394 15.145 8.46447 15.5355C8.85499 15.9261 8.85499 16.5592 8.46447 16.9497L6.34315 19.0711C5.95262 19.4616 5.31946 19.4616 4.92893 19.0711ZM15.5355 8.46447C15.145 8.07394 15.145 7.44078 15.5355 7.05025L17.6569 4.92893C18.0474 4.53841 18.6805 4.53841 19.0711 4.92893C19.4616 5.31946 19.4616 5.95262 19.0711 6.34315L16.9497 8.46447C16.5592 8.85499 15.9261 8.85499 15.5355 8.46447Z"></path></svg>
      Button with Icon
    </button>
  </div>
</body>

</html>
```

```css styles.css
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}


body {
  height: 100%;
  width: 100%;
}

.wrapper {
  display: grid;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  height: 100%;
  width: 70%;
  margin: auto;
}

button {
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-style: solid;
  border-color: transparent;

  &, &[data-variant="filled"] {
    background-color: #2b2b2b;
    color: #fff;
  }

  &[data-variant="outlined"] {
    background-color: transparent;
    color: #2b2b2b;
    border-color: #e1e1e1;
  }

  &[data-variant="ghost"] {
    background-color: transparent;
    color: #2b2b2b;
    border-color: transparent;
  }

  & [data-icon] {
    width: 1.5em;
    height: 1.5em;

    & path {
    fill: currentColor;
    }
  }
}
```
</Sandpack>

But wait, that still does not look alright. The layout is messed up. Let's add the flexbox layout to it.

<Sandpack template="vanilla" previewOnly>
```js index.html active
<!DOCTYPE html>
<html>

<body>
  <div class="wrapper">
    <button>
      <svg data-icon aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M12 2C12.5523 2 13 2.44772 13 3V6C13 6.55228 12.5523 7 12 7C11.4477 7 11 6.55228 11 6V3C11 2.44772 11.4477 2 12 2ZM12 17C12.5523 17 13 17.4477 13 18V21C13 21.5523 12.5523 22 12 22C11.4477 22 11 21.5523 11 21V18C11 17.4477 11.4477 17 12 17ZM22 12C22 12.5523 21.5523 13 21 13H18C17.4477 13 17 12.5523 17 12C17 11.4477 17.4477 11 18 11H21C21.5523 11 22 11.4477 22 12ZM7 12C7 12.5523 6.55228 13 6 13H3C2.44772 13 2 12.5523 2 12C2 11.4477 2.44772 11 3 11H6C6.55228 11 7 11.4477 7 12ZM19.0711 19.0711C18.6805 19.4616 18.0474 19.4616 17.6569 19.0711L15.5355 16.9497C15.145 16.5592 15.145 15.9261 15.5355 15.5355C15.9261 15.145 16.5592 15.145 16.9497 15.5355L19.0711 17.6569C19.4616 18.0474 19.4616 18.6805 19.0711
      19.0711ZM8.46447 8.46447C8.07394 8.85499 7.44078 8.85499 7.05025 8.46447L4.92893 6.34315C4.53841 5.95262 4.53841 5.31946 4.92893 4.92893C5.31946 4.53841 5.95262 4.53841 6.34315 4.92893L8.46447 7.05025C8.85499 7.44078 8.85499 8.07394 8.46447 8.46447ZM4.92893 19.0711C4.53841 18.6805 4.53841 18.0474 4.92893 17.6569L7.05025 15.5355C7.44078 15.145 8.07394 15.145 8.46447 15.5355C8.85499 15.9261 8.85499 16.5592 8.46447 16.9497L6.34315 19.0711C5.95262 19.4616 5.31946 19.4616 4.92893 19.0711ZM15.5355 8.46447C15.145 8.07394 15.145 7.44078 15.5355 7.05025L17.6569 4.92893C18.0474 4.53841 18.6805 4.53841 19.0711 4.92893C19.4616 5.31946 19.4616 5.95262 19.0711 6.34315L16.9497 8.46447C16.5592 8.85499 15.9261 8.85499 15.5355 8.46447Z"></path></svg>
      Button with Icon
    </button>
  </div>
</body>

</html>
```

```css styles.css
html, body {
 height: 100%;
 width: 100%;
 margin: 0;
}


body {
  height: 100%;
  width: 100%;
}

.wrapper {
  display: grid;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  height: 100%;
  width: 70%;
  margin: auto;
}

button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-style: solid;
  border-color: transparent;

  &, &[data-variant="filled"] {
    background-color: #2b2b2b;
    color: #fff;
  }

  &[data-variant="outlined"] {
    background-color: transparent;
    color: #2b2b2b;
    border-color: #e1e1e1;
  }

  &[data-variant="ghost"] {
    background-color: transparent;
    color: #2b2b2b;
    border-color: transparent;
  }

  & [data-icon] {
    width: 1.5em;
    height: 1.5em;

    & path {
    fill: currentColor;
    }
  }
}
```
</Sandpack>

