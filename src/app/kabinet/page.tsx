import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GoTop from '@/components/GoTop';
import KabinetHero from '@/components/kabinet/KabinetHero';
import KabinetInfo from '@/components/kabinet/KabinetInfo';
import KabinetVisiMisi from '@/components/kabinet/KabinetVisiMisi';
import KabinetProgram from '@/components/kabinet/KabinetProgram';

export const metadata: Metadata = {
  title: 'Kabinet Rindang Asa - IKPMJ 2024/2025',
  description: 'Kabinet Rindang Asa IKPMJ Periode 2024-2025 dengan filosofi Harapan yang Teduh.',
};

export default function KabinetPage() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <KabinetHero />

        {/* Kabinet Info */}
        <KabinetInfo />

        {/* Visi Misi Kabinet */}
        <KabinetVisiMisi />

        {/* Program Kerja */}
        <KabinetProgram />
      </main>

      {/* Footer */}
      <Footer />

      {/* Go Top Button */}
      <GoTop />
    </>
  );
}
