export const css = `$colors: brand, success, warning, danger;

:root {
  --color-bg-brand: #1d83f7;
  --color-bg-brand-hover: #348ef5;
  --color-bg-brand-active: #1768c5;
  --color-bg-brand-subtle-hover: #eff6fd;
  --color-bg-brand-subtle-active: #dfebf9;
  --color-bg-success: #2dd36f;
  --color-bg-success-hover: #3de381;
  --color-bg-success-active: #1dbf5f;
  --color-bg-sucess-subtle-hover: #eafaf2;
  --color-bg-sucess-subtle-active: #d9f5e5;
  --color-bg-warning: #ffc409;
  --color-bg-warning-hover: #ffca22;
  --color-bg-warning-active: #e0a800;
  --color-bg-warning-subtle-hover: #fff8e6;
  --color-bg-warning-subtle-active: #ffedcc;
  --color-bg-danger: #eb445a;
  --color-bg-danger-hover: #f05b72;
  --color-bg-danger-active: #cf2a42;
  --color-bg-danger-subtle-hover: #ffebee;
  --color-bg-danger-subtle-active: #ffcdd2;

  --color-text-brand: #1d83f7;
  --color-text-success: #2dd36f;
  --color-text-warning: #ffc409;
  --color-text-danger: #eb445a;

  --color-text-onbrand: #fff;
  --color-text-onsuccess: #fff;
  --color-text-onwarning: #524003;
  --color-text-ondanger: #fff;

  --color-border-brand: #1d83f7;
  --color-border-success: #2dd36f;
  --color-border-warning: #ffc409;
  --color-border-danger: #eb445a;

  --color-focus-ring: #1d83f7;
}

button {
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

  /**
  * ----------------------------------------------------------------------------
  * VARIANTS and COLORS
  *-----------------------------------------------------------------------------
  */
  @each $color in $colors {
    &[data-variant='filled'][data-color='#{$color}'] {
      color: var(--color-text-on#{$color});
      background-color: var(--color-bg-#{$color});

      &:hover {
        background-color: var(--color-bg-#{$color}-hover);
      }

      &:active {
        background-color: var(--color-bg-#{$color}-active);
      }
    }

    &[data-variant='outlined'][data-color='#{$color}'] {
      color: var(--color-text-#{$color});
      background-color: transparent;
      border-color: var(--color-border-#{$color});
      border-style: solid;

      &:hover {
        background-color: var(--color-bg-#{$color}-subtle-hover);
      }

      &:active {
        background-color: var(--color-bg-#{$color}-subtle-active);
      }
    }

    &[data-variant='subtle'][data-color='#{$color}'] {
      color: var(--color-text-#{$color});
      background-color: transparent;
      border-color: transparent;

      &:hover {
        background-color: var(--color-bg-#{$color}-subtle-hover);
      }

      &:active {
        background-color: var(--color-bg-#{$color}-subtle-active);
      }
    }
  } 
}`;

export const html = `<button data-variant="filled" data-color="brand">Filled</button>
<button data-variant="outlined" data-color="brand">Outlined</button>
<button data-variant="subtle" data-color="brand">Subtle</button>
<button data-variant="filled" data-color="success">Filled</button>
<button data-variant="outlined" data-color="success">Outlined</button>
<button data-variant="subtle" data-color="success">Subtle</button>
<button data-variant="filled" data-color="danger">Filled</button>
<button data-variant="outlined" data-color="danger">Outlined</button>
<button data-variant="subtle" data-color="danger">Subtle</button>
<button data-variant="filled" data-color="warning">Filled</button>
<button data-variant="outlined" data-color="warning">Outlined</button>
<button data-variant="subtle" data-color="warning">Subtle</button>
`;

export { default as extraStyles } from "./extra-styles";
