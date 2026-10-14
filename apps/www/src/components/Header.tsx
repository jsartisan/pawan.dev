import type { SiteSetting } from '@/payload-types';

// Baked site header, fed by the SiteSettings global. Generated designs restyle
// this component's JSX/Tailwind; the content (brand, logo, nav items) comes
// from seed.json's siteSettings, never hard-coded here.
export function Header({ settings }: { settings: SiteSetting }) {
  const navItems = settings.navItems ?? [];
  // This intentionally quiet portfolio has no persistent navigation. Keep the
  // CMS binding so navigation entries remain editable if the site grows.
  if (navItems.length === 0) return null;
  return <header className="sr-only">{settings.brandName}</header>;
}
