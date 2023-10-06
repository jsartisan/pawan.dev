import React from "react";

type CalloutProps = {
  title: string;
  children: React.ReactNode;
  variant?: "note" | "tip" | "faq";
};

function Callout(props: CalloutProps) {
  const { children, title, variant } = props;

  return (
    <div className={`border-l-4 ${variant === "note" ? "border-[#f6e05e]" : ""}`}>
      <div className="px-4 py-2">
        <h4 className="text-lg font-bold">{title}</h4>
        <span>{children}</span>
      </div>
    </div>
  );
}

export { Callout };
