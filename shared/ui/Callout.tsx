import React from "react";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { Icon } from "./index";

interface CalloutProps {
  variant?: "default" | "info" | "destructive";
  children: React.ReactNode;
  title?: string;
}

const Callout: React.FC<CalloutProps> = (props: CalloutProps) => {
  const { title, children, variant } = props;

  return (
    <Alert variant={variant} className="border-primary/50 bg-accent/50 my-4">
      {title && (
        <AlertTitle className="flex items-center gap-2">
          <Icon name="info" className="text-primary" /> {title}
        </AlertTitle>
      )}
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
};

export { Callout };
