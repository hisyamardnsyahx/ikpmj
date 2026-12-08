'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Quote, User, Users, Building, Calendar, Instagram, Linkedin, Mail } from 'lucide-react';

const LeaderCard = ({ name, role, major, origin, quote, delay, imageSrc }: {
  name: string;
  role: string;
  major: string;
  origin: string;
  quote: string;
  delay: number;
  imageSrc?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.4, delay, ease: "easeOut" }}
    className="group relative bg-white rounded-xl md:rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:-translate-y-2 shadow-sm hover:shadow-lg will-change-transform"
  >
    <div className="h-20 md:h-24 bg-gradient-to-r from-blue-500 to-blue-600"></div>
    <div className="px-4 md:px-6 relative pb-6 md:pb-8">
      <div className="relative -mt-10 md:-mt-12 mb-3 md:mb-4">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl md:rounded-2xl bg-white p-1 shadow-lg mx-auto transform group-hover:scale-105 transition-transform duration-300 border border-gray-200">
          <div className="w-full h-full rounded-lg md:rounded-xl overflow-hidden bg-gray-50 relative">
             {imageSrc ? (
                 <Image src={imageSrc} alt={name} width={100} height={100} className="object-cover w-full h-full" />
             ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <User size={32} className="md:hidden" />
                    <User size={40} className="hidden md:block" />
                </div>
             )}
          </div>
        </div>
      </div>

      <div className="text-center mb-4 md:mb-6">
        <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{name}</h3>
        <p className="text-[10px] md:text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">{role}</p>
        <div className="flex items-center justify-center gap-2 text-[10px] md:text-xs text-gray-500 mb-1">
          <span>{major}</span>
          <span>•</span>
          <span>{origin}</span>
        </div>
      </div>

      <div className="relative bg-gray-50 rounded-lg md:rounded-xl p-3 md:p-4 mb-4 md:mb-6 border border-gray-100">
        <Quote className="absolute top-2 left-2 text-blue-200 w-5 h-5 md:w-6 md:h-6 -scale-x-100" />
        <p className="text-center text-xs md:text-sm text-gray-500 italic relative z-10 px-2 pt-1">
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      <div className="flex justify-center gap-2 md:gap-3">
        <button className="p-1.5 md:p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors border border-gray-200">
          <Instagram size={14} className="md:hidden" />
          <Instagram size={16} className="hidden md:block" />
        </button>
        <button className="p-1.5 md:p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors border border-gray-200">
          <Linkedin size={14} className="md:hidden" />
          <Linkedin size={16} className="hidden md:block" />
        </button>
        <button className="p-1.5 md:p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors border border-gray-200">
          <Mail size={14} className="md:hidden" />
          <Mail size={16} className="hidden md:block" />
        </button>
      </div>
    </div>
  </motion.div>
);

const StatItem = ({ number, label, icon: Icon }: { number: string; label: string; icon: React.ElementType }) => (
  <div className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg md:rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm">
    <div className="p-2 md:p-3 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
      <Icon size={20} className="md:hidden" />
      <Icon size={24} className="hidden md:block" />
    </div>
    <div>
      <div className="text-xl md:text-2xl font-bold text-gray-900">{number}</div>
      <div className="text-xs md:text-sm text-gray-500">{label}</div>
    </div>
  </div>
);

const KabinetInfo = () => {
  return (
    <section className="py-12 md:py-16 lg:py-20 relative overflow-hidden bg-gray-50">
      <div className="container mx-auto px-4 relative z-10">
        {/* Intro Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-32 md:w-40 h-32 md:h-40 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
            <div className="relative bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200 z-10 shadow-sm">
              <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
                 <div className="w-16 h-16 md:w-24 md:h-24 relative flex-shrink-0 bg-gray-50 rounded-full p-2 border border-gray-200">
                    <Image
                        src="/img/IKPMJ-DARK.png"
                        alt="Logo Kabinet"
                        width={96}
                        height={96}
                        className="object-contain"
                    />
                 </div>
                 <div>
                    <span className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-blue-50 text-blue-600 border border-blue-100 text-[10px] md:text-xs font-bold tracking-widest mb-2">
                        KABINET 2024-2025
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Rindang Asa</h2>
                 </div>
              </div>
              <div className="space-y-3 md:space-y-4 text-gray-500 leading-relaxed border-t border-gray-200 pt-4 md:pt-6 text-sm md:text-base">
                <p>
                  <strong className="text-blue-600">Rindang</strong> dimaknai sebagai pohon lebat yang memberikan keteduhan,
                  perlindungan, dan kenyamanan bagi setiap anggota yang bernaung di bawahnya.
                </p>
                <p>
                  <strong className="text-blue-600">Asa</strong> berarti harapan, yang menjadi kekuatan pendorong
                  agar seluruh anggota dapat tumbuh bersama dalam suasana yang mendukung.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-2 gap-3 md:gap-4"
          >
            <StatItem number="57" label="Tahun IKPMJ" icon={Calendar} />
            <StatItem number="7" label="Pengurus Inti" icon={Users} />
            <StatItem number="6" label="Departemen" icon={Building} />
            <StatItem number="200+" label="Anggota Aktif" icon={User} />
          </motion.div>
        </div>

        {/* Leaders Section */}
        <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-center mb-10 md:mb-16"
            >
                <span className="text-blue-600 font-mono text-xs md:text-sm uppercase tracking-[0.2em]">Leadership</span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Pimpinan Kabinet</h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
                <LeaderCard
                    name="Fachreza Abi Syahputra"
                    role="Ketua Umum"
                    major="Mahasiswa Jember"
                    origin="Jember"
                    quote="Mari wujudkan IKPMJ sebagai rumah yang teduh untuk tumbuh dan berproses bersama."
                    delay={0.1}
                    imageSrc="/img/placeholder-person.svg"
                />
                <LeaderCard
                    name="Fajar Rizky Hermawan"
                    role="Wakil Ketua Internal"
                    major="Mahasiswa Jember"
                    origin="Jember"
                    quote="Kekeluargaan adalah pondasi utama dalam membangun organisasi yang solid."
                    delay={0.2}
                    imageSrc="/img/placeholder-person.svg"
                />
                <LeaderCard
                    name="Raizal Marandi"
                    role="Wakil Ketua Eksternal"
                    major="Mahasiswa Jember"
                    origin="Jember"
                    quote="Kolaborasi dan sinergi dengan pihak luar akan membawa IKPMJ lebih berdaya."
                    delay={0.3}
                    imageSrc="/img/placeholder-person.svg"
                />
            </div>
        </div>
      </div>
    </section>
  );
};

export default KabinetInfo;
