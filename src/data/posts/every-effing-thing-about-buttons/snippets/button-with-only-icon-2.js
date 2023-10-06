export const css = `button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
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

  & [data-icon] {
    width: 1.5em;
    height: 1.5em;
  
    & path {
      fill: currentColor;
    }
  }

  &[data-icon-button] {
    min-width: initial;
    height: 2rem;
    width: 2rem;
    padding: 0; 
  }
}`;

export const html = `<button aria-label="Send Message" data-icon-button>
  <svg data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10 3H14C18.4183 3 22 6.58172 22 11C22 15.4183 18.4183 19 14 19V22.5C9 20.5 2 17.5 2 11C2 6.58172 5.58172 3 10 3ZM12 17H14C17.3137 17 20 14.3137 20 11C20 7.68629 17.3137 5 14 5H10C6.68629 5 4 7.68629 4 11C4 14.61 6.46208 16.9656 12 19.4798V17Z"></path></svg>
</button>`;

export { default as extraStyles } from "./extra-styles";
