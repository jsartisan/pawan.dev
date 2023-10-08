import React from "react";

type TabNavLinkProps = {
  children: React.ReactNode;
  selected?: boolean;
} & React.ComponentPropsWithoutRef<"button">;

function TabNavLink(props: TabNavLinkProps) {
  const { children, selected, ...rest } = props;

  return (
    <button data-link="" className="not-prose" data-selected={selected} {...rest}>
      {children}
    </button>
  );
}

export { TabNavLink };
