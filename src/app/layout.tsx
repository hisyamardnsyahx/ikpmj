import './globals.css';
import type { Metadata } from 'next';
import LenisProvider from '@/components/LenisProvider';

export const metadata: Metadata = {
  title: {
    default: 'IKPMJ - Ikatan Keluarga Pelajar Mahasiswa Jember',
    template: '%s | IKPMJ'
  },
  description: 'Komunitas mahasiswa Jember di Yogyakarta sejak 1968. Membangun kebersamaan, menginspirasi generasi.',
  keywords: ['IKPMJ', 'Jember', 'Yogyakarta', 'mahasiswa', 'komunitas', 'organisasi'],
  authors: [{ name: 'IKPMJ' }],
  metadataBase: new URL('https://ikpmj.org'),
  openGraph: {
    title: 'IKPMJ - Komunitas Mahasiswa Jember di Yogyakarta',
    description: 'Membangun kebersamaan sejak 1968',
    url: 'https://ikpmj.org',
    siteName: 'IKPMJ',
    locale: 'id_ID',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/img/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="bg-gray-50 text-gray-900 antialiased">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
