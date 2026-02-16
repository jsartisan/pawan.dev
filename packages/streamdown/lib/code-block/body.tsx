import type { TokensResult } from "shiki";

import { type ComponentProps, memo, useMemo } from "react";

import { cn } from "../utils";
import { useCodeBlockContext } from "./context";

type CodeBlockBodyProps = ComponentProps<"pre"> & {
  result: TokensResult;
  language: string;
};

// Memoize line numbers class string since it's constant
const LINE_NUMBER_CLASSES = cn(
  "block",
  "before:content-[counter(line)]",
  "before:inline-block",
  "before:[counter-increment:line]",
  "before:w-6",
  "before:mr-4",
  "before:text-[13px]",
  "before:text-right",
  "before:text-muted-foreground/50",
  "before:font-mono",
  "before:select-none",
);

const LINE_CLASSES_NO_NUMBERS = "block";

const CodeBlockBodyInner = ({ className, language, result, ...rest }: CodeBlockBodyProps) => {
  const { showLineNumbers } = useCodeBlockContext();

  // Memoize the pre style object
  const preStyle = useMemo(
    () => ({
      backgroundColor: result.bg,
      color: result.fg,
    }),
    [result.bg, result.fg],
  );

  const lineClasses = showLineNumbers ? LINE_NUMBER_CLASSES : LINE_CLASSES_NO_NUMBERS;

  return (
    <pre
      className={cn(className, "bg-background! has-data-[line-numbers=false]:px-3 rounded-md border py-2 text-sm")}
      data-language={language}
      data-streamdown="code-block-body"
      style={preStyle}
      {...rest}
    >
      <code
        data-line-numbers={showLineNumbers}
        className="[counter-increment:line_0] [counter-reset:line] [&>span:last-child]:hidden"
      >
        {result.tokens.map((row, index) => (
          <span
            className={lineClasses}
            // biome-ignore lint/suspicious/noArrayIndexKey: "This is a stable key."
            key={index}
          >
            {row.map((token, tokenIndex) => (
              <span
                className="dark:bg-(--shiki-dark-bg)! dark:text-(--shiki-dark)!"
                // biome-ignore lint/suspicious/noArrayIndexKey: "This is a stable key."
                key={tokenIndex}
                style={{
                  color: token.color,
                  backgroundColor: token.bgColor,
                  ...token.htmlStyle,
                }}
                {...token.htmlAttrs}
              >
                {token.content}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  );
};

export const CodeBlockBody = memo(CodeBlockBodyInner, (prevProps, nextProps) => {
  // Custom comparison: only re-render if result tokens actually changed
  return (
    prevProps.result === nextProps.result &&
    prevProps.language === nextProps.language &&
    prevProps.className === nextProps.className
  );
});
