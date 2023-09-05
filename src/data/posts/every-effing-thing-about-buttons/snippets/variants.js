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
}`;

export const html = `<button data-variant="primary">Filled</button>
<button data-variant="secondary">Outlined</button>
<button data-variant="tertiary">Subtle</button>
`;
