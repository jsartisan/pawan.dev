// The site's fonts, self-hosted by next/font: downloaded from Google Fonts at
// build time and served from /_next/static/media with the page's own CSS.
//
// Loading them from fonts.googleapis.com with display=swap meant the text
// first painted in a system font and reflowed when the web fonts arrived. On
// a slow connection that moved every line on every page: the intro paragraph
// rewrapped and pushed the whole homepage down a line.
//
// Now each font is preloaded from the page's <head>, so on most connections it
// is there before the first paint. display: 'optional' covers the rest: if a
// font isn't ready by first paint, the page keeps the fallback for that view
// instead of swapping (the font is cached by then, so the next page has it).
// next/font also gives each font a fallback face with metric overrides
// (size-adjust, ascent, descent), so the fallback looks close to the real one.
import { Geist, Geist_Mono, Noto_Serif_Devanagari } from 'next/font/google';

export const geist = Geist({
  subsets: ['latin'],
  display: 'optional',
  variable: '--font-geist',
});

export const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'optional',
  variable: '--font-geist-mono',
});

// Only the name in the homepage heading uses it, at one weight.
export const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: '700',
  display: 'optional',
  variable: '--font-devanagari',
});

export const fontVariables = [
  geist.variable,
  geistMono.variable,
  notoSerifDevanagari.variable,
].join(' ');
