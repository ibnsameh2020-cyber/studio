
import { Metadata } from 'next';
import { getDocumentServer, getDocumentsServer } from '@/lib/firestore-server';
import { notFound } from 'next/navigation';
import ArticleDetailsClient from './article-details-client';
import { StructuredData } from '@/lib/structured-data';

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ id: string }>;
}

const TITLE_OVERRIDES: Record<string, string> = {
  'ai-and-strategy-judgment': 'Why AI Cannot Replace Strategy & Analytics Judgment',
  'from-excel-rollups-to-executive-scorecards': 'From Excel Rollups to Executive Scorecards',
  'governance-does-not-slow-work': 'Why Real Governance Accelerates Execution',
  'modern-leadership': 'Leading Multi-Generational Transformation Teams',
  'planning-ladder-dec-2026': '2027 Planning Ladder: Objectives vs. Tasks',
};

export async function generateStaticParams() {
  const articles = await getDocumentsServer('articles');
  return articles.map((a: any) => ({ id: a.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const article = await getDocumentServer('articles', id);

  if (!article) return { title: 'Insight Not Found' };

  const title = TITLE_OVERRIDES[id] || article.headline || article.title;
  const description = article.hook || article.keyInsight;
  const siteUrl = 'https://samehinsights.com';
  const ogImageUrl = `${siteUrl}/samehinsights-og.jpg`;

  return {
    title,
    description,
    alternates: {
      canonical: `/articles/${id}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${siteUrl}/articles/${id}`,
      publishedTime: article.date,
      authors: ['Eng. Sameh Moussa'],
      images: [{ url: ogImageUrl }],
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
    headline: TITLE_OVERRIDES[id] || article.headline || article.title,
    description: article.hook || article.keyInsight,
    author: {
      '@type': 'Person',
      name: 'Eng. Sameh Moussa',
      url: 'https://www.linkedin.com/in/samehmoussa',
    },
    datePublished: article.date,
    publisher: {
      '@type': 'Organization',
      name: 'Sameh Insights',
      logo: {
        '@type': 'ImageObject',
        url: 'https://samehinsights.com/samehinsights-og.jpg'
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://samehinsights.com/articles/${id}`,
    },
  };

  return (
    <>
      <StructuredData data={articleSchema} />
      <ArticleDetailsClient article={article as any} />
    </>
  );
}
