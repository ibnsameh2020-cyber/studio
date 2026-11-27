import { MetadataRoute } from 'next';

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
