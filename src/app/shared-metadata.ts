import type { Metadata } from 'next';

/*
 * Social-card defaults shared by every route.
 *
 * Next.js replaces `openGraph` and `twitter` wholesale when a route sets them,
 * so a route that set only a title lost the image, site name and URL; and a
 * route that set nothing inherited the homepage's title and og:url. Spreading
 * these keeps every card complete.
 */
export const SITE_URL = 'https://portfolio.ahmxd.net';

/* Real pixel size of the file (the old metadata claimed 1280x1280). */
const ogImage = {
  url: '/images/profile-photo-1280.webp',
  width: 1165,
  height: 1350,
  alt: 'Salman Ahmad',
};

export const sharedOpenGraph = {
  siteName: 'Salman Ahmad',
  locale: 'en_CA',
  images: [ogImage],
} satisfies Metadata['openGraph'];

/* `summary`, not `summary_large_image`: the only image is a portrait, which a
   large-image card crops badly. */
export const sharedTwitter = {
  card: 'summary' as const,
  images: [ogImage.url],
};
