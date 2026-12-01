import { Metadata } from 'next';
import { getDocumentServer } from '@/lib/firestore-server';
import { notFound } from 'next/navigation';
import ArticleDetailsClient from './article-details-client';
import { StructuredData } from '@/lib/structured-data';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const article = await getDocumentServer('articles', id);

  if (!article) return { title: 'Insight Not Found' };

  const title = article.headline || article.title;
  const description = article.hook || article.keyInsight;
  // Point to the specific local OG image
  const ogImageUrl = '/samehinsights_og_1200x630%20(1).png';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `https://samehinsights.com/articles/${id}`,
      publishedTime: article.date,
      authors: ['Eng. Sameh Moussa'],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    }
  };
}

export default async function ArticleDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const article = await getDocumentServer('articles', id);

  if (!article) {
    notFound();
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.headline || article.title,
    description: article.hook || article.keyInsight,
    author: {
      '@type': 'Person',
      name: 'Eng. Sameh Moussa',
    },
    datePublished: article.date,
    publisher: {
      '@type': 'Organization',
      name: 'Sameh Insights',
    },
  };

  return (
    <>
      <StructuredData data={articleSchema} />
      <ArticleDetailsClient article={article as any} />
    </>
  );
}
