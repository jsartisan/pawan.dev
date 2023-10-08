import React from "react";

import styles from "./styles.module.css";
import { TabNavLink } from "./TabNavLink";

type TabNavProps = React.ComponentPropsWithoutRef<"nav">;

function TabNav(props: TabNavProps) {
  const { children, ...rest } = props;

  return (
    <nav className={`${styles.nav} not-prose`} {...rest}>
      <div role="tablist">{children}</div>
    </nav>
  );
}

TabNav.Link = TabNavLink;

export { TabNav };
