import { ComponentProps } from "react";

export const SystemIcon = (props: ComponentProps<"svg">) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.75 -0.75 24 24" height="24" width="24" {...props}>
      <defs />
      <title>monitor-1</title>
      <path
        d="M3.5174999999999996 1.40625h15.46875s2.8125 0 2.8125 2.8125v8.4375s0 2.8125 -2.8125 2.8125h-15.46875s-2.8125 0 -2.8125 -2.8125v-8.4375s0 -2.8125 2.8125 -2.8125"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M5.625 21.09375c0 -1.5534375 2.5190625 -2.8125 5.625 -2.8125s5.625 1.2590625 5.625 2.8125Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="m11.251875 15.46875 0 2.8125"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
};
