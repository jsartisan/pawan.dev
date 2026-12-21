// Site-wide values for the portfolio. Everything the public page shows lives in
// source (this folder), not in a database or CMS.

export const siteSettings = {
  brandName: 'Pawan Kumar',
  colors: { primary: '#000000', accent: '#000000' },
  // Fonts (Geist, Geist Mono, Noto Serif Devanagari) are in src/app/fonts.ts.
  seo: {
    title: 'Pawan Kumar',
    description:
      'Pawan Kumar is a frontend engineer building AI products, design systems and UI libraries. Founding engineer at Kite, previously Appsmith.',
  },
} as const;
