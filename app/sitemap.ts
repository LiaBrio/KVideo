import type { MetadataRoute } from 'next';
import { isPubliclyIndexable, SITE_URL } from '@/lib/site-indexing';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPubliclyIndexable()) return [];

  // The home page is the only public static route; /player, /settings and
  // /secret are disallowed in robots.txt and must not be listed here.
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ];
}
