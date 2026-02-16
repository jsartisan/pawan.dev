import { VUE_TEMPLATE } from "./vue";
import { TESTS_TEMPLATE } from "./tests";
import { REACT_TEMPLATE } from "./react";
import { SVELTE_TEMPLATE } from "./svelte";
import { STATIC_TEMPLATE } from "./static";
import { VANILLA_TEMPLATE } from "./vanilla";
import { TYPESCRIPT_TEMPLATE } from "./typescript";
import { REACT_TYPESCRIPT_TEMPLATE } from "./react-typescript";

export { draculaDark, draculaLight, getSandpackTheme, shikiThemes } from "./themes";

export const TEMPLATES = {
  vanilla: VANILLA_TEMPLATE,
  javascript: TESTS_TEMPLATE,
  typescript: TYPESCRIPT_TEMPLATE,
  react: REACT_TEMPLATE,
  vue: VUE_TEMPLATE,
  svelte: SVELTE_TEMPLATE,
  "react-ts": REACT_TYPESCRIPT_TEMPLATE,
};

export const DEFAULT_TEMPLATE = "vanilla";
export const SUPPORTED_TEMPLATES = Object.keys(TEMPLATES) as (keyof typeof TEMPLATES)[];

export type SupportedTemplates = (typeof SUPPORTED_TEMPLATES)[number];

export type CodeFile = {
  code: string;
  hidden?: boolean;
  active?: boolean;
  readOnly?: boolean;
};
