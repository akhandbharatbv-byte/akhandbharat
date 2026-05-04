import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Cinzel, Lato } from 'next/font/google';
import '../styles/tailwind.css';
import ScrollAnimator from '@/app/components/ScrollAnimator';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-cinzel',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Akhand Bharat Adhyatmik Vishvavidhyalay',
  description: 'Akhand Bharat Adhyatmik Vishvavidhyalay — India\'s premier Vedic spiritual university spreading Sanatan Dharma through authentic Vedic knowledge, Bhagavat Gita teachings, and classical scriptures.',
  icons: {
    icon: [
      { url: '/assets/images/WhatsApp_Image_2026-05-04_at_12.10.52_AM-removebg-preview-1777836575789.png', type: 'image/png' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className={`${cinzel.variable} ${lato.variable}`}>
      <body className={lato.className}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          {children}
          <ScrollAnimator />
        </div>
      </body>
    </html>
  );
}