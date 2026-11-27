import HomeClient from '@/components/pages/home-client';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sameh Insights | Strategic Digital PMO & Portfolio Governance',
  description: 'Bridging the Gap Between Strategy and Execution with AI-Driven Insight. The professional portfolio of Eng. Sameh Moussa.',
};

export default function Home() {
  return <HomeClient />;
}
