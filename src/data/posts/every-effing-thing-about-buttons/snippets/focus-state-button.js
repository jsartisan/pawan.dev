export const css = `button {
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-width: 2px;
  border-style: solid;
  border-color: transparent;
  
  &, &[data-variant="primary"] {
    background-color: #1d83f7;
    color: #fff;

    &:hover {
      background-color: #318cf5;
    }

    &:active {
      background-color: #176fd4;
    }
  }
  
  &[data-variant="secondary"] {
    background-color: transparent;
    color: #1d83f7;
    border-color: #e1e1e1;

    &:hover {
      border-color: #68a6ec;
      background-color: #e8f2fd;
    }

    &:active {
      background-color: #cbe4ff;
    }
  }
  
  &[data-variant="tertiary"] {
    background-color: transparent;
    color: #1d83f7;
    border-color: transparent;

    &:hover {
      background-color: #e8f2fd;
    }

    &:active {
      background-color: #cbe4ff;
    }
  }

  &[data-variant="success"] {
    background-color: #36b012;
    color: #e6f6f1;

    &:hover {
      background-color: #43c01d;
    }

    &:active {
      background-color: #359b16;
    }
  }
  
  &[data-variant="danger"] {
    background-color: #c32323;
    color: #fef2f2;

    &:hover {
      background-color: #c83939;
    }

    &:active {
      background-color: #9a1c1c;
    }
  }
  
  &[data-variant="warning"] {
    background-color: #e7b72b;
    color: #664d03;

    &:hover {
      background-color: #eac03f;
    }

    &:active {
      background-color: #c39b25;
    }
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid #1d83f7;
    outline-offset: 2px;
  }
}`;

export const html = `<button data-variant="primary">Primary</button>
<button data-variant="secondary">Secondary</button>
<button data-variant="tertiary">Tertiary</button>
<button data-variant="danger">Danger</button>
<button data-variant="success">Success</button>
<button data-variant="warning">Warning</button>`;

export { default as extraStyles } from "./extra-styles";
