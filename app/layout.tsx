import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'FairTrust AI - Bias Detection for Fair AI Models',
  description: 'Advanced bias detection and analysis tool for fair AI models. Detect, analyze, and mitigate bias in machine learning systems.',
  keywords: ['bias detection', 'AI fairness', 'machine learning', 'analysis', 'fair AI', 'ethics'],
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bias-detection.app',
    siteName: 'FairTrust AI',
    title: 'FairTrust AI - Bias Detection for Fair AI',
    description: 'Detect and analyze bias in your machine learning models',
  },
};

export const viewport: Viewport = {
  themeColor: '#1A2D4E',
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-background text-foreground">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
