import { GoogleAnalytics } from '@next/third-parties/google';
import Script from 'next/script';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/layout/navbar';
import { LanguageProvider } from '@/components/i18n-provider';

export const metadata: Metadata = {
  metadataBase: new URL('https://moh-ai-tech.com'),
  title: {
    default: 'Moh-AI Tech | Industrial AI & Custom AI Engineering Company India',
    template: '%s | Moh-AI Tech',
  },
  description: 'Moh-AI Tech builds industrial AI systems, computer vision solutions, AI agents, and intelligent software platforms from Tamil Nadu, India for global businesses.',
  keywords: [
    'Industrial AI India',
    'Manufacturing AI Solutions',
    'AI Development Company India',
    'Computer Vision Company',
    'AI Automation Solutions',
    'GST Invoice OCR Tally',
    'Namakkal',
    'Tamil Nadu',
    'Mohan Kumar S'
  ],
  openGraph: {
    title: 'Moh-AI Tech | Industrial AI & Custom AI Engineering Company India',
    description: 'Moh-AI Tech builds industrial AI systems, computer vision solutions, AI agents, and intelligent software platforms from Tamil Nadu, India for global businesses.',
    url: 'https://moh-ai-tech.com',
    siteName: 'Moh-AI Tech',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/general/industrial_hero.png',
        width: 1200,
        height: 630,
        alt: 'Moh-AI Tech Industrial AI and Custom AI Engineering Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Moh-AI Tech | Industrial AI & Custom AI Engineering Company India',
    description: 'Moh-AI Tech builds industrial AI systems, computer vision solutions, AI agents, and intelligent software platforms from Tamil Nadu, India for global businesses.',
    images: ['/images/general/industrial_hero.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://moh-ai-tech.com',
  }
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Moh-AI Tech',
  url: 'https://moh-ai-tech.com',
  logo: 'https://moh-ai-tech.com/logo.png',
  email: 'info@moh-ai-tech.com',
  telephone: '+91-9566852700',
  founder: {
    '@type': 'Person',
    name: 'Mohan Kumar S',
    sameAs: 'https://www.linkedin.com/in/mohan-kumar-subramanian/',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Namakkal',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/in/mohan-kumar-subramanian/',
    'https://github.com/MohanKumar2002/Moh-AI-Tech',
  ],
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
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <LanguageProvider>
          <Navbar />
          <main>
            {children}
          </main>
          <Toaster />
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />}
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${process.env.NEXT_PUBLIC_CLARITY_ID}");`}
          </Script>
        )}
      </body>
    </html>
  );
}
