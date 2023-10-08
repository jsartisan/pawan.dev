import React from "react";
import { Volume2, Edit } from "react-feather";

const ICON = {
  volume: <Volume2 />,
  edit: <Edit />,
  none: null,
};

export type IconProps = {
  name: keyof typeof ICON;
  "aria-label"?: string;
  role?: string;
  className?: string;
  "aria-hidden"?: boolean | "false" | "true";
};

function Icon(props: IconProps) {
  const {
    "aria-hidden": ariaHiddenProp,
    "aria-label": ariaLabel,
    className,
    role = "img",
    name,
    ...otherProps
  } = props;

  const ariaHidden = !ariaHiddenProp ? undefined : ariaHiddenProp;

  if (name == "none") return null;

  return React.cloneElement(ICON[name], {
    ...otherProps,
    focusable: "false",
    "aria-label": ariaLabel,
    "aria-hidden": ariaLabel ? ariaHidden || undefined : true,
    role,
    "data-icon": "",
    className,
  });
}

export { Icon };
