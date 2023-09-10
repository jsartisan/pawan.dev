export { default as extraStyles } from "./extra-styles";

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
  }
  
  &[data-variant="secondary"] {
    background-color: transparent;
    color: #1d83f7;
    border-color: #e1e1e1;
  }
  
  &[data-variant="tertiary"] {
    background-color: transparent;
    color: #1d83f7;
    border-color: transparent;
  }

  &[data-variant="success"] {
    background-color: #36b012;
    color: #e6f6f1;
  }
  
  &[data-variant="danger"] {
    background-color: #c32323;
    color: #fef2f2;
  }
  
  &[data-variant="warning"] {
    background-color: #e7b72b;
    color: #664d03;
  }
}`;

export const html = `<button data-variant="primary">Filled</button>
<button data-variant="secondary">Outlined</button>
<button data-variant="tertiary">Subtle</button>
<button data-variant="danger">Danger</button>
<button data-variant="success">Success</button>
<button data-variant="warning">Warning</button>
`;
