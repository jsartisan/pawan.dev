import { ComponentProps } from "react";

export const XIcon = (props: ComponentProps<"svg">) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="-0.75 -0.75 20 20" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.602895833333333 17.86252083333333 0.578125 0.578125l4.3190100000000005 0L17.921875 17.86252083333333h-4.318979166666667Z"
        strokeWidth="1.5"
      />
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m17.308908333333335 0.578125 -6.865658333333334 7.3625375"
        strokeWidth="1.5"
      />
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m1.1909914583333334 17.86252083333333 6.860516875000001 -7.356987500000001"
        strokeWidth="1.5"
      />
    </svg>
  );
};
