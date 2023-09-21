export const html = `<button>
<span data-content aria-hidden="false">Add to Cart</span>
<span data-loader aria-hidden="true"> 
  <svg data-icon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C12.5523 2 13 2.44772 13 3V6C13 6.55228 12.5523 7 12 7C11.4477 7 11 6.55228 11 6V3C11 2.44772 11.4477 2 12 2ZM12 17C12.5523 17 13 17.4477 13 18V21C13 21.5523 12.5523 22 12 22C11.4477 22 11 21.5523 11 21V18C11 17.4477 11.4477 17 12 17ZM22 12C22 12.5523 21.5523 13 21 13H18C17.4477 13 17 12.5523 17 12C17 11.4477 17.4477 11 18 11H21C21.5523 11 22 11.4477 22 12ZM7 12C7 12.5523 6.55228 13 6 13H3C2.44772 13 2 12.5523 2 12C2 11.4477 2.44772 11 3 11H6C6.55228 11 7 11.4477 7 12ZM19.0711 19.0711C18.6805 19.4616 18.0474 19.4616 17.6569 19.0711L15.5355 16.9497C15.145 16.5592 15.145 15.9261 15.5355 15.5355C15.9261 15.145 16.5592 15.145 16.9497 15.5355L19.0711 17.6569C19.4616 18.0474 19.4616 18.6805 19.0711 19.0711ZM8.46447 8.46447C8.07394 8.85499 7.44078 8.85499 7.05025 8.46447L4.92893 6.34315C4.53841 5.95262 4.53841 5.31946 4.92893 4.92893C5.31946 4.53841 5.95262 4.53841 6.34315 4.92893L8.46447 7.05025C8.85499 7.44078 8.85499 8.07394 8.46447 8.46447ZM4.92893 19.0711C4.53841 18.6805 4.53841 18.0474 4.92893 17.6569L7.05025 15.5355C7.44078 15.145 8.07394 15.145 8.46447 15.5355C8.85499 15.9261 8.85499 16.5592 8.46447 16.9497L6.34315 19.0711C5.95262 19.4616 5.31946 19.4616 4.92893 19.0711ZM15.5355 8.46447C15.145 8.07394 15.145 7.44078 15.5355 7.05025L17.6569 4.92893C18.0474 4.53841 18.6805 4.53841 19.0711 4.92893C19.4616 5.31946 19.4616 5.95262 19.0711 6.34315L16.9497 8.46447C16.5592 8.85499 15.9261 8.85499 15.5355 8.46447Z"></path></svg>
</span>
<span class="visually-hidden" aria-hidden="true">Loading...</span>
</button>`;

export const css = `
button {
  border-radius: 6px;
  font-weight: 500;
  border-width: 1px;
  padding: 8px 16px;
  border-width: 2px;
  border-style: solid;
  border-color: transparent;
  position: relative;
  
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

  & [data-loader] [data-icon] {
    animation: spin 3s linear infinite;
    color: currentColor;
    width: 1.5em;
    height: 1.5em;
  }

  &[aria-busy="true"] [data-content] {
    visibility: hidden;
  }

  & [data-loader] {
    display: none;
  }

  &[aria-busy="true"] [data-loader] {
    display: flex;
    position: absolute;
    inset: 0;
    justify-content: center;
    align-items: center;
    border-radius: inherit;
  }
}

.visually-hidden {
  position: absolute;
  overflow: hidden;
  clip: rect(0 0 0 0);
  height: 1px; width: 1px;
  margin: -1px; padding: 0; border: 0;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

& path {
  fill: currentColor;
}
`;

export const js = `
const onClick = (e) => {
  const elButtonSubmit = e.currentTarget;
  const isDisabled = elButtonSubmit.getAttribute('aria-disabled') === 'true';
  const isLoading = elButtonSubmit.getAttribute('aria-busy') === 'true';

  if (isDisabled || isLoading) return;

  elButtonSubmit.setAttribute('aria-busy', 'true');
  elButtonSubmit.querySelector('[data-content]').setAttribute('aria-hidden', 'true');
  elButtonSubmit.querySelector('[data-loader]').setAttribute('aria-hidden', 'false');

  // Do some async work here...

  setTimeout(() => {
    elButtonSubmit.setAttribute('aria-busy', 'false');
    elButtonSubmit.querySelector('[data-content]').setAttribute('aria-hidden', 'false');
    elButtonSubmit.querySelector('[data-loader]').setAttribute('aria-hidden', 'true');
  }, 3000);
}

document.querySelector('button').addEventListener('click', onClick)
`;

export { default as extraStyles } from "./extra-styles";
