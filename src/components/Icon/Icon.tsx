import React from "react";
import { Volume2 } from "react-feather";

export type IconProps = {
  name: "volume" | "pencil" | "none";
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

  const icon = {
    volume: <Volume2 />,
    pencil: <Volume2 />,
  };

  const ariaHidden = !ariaHiddenProp ? undefined : ariaHiddenProp;

  if (name == "none") return null;

  return React.cloneElement(icon[name], {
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
