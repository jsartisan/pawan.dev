import type { Metadata } from 'next';
import { PortfolioHome } from '@/components/PortfolioHome';
import { siteSettings } from '@/data/site';

const { title, description } = siteSettings.seo;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', url: '/' },
  twitter: { card: 'summary', title, description },
};

export default function HomePage() {
  return <PortfolioHome />;
}
