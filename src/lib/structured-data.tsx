import React from 'react';

/**
 * Helper to inject JSON-LD structured data into the head.
 */
export function StructuredData({ data }: { data: Record<string, any> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const BASE_PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Eng. Sameh Moussa',
  jobTitle: 'Strategic Digital PMO & Portfolio Governance Consultant',
  url: 'https://samehinsights.com',
  sameAs: [
    'https://sa.linkedin.com/in/samehmoussa',
    'https://twitter.com/SamehInsights'
  ],
  description: 'Expert in digital transformation, leading $120M+ programs and establishing AI-driven PMOs.',
};

export const BASE_WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Sameh Insights',
  url: 'https://samehinsights.com',
  publisher: BASE_PERSON,
};
