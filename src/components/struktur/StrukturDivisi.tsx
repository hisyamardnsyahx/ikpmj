'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Heart,
  Palette,
  Trophy,
  Globe,
  FileText,
  Camera,
  ArrowRight
} from 'lucide-react';

const divisions = [
  {
    id: 'pendidikan',
    name: 'Divisi Pendidikan',
    description: 'Fokus pada pengembangan akademik, literasi, dan intelektual anggota serta masyarakat umum.',
    icon: BookOpen,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'group-hover:border-blue-300'
  },
  {
    id: 'sosial',
    name: 'Divisi Sosial',
    description: 'Mengelola kegiatan sosial kemasyarakatan dan kepedulian terhadap sesama.',
    icon: Heart,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'group-hover:border-rose-300'
  },
  {
    id: 'minat-bakat',
    name: 'Divisi Minat & Bakat',
    description: 'Mewadahi dan mengembangkan potensi non-akademik anggota dalam bidang seni dan kreativitas.',
    icon: Palette,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'group-hover:border-purple-300'
  },
  {
    id: 'olahraga',
    name: 'Divisi Olahraga',
    description: 'Memfasilitasi kegiatan olahraga untuk menjaga kesehatan dan sportivitas anggota.',
    icon: Trophy,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'group-hover:border-amber-300'
  },
  {
    id: 'hubungan-luar',
    name: 'Divisi Hubungan Luar',
    description: 'Membangun jejaring dan kerjasama dengan organisasi eksternal serta alumni.',
    icon: Globe,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'group-hover:border-emerald-300'
  },
  {
    id: 'kesekretariatan',
    name: 'Divisi Kesekretariatan',
    description: 'Mengelola administrasi, surat-menyurat, dan inventaris organisasi.',
    icon: FileText,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'group-hover:border-orange-300'
  },
  {
    id: 'media-kreatif',
    name: 'Divisi Media & Kreatif',
    description: 'Bertanggung jawab atas branding, publikasi, dan dokumentasi kegiatan organisasi.',
    icon: Camera,
    color: 'text-pink-600',
    bg: 'bg-pink-50',
    border: 'group-hover:border-pink-300'
  }
];

const StrukturDivisi = () => {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-10 md:mb-16 lg:mb-20 text-center"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Divisi & Departemen
          </h2>
          <div className="h-1 w-16 md:w-20 bg-blue-600 mx-auto mt-4 md:mt-6 mb-4 md:mb-6 rounded-full"></div>
          <p className="max-w-2xl mx-auto text-sm md:text-base lg:text-lg text-gray-500">
            Bergerak sinergis dalam berbagai bidang untuk mencapai visi misi organisasi
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {divisions.map((division, index) => {
            const Icon = division.icon;
            return (
              <motion.div
                key={division.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
                className={`group relative overflow-hidden rounded-xl md:rounded-2xl border border-gray-200 bg-white p-5 md:p-6 lg:p-8 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg will-change-transform ${division.border}`}
              >
                {/* Decorative Background */}
                <div className={`absolute -right-8 md:-right-12 -top-8 md:-top-12 h-28 md:h-40 w-28 md:w-40 rounded-full ${division.bg} blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100`} />

                <div className="relative z-10">
                  <div className={`mb-4 md:mb-6 inline-flex h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 items-center justify-center rounded-lg md:rounded-xl lg:rounded-2xl ${division.bg} ${division.color} border border-gray-100`}>
                    <Icon size={20} strokeWidth={2} className="md:hidden" />
                    <Icon size={24} strokeWidth={2} className="hidden md:block lg:hidden" />
                    <Icon size={26} strokeWidth={2} className="hidden lg:block" />
                  </div>

                  <h3 className="mb-2 md:mb-3 text-base md:text-lg lg:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {division.name}
                  </h3>

                  <p className="mb-6 md:mb-8 text-gray-500 leading-relaxed text-xs md:text-sm">
                    {division.description}
                  </p>

                  <div className="flex items-center text-xs md:text-sm font-semibold text-gray-600 group-hover:text-blue-600 transition-colors cursor-pointer w-fit">
                    <span>Lihat Program</span>
                    <ArrowRight className="ml-1.5 md:ml-2 h-3.5 w-3.5 md:h-4 md:w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StrukturDivisi;
