import * as React from "react";

import styles from "./styles.module.css";

type BoxProps = {
  children?: React.ReactNode;
  paddingInline?: string;
  paddingBlock?: string;
  borderWidth?: string;
  as?: React.ElementType;
} & React.ComponentPropsWithoutRef<"div">;

export function Box(props: BoxProps) {
  const { borderWidth = "0px", as: Component = "div", paddingBlock = "0", paddingInline = "0", ...rest } = props;

  return (
    <Component
      style={
        {
          "--border-width": borderWidth,
          "--padding-block": `var(--spacing-${paddingBlock})`,
          "--padding-inline": `var(--spacing-${paddingInline})`,
        } as React.CSSProperties
      }
      className={styles.box}
      {...rest}
    />
  );
}
