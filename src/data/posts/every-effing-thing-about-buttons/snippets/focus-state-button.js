export const css = `button {
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-width: 2px;
  border-style: solid;
  border-color: rgba(31, 35, 40, 0.15);

  &:active {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline-offset: 4px; 
  }

  &[data-variant="filled"] {
    background-color: #622ea5;
    color: #fff;

    &:hover {
      background-color: #6C35B8;
    }

    &:active {
      background-color: #4F2788;
    }
  }

  &[data-variant="outlined"] {
    background-color: transparent;
    color: #622ea5;
    border-color: #6C35B8;

    &:hover {
      background-color: #F4EBFF;
    }

    &:active {
      background-color: #E0CFF6;
    }
  }

  &[data-variant="subtle"] {
    background-color: transparent;
    color: #622ea5;
    border-color: transparent;

    &:hover {
      background-color: #F4EBFF;
    }

    &:active {
      background-color: #E0CFF6;
    }
  }
}`;

export const html = `<button data-variant="filled">Filled</button>
<button data-variant="outlined">Outlined</button>
<button data-variant="subtle">Subtle</button>
`;

export { default as extraStyles } from "./extra-styles";
