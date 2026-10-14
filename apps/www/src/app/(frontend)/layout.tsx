import type { Metadata } from 'next';
import { getPayload } from 'payload';
import config from '@payload-config';
import { SITE_SETTINGS_TAG, cmsCached } from '../../lib/cms-cache';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RefreshRouteOnSave } from '@/components/RefreshRouteOnSave';
import ScrollReveal from '@/components/scroll-reveal';
import {
  BRAND_FONT_ELEMENT_CSS,
  googleFontsHref,
  siteThemeStyle,
} from '@/lib/site-theme';
import { linkedInInsightTagScript } from '@/lib/linkedin-insight-tag';
import '../globals.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Prototype',
  description: '',
  // Browsers with no icon link auto-request `/favicon.ico`, which would fall
  // through the catch-all route into a full CMS-backed not-found render;
  // `next.config.mjs` rewrites that path to this static file as the backstop.
  icons: { icon: '/favicon.svg' },
};

// Read on every request of every route under `force-dynamic`, but only changed
// by a CMS save — cached in production with instant invalidation via the
// SiteSettings afterChange hook (see src/lib/cms-cache.ts for the dev/prod
// split and staleness bounds).
const getSiteSettings = cmsCached(
  async () => {
    const payload = await getPayload({ config });
    return payload.findGlobal({ slug: 'site-settings' });
  },
  ['site-settings'],
  [SITE_SETTINGS_TAG],
);

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Site-wide chrome (header/footer) is read from the SiteSettings global so it
  // stays consistent across routes and editable in the CMS. Tolerate an
  // unseeded/unreachable DB during early boot by rendering just the children.
  let settings = null;
  try {
    settings = await getSiteSettings();
  } catch {
    settings = null;
  }

  // CMS colors + fonts → CSS custom properties on <html>. Migration rewrites
  // classic globals.css tokens to var(--brand-*, <fallback>) so Site Settings
  // edits flow through without regenerating components.
  const { style: htmlStyle, hasFontVars } = siteThemeStyle(
    settings?.colors,
    settings?.fonts,
  );
  const fontsHref = googleFontsHref(settings?.fonts);

  // Pinned when the team connected LinkedIn Ads and injected at build; absent for
  // every other team. Digits only, because the value is inlined into a script.
  const linkedinInsightScript =
    process.env.NODE_ENV === 'production'
      ? linkedInInsightTagScript(
          process.env.NEXT_PUBLIC_KITE_LINKEDIN_PARTNER_ID,
        )
      : null;

  return (
    // suppressHydrationWarning (html + body): extensions and the preview
    // iframe host stamp attributes on both before React hydrates (Grammarly
    // marks <body>, Chrome Remote Frame marks <html>); the mismatch is
    // attribute-only and harmless, but would open the dev error overlay.
    <html lang="en" suppressHydrationWarning style={htmlStyle}>
      <head>
        {/* Flags scripting for the scroll-reveal CSS gate (html.js in */}
        {/* globals.css). Inline and first so the class lands before paint — */}
        {/* reveal content must never start hidden unless JS is running. The */}
        {/* html-level suppressHydrationWarning above covers the class-attr */}
        {/* mismatch this creates. */}
        <script
          id="js-class-bootstrap"
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        {fontsHref ? (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
              rel="preconnect"
              href="https://fonts.gstatic.com"
              crossOrigin="anonymous"
            />
            <link href={fontsHref} rel="stylesheet" />
          </>
        ) : null}
        {hasFontVars ? (
          <style
            id="brand-font-elements"
            dangerouslySetInnerHTML={{ __html: BRAND_FONT_ELEMENT_CSS }}
          />
        ) : null}
        {/* Pirsch analytics. A static <script> (not next/script) so it sits in */}
        {/* the server HTML at parse time — pa.js then auto-tracks the first */}
        {/* pageview and SPA navigations. next/script's afterInteractive injects */}
        {/* post-load, after pa.js's load hooks have fired, so the initial */}
        {/* pageview is missed; beforeInteractive can strip data-* in app router */}
        {/* (vercel/next.js#49830). Token injected at build via */}
        {/* NEXT_PUBLIC_PIRSCH_TOKEN (deployment_service); absent in dev. */}
        {process.env.NODE_ENV === 'production' &&
          process.env.NEXT_PUBLIC_PIRSCH_TOKEN && (
            <script
              defer
              src="https://api.pirsch.io/pa.js"
              id="pianjs"
              data-code={process.env.NEXT_PUBLIC_PIRSCH_TOKEN}
            />
          )}
        {/* LinkedIn Insight Tag for the team's own ad account. */}
        {linkedinInsightScript && (
          <script
            id="linkedin-insight-tag"
            dangerouslySetInnerHTML={{
              __html: linkedinInsightScript,
            }}
          />
        )}
      </head>
      <body suppressHydrationWarning>
        {/* Refreshes the page inside the admin's Live Preview iframe on save. */}
        {/* Editing-time only — like the script injector above, it must never */}
        {/* run for end users (it would also `router.refresh()` once on every */}
        {/* production page load). The sandbox preview runs `next dev`. */}
        {process.env.NODE_ENV !== 'production' && <RefreshRouteOnSave />}
        {/* Site-wide scroll-reveal observer. Mounted here only (it watches */}
        {/* <body> for new matches itself) — pages must not add their own. */}
        <ScrollReveal />
        {settings ? <Header settings={settings} /> : null}
        {children}
        {settings ? <Footer settings={settings} /> : null}
      </body>
    </html>
  );
}
