import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Banner from '@/components/Banner';
import { AboutSection, ServicesSection, AlumniSection, CTASection } from '@/components/home';
import CampusArea from '@/components/CampusArea';
import EventsArea from '@/components/EventsArea';

export const metadata: Metadata = {
  title: 'IKPMJ - Ikatan Keluarga Pelajar dan Mahasiswa Jember di Yogyakarta',
  description: 'Ikatan Keluarga Pelajar dan Mahasiswa Jember di Yogyakarta - Wadah kekeluargaan mahasiswa Jember sejak 1968',
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Banner />
        <AboutSection />
        <ServicesSection />
        <AlumniSection />
        <CTASection />
        <CampusArea />
        <EventsArea />
      </main>
      <Footer />
    </>
  );
}
