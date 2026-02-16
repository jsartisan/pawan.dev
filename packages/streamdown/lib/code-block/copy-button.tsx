import { Icon } from "ui/Icon";
import { CheckIcon, CopyIcon } from "lucide-react";
import { Button, type ButtonProps } from "ui/Button";
import { useContext, useEffect, useRef, useState } from "react";

import { StreamdownContext } from "../../index";
import { useCodeBlockContext } from "./context";

export type CodeBlockCopyButtonProps = ButtonProps & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export const CodeBlockCopyButton = ({
  children,
  className,
  code: propCode,
  onCopy,
  onError,
  timeout = 2000,
  ...props
}: CodeBlockCopyButtonProps & { code?: string }) => {
  const [isCopied, setIsCopied] = useState(false);
  const timeoutRef = useRef(0);
  const { code: contextCode } = useCodeBlockContext();
  const { isAnimating } = useContext(StreamdownContext);
  const code = propCode ?? contextCode;

  const copyToClipboard = async () => {
    if (typeof window === "undefined" || !navigator?.clipboard?.writeText) {
      onError?.(new Error("Clipboard API not available"));
      return;
    }

    try {
      if (!isCopied) {
        await navigator.clipboard.writeText(code);
        setIsCopied(true);
        onCopy?.();
        timeoutRef.current = window.setTimeout(() => setIsCopied(false), timeout);
      }
    } catch (error) {
      onError?.(error as Error);
    }
  };

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  const DerivedIcon = isCopied ? CheckIcon : CopyIcon;

  return (
    <Button
      className={className}
      data-streamdown="code-block-copy-button"
      isDisabled={isAnimating}
      onPress={copyToClipboard}
      size="icon-xs"
      variant="ghost"
      {...props}
    >
      {children ?? <Icon icon={DerivedIcon} />}
    </Button>
  );
};
