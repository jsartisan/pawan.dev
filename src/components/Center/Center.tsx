import * as React from "react";

import styles from "./styles.module.css";

type CenterProps = {
  children?: React.ReactNode;

  // The maximum width of the centered element
  max?: string;

  // Center align the text too
  andText?: boolean;

  // Whether to center and child elements narrower than the max value
  intrinsic?: boolean;

  // The width of the gutters
  gutters?: string;
};

export function Center(props: CenterProps) {
  const { children, max, gutters = "1", ...rest } = props;

  return (
    <div
      className={styles.center}
      {...rest}
      style={
        {
          "--max": max ?? "75ch",
          "--gutters": `var(--spacing-${gutters})`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
