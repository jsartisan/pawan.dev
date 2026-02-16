"use client";

import { Icon } from "ui/Icon";
import { Button } from "ui/Button";
import { RefreshCw } from "lucide-react";
import { Tooltip, TooltipTrigger } from "ui/Tooltip";
import { useSandpack } from "@codesandbox/sandpack-react";

export function RefreshButton() {
  const { sandpack } = useSandpack();

  return (
    <TooltipTrigger>
      <Button
        variant="ghost"
        size="icon-xs"
        onPress={() => {
          sandpack.runSandpack();
        }}
        aria-label="Refresh preview"
      >
        <Icon icon={RefreshCw} size="xs" />
      </Button>
      <Tooltip>Refresh</Tooltip>
    </TooltipTrigger>
  );
}
