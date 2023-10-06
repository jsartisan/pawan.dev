import React from "react";
import NLink from "next/link";

import styles from "./styles.module.css";

type LinkProps = {
  href: string;
  children: React.ReactNode;
};

function Link(props: LinkProps) {
  const { href, children } = props;

  return (
    <NLink className={styles.link} href={href}>
      {children}
    </NLink>
  );
}

export { Link };
