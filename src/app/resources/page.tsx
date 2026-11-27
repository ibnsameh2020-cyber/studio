import ResourcesClient from '@/components/pages/resources-client';
import { Metadata } from 'next';
import { getDocumentsServer } from '@/lib/firestore-server';
import { StructuredData } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Exclusive Resources',
  description: 'In-depth, bite-sized analyses on strategy, leadership, and AI governance for members.',
};

export default async function ResourcesPage() {
  const resources = await getDocumentsServer('resources');
  
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: resources.map((r: any, index: number) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `https://samehinsights.com/resources/${r.id}`,
      name: r.title,
    })),
  };

  return (
    <>
      <StructuredData data={itemListSchema} />
      <ResourcesClient initialResources={resources} />
    </>
  );
}
