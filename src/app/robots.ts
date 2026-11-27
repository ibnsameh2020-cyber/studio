import { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/login/', '/settings/', '/api/'],
      },
    ],
    sitemap: 'https://samehinsights.com/sitemap.xml',
  };
}
