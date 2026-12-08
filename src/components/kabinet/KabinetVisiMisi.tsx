'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Target, Lightbulb, Users, Heart, Briefcase } from 'lucide-react';

const MisiItem = ({ text, delay }: { text: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.4, delay, ease: "easeOut" }}
    className="flex items-start gap-3 md:gap-4 p-4 md:p-5 bg-gray-50 rounded-lg md:rounded-xl border border-gray-200 hover:bg-gray-100 hover:border-blue-200 transition-all duration-300"
  >
    <div className="flex-shrink-0 mt-0.5 md:mt-1 w-5 h-5 md:w-6 md:h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200">
      <Check size={12} strokeWidth={3} className="md:hidden" />
      <Check size={14} strokeWidth={3} className="hidden md:block" />
    </div>
    <span className="text-sm md:text-base text-gray-600 font-medium leading-relaxed">{text}</span>
  </motion.div>
);

const ValueCard = ({ icon: Icon, title, desc, delay }: { icon: React.ElementType; title: string; desc: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.4, delay, ease: "easeOut" }}
    className="flex flex-col items-center text-center p-4 md:p-6 bg-white rounded-xl md:rounded-2xl border border-gray-200 hover:bg-gray-50 transition-all hover:-translate-y-1 hover:border-blue-200 shadow-sm will-change-transform"
  >
    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 md:mb-4 border border-blue-100">
      <Icon size={20} className="md:hidden" />
      <Icon size={24} className="hidden md:block" />
    </div>
    <h4 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">{title}</h4>
    <p className="text-xs md:text-sm text-gray-500">{desc}</p>
  </motion.div>
);

const KabinetVisiMisi = () => {
  const misiList = [
    "Mempererat tali silaturahmi antar anggota",
    "Mengembangkan potensi akademik dan non-akademik",
    "Menyelenggarakan kegiatan sosial yang bermanfaat",
    "Melestarikan budaya Jember di Yogyakarta",
    "Membangun jaringan alumni yang kuat"
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden bg-white">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start mb-12 md:mb-16 lg:mb-20">

          {/* Visi Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:sticky lg:top-24"
          >
            <span className="flex items-center gap-2 text-blue-600 font-bold tracking-widest uppercase mb-3 md:mb-4 text-[10px] md:text-xs">
              <Target size={14} className="md:hidden" />
              <Target size={16} className="hidden md:block" />
              Visi Kami
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6 md:mb-8">
              Menjadi wadah kekeluargaan yang <span className="text-blue-600">solid</span>, <span className="text-blue-600">inovatif</span>, dan <span className="text-blue-600">bermanfaat</span>.
            </h2>
            <div className="p-6 md:p-8 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-blue-100 rounded-full blur-3xl -mr-12 md:-mr-16 -mt-12 md:-mt-16 opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
              <QuoteIcon />
              <p className="text-base md:text-lg lg:text-xl font-light italic relative z-10 opacity-90 leading-relaxed text-gray-600">
                &ldquo;Menjadikan IKPMJ sebagai organisasi mahasiswa daerah yang atraktif, inovatif, dan kolaboratif dengan berlandaskan semangat kekeluargaan dan profesionalisme untuk mewujudkan perubahan yang berkelanjutan.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Misi Section */}
          <div className="space-y-6 md:space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <span className="flex items-center gap-2 text-blue-600 font-bold tracking-widest uppercase mb-3 md:mb-4 text-[10px] md:text-xs">
                    <Lightbulb size={14} className="md:hidden" />
                    <Lightbulb size={16} className="hidden md:block" />
                    Misi Kami
                </span>
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Langkah Strategis</h3>
            </motion.div>

            <div className="space-y-3 md:space-y-4">
              {misiList.map((item, index) => (
                <MisiItem key={index} text={item} delay={0.1 * index} />
              ))}
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mt-8 md:mt-12 pt-8 md:pt-12 border-t border-gray-200">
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
  );
};

const QuoteIcon = () => (
  <svg className="absolute top-4 md:top-6 left-4 md:left-6 w-10 h-10 md:w-12 md:h-12 text-gray-200 transform -scale-x-100" viewBox="0 0 24 24" fill="currentColor">
    <path d="M14.017 21L14.017 18C14.017 16.896 14.389 15.954 15.133 15.176C15.877 14.398 16.921 14.009 18.265 14.009H18.965L18.965 11.239C18.965 10.363 18.663 9.771 18.06 9.464C17.457 9.157 16.733 9.004 15.889 9.004C14.939 9.004 14.195 9.176 13.657 9.52C13.119 9.864 12.85 10.381 12.85 11.071V13.881H9.982L9.982 11.071C9.982 9.227 10.537 7.747 11.647 6.631C12.757 5.515 14.321 4.957 16.339 4.957C18.243 4.957 19.789 5.503 20.977 6.595C22.165 7.687 22.759 9.205 22.759 11.149V21H14.017ZM5.017 21L5.017 18C5.017 16.896 5.389 15.954 6.133 15.176C6.877 14.398 7.921 14.009 9.265 14.009H9.965L9.965 11.239C9.965 10.363 9.663 9.771 9.06 9.464C8.457 9.157 7.733 9.004 6.889 9.004C5.939 9.004 5.195 9.176 4.657 9.52C4.119 9.864 3.85 10.381 3.85 11.071V13.881H0.982L0.982 11.071C0.982 9.227 1.537 7.747 2.647 6.631C3.757 5.515 5.321 4.957 7.339 4.957C9.243 4.957 10.789 5.503 11.977 6.595C13.165 7.687 13.759 9.205 13.759 11.149V21H5.017Z" />
  </svg>
);

export default KabinetVisiMisi;
