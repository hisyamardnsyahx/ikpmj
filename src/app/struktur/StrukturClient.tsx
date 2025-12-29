'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Instagram,
  Linkedin,
  Mail,
  BookOpen,
  Heart,
  Palette,
  Trophy,
  Globe,
  FileText,
  Camera,
  ArrowRight,
  User
} from 'lucide-react';
import type { Kabinet, Pengurus, Division } from '@/lib/supabase/types';
import { useRealtime } from '@/hooks/useRealtime';

// Icon mapping for divisions
const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Heart,
  Palette,
  Trophy,
  Globe,
  FileText,
  Camera
};

interface StrukturClientProps {
  initialKabinet: Kabinet;
  initialPengurus: Pengurus[];
  initialDivisions: Division[];
}

const OrgCard = ({ data, variant = 'default' }: { data: Pengurus; variant?: 'default' | 'featured' }) => {
  const isFeatured = variant === 'featured';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative group flex flex-col items-center bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-lg hover:border-blue-300 transition-all duration-300 ${
        isFeatured ? 'w-72 md:w-80 border-blue-200 bg-blue-50/50' : 'w-64'
      }`}
    >
      <div className={`relative mb-6 overflow-hidden rounded-full border-2 border-gray-100 group-hover:border-blue-300 transition-colors ${
        isFeatured ? 'h-32 w-32 md:h-40 md:w-40' : 'h-24 w-24'
      }`}>
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center text-gray-400">
             <User size={isFeatured ? 48 : 32} />
        </div>
        {data.foto_url && (
          <Image
            src={data.foto_url}
            alt={data.nama}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
               e.currentTarget.style.opacity = '0';
            }}
          />
        )}
      </div>

      <div className="text-center relative z-10">
        <h3 className={`font-bold text-gray-900 group-hover:text-blue-600 transition-colors ${isFeatured ? 'text-lg md:text-xl' : 'text-base'}`}>
          {data.nama}
        </h3>
        <span className={`block mt-2 font-medium tracking-wide ${isFeatured ? 'text-blue-600' : 'text-gray-500 text-sm'}`}>
          {data.jabatan}
        </span>
      </div>

      <div className="mt-6 flex space-x-4 relative z-10">
        {data.instagram && (
          <a href={data.instagram} className="text-gray-400 hover:text-pink-500 hover:scale-110 transition-all">
            <Instagram size={18} />
          </a>
        )}
        {data.linkedin && (
          <a href={data.linkedin} className="text-gray-400 hover:text-blue-600 hover:scale-110 transition-all">
            <Linkedin size={18} />
          </a>
        )}
        {data.email && (
          <a href={`mailto:${data.email}`} className="text-gray-400 hover:text-blue-600 hover:scale-110 transition-all">
            <Mail size={18} />
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default function StrukturClient({ initialKabinet, initialPengurus, initialDivisions }: StrukturClientProps) {
  const kabinetData = useRealtime<Kabinet>('kabinet', [initialKabinet]);
  const pengurus = useRealtime<Pengurus>('pengurus', initialPengurus, { column: 'order', ascending: true });
  const divisions = useRealtime<Division>('divisions', initialDivisions, { column: 'order', ascending: true });

  const kabinet = kabinetData[0] || initialKabinet;

  // Organize pengurus by role
  const ketuaUmum = pengurus.find(p => p.jabatan === 'Ketua Umum');
  const wakilKetua = pengurus.filter(p => p.jabatan.includes('Wakil Ketua'));
  const sekretaris = pengurus.filter(p => p.jabatan.includes('Sekretaris'));
  const bendahara = pengurus.filter(p => p.jabatan.includes('Bendahara'));

  return (
    <main>
      {/* HERO SECTION */}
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

        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-8">
              <span className="text-sm font-semibold text-black tracking-wide">
                Periode {kabinet.year_start}-{kabinet.year_end}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="mb-6 text-5xl md:text-7xl font-bold tracking-tight">
              <span className="text-gray-900">Struktur</span>{' '}
              <span className="text-gray-400">Organisasi</span>
            </h1>

            <h2 className="mb-10 text-xl md:text-2xl text-gray-500 font-light tracking-wide">
              Kabinet <span className="text-gray-900 font-medium">{kabinet.name}</span>
            </h2>
          </motion.div>
        </div>
      </section>

      {/* ORGANIZATIONAL CHART SECTION */}
      <section className="py-24 relative overflow-hidden bg-[#F3F4F6]">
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

        <div className="container mx-auto px-4 relative z-10">

          {/* HEAD */}
          <div className="flex flex-col items-center space-y-16">
            {/* Level 1: Ketua Umum */}
            {ketuaUmum && (
              <div className="relative z-10">
                <OrgCard data={ketuaUmum} variant="featured" />
                <div className="absolute top-full left-1/2 -translate-x-1/2 h-16 w-px bg-gradient-to-b from-blue-300 to-gray-200"></div>
              </div>
            )}

            {/* Level 2: Wakil Ketua */}
            {wakilKetua.length > 0 && (
              <div className="relative w-full max-w-4xl">
                {/* Connector Line Horizontal */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[calc(100%-16rem)] md:w-[60%] h-16 border-t border-r border-l border-blue-200 rounded-t-3xl"></div>

                <div className="flex flex-col md:flex-row justify-center md:justify-around gap-12 md:gap-8">
                  {wakilKetua.map((pengurus) => (
                    <div key={pengurus.id} className="flex flex-col items-center">
                      <OrgCard data={pengurus} />
                      <div className="hidden md:block h-16 w-px bg-gradient-to-b from-blue-200 to-transparent mt-0"></div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Level 3: Sekretaris & Bendahara */}
            <div className="relative w-full max-w-6xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Group Sekretaris */}
                {sekretaris.length > 0 && (
                  <div className="flex flex-col md:flex-row gap-6 justify-center items-center p-8 bg-white rounded-3xl border border-gray-200 shadow-sm relative">
                    <div className="absolute -top-4 left-8 bg-[#F3F4F6] px-3">
                      <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold uppercase tracking-widest">Sekretaris</span>
                    </div>
                    {sekretaris.map((pengurus) => (
                      <OrgCard key={pengurus.id} data={pengurus} />
                    ))}
                  </div>
                )}

                {/* Group Bendahara */}
                {bendahara.length > 0 && (
                  <div className="flex flex-col md:flex-row gap-6 justify-center items-center p-8 bg-white rounded-3xl border border-gray-200 shadow-sm relative">
                    <div className="absolute -top-4 left-8 bg-[#F3F4F6] px-3">
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-600 text-xs font-semibold uppercase tracking-widest">Bendahara</span>
                    </div>
                    {bendahara.map((pengurus) => (
                      <OrgCard key={pengurus.id} data={pengurus} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIVISIONS SECTION */}
      <section className="py-24 relative bg-[#FAFAFA]">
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

        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-6">
                <span className="text-sm font-semibold text-black">Struktur Divisi</span>
              </span>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Divisi & <span className="text-gray-400">Departemen</span>
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-gray-500 mt-6">
                Bergerak sinergis dalam berbagai bidang untuk mencapai visi misi organisasi
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((division, index) => {
              const IconComponent = division.icon ? (iconMap[division.icon] || BookOpen) : BookOpen;
              return (
                <motion.div
                  key={division.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-8 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
                >
                  <div className="relative z-10">
                    <div
                      className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: division.bg_color || 'bg-blue-100',
                        color: division.accent_color || 'text-blue-600'
                      }}
                    >
                      <IconComponent size={26} strokeWidth={2} />
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {division.name}
                    </h3>

                    <p className="mb-8 text-gray-500 leading-relaxed text-sm">
                      {division.description}
                    </p>

                    <div className="flex items-center text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors cursor-pointer w-fit">
                      <span>Lihat Program</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 relative bg-[#F3F4F6]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl border border-gray-200 p-12 shadow-sm"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-6">
                <span className="text-sm font-semibold text-black">Bergabung Bersama Kami</span>
              </span>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Tertarik Menjadi Bagian dari <span className="text-gray-400">IKPMJ?</span>
              </h3>
              <p className="text-gray-500 mb-8 max-w-2xl mx-auto">
                Mari bergabung dan berkontribusi bersama keluarga besar IKPMJ dalam berbagai kegiatan positif.
              </p>
              <button className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25">
                <span>Hubungi Kami</span>
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
