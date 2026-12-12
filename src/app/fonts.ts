import localFont from 'next/font/local';

/*
 * All three families are self-hosted from ./font-files (latin, variable
 * weight, OFL-1.1, taken from the @fontsource-variable packages).
 *
 * They used to come from next/font/google, which downloads the fonts at build
 * time. When that download failed on Vercel, the whole build failed with
 * "next/font/google queries have exactly one entry". Local files make the
 * build independent of Google Fonts being reachable.
 */

export const inter = localFont({
  src: './font-files/inter-latin-wght-normal.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

export const jetbrainsMono = localFont({
  src: './font-files/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--font-jetbrains',
  weight: '100 800',
  display: 'swap',
});

export const spaceGrotesk = localFont({
  src: './font-files/space-grotesk-latin-wght-normal.woff2',
  variable: '--font-head',
  weight: '300 700',
  display: 'swap',
});
