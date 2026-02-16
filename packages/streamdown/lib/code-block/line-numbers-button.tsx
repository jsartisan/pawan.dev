import { Icon } from "ui/Icon";
import { cn } from "ui/lib/utils";
import { useContext } from "react";
import { ListOrderedIcon } from "lucide-react";
import { Button, type ButtonProps } from "ui/Button";

import { StreamdownContext } from "../../index";
import { useCodeBlockContext } from "./context";

export type CodeBlockLineNumbersButtonProps = Omit<ButtonProps, "onPress">;

export const CodeBlockLineNumbersButton = ({ children, className, ...props }: CodeBlockLineNumbersButtonProps) => {
  const { setShowLineNumbers, showLineNumbers } = useCodeBlockContext();
  const { isAnimating } = useContext(StreamdownContext);

  const toggleLineNumbers = () => {
    setShowLineNumbers(!showLineNumbers);
  };

  return (
    <Button
      className={cn(className, showLineNumbers && "bg-accent")}
      data-active={showLineNumbers}
      data-streamdown="code-block-line-numbers-button"
      isDisabled={isAnimating}
      onPress={toggleLineNumbers}
      size="icon-xs"
      variant="ghost"
      {...props}
    >
      {children ?? <Icon icon={ListOrderedIcon} />}
    </Button>
  );
};
