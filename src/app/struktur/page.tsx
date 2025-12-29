import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { createClient } from '@/lib/supabase/server';
import StrukturClient from './StrukturClient';

export default async function StrukturPage() {
  const supabase = await createClient();

  // Fetch active kabinet
  const { data: kabinetData } = await supabase
    .from('kabinet')
    .select('*')
    .eq('is_active', true)
    .single();

  if (!kabinetData) {
    return (
      <div className="min-h-screen bg-[#F3F4F6]">
        <Navbar />
        <main className="container mx-auto px-4 py-40 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Struktur Tidak Ditemukan</h1>
          <p className="text-gray-500">Tidak ada kabinet aktif saat ini.</p>
        </main>
        <Footer />
      </div>
    );
  }

  // Fetch pengurus for active kabinet
  const { data: pengurus } = await supabase
    .from('pengurus')
    .select('*')
    .eq('kabinet_id', kabinetData.id)
    .order('order', { ascending: true });

  // Fetch divisions for active kabinet
  const { data: divisions } = await supabase
    .from('divisions')
    .select('*')
    .eq('kabinet_id', kabinetData.id)
    .order('order', { ascending: true });

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Navbar />
      <StrukturClient
        initialKabinet={kabinetData}
        initialPengurus={pengurus || []}
        initialDivisions={divisions || []}
      />
      <Footer />
    </div>
  );
}
