import './globals.css';
import Script from 'next/script';
import dynamic from 'next/dynamic';
import type { Metadata } from 'next';
import AOSProvider from '@/components/AOSProvider';
import ErrorBoundary from '@/components/ErrorBoundary';

// Dynamic import GoTop to prevent hydration mismatch (uses window.scrollY)
const GoTop = dynamic(() => import('@/components/GoTop'), { ssr: false });

export const metadata: Metadata = {
  title: {
    default: 'IKPMJ - Ikatan Keluarga Pelajar Mahasiswa Jember di Yogyakarta',
    template: '%s | IKPMJ'
  },
  description: 'IKPMJ adalah organisasi kekeluargaan yang mewadahi pelajar dan mahasiswa asal Jember di Yogyakarta sejak 1968. Kabinet Rindang Asa 2024-2025.',
  keywords: ['IKPMJ', 'Jember', 'Yogyakarta', 'mahasiswa', 'pelajar', 'organisasi', 'Rindang Asa', 'komunitas'],
  authors: [{ name: 'IKPMJ' }],
  creator: 'IKPMJ',
  publisher: 'IKPMJ',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ikpmj.org'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'IKPMJ - Ikatan Keluarga Pelajar Mahasiswa Jember di Yogyakarta',
    description: 'Organisasi kekeluargaan mahasiswa Jember di Yogyakarta sejak 1968. Kabinet Rindang Asa - Harapan yang Teduh.',
    url: 'https://ikpmj.org',
    siteName: 'IKPMJ',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: '/img/IKPMJ.png',
        width: 1200,
        height: 630,
        alt: 'IKPMJ - Ikatan Keluarga Pelajar Mahasiswa Jember',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IKPMJ - Mahasiswa Jember di Yogyakarta',
    description: 'Organisasi kekeluargaan mahasiswa Jember di Yogyakarta sejak 1968.',
    images: ['/img/IKPMJ.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/img/favicon.png',
    shortcut: '/img/favicon.png',
    apple: '/img/IKPMJ.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* Link CSS yang dikelompokkan dengan baik */}
        <link rel="stylesheet" href="/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/boxicons.min.css" />
        <link rel="stylesheet" href="/css/aos.css" />
        <link rel="stylesheet" href="/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/css/flaticon.css" />
        <link rel="stylesheet" href="/css/magnific-popup.min.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/header.css" />
        <link rel="stylesheet" href="/css/struktur.css" />
        <link rel="stylesheet" href="/css/kabinet.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="icon" type="image/png" href="/img/favicon.png" />
      </head>
      <body>
        <AOSProvider>
          <ErrorBoundary>
            {children}
            <GoTop />
          </ErrorBoundary>
        </AOSProvider>

        {/* Scripts yang diurutkan dengan benar */}
        <Script src="/js/jquery.min.js" strategy="beforeInteractive" />
        {/* Bootstrap JS removed as requested */}
        {/* AOS JS removed - replaced by AOSProvider */}
        <Script src="/js/owl.carousel.min.js" strategy="afterInteractive" />
        <Script src="/js/magnific-popup.min.js" strategy="afterInteractive" />
        {/* main.js cleaned up to only contain carousel/popup/faq logic */}
        <Script src="/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
