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

  &[aria-disabled] {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

#tooltip {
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
`;

export const html = `<button aria-disabled>Disabled</button>

<div id="tooltip">Add more items to the cart</div>
`;

export const js = `
import {
  computePosition,
  flip,
  shift,
  offset,
} from 'https://cdn.jsdelivr.net/npm/@floating-ui/dom@1.5.3/+esm';

const button = document.querySelector('button[aria-disabled]');
const tooltip = document.querySelector('#tooltip');

function update() {
  computePosition(button, tooltip, {
    placement: 'top',
    middleware: [offset(6), flip(), shift({ padding: 5 })],
  }).then(({x, y}) => {
    Object.assign(tooltip.style, {
      left: \`\${x}px\`,
      top: \`\${y}px\`,
    });
  });  
}

function showTooltip() {
  tooltip.style.display = 'block';
  update();
}
 
function hideTooltip() {
  tooltip.style.display = '';
}
 
[
  ['mouseenter', showTooltip],
  ['mouseleave', hideTooltip],
  ['focus', showTooltip],
  ['blur', hideTooltip],
].forEach(([event, listener]) => {
  button.addEventListener(event, listener);
});
`;

export { default as extraStyles } from "./extra-styles";
