import React from "react";

import styles from "./styles.module.css";

export interface TextProps {
  children: React.ReactNode;
  color?: "accent" | "positive" | "danger" | "warning" | "assistive" | "neutral";
  as?: React.ElementType;
}

function Text(props: TextProps) {
  const { color = "assistive", as: Component = "div", children } = props;

  return (
    <Component data-color={color} className={styles.text}>
      {children}
    </Component>
  );
}

export { Text };
