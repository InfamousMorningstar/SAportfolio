import React from 'react';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import ScrollProgressBar from '../components/ScrollProgressBar'; // Only one import needed
// CLS TIP: next/font/google uses font-display: swap by default, preventing FOIT/FOUC.
// If you add custom @font-face, always use font-display: swap.
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import { sharedOpenGraph, sharedTwitter } from './shared-metadata';
import { spaceGrotesk } from './fonts';
import Script from 'next/script';
import { ThemeProvider } from '../components/ThemeProvider';
import { roles, education } from '@/content/career';
import SmoothScroll from '../components/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '600'],
});


export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio.ahmxd.net'),
  title: 'Salman Ahmad // 0xPortfolio',
  description: 'Software developer and systems builder in Calgary. I build software, run infrastructure, and figure out what breaks in between — full-stack applications, self-hosted systems, networking, containers and automation, documented down to the architecture and the incidents.',
  keywords: ['Software developer', 'Web developer', 'Next.js', 'TypeScript', 'Python', 'Linux', 'System administration', 'Docker', 'ZFS', 'TrueNAS', 'Self-hosted', 'Technical SEO', 'GEO', 'AI search optimization', 'Calgary'],
  authors: [{ name: 'Salman Ahmad' }],
  creator: 'Salman Ahmad',
  publisher: 'Salman Ahmad',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    ...sharedOpenGraph,
    type: 'website',
    url: 'https://portfolio.ahmxd.net/',
    title: 'Salman Ahmad // 0xPortfolio',
    description: 'I build software, run infrastructure, and figure out what breaks in between — documented down to the architecture, the trade-offs and the incidents.',
  },
  twitter: {
    ...sharedTwitter,
    title: 'Salman Ahmad // 0xPortfolio',
    description: 'Software developer and systems builder. I build software, run infrastructure, and document what breaks in between.',
  },
  alternates: {
    canonical: 'https://portfolio.ahmxd.net/',
  },
};

/*
 * Schema.org markup: the person the site is about and the site itself, tied
 * together by @id. Job titles, employers and the completed credential are
 * derived from content/career.ts, so the structured data moves with the
 * resume instead of drifting from it (it still said "Founder" alone after the
 * SEO role was added). The practice's site is an employer, not a profile of
 * the person, so it lives under worksFor rather than sameAs.
 */
const currentRoles = roles.filter((role) => role.period.endsWith('Present'));

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://portfolio.ahmxd.net/#person',
      name: 'Salman Ahmad',
      url: 'https://portfolio.ahmxd.net/',
      image: 'https://portfolio.ahmxd.net/images/profile-photo-1280.webp',
      email: 'mailto:s.ahmad0147@gmail.com',
      jobTitle: currentRoles.map((role) => role.title),
      worksFor: currentRoles.map((role) => ({
        '@type': 'Organization',
        name: role.company,
        ...(role.companyLinks?.[0] ? { url: role.companyLinks[0].href } : {}),
      })),
      alumniOf: education
        .filter((study) => study.status === 'completed')
        .map((study) => ({ '@type': 'EducationalOrganization', name: study.institution })),
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Calgary',
        addressRegion: 'AB',
        addressCountry: 'CA',
      },
      sameAs: [
        'https://github.com/InfamousMorningstar',
        'https://www.linkedin.com/in/salman-ahmad-6788811b6/',
      ],
      knowsAbout: [
        'Linux',
        'ZFS',
        'TrueNAS SCALE',
        'Docker',
        'Self-hosted infrastructure',
        'Networking',
        'Python',
        'TypeScript',
        'Next.js',
        'Technical SEO',
        'Generative engine optimization',
        'Zoho CRM',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://portfolio.ahmxd.net/#website',
      url: 'https://portfolio.ahmxd.net/',
      name: 'Salman Ahmad',
      inLanguage: 'en-CA',
      author: { '@id': 'https://portfolio.ahmxd.net/#person' },
    },
  ],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

const themeScript = `(() => {
  try {
    const storageKey = 'portfolio-theme';
    const stored = window.localStorage.getItem(storageKey);
    // Dark-first by design: the site is built as an operations console, so a
    // visitor's OS preference does not decide what it looks like on arrival.
    // An explicit choice via the toggle still wins and persists.
    const theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    document.body?.setAttribute('data-theme', theme);
  } catch (error) {
    console.warn('[theme] Failed to set initial theme', error);
  }
})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`min-h-screen bg-background text-foreground antialiased ${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
        <Script id="theme-script" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <script
          type="application/ld+json"
          // Static, author-controlled JSON with no user input in it.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider>
          <SmoothScroll>
            <ScrollProgressBar />
            {children}
          </SmoothScroll>
        </ThemeProvider>
        {/* Defer analytics for faster FCP/LCP */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
