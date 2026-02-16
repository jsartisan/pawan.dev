import type { SandpackTheme } from "@codesandbox/sandpack-react";

/**
 * Dracula Dark Theme for Sandpack
 * Based on official Dracula spec: https://draculatheme.com/spec
 */
export const draculaDark: SandpackTheme = {
  colors: {
    surface1: "#282A36", // Background
    surface2: "#44475A", // Selection
    surface3: "#44475A",
    clickable: "#6272A4", // Comment
    base: "#F8F8F2", // Foreground
    disabled: "#6272A4",
    hover: "#F8F8F2",
    accent: "#BD93F9", // Purple
    error: "#FF5555", // Red
    errorSurface: "#44475A",
  },
  syntax: {
    plain: "#F8F8F2",
    comment: { color: "#6272A4", fontStyle: "italic" },
    keyword: "#FF79C6", // Pink
    tag: "#FF79C6",
    punctuation: "#F8F8F2",
    definition: "#50FA7B", // Green
    property: "#8BE9FD", // Cyan
    static: "#BD93F9", // Purple
    string: "#F1FA8C", // Yellow
  },
  font: {
    body: "inherit",
    mono: "inherit",
    size: "14px",
    lineHeight: "1.5",
  },
};

/**
 * Alucard Light Theme for Sandpack (Dracula's official light variant)
 * Based on official Alucard spec: https://draculatheme.com/spec
 */
export const draculaLight: SandpackTheme = {
  colors: {
    surface1: "#FFFBEB", // Background
    surface2: "#CFCFDE", // Selection
    surface3: "#CFCFDE",
    clickable: "#6C664B", // Comment
    base: "#1F1F1F", // Foreground
    disabled: "#6C664B",
    hover: "#1F1F1F",
    accent: "#644AC9", // Purple
    error: "#CB3A2A", // Red
    errorSurface: "#CFCFDE",
  },
  syntax: {
    plain: "#1F1F1F",
    comment: { color: "#6C664B", fontStyle: "italic" },
    keyword: "#A3144D", // Pink
    tag: "#A3144D",
    punctuation: "#1F1F1F",
    definition: "#14710A", // Green
    property: "#036A96", // Cyan
    static: "#644AC9", // Purple
    string: "#846E15", // Yellow
  },
  font: {
    body: "inherit",
    mono: "inherit",
    size: "14px",
    lineHeight: "1.5",
  },
};

/**
 * Get Sandpack theme based on current color scheme
 */
export function getSandpackTheme(resolvedTheme: string | undefined): SandpackTheme {
  return resolvedTheme === "dark" ? draculaDark : draculaLight;
}

/**
 * Shiki theme names that match the Sandpack themes
 * Dracula is available in Shiki, but there's no official "alucard" theme
 * Using github-light as a close alternative for light mode
 */
export const shikiThemes = {
  dark: "dracula",
  light: "github-light",
} as const;

export type ShikiThemeName = (typeof shikiThemes)[keyof typeof shikiThemes];
