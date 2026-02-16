/**
 * Common languages bundled with Streamdown
 * These are the most frequently used languages that should have zero latency.
 * Other languages will be loaded on-demand from CDN.
 */

import type { LanguageRegistration } from "shiki";

// Modern Systems Languages
import go from "shiki/dist/langs/go.mjs";
import css from "shiki/dist/langs/css.mjs";
import jsx from "shiki/dist/langs/jsx.mjs";
import sql from "shiki/dist/langs/sql.mjs";
import tsx from "shiki/dist/langs/tsx.mjs";
// Shell & Config
import bash from "shiki/dist/langs/bash.mjs";
import html from "shiki/dist/langs/html.mjs";
import json from "shiki/dist/langs/json.mjs";
import toml from "shiki/dist/langs/toml.mjs";
import yaml from "shiki/dist/langs/yaml.mjs";
// Popular Languages
import python from "shiki/dist/langs/python.mjs";
import markdown from "shiki/dist/langs/markdown.mjs";
// Web Development (Core)
import javascript from "shiki/dist/langs/javascript.mjs";
import typescript from "shiki/dist/langs/typescript.mjs";
import shellscript from "shiki/dist/langs/shellscript.mjs";

export const bundledLanguages: Record<string, LanguageRegistration | LanguageRegistration[]> = {
  javascript,
  typescript,
  jsx,
  tsx,
  html,
  css,
  json,
  bash,
  shellscript,
  shell: shellscript, // alias
  sh: bash, // alias
  yaml,
  yml: yaml, // alias
  toml,
  python,
  py: python, // alias
  markdown,
  md: markdown, // alias
  sql,
  go,
  golang: go, // alias
} as const;

export type BundledLanguageName = keyof typeof bundledLanguages;

/**
 * Check if a language is bundled (instant loading)
 */
export const isBundledLanguage = (language: string): language is BundledLanguageName => language in bundledLanguages;
