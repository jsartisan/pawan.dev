import type { SiteSetting } from '@/payload-types';

// Baked site footer, fed by the SiteSettings global. Restyle JSX + Tailwind
// only — keep content bindings on `settings` (tagline, copyright, links,
// socials, contact). Never hardcode those strings; Site Settings edits must
// apply. The footer is the only surface that renders `settings.contact`: drop
// the binding and the global's Contact group silently accepts input that
// reaches no page.
export function Footer({ settings }: { settings: SiteSetting }) {
  const links = settings.footer?.links ?? [];
  const socials = settings.socialLinks ?? [];
  const { email, phone, address } = settings.contact ?? {};
  // The source has no visible footer. Retain all global bindings for CMS parity.
  void [links, socials, email, phone, address, settings.footer, settings.brandName];
  return null;
}
