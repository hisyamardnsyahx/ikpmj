'use client';

import React, { useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Flag, Heart, Globe, Cpu, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// --- Data ---
const timelineEvents = [
  {
    year: '1968',
    title: 'Didirikan',
    description: 'Berdirinya IKPMJ sebagai wadah pemersatu pelajar dan mahasiswa Jember yang menuntut ilmu di Yogyakarta.',
    icon: Calendar,
  },
  {
    year: '1970s',
    title: 'Pertumbuhan',
    description: 'Fase pertumbuhan pesat dengan peningkatan jumlah anggota. IKPMJ memantapkan eksistensinya sebagai organisasi daerah yang solid.',
    icon: Flag,
  },
  {
    year: '1980s',
    title: 'Program Sosial',
    description: 'Mulai aktif dengan berbagai program sosial. Fokus pada pengabdian dan kontribusi nyata bagi lingkungan.',
    icon: Heart,
  },
  {
    year: '1990s',
    title: 'Ekspansi Budaya',
    description: 'Era emas pengenalan budaya. IKPMJ mempromosikan seni dan budaya Jember melalui berbagai festival.',
    icon: Globe,
  },
  {
    year: '2000s',
    title: 'Modernisasi',
    description: 'Transformasi organisasi menghadapi era milenium. Modernisasi sistem dan mulai merambah ke dunia digital.',
    icon: Cpu,
  },
  {
    year: '2024',
    title: 'Kabinet Rindang Asa',
    description: 'Babak baru kepemimpinan dengan semangat kolaborasi, inovasi, dan keberlanjutan untuk masa depan IKPMJ.',
    icon: Sparkles,
  },
];

// --- Components ---

const Hero = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-[#F3F4F6] overflow-hidden">
      {/* Background Grid Lines - Dashed */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="max-w-[1400px] mx-auto h-full w-full border-x border-dashed border-gray-300/60 relative">
          <div className="absolute inset-y-0 left-1/4 border-r border-dashed border-gray-300/60 hidden lg:block" />
          <div className="absolute inset-y-0 right-1/4 border-l border-dashed border-gray-300/60 hidden lg:block" />
        </div>
      </div>

      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-400 text-black font-semibold text-sm mb-8">
            <Calendar className="w-4 h-4" />
            <span>Perjalanan Kami</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight text-gray-900">
            Sejarah <span className="text-gray-400">IKPMJ</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Menelusuri jejak langkah dari masa ke masa, merawat ingatan tentang perjuangan dan kebersamaan.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const TimelineItem = ({ event, index }: { event: typeof timelineEvents[0]; index: number }) => {
  const isEven = index % 2 === 0;
  const Icon = event.icon;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative flex items-center justify-between md:justify-normal w-full mb-12 md:mb-20 ${isEven ? 'md:flex-row-reverse' : ''}`}
    >
      {/* Spacer for Desktop */}
      <div className="hidden md:block w-5/12" />
      
      {/* Center Line Point */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-blue-500 flex items-center justify-center z-20 shadow-lg">
        <Icon className="w-5 h-5 text-blue-600" />
      </div>

      {/* Content Card */}
      <div className="w-[calc(100%-4rem)] md:w-5/12 ml-16 md:ml-0 group">
        <motion.div 
          whileHover={{ y: -5 }}
          className="relative p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300"
        >
          {/* Mobile Connector Line */}
          <div className="md:hidden absolute top-6 -left-12 w-8 h-[2px] bg-gray-200" />
          
          {/* Desktop Connector Line */}
          <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-8 h-[2px] bg-gray-200 group-hover:bg-blue-400 transition-colors ${isEven ? '-right-8' : '-left-8'}`} />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl font-bold text-blue-600">
                {event.year}
              </span>
              <div className="p-2 rounded-xl bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                <Icon className="w-5 h-5" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
              {event.title}
            </h3>
            
            <p className="text-gray-500 leading-relaxed">
              {event.description}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Timeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative py-20 pb-32 bg-[#F3F4F6] overflow-hidden">
      {/* Background Grid Lines */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="max-w-[1400px] mx-auto h-full w-full border-x border-dashed border-gray-300/60" />
      </div>

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="relative">
          {/* Main Vertical Line (Background) */}
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gray-200" />
          
          {/* Animated Progress Line */}
          <motion.div 
            style={{ height }}
            className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-blue-500 via-blue-400 to-blue-500 z-10 origin-top"
          />

          <div className="pt-10">
            {timelineEvents.map((event, index) => (
              <TimelineItem key={index} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 md:p-12 text-center shadow-sm border border-gray-100"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Ingin Mengenal Lebih Dekat?
          </h3>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">
            Bergabunglah dengan IKPMJ dan jadilah bagian dari sejarah kami yang terus berlanjut.
          </p>
          <Link href="/kontak">
            <button className="group inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white pl-6 pr-2 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-500/30">
              <span className="font-semibold">Hubungi Kami</span>
              <div className="w-10 h-10 bg-white text-blue-600 rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowRight size={18} strokeWidth={2.5} />
              </div>
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default function SejarahPage() {
  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Navbar />
      <main>
        <Hero />
        <Timeline />
      </main>
      <Footer />
    </div>
  );
}
