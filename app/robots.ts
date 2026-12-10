import type { MetadataRoute } from 'next';
import { isPubliclyIndexable, SITE_URL } from '@/lib/site-indexing';

export default function robots(): MetadataRoute.Robots {
  if (!isPubliclyIndexable()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Keep private, settings, playback, and API routes out of the crawl.
      // Query-string pages (search/detail) stay crawlable.
      disallow: ['/secret', '/settings', '/player', '/api/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
