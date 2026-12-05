import type { Metadata } from 'next';

import { SITE_URL, sharedOpenGraph, sharedTwitter } from '@/app/shared-metadata';

const title = 'SYSADMIN_ARCHIVES - Salman Ahmad // 0xPortfolio';
const description =
  'Write-ups on my self-hosted server, a client’s support bot and automation projects, including the ones I have retired or not built yet.';
const url = `${SITE_URL}/blog/`;

/*
 * Without its own canonical, /blog/ inherited the root layout's, which pointed
 * search engines at the homepage. Each post sets its own in generateMetadata.
 */
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...sharedOpenGraph, type: 'website', url, title, description },
  twitter: { ...sharedTwitter, title, description },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}