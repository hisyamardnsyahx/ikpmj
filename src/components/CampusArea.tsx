"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";

const UNIVERSITIES = [
  { name: "UGM", fullName: "Universitas Gadjah Mada", color: "bg-blue-600" },
  { name: "UNY", fullName: "Universitas Negeri Yogyakarta", color: "bg-emerald-600" },
  { name: "UII", fullName: "Universitas Islam Indonesia", color: "bg-green-600" },
  { name: "UPN", fullName: "UPN \"Veteran\" Yogyakarta", color: "bg-orange-600" },
  { name: "UAJY", fullName: "Universitas Atma Jaya Yogyakarta", color: "bg-red-600" },
  { name: "ISI", fullName: "Institut Seni Indonesia", color: "bg-purple-600" },
  { name: "USD", fullName: "Universitas Sanata Dharma", color: "bg-blue-600" },
  { name: "AMIKOM", fullName: "Universitas AMIKOM Yogyakarta", color: "bg-cyan-600" },
  { name: "UAD", fullName: "Universitas Ahmad Dahlan", color: "bg-emerald-600" },
  { name: "UMY", fullName: "Universitas Muhammadiyah Yogyakarta", color: "bg-amber-600" },
];

const CampusArea = () => {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-gray-100 overflow-hidden">
      {/* Background Grid Lines - Dashed */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="max-w-[1400px] mx-auto h-full w-full border-x border-dashed border-gray-300/60 relative">
          <div className="absolute inset-y-0 left-1/4 border-r border-dashed border-gray-300/60 hidden lg:block" />
          <div className="absolute inset-y-0 right-1/4 border-l border-dashed border-gray-300/60 hidden lg:block" />
        </div>
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-10 md:mb-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 md:px-5 py-1.5 md:py-2 rounded-full bg-amber-400 text-black font-semibold text-xs md:text-sm mb-6 md:mb-8">
            <GraduationCap className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span>Jaringan Akademik</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 md:mb-6 text-gray-900">
            Tersebar di{" "}
            <span className="text-gray-400">Kampus Terbaik</span>
          </h2>

          <p className="text-sm md:text-base lg:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed px-4">
            Keluarga besar kami menempuh pendidikan di berbagai perguruan tinggi
            bergengsi di Yogyakarta, membawa semangat kolaborasi.
          </p>
        </motion.div>

        {/* University Marquee */}
        <div className="relative w-full overflow-hidden">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 md:w-48 bg-gradient-to-r from-gray-100 via-gray-100/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 md:w-48 bg-gradient-to-l from-gray-100 via-gray-100/80 to-transparent z-10 pointer-events-none" />

          {/* Marquee Container */}
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] py-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-3 sm:gap-4 md:gap-6 px-1.5 sm:px-2 md:px-3">
                {UNIVERSITIES.map((uni, index) => (
                  <motion.div
                    key={`${i}-${index}`}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="group relative flex flex-col items-center justify-center min-w-[160px] sm:min-w-[180px] md:min-w-[200px] lg:min-w-[220px] h-[100px] sm:h-[120px] md:h-[140px] bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 rounded-xl md:rounded-2xl transition-all duration-500 cursor-default overflow-hidden shadow-sm hover:shadow-lg"
                  >
                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-300 group-hover:text-gray-900 transition-colors duration-300 tracking-tight">
                        {uni.name}
                      </h3>

                      {/* Animated line */}
                      <div className={`h-0.5 md:h-[3px] w-6 md:w-8 group-hover:w-12 md:group-hover:w-16 my-2 md:my-3 ${uni.color} transition-all duration-500 rounded-full opacity-50 group-hover:opacity-100`} />

                      <p className="text-[8px] sm:text-[9px] md:text-[10px] text-gray-400 font-semibold uppercase tracking-widest max-w-[140px] sm:max-w-[160px] md:max-w-[180px] truncate text-center group-hover:text-gray-600 transition-colors">
                        {uni.fullName}
                      </p>
                    </div>

                    {/* Corner sparkle */}
                    <div className="absolute top-2 md:top-3 right-2 md:right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-amber-400" />
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-8 sm:gap-12 md:gap-20 mt-10 md:mt-16 pt-6 md:pt-8 border-t border-dashed border-gray-300"
        >
          {[
            { value: "10+", label: "Universitas" },
            { value: "50+", label: "Program Studi" },
            { value: "500+", label: "Mahasiswa Aktif" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center group cursor-default"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors flex items-baseline justify-center">
                <span>{stat.value.replace("+", "")}</span>
                <span className="text-amber-500 text-xl sm:text-2xl md:text-3xl">+</span>
              </div>
              <div className="text-xs md:text-sm text-gray-500 font-medium mt-1 md:mt-2">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CampusArea;
