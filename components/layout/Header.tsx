"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { REPO } from "@/constants";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { Separator } from "../ui/separator";
import { Badge, Button, IconButton } from "../ui";
import { Logo } from "../common/Logo";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui";
import { useToggle } from "@mantine/hooks";
import { useEffect } from "react";

export function Header() {
  const { setTheme } = useTheme();
  const [value, toggle] = useToggle(["light", "dark"]);

  useEffect(() => {
    setTheme(value);
  }, [value]);

  return (
    <div className="relative z-50 mx-auto w-[calc(min(80ch,100%-4rem))]">
      <div className="flex h-[var(--navbar-height)] items-center md:gap-4">
        <div className="flex items-center justify-start">
          <Logo />
        </div>
        <div className="ms-auto">
          <IconButton variant="tertiary" onClick={() => toggle()}>
            {value == "light" && <Icon name="sun" />}
            {value == "dark" && <Icon name="moon" />}
          </IconButton>
        </div>
      </div>
    </div>
  );
}
