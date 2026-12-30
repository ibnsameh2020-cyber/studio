import { MetadataRoute } from 'next';
import { getDocumentsServer } from '@/lib/firestore-server';

export const dynamic = 'force-dynamic';
export const revalidate = 3600; // Revalidate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://samehinsights.com';

  // Base static routes that are always present
  const staticRoutes = [
    '',
    '/about',
    '/certificates',
    '/articles',
    '/resources',
    '/diagnostic',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route === '/diagnostic' ? 0.9 : 0.8,
  }));

  try {
    // Dynamic Article routes from Firestore
    const articles = await getDocumentsServer('articles');
    const articleRoutes = (articles || []).map((article: any) => {
      let date = new Date();
      if (article.date) {
        const d = new Date(article.date);
        if (!isNaN(d.getTime())) date = d;
      }
      return {
        url: `${baseUrl}/articles/${article.id}`,
        lastModified: date.toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      };
    });

    // Dynamic Resource routes from Firestore
    const resources = await getDocumentsServer('resources');
    const resourceRoutes = (resources || []).map((resource: any) => {
      let date = new Date();
      if (resource.date) {
        const d = new Date(resource.date);
        if (!isNaN(d.getTime())) date = d;
      }
      return {
        url: `${baseUrl}/resources/${resource.id}`,
        lastModified: date.toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      };
    });

    return [...staticRoutes, ...articleRoutes, ...resourceRoutes];
  } catch (error) {
    console.error('Sitemap generation error, falling back to static routes:', error);
    // If dynamic fetching fails, at least return the static routes so it doesn't 404
    return staticRoutes;
  }
}
