import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GoTop from '@/components/GoTop';
import StrukturHero from '@/components/struktur/StrukturHero';
import StrukturOrganisasi from '@/components/struktur/StrukturOrganisasi';
import StrukturDivisi from '@/components/struktur/StrukturDivisi';

export const metadata: Metadata = {
  title: 'Struktur Organisasi - IKPMJ',
  description: 'Struktur Organisasi Ikatan Keluarga Pelajar dan Mahasiswa Jember di Yogyakarta',
};

export default function StrukturPage() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <StrukturHero />

        {/* Struktur Organisasi */}
        <StrukturOrganisasi />

        {/* Divisi & Departemen */}
        <StrukturDivisi />
      </main>

      {/* Footer */}
      <Footer />

      {/* Go Top Button */}
      <GoTop />
    </>
  );
}
