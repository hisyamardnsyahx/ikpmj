'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, PartyPopper, HeartHandshake, Bus, Trophy, Music, MessageCircle, School, Award, CheckCircle2, Clock, Loader2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface ProgramKerja {
  id: number;
  nama: string;
  deskripsi: string;
  kategori: string;
  bulan: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  icon: React.ElementType;
  color: string;
}

const programKerjaList: ProgramKerja[] = [
  {
    id: 1,
    nama: 'Welcoming Party',
    deskripsi: 'Penyambutan mahasiswa baru asal Jember sekaligus pengenalan IKPMJ.',
    kategori: 'PSDM',
    bulan: 'September 2024',
    status: 'completed',
    icon: PartyPopper,
    color: 'text-blue-600 bg-blue-50'
  },
  {
    id: 2,
    nama: 'Makrab IKPMJ',
    deskripsi: 'Malam Keakraban untuk mempererat kekeluargaan antar anggota.',
    kategori: 'PSDM',
    bulan: 'Oktober 2024',
    status: 'completed',
    icon: UsersIcon,
    color: 'text-indigo-600 bg-indigo-50'
  },
  {
    id: 3,
    nama: 'Bernas (Berbagi Nasi)',
    deskripsi: 'Kegiatan sosial berbagi nasi bungkus setiap Selasa malam.',
    kategori: 'Pemas',
    bulan: 'Rutin Mingguan',
    status: 'ongoing',
    icon: HeartHandshake,
    color: 'text-red-600 bg-red-50'
  },
  {
    id: 4,
    nama: 'IKPMJ Ngeluyur',
    deskripsi: 'Kegiatan rekreasi bersama untuk menyegarkan pikiran dan keakraban.',
    kategori: 'Olahraga & Rekreasi',
    bulan: 'Desember 2024',
    status: 'completed',
    icon: Bus,
    color: 'text-orange-600 bg-orange-50'
  },
  {
    id: 5,
    nama: 'Sparing Olahraga',
    deskripsi: 'Latihan bersama futsal, badminton, basket, dan e-sport.',
    kategori: 'Olahraga',
    bulan: 'Rutin Bulanan',
    status: 'ongoing',
    icon: Trophy,
    color: 'text-amber-600 bg-amber-50'
  },
  {
    id: 6,
    nama: 'Latihan Patrol & Tari',
    deskripsi: 'Pelestarian kesenian khas Jember: musik patrol dan tari daerah.',
    kategori: 'Kesenian',
    bulan: 'Rutin Mingguan',
    status: 'ongoing',
    icon: Music,
    color: 'text-pink-600 bg-pink-50'
  },
  {
    id: 7,
    nama: 'SAPA RAMAH',
    deskripsi: 'Kegiatan sowan atau silaturahmi ke alumni-alumni IKPMJ.',
    kategori: 'Humas',
    bulan: 'Januari 2025',
    status: 'upcoming',
    icon: MessageCircle,
    color: 'text-cyan-600 bg-cyan-50'
  },
  {
    id: 8,
    nama: 'Sosialisasi Kampus',
    deskripsi: 'Kunjungan ke sekolah-sekolah di Jember untuk pengenalan kampus.',
    kategori: 'Humas',
    bulan: 'Februari 2025',
    status: 'upcoming',
    icon: School,
    color: 'text-teal-600 bg-teal-50'
  },
  {
    id: 9,
    nama: 'Awarding Night',
    deskripsi: 'Malam penghargaan dan perayaan ulang tahun IKPMJ.',
    kategori: 'PSDM',
    bulan: 'Juni 2025',
    status: 'upcoming',
    icon: Award,
    color: 'text-purple-600 bg-purple-50'
  }
];

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    )
}

const ProgramCard = ({ program, index }: { program: ProgramKerja; index: number }) => {
  const StatusIcon = {
    completed: CheckCircle2,
    ongoing: Loader2,
    upcoming: Clock
  }[program.status];

  const statusColor = {
    completed: "text-emerald-600 bg-emerald-50 border-emerald-200",
    ongoing: "text-blue-600 bg-blue-50 border-blue-200",
    upcoming: "text-orange-600 bg-orange-50 border-orange-200"
  }[program.status];

  const statusLabel = {
    completed: "Selesai",
    ongoing: "Berlangsung",
    upcoming: "Akan Datang"
  }[program.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      className="group flex flex-col bg-white rounded-xl md:rounded-2xl border border-gray-200 hover:border-blue-300 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden h-full hover:-translate-y-2 will-change-transform"
    >
      <div className="p-4 md:p-6 flex-grow">
        <div className="flex justify-between items-start mb-4 md:mb-6">
          <div className={`p-2 md:p-3 rounded-lg md:rounded-xl ${program.color} group-hover:scale-110 transition-transform duration-300 border border-gray-100`}>
            <program.icon size={20} className="md:hidden" />
            <program.icon size={24} className="hidden md:block" />
          </div>
          <span className="px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200 uppercase tracking-wide">
            {program.kategori}
          </span>
        </div>

        <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-blue-600 transition-colors">
          {program.nama}
        </h3>
        <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-3 md:mb-4">
          {program.deskripsi}
        </p>
      </div>

      <div className="px-4 md:px-6 py-3 md:py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-gray-500">
          <Calendar size={12} className="md:hidden" />
          <Calendar size={14} className="hidden md:block" />
          <span>{program.bulan}</span>
        </div>
        <div className={`flex items-center gap-1 md:gap-1.5 px-2 md:px-2.5 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-medium border ${statusColor}`}>
          <StatusIcon size={10} className={`md:hidden ${program.status === 'ongoing' ? 'animate-spin' : ''}`} />
          <StatusIcon size={12} className={`hidden md:block ${program.status === 'ongoing' ? 'animate-spin' : ''}`} />
          <span>{statusLabel}</span>
        </div>
      </div>
    </motion.div>
  );
};

const KabinetProgram = () => {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-blue-600 font-bold tracking-widest uppercase text-[10px] md:text-xs"
          >
            Agenda Kegiatan
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1, ease: "easeOut" }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3 md:mb-4"
          >
            Program Kerja Unggulan
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, ease: "easeOut" }}
            className="text-gray-500 text-sm md:text-base"
          >
            Berbagai inisiatif dan kegiatan yang dirancang untuk mengembangkan potensi anggota dan memberikan dampak positif bagi masyarakat.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {programKerjaList.map((program, index) => (
            <ProgramCard key={program.id} program={program} index={index} />
          ))}
        </div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ ease: "easeOut" }}
            className="mt-10 md:mt-16 text-center"
        >
            <div className="inline-flex flex-col items-center bg-white p-6 md:p-10 rounded-2xl md:rounded-3xl border border-gray-200 max-w-2xl mx-auto relative overflow-hidden shadow-sm">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-transparent opacity-50"></div>
                <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-2 relative z-10">Punya ide kolaborasi?</h4>
                <p className="text-gray-500 mb-4 md:mb-6 relative z-10 text-sm md:text-base">Kami sangat terbuka untuk bekerja sama dalam berbagai bentuk kegiatan positif.</p>
                <Link
                    href="/kontak"
                    className="relative z-10 inline-flex items-center gap-2 bg-blue-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg md:rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 hover:-translate-y-1 text-sm md:text-base"
                >
                    Hubungi Kami <ArrowRight size={16} className="md:hidden" /><ArrowRight size={18} className="hidden md:block" />
                </Link>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default KabinetProgram;
