import React from "react";

import styles from "./styles.module.css";

export interface TextProps {
  children: React.ReactNode;
  variant?: "accent" | "success" | "error" | "warning" | "info" | "assistive" | "neutral";
  as?: React.ElementType;
}

function Text(props: TextProps) {
  const { variant = "accent", as: Component = "div", children } = props;

  return (
    <Component data-variant={variant} className={styles.text}>
      {children}
    </Component>
  );
}

export { Text };
