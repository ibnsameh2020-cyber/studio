
import type {Metadata, Viewport} from 'next';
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

const siteTitle = 'Sameh Moussa | Sameh Insights | EPMO, Digital Transformation & AI Governance';
const siteDescription = 'Professional portfolio of Sameh Moussa and Sameh Insights. Executive EPMO, Stage-Gate portfolio governance, EXPRO cost efficiency, and SDAIA AI governance frameworks for Saudi Arabia & the GCC.';
const siteUrl = 'https://samehinsights.com';
const ogImageUrl = '/samehinsights-og.jpg';
const absoluteOgImageUrl = `${siteUrl}${ogImageUrl}`;

export const viewport: Viewport = {
  themeColor: '#B68D40',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | Sameh Moussa | Sameh Insights`,
  },
  description: siteDescription,
  keywords: [
    'Sameh Moussa', 
    'Sameh Insights', 
    'Sameh Moussa PMO', 
    'Sameh Moussa AI Governance', 
    'Sameh Insights Strategic Advisory',
    'Strategic PMO', 
    'EPMO Saudi Arabia', 
    'Digital Transformation GCC', 
    'SDAIA AI Governance', 
    'Vision 2030 Consultant'
  ],
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Sameh Moussa' }],
  creator: 'Sameh Moussa',
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: 'Sameh Moussa | Sameh Insights',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: absoluteOgImageUrl,
        width: 1200,
        height: 630,
        alt: 'Sameh Moussa | Sameh Insights Strategic Insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [absoluteOgImageUrl],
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
        
        {/* WhatsApp & Search Engine Hard Fallbacks */}
        <meta property="og:image" content={absoluteOgImageUrl} />
        <meta property="og:image:secure_url" content={absoluteOgImageUrl} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        
        {/* Analytics Slot */}
        {process.env.NEXT_PUBLIC_GA_ID && (
           <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}></script>
        )}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <script dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `
          }} />
        )}
        
        <StructuredData data={BASE_PERSON} />
        <StructuredData data={BASE_WEBSITE} />
      </head>
      <body className={cn("font-body antialiased overflow-x-hidden")} suppressHydrationWarning>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:p-4">
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <SmoothScroll>
              <Header />
              <main id="main-content" className="relative">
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
