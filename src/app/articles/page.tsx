
import ArticlesClient from '@/components/pages/articles-client';
import { Metadata } from 'next';
import { getDocumentsServer } from '@/lib/firestore-server';
import { StructuredData } from '@/lib/structured-data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Strategic Insights on AI Governance & PMO',
  description: 'Bite-sized analyses on SDAIA AI governance, EPMO maturity, and digital transformation strategy by Sameh Moussa.',
  alternates: {
    canonical: '/articles',
  }
};

export default async function ArticlesPage() {
  const articles = await getDocumentsServer('articles');
  
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: articles.map((a: any, index: number) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `https://samehinsights.com/articles/${a.id}`,
      name: a.headline || a.title,
    })),
  };

  return (
    <>
      <StructuredData data={itemListSchema} />
      <ArticlesClient initialArticles={articles} />
    </>
  );
}
