import React from "react";

import styles from "./styles.module.css";

type HeadingProps = {
  level?: "1" | "2" | "3" | "4" | "5" | "6";
  children?: React.ReactNode;
} & React.ComponentPropsWithoutRef<"h1">;

function Heading(props: HeadingProps) {
  const { level = 1, children, ...rest } = props;

  const HeadingTag = `h${level}` as const;

  return (
    <HeadingTag className={styles.heading} {...rest}>
      {children}
    </HeadingTag>
  );
}

export { Heading };
