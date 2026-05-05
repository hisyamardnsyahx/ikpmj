'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Mail } from 'lucide-react';

interface PengurusData {
  nama: string;
  jabatan: string;
  foto: string;
  sosmed?: {
    instagram?: string;
    linkedin?: string;
    email?: string;
  };
}

const pengurusInti: PengurusData[] = [
  {
    nama: 'Fachreza Abi Syahputra',
    jabatan: 'Ketua Umum',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      email: 'ketua@ikpmj.org'
    }
  },
  {
    nama: 'Fajar Rizky Hermawan',
    jabatan: 'Wakil Ketua Internal',
    foto: '/img/placeholder-person.svg',
  },
  {
    nama: 'Raizal Marandi',
    jabatan: 'Wakil Ketua Eksternal',
    foto: '/img/placeholder-person.svg',
  },
  {
    nama: 'Limbu Nisha Aulia Margareta',
    jabatan: 'Sekretaris 1',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      email: 'sekretaris@ikpmj.org'
    }
  },
  {
    nama: 'Imelia Putika Sari',
    jabatan: 'Sekretaris 2',
    foto: '/img/placeholder-person.svg',
  },
  {
    nama: 'Dela Indy Rindiani',
    jabatan: 'Bendahara 1',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      email: 'bendahara@ikpmj.org'
    }
  },
  {
    nama: 'Jasmine Edien Arija',
    jabatan: 'Bendahara 2',
    foto: '/img/placeholder-person.svg',
  }
];

const OrgCard = ({ data, variant = 'default' }: { data: PengurusData, variant?: 'default' | 'featured' }) => {
  const isFeatured = variant === 'featured';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`relative group flex flex-col items-center bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border transition-all duration-300 hover:border-blue-300 shadow-sm hover:shadow-lg will-change-transform ${
        isFeatured ? 'w-56 md:w-72 lg:w-80 border-blue-200 bg-blue-50/50' : 'w-48 md:w-56 lg:w-64 border-gray-200'
      }`}
    >
      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl md:rounded-2xl pointer-events-none" />

      <div className={`relative mb-4 md:mb-6 overflow-hidden rounded-full border-2 border-gray-200 group-hover:border-blue-300 transition-colors ${
        isFeatured ? 'h-24 w-24 md:h-32 md:w-32 lg:h-40 lg:w-40' : 'h-16 w-16 md:h-20 md:w-20 lg:h-24 lg:w-24'
      }`}>
        <Image
          src={data.foto}
          alt={data.nama}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="text-center relative z-10">
        <h3 className={`font-bold text-gray-900 group-hover:text-blue-600 transition-colors ${isFeatured ? 'text-base md:text-lg lg:text-xl' : 'text-sm md:text-base'}`}>
          {data.nama}
        </h3>
        <span className={`block mt-1 md:mt-2 font-medium tracking-wide ${isFeatured ? 'text-blue-600 text-sm md:text-base' : 'text-gray-500 text-xs md:text-sm'}`}>
          {data.jabatan}
        </span>
      </div>

      <div className="mt-4 md:mt-6 flex space-x-3 md:space-x-4 relative z-10">
        {data.sosmed?.instagram && (
          <a href={data.sosmed.instagram} className="text-gray-400 hover:text-blue-600 hover:scale-110 transition-all">
            <Instagram size={16} className="md:hidden" />
            <Instagram size={18} className="hidden md:block" />
          </a>
        )}
        {data.sosmed?.linkedin && (
          <a href={data.sosmed.linkedin} className="text-gray-400 hover:text-blue-600 hover:scale-110 transition-all">
            <Linkedin size={16} className="md:hidden" />
            <Linkedin size={18} className="hidden md:block" />
          </a>
        )}
        {data.sosmed?.email && (
          <a href={`mailto:${data.sosmed.email}`} className="text-gray-400 hover:text-blue-600 hover:scale-110 transition-all">
            <Mail size={16} className="md:hidden" />
            <Mail size={18} className="hidden md:block" />
          </a>
        )}
      </div>
    </motion.div>
  );
};

