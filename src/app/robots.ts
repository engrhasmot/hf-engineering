import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/client-portal', '/pay', '/view-estimate/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
