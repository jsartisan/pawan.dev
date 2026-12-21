// Site colors (`src/data/site.ts`) → CSS custom properties on <html>.
// Pure helper consumed by `app/layout.tsx`. Fonts live in `app/fonts.ts`.

import type { CSSProperties } from 'react';

export type SiteColors = { primary?: string; accent?: string };

// Allow only safe CSS color literals —
// anything else is dropped so a crafted value cannot inject arbitrary CSS
// into <html>.
const CSS_COLOR_RE =
  /^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%/]+\)|hsla?\([\d\s.,%/]+\))$/;

function sanitizeCssColor(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return CSS_COLOR_RE.test(trimmed) ? trimmed : undefined;
}

export function siteThemeStyle(
  colors: SiteColors | undefined,
): CSSProperties | undefined {
  const vars: Record<string, string> = {};
  const primary = sanitizeCssColor(colors?.primary);
  const accent = sanitizeCssColor(colors?.accent);
  if (primary) vars['--brand-primary'] = primary;
  if (accent) vars['--brand-accent'] = accent;
  return Object.keys(vars).length ? (vars as CSSProperties) : undefined;
}
