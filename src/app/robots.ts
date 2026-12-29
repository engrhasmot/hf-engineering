import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: [
      {
        // Public media served from /api/media/ (database-storage fallback
        // for uploads) must stay crawlable; listed before the /api/
        // disallow below.
        userAgent: '*',
        allow: '/api/media/',
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/client-portal', '/pay', '/view-estimate/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
