
import React from 'react';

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
  name: 'Sameh Moussa',
  jobTitle: 'Strategic Digital PMO & Portfolio Governance Consultant',
  url: 'https://samehinsights.com',
  sameAs: [
    'https://sa.linkedin.com/in/samehmoussa',
    'https://twitter.com/SamehInsights',
    'https://t.me/SAMEH_INSIGHTS'
  ],
  description: 'Sameh Moussa is an Executive EPMO consultant and AI governance expert with 20+ years of experience leading multi-million dollar digital transformation programs in the GCC. Founder of Sameh Insights.',
  knowsAbout: ['EPMO', 'AI Governance', 'Vision 2030', 'SDAIA', 'Digital Transformation', 'Strategic Planning', 'Cost Efficiency', 'Sameh Insights'],
};

export const BASE_WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Sameh Moussa | Sameh Insights',
  url: 'https://samehinsights.com',
  publisher: BASE_PERSON,
};
