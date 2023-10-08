import * as React from "react";

import styles from "./styles.module.css";

type ClusterProps = {
  children?: React.ReactNode;

  // A CSS justify-content value
  justify?: React.CSSProperties["justifyContent"];

  // A CSS align-items value
  align?: React.CSSProperties["alignItems"];

  // A CSS gap value. The minimum space between the clustered child elements.
  space?: string;
} & React.ComponentPropsWithoutRef<"div">;

export function Cluster(props: ClusterProps) {
  const { children, space, align, justify, ...rest } = props;

  return (
    <div
      style={
        {
          "--space": `var(--spacing-${space})`,
          "--justify": justify ?? "flex-start",
          "--align": align ?? "flex-start",
        } as React.CSSProperties
      }
      className={styles.cluster}
      {...rest}
    >
      {children}
    </div>
  );
}
