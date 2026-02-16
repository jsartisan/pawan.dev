"use client";

import {
  JavascriptColorIcon,
  TypescriptColorIcon,
  ReactColorIcon,
  VueColorIcon,
  SvelteColorIcon,
} from "ui/icons";

import { SUPPORTED_TEMPLATES, type SupportedTemplates } from "./sandpack";

export type TemplateConfig = {
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export const TEMPLATE_CONFIG: Record<SupportedTemplates, TemplateConfig> = {
  vanilla: { label: "JavaScript", icon: JavascriptColorIcon },
  javascript: { label: "JS Tests", icon: JavascriptColorIcon },
  typescript: { label: "TypeScript", icon: TypescriptColorIcon },
  react: { label: "React", icon: ReactColorIcon },
  "react-ts": { label: "React + TS", icon: ReactColorIcon },
  vue: { label: "Vue", icon: VueColorIcon },
  svelte: { label: "Svelte", icon: SvelteColorIcon },
};

export function getTemplateLabel(template: SupportedTemplates): string {
  return TEMPLATE_CONFIG[template].label;
}

export function getTemplateIcon(template: SupportedTemplates): React.ComponentType<React.SVGProps<SVGSVGElement>> {
  return TEMPLATE_CONFIG[template].icon;
}

export { SUPPORTED_TEMPLATES, type SupportedTemplates };
