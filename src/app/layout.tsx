import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/navigation/Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Web Wizard Portfolio | Creative Full Stack Developer',
  description: 'Experienced full-stack developer specializing in React, Next.js, and modern web technologies. View my projects and get in touch for collaboration opportunities.',
  keywords: ['web development', 'React', 'Next.js', 'TypeScript', 'portfolio', 'full-stack developer'],
  authors: [{ name: 'Web Wizard' }],
  openGraph: {
    title: 'Web Wizard Portfolio | Creative Full Stack Developer',
    description: 'Experienced full-stack developer specializing in React, Next.js, and modern web technologies.',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Web Wizard Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Wizard Portfolio | Creative Full Stack Developer',
    description: 'Experienced full-stack developer specializing in React, Next.js, and modern web technologies.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#0f172a" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
