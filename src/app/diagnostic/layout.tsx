import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '3-Minute KSA AI Governance & EPMO Readiness Diagnostic',
  description:
    'Interactive bilingual executive diagnostic benchmarking EPMO Stage-Gates, SDAIA AI Governance, PDPL/NDMO data sovereignty, NORA / DGA Qiyas readiness, and EXPRO value realization in 3 minutes.',
  alternates: {
    canonical: '/diagnostic',
  },
  openGraph: {
    title: '3-Minute KSA AI Governance & EPMO Readiness Diagnostic | Sameh Insights',
    description:
      'Benchmark your organization across EPMO Stage-Gates, SDAIA AI Governance, PDPL/NDMO, NORA & DGA Qiyas, and EXPRO ROI in 3 minutes with a printable 90-day scorecard.',
    url: 'https://samehinsights.com/diagnostic',
    type: 'website',
  },
};

export default function DiagnosticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
