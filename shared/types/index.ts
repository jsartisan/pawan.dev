import { SUPPORTED_LOCALES, SUPPORTED_TEMPLATES } from "@/shared/constants/index";

export type Difficulty = "warm" | "easy" | "medium" | "hard" | "extreme" | "pending";
export type Importance = "hight" | "medium" | "low";

export type SupportedTemplates = (typeof SUPPORTED_TEMPLATES)[number];
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export type CodeFile = {
  code: string;
  hidden?: boolean;
  active?: boolean;
  readOnly?: boolean;
};

export type Blog = {
  title: string;
  path: string;
  slug: string;
  excerpt: string;
  published_at: string;
  tags: string[];
  code: string;
  emoji: string;
  toc: any[];
};
