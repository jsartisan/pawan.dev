import React from "react";

import styles from "./styles.module.css";

type PropsProps = React.ComponentPropsWithoutRef<"div">;

function Prose(props: PropsProps) {
  const { children, ...rest } = props;

  return (
    <div className={styles.prose} {...rest}>
      {children}
    </div>
  );
}

export { Prose };
