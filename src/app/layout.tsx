import type {Metadata} from 'next';
import './globals.css';
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { ThemeProvider } from '@/components/shared/theme-provider';
import BackToTopButton from '@/components/shared/back-to-top-button';
import FloatingCallButton from '@/components/shared/floating-call-button';
import SmoothScroll from '@/components/shared/smooth-scroll';
import { StructuredData, BASE_PERSON, BASE_WEBSITE } from '@/lib/structured-data';

const siteTitle = 'Sameh Insights | Strategic Digital PMO & Portfolio Governance';
const siteDescription = 'Bridging the Gap Between Strategy and Execution with AI-Driven Insight. Professional portfolio of Eng. Sameh Moussa.';
const siteUrl = 'https://samehinsights.com';
const ogImageUrl = '/samehinsights-og.jpg';
const absoluteOgImageUrl = `${siteUrl}${ogImageUrl}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | Sameh Insights`,
  },
  description: siteDescription,
  keywords: ['Sameh Moussa', 'Strategic PMO', 'Digital Transformation', 'AI Governance', 'Governance', 'Healthcare IT', 'Saudi Arabia', 'Vision 2030'],
  alternates: {
    canonical: siteUrl,
  },
  authors: [{ name: 'Eng. Sameh Moussa' }],
  creator: 'Eng. Sameh Moussa',
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: 'Sameh Insights',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: absoluteOgImageUrl,
        width: 1200,
        height: 630,
        alt: 'Sameh Insights Branding',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    creator: '@SamehInsights',
    images: [absoluteOgImageUrl],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&family=Inter:wght@400;500;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
        
        {/* WhatsApp Mobile Fallback - Strict Requirement Tags */}
        <meta property="og:image" content={absoluteOgImageUrl} />
        <meta property="og:image:secure_url" content={absoluteOgImageUrl} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        
        <StructuredData data={BASE_PERSON} />
        <StructuredData data={BASE_WEBSITE} />
      </head>
      <body className={cn("font-body antialiased overflow-x-hidden")} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <SmoothScroll>
              <Header />
              <main className="relative">
                <div className="fixed inset-0 bg-background/90 z-[-1]"></div>
                {children}
              </main>
              <FloatingCallButton />
              <BackToTopButton />
              <Footer />
            </SmoothScroll>
            <Toaster />
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
