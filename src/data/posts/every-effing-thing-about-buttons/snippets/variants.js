export { default as extraStyles } from "./extra-styles";

export const css = `button {
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-width: 2px;
  border-style: solid;
  border-color: rgba(31, 35, 40, 0.15);

&[data-variant="filled"] {
  background-color: #622ea5;
  color: #fff;
}

&[data-variant="outlined"] {
  background-color: transparent;
  color: #622ea5;
  border-color: #622ea5;
}

&[data-variant="subtle"] {
  background-color: transparent;
  color: #622ea5;
  border-color: transparent;
}
}`;

export const html = `<button data-variant="filled">Filled</button>
<button data-variant="outlined">Outlined</button>
<button data-variant="subtle">Subtle</button>
`;
