// Site-wide values for the portfolio. Everything the public page shows lives in
// source (this folder), not in a database or CMS.

export const siteSettings = {
  brandName: 'Pawan Kumar',
  colors: { primary: '#000000', accent: '#000000' },
  fonts: {
    heading: 'Geist',
    body: 'Geist',
    display: 'Noto Serif Devanagari',
    mono: 'Geist Mono',
  },
  seo: {
    title: 'Pawan Kumar',
    description:
      'Pawan Kumar is a frontend engineer building AI products, design systems and UI libraries. Founding engineer at Kite, previously Appsmith.',
  },
} as const;
