import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Home, ChevronRight, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import GaleriClient from './GaleriClient';
import type { GalleryAlbum } from '@/lib/supabase/types';

export interface AlbumWithCount extends GalleryAlbum {
  photo_count: number;
}

export default async function GalleryPage() {
  const supabase = await createClient();

  // Fetch albums with photo count using a join
  const { data: albums } = await supabase
    .from('gallery_albums')
    .select(`
      *,
      gallery_photos(count)
    `)
    .order('event_date', { ascending: false });

  // Transform the data to include photo_count
  const albumsWithCount: AlbumWithCount[] = (albums || []).map((album: any) => ({
    id: album.id,
    title: album.title,
    description: album.description,
    cover_url: album.cover_url,
    event_date: album.event_date,
    category: album.category,
    created_at: album.created_at,
    photo_count: album.gallery_photos?.[0]?.count || 0,
  }));

  return (
    <div className="flex flex-col min-h-screen bg-[#F3F4F6]">
      <Navbar />

      <main className="flex-grow">
        {/* Modern Hero Section */}
        <section className="relative overflow-hidden pt-40 pb-20 bg-[#FAFAFA]">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 flex justify-between px-4 md:px-8 lg:px-16">
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
            </div>
          </div>

          <div className="container mx-auto px-4 relative z-10 text-center">
            <div>
              {/* Breadcrumb */}
              <nav className="flex justify-center items-center text-gray-500 text-sm font-medium mb-8">
                <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
                  <Home size={16} />
                  Beranda
                  <ChevronRight size={16} className="text-gray-300" />
                  <span className="text-gray-900">Galeri</span>
                </Link>
              </nav>

              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-6">
                <span className="text-sm font-semibold text-black">Dokumentasi & Arsip</span>
              </span>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                <span className="text-gray-900">Galeri</span>{' '}
                <span className="text-gray-400">Kegiatan</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
                Menyimpan kenangan dan momen berharga kebersamaan keluarga besar IKPMJ dalam setiap langkah perjalanan.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 md:py-24 px-4 relative bg-[#F3F4F6]">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 flex justify-between px-4 md:px-8 lg:px-16">
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
            </div>
          </div>

          <div className="container mx-auto max-w-7xl relative z-10">
            <GaleriClient initialData={albumsWithCount} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