const StrukturOrganisasi = () => {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden bg-white">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16 lg:mb-20 max-w-2xl mx-auto"
        >
          <span className="text-blue-600 font-mono text-xs md:text-sm uppercase tracking-[0.2em] mb-3 md:mb-4 block">Kepengurusan</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">Pengurus Inti</h2>
          <p className="text-gray-500 text-sm md:text-base">
            Dibalik berjalannya roda organisasi IKPMJ, terdapat tim solid yang berdedikasi penuh untuk melayani dan berkarya.
          </p>
        </motion.div>

        <div className="flex flex-col items-center space-y-10 md:space-y-16">
          {/* Level 1: Ketua Umum */}
          <div className="relative z-10">
            <OrgCard data={pengurusInti[0]} variant="featured" />
            <div className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 h-12 md:h-16 w-px bg-gradient-to-b from-blue-200 to-gray-200"></div>
          </div>

          {/* Level 2: Wakil Ketua */}
          <div className="relative w-full max-w-4xl">
            {/* Connector Line Horizontal */}
            <div className="hidden md:block absolute -top-12 md:-top-16 left-1/2 -translate-x-1/2 w-[60%] lg:w-[50%] h-12 md:h-16 border-t border-r border-l border-gray-200 rounded-t-3xl"></div>

            <div className="flex flex-col sm:flex-row justify-center sm:justify-around gap-6 md:gap-8">
              <div className="flex flex-col items-center">
                <OrgCard data={pengurusInti[1]} />
                <div className="hidden md:block h-12 md:h-16 w-px bg-gradient-to-b from-gray-200 to-transparent mt-0"></div>
              </div>
              <div className="flex flex-col items-center">
                <OrgCard data={pengurusInti[2]} />
                <div className="hidden md:block h-12 md:h-16 w-px bg-gradient-to-b from-gray-200 to-transparent mt-0"></div>
              </div>
            </div>
          </div>

          {/* Level 3: Sekretaris & Bendahara */}
          <div className="relative w-full max-w-6xl">
             {/* Connector for Level 3 */}
             <div className="hidden md:block absolute -top-12 md:-top-16 left-1/2 -translate-x-1/2 w-[80%] h-12 md:h-16 border-t border-gray-200"></div>

             {/* Vertical Connectors */}
             <div className="hidden md:block absolute -top-12 md:-top-16 left-[10%] h-12 md:h-16 w-px bg-gray-200"></div>
             <div className="hidden md:block absolute -top-12 md:-top-16 right-[10%] h-12 md:h-16 w-px bg-gray-200"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
              {/* Group Sekretaris */}
              <div className="flex flex-col items-center p-4 md:p-6 lg:p-8 bg-gray-50 rounded-2xl md:rounded-3xl border border-gray-200">
                <span className="inline-block px-3 md:px-4 py-1 md:py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] md:text-xs font-bold tracking-widest border border-blue-100 mb-4 md:mb-6">SEKRETARIS</span>
                <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                  <OrgCard data={pengurusInti[3]} />
                  <OrgCard data={pengurusInti[4]} />
                </div>
              </div>

              {/* Group Bendahara */}
              <div className="flex flex-col items-center p-4 md:p-6 lg:p-8 bg-gray-50 rounded-2xl md:rounded-3xl border border-gray-200">
                <span className="inline-block px-3 md:px-4 py-1 md:py-1.5 bg-amber-50 text-amber-600 rounded-full text-[10px] md:text-xs font-bold tracking-widest border border-amber-100 mb-4 md:mb-6">BENDAHARA</span>
                <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                  <OrgCard data={pengurusInti[5]} />
                  <OrgCard data={pengurusInti[6]} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StrukturOrganisasi;
