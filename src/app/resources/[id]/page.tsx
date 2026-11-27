import { Metadata } from 'next';
import { getDocumentServer } from '@/lib/firestore-server';
import { notFound } from 'next/navigation';
import ResourceDetailsClient from './resource-details-client';
import { StructuredData } from '@/lib/structured-data';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const resource = await getDocumentServer('resources', id);

  if (!resource) return { title: 'Resource Not Found' };

  return {
    title: resource.title,
    description: resource.description,
    openGraph: {
      title: resource.title,
      description: resource.description,
      type: 'article',
      url: `https://samehinsights.com/resources/${id}`,
      publishedTime: resource.date,
      images: resource.imageUrl ? [{ url: resource.imageUrl }] : undefined,
    },
  };
}

export default async function ResourceDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const resource = await getDocumentServer('resources', id);

  if (!resource) {
    notFound();
  }

  const resourceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: resource.title,
    description: resource.description,
    author: {
      '@type': 'Person',
      name: 'Eng. Sameh Moussa',
    },
    datePublished: resource.date,
    image: resource.imageUrl,
    publisher: {
      '@type': 'Organization',
      name: 'Sameh Insights',
    },
  };

  return (
    <>
      <StructuredData data={resourceSchema} />
      <ResourceDetailsClient resource={resource as any} />
    </>
  );
}
