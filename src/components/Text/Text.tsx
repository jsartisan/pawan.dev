import React from "react";

import styles from "./styles.module.css";

export type TextProps = {
  color?: "default" | "accent" | "positive" | "danger" | "warning" | "assistive" | "neutral";
  as?: React.ElementType;
} & React.ComponentPropsWithoutRef<"p">;

function Text(props: TextProps) {
  const { color = "default", as: Component = "p", children } = props;

  return (
    <Component data-color={color} className={styles.text}>
      {children}
    </Component>
  );
}

export { Text };
