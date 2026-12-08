'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Quote,
  User,
  Users,
  Building,
  Calendar,
  Mail,
  PartyPopper,
  HeartHandshake,
  Bus,
  Trophy,
  Music,
  MessageCircle,
  School,
  Award,
  CheckCircle2,
  Clock,
  Loader2,
  ArrowRight,
  Check,
  Target,
  Lightbulb,
  Heart,
  Briefcase,
  BookOpen,
  Palette,
  Globe,
  FileText,
  Camera
} from 'lucide-react';
import type { Kabinet, Program, Pengurus } from '@/lib/supabase/types';
import { useRealtime } from '@/hooks/useRealtime';

// Icon mapping for programs
const iconMap: Record<string, React.ElementType> = {
  PartyPopper,
  Users,
  HeartHandshake,
  Bus,
  Trophy,
  Music,
  MessageCircle,
  School,
  Award,
  BookOpen,
  Heart,
  Palette,
  Globe,
  FileText,
  Camera,
  Briefcase
};

interface KabinetClientProps {
  initialKabinet: Kabinet;
  initialPrograms: Program[];
  initialPengurus: Pengurus[];
}

const LeaderCard = ({ pengurus, delay }: { pengurus: Pengurus; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 hover:-translate-y-2"
  >
    <div className="h-24 bg-gradient-to-r from-blue-500 to-blue-600"></div>
    <div className="px-6 relative pb-8">
      <div className="relative -mt-12 mb-4">
        <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-lg mx-auto transform group-hover:scale-105 transition-transform duration-300 border border-gray-100">
          <div className="w-full h-full rounded-xl overflow-hidden bg-gray-100 relative flex items-center justify-center">
             {pengurus.foto_url ? (
                 <Image src={pengurus.foto_url} alt={pengurus.nama} width={100} height={100} className="object-cover w-full h-full" />
             ) : (
                <User size={40} className="text-gray-400" />
             )}
          </div>
        </div>
      </div>

      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{pengurus.nama}</h3>
        <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">{pengurus.jabatan}</p>
        <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mb-1">
          <span>Mahasiswa Jember</span>
          <span>•</span>
          <span>Jember</span>
        </div>
      </div>

      {pengurus.quote && (
        <div className="relative bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
          <Quote className="absolute top-2 left-2 text-blue-200 w-6 h-6 -scale-x-100" />
          <p className="text-center text-sm text-gray-600 italic relative z-10 px-2 pt-1">
            &ldquo;{pengurus.quote}&rdquo;
          </p>
        </div>
      )}

      <div className="flex justify-center gap-3">
        {pengurus.email && (
          <a href={`mailto:${pengurus.email}`} className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors">
            <Mail size={16} />
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

const StatItem = ({ number, label, icon: Icon }: { number: string; label: string; icon: React.ElementType }) => (
  <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all">
    <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
      <Icon size={24} />
    </div>
    <div>
      <div className="text-2xl font-bold text-gray-900">{number}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  </div>
);

const MisiItem = ({ text, delay }: { text: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
  >
    <div className="flex-shrink-0 mt-1 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
      <Check size={14} strokeWidth={3} />
    </div>
    <span className="text-gray-600 font-medium leading-relaxed">{text}</span>
  </motion.div>
);

const ValueCard = ({ icon: Icon, title, desc, delay }: { icon: React.ElementType; title: string; desc: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 hover:border-blue-200"
  >
    <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
      <Icon size={24} />
    </div>
    <h4 className="text-lg font-bold text-gray-900 mb-2">{title}</h4>
    <p className="text-sm text-gray-500">{desc}</p>
  </motion.div>
);

const ProgramCard = ({ program, index }: { program: Program; index: number }) => {
  const IconComponent = program.icon ? (iconMap[program.icon] || Users) : Users;

  const StatusIcon = {
    completed: CheckCircle2,
    ongoing: Loader2,
    upcoming: Clock
  }[program.status];

  const statusColor = {
    completed: "text-green-600 bg-green-100 border-green-200",
    ongoing: "text-blue-600 bg-blue-100 border-blue-200",
    upcoming: "text-amber-600 bg-amber-100 border-amber-200"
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
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 overflow-hidden h-full hover:-translate-y-2"
    >
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-6">
          <div className={`p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`} style={{
            color: program.color || 'text-blue-600',
            backgroundColor: program.bg_color || 'bg-blue-100'
          }}>
            <IconComponent size={24} />
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 uppercase tracking-wide">
            {program.kategori}
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
          {program.nama}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4">
          {program.deskripsi}
        </p>
      </div>

      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Calendar size={14} />
          <span>{program.bulan}</span>
        </div>
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusColor}`}>
          <StatusIcon size={12} className={program.status === 'ongoing' ? 'animate-spin' : ''} />
          <span>{statusLabel}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default function KabinetClient({ initialKabinet, initialPrograms, initialPengurus }: KabinetClientProps) {
  const kabinetData = useRealtime<Kabinet>('kabinet', [initialKabinet]);
  const programs = useRealtime<Program>('programs', initialPrograms, { column: 'order', ascending: true });
  const pengurus = useRealtime<Pengurus>('pengurus', initialPengurus, { column: 'order', ascending: true });

  const kabinet = kabinetData[0] || initialKabinet;
  const misiList = kabinet.misi || [];

  // Filter pengurus for leaders shown on kabinet page
  const leaders = pengurus.filter(p =>
    p.jabatan === 'Ketua Umum' ||
    p.jabatan === 'Wakil Ketua Internal' ||
    p.jabatan === 'Wakil Ketua Eksternal'
  ).slice(0, 3);

  return (
    <main>
      {/* HERO */}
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
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-8">
              <span className="text-sm font-semibold text-black tracking-wide">
                Official Cabinet
              </span>
            </span>

            {/* Main Title */}
            <h1 className="mb-6 text-5xl md:text-7xl font-bold tracking-tight">
              <span className="text-gray-900">Kabinet</span>{' '}
              <span className="text-gray-400">{kabinet.name}</span>
            </h1>

            <p className="mb-10 text-xl md:text-2xl text-gray-500 font-light tracking-wide max-w-2xl mx-auto">
              {kabinet.tagline || 'Mewujudkan IKPMJ sebagai rumah yang teduh untuk tumbuh dan berproses bersama dalam semangat kekeluargaan.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* INFO SECTION */}
      <section className="py-20 relative overflow-hidden bg-[#F3F4F6]">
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
          {/* Intro Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative bg-white rounded-3xl p-8 border border-gray-200 shadow-sm z-10">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 relative flex-shrink-0 bg-gray-100 rounded-full p-2 border border-gray-200">
                    <Image
                      src={kabinet.logo_url || "/img/IKPMJ-DARK.png"}
                      alt="Logo Kabinet"
                      width={96}
                      height={96}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-600 text-xs font-bold tracking-widest mb-2">
                      KABINET {kabinet.year_start}-{kabinet.year_end}
                    </span>
                    <h2 className="text-3xl font-bold text-gray-900">{kabinet.name}</h2>
                  </div>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-6">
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
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <StatItem number="57" label="Tahun IKPMJ" icon={Calendar} />
              <StatItem number={pengurus.length.toString()} label="Pengurus" icon={Users} />
              <StatItem number="6" label="Departemen" icon={Building} />
              <StatItem number="200+" label="Anggota Aktif" icon={User} />
            </motion.div>
          </div>

          {/* Leaders Section */}
          <div className="relative">
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-6">
                <span className="text-sm font-semibold text-black">Leadership</span>
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">Pimpinan <span className="text-gray-400">Kabinet</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {leaders.map((leader, index) => (
                <LeaderCard key={leader.id} pengurus={leader} delay={0.1 * (index + 1)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISI MISI SECTION */}
      <section className="py-24 relative overflow-hidden bg-[#FAFAFA]">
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">

            {/* Visi Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:sticky lg:top-24"
            >
              <span className="flex items-center gap-2 text-blue-600 font-bold tracking-widest uppercase mb-4 text-xs">
                <Target size={16} />
                Visi Kami
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-8">
                Menjadi wadah kekeluargaan yang <span className="text-blue-600">solid</span>, <span className="text-blue-600">inovatif</span>, dan <span className="text-blue-600">bermanfaat</span>.
              </h2>
              <div className="p-8 bg-white border border-gray-200 rounded-3xl shadow-sm relative overflow-hidden group">
                <Quote className="absolute top-6 left-6 w-12 h-12 text-gray-100 transform -scale-x-100" />
                <p className="text-lg md:text-xl font-light italic relative z-10 leading-relaxed text-gray-600">
                  {kabinet.visi || '"Menjadikan IKPMJ sebagai organisasi mahasiswa daerah yang atraktif, inovatif, dan kolaboratif dengan berlandaskan semangat kekeluargaan dan profesionalisme untuk mewujudkan perubahan yang berkelanjutan."'}
                </p>
              </div>
            </motion.div>

            {/* Misi Section */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="flex items-center gap-2 text-blue-600 font-bold tracking-widest uppercase mb-4 text-xs">
                  <Lightbulb size={16} />
                  Misi Kami
                </span>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Langkah <span className="text-gray-400">Strategis</span></h3>
              </motion.div>

              <div className="space-y-4">
                {misiList.map((item, index) => (
                  <MisiItem key={index} text={item} delay={0.1 * index} />
                ))}
              </div>

              {/* Values Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-12 border-t border-gray-200">
                <ValueCard
                  icon={Heart}
                  title="Kekeluargaan"
                  desc="Solidaritas tanpa batas"
                  delay={0.5}
                />
                <ValueCard
                  icon={Briefcase}
                  title="Profesional"
                  desc="Integritas dalam karya"
                  delay={0.6}
                />
                <ValueCard
                  icon={Users}
                  title="Kontribusi"
                  desc="Dampak nyata bagi sesama"
                  delay={0.7}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="py-24 relative bg-[#F3F4F6]">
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
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-6">
              <span className="text-sm font-semibold text-black">Agenda Kegiatan</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Program Kerja <span className="text-gray-400">Unggulan</span>
            </h2>
            <p className="text-gray-500">
              Berbagai inisiatif dan kegiatan yang dirancang untuk mengembangkan potensi anggota dan memberikan dampak positif bagi masyarakat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="inline-flex flex-col items-center bg-white p-10 rounded-3xl border border-gray-200 max-w-2xl mx-auto relative overflow-hidden shadow-sm">
              <h4 className="text-xl font-bold text-gray-900 mb-2 relative z-10">Punya ide kolaborasi?</h4>
              <p className="text-gray-500 mb-6 relative z-10">Kami sangat terbuka untuk bekerja sama dalam berbagai bentuk kegiatan positif.</p>
              <Link
                href="/kontak"
                className="relative z-10 inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-1"
              >
                Hubungi Kami
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight size={18} />
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
