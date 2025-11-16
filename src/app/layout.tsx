// src/app/layout.tsx
import type { Metadata } from 'next';
import '@/styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    default: 'Hotel App',
    template: '%s | Hotel App',
  },
  description: 'Hotel website migrated from PHP to Next.js + TypeScript',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link
          href="https://fonts.googleapis.com/css?family=Crimson+Text:300,400,700|Rubik:300,400,700,900"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/asset/css/styles-merged.css" />
        <link rel="stylesheet" href="/asset/css/style.min.css" />
        <link rel="stylesheet" href="/asset/css/custom.css" />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <script src="/asset/js/scripts.min.js" />
        <script src="/asset/js/main.min.js" />
        <script src="/asset/js/custom.js" />
      </body>
    </html>
  );
}