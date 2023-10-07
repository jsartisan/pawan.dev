import * as React from "react";

import styles from "./styles.module.css";

export type StackProps = {
  children?: React.ReactNode;

  // Whether the spaces apply recursively (i.e. regardless of nesting level)
  recursive?: boolean;

  // The space (margin) between successive sibling elements
  space?: string;

  as?: React.ElementType;
};

export function Stack(props: StackProps) {
  const { children, as: Component = "div", space = "1rem", ...rest } = props;

  return (
    <div>
      <Component
        style={
          {
            "--space": `var(--spacing-${space})`,
          } as React.CSSProperties
        }
        className={styles.stack}
        {...rest}
      >
        {children}
      </Component>
    </div>
  );
}
