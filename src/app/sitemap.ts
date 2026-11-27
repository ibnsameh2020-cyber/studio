import { MetadataRoute } from 'next';
import { getDocumentsServer } from '@/lib/firestore-server';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://samehinsights.com';

  const staticPages = [
    '',
    '/about',
    '/certificates',
    '/articles',
    '/resources',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const articles = await getDocumentsServer('articles');
  const articlePages = articles.map((article: any) => ({
    url: `${baseUrl}/articles/${article.id}`,
    lastModified: article.date ? new Date(article.date) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const resources = await getDocumentsServer('resources');
  const resourcePages = resources.map((resource: any) => ({
    url: `${baseUrl}/resources/${resource.id}`,
    lastModified: resource.date ? new Date(resource.date) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...articlePages, ...resourcePages];
}
