import React from 'react';
import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GoTop from '@/components/GoTop';
import AlumniHero from '@/components/alumni/AlumniHero';
import AlumniList from '@/components/alumni/AlumniList';

export const metadata: Metadata = {
  title: 'Alumni - IKPMJ',
  description: 'Daftar Alumni Ikatan Keluarga Pelajar Mahasiswa Jember (IKPMJ) yang tersebar di berbagai universitas dan bidang karir.',
};

export default function AlumniPage() {
  return (
    <>
      <Navbar />
      
      <main>
        <AlumniHero />
        <AlumniList />
      </main>
      
      <Footer />
      <GoTop />
    </>
  );
}
