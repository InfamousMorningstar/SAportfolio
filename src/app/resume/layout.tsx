import type { Metadata } from 'next';

import { SITE_URL, sharedOpenGraph, sharedTwitter } from '@/app/shared-metadata';

/*
 * The resume page itself is a client component (it calls window.print()), so
 * it cannot export metadata. Without this layout the tab fell back to the
 * site-wide title, which meant a saved PDF and a bookmarked tab were both
 * labelled "Salman Ahmad // 0xPortfolio" rather than identifying themselves.
 */
const title = 'Resume — Salman Ahmad';
const description =
  'Software Developer and Systems Builder based in Calgary. Generated from the site content: client work, self-hosted infrastructure, employment and education.';
const url = `${SITE_URL}/resume/`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...sharedOpenGraph, type: 'website', url, title, description },
  twitter: { ...sharedTwitter, title, description },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
