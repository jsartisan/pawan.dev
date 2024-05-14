import React from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Icon } from "../ui";

interface CalloutProps {
  variant?: "default" | "info" | "destructive";
  children: React.ReactNode;
  title?: string;
}

const Callout: React.FC<CalloutProps> = (props: CalloutProps) => {
  const { title, children, variant } = props;

  return (
    <Alert variant={variant} className="my-4 border-[var(--color-border-accent)] bg-[var(--color-bg-accent-subtle)]">
      {title && (
        <AlertTitle className="flex items-center gap-2">
          <Icon name="info" className="text-[var(--color-fg-accent)]" /> {title}
        </AlertTitle>
      )}
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
};

export { Callout };
