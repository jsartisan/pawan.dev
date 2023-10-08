import React from "react";

import { Button } from "../Button";
import type { ButtonProps } from "../Button";
import { IconProps } from "../Icon/Icon";

type IconButtonProps = {
  size?: "small" | "medium" | "large";
  icon: IconProps["name"];
} & ButtonProps;

function IconButton(props: IconButtonProps) {
  const { size = "medium", ...rest } = props;

  return <Button data-icon-button="" data-size={size} {...rest} />;
}

export { IconButton };
