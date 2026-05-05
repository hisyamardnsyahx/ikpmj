"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Globe, ArrowUpRight } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative min-h-screen bg-gray-100 text-black overflow-hidden pt-20 sm:pt-24 md:pt-32 pb-12 md:pb-20">
      {/* Background Grid Lines - Dashed */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="max-w-[1400px] mx-auto h-full w-full border-x border-dashed border-gray-300/60 relative">
          <div className="absolute inset-y-0 left-1/4 border-r border-dashed border-gray-300/60 hidden lg:block" />
          <div className="absolute inset-y-0 right-1/4 border-l border-dashed border-gray-300/60 hidden lg:block" />
          {/* Horizontal lines */}
          <div className="absolute top-32 inset-x-0 border-t border-dashed border-gray-300/60" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Top Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-8 mb-8 md:mb-16 lg:mb-24 items-center">

          {/* Left: Description & CTA */}
          <div className="lg:col-span-3 flex flex-col items-start gap-4 md:gap-8 order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
              className="text-xs sm:text-sm md:text-base font-medium text-gray-500 leading-relaxed max-w-xs"
            >
              Wadah kebersamaan, pengembangan diri, dan kolaborasi mahasiswa Jember di Yogyakarta sejak 1968.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
            >
              <Link href="/pendaftaran">
                <button className="group flex items-center gap-2 md:gap-3 bg-blue-600 hover:bg-blue-700 text-white pl-4 md:pl-6 pr-1.5 md:pr-2 py-1.5 md:py-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-500/30">
                  <span className="font-semibold text-xs md:text-sm">Bergabung</span>
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-white text-blue-600 rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                    <ArrowRight size={14} strokeWidth={2.5} className="md:hidden" />
                    <ArrowRight size={16} strokeWidth={2.5} className="hidden md:block" />
                  </div>
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Center: Main Typography */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center relative order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative z-10"
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-none font-bold tracking-tighter text-black">
                IKPMJ
              </h1>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-none font-bold tracking-tighter text-gray-300">
                YOGYAKARTA
              </h1>
            </motion.div>

            {/* Floating Badge - Rotated */}
            <motion.div
              initial={{ opacity: 0, rotate: -12, scale: 0 }}
              animate={{ opacity: 1, rotate: -12, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
              className="absolute -top-2 sm:-top-4 md:-top-6 right-0 sm:right-4 md:right-12 lg:-right-4 bg-amber-400 text-black font-bold px-3 sm:px-4 md:px-6 py-1.5 md:py-2.5 rounded-full shadow-xl border-2 border-white z-20 flex items-center gap-2"
            >
              <span className="text-xs md:text-sm whitespace-nowrap">Kabinet Rindang Asa</span>
            </motion.div>
          </div>

          {/* Right: Secondary Info */}
          <div className="lg:col-span-3 flex flex-col items-start lg:items-end text-left lg:text-right gap-2 md:gap-4 order-3">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
              className="flex flex-col gap-0.5 md:gap-1"
            >
              <h3 className="text-base md:text-lg font-bold text-black">Organisasi Daerah</h3>
              <p className="text-gray-500 text-xs md:text-sm">Resmi & Terdaftar</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
              className="hidden lg:flex items-center gap-2 text-gray-400"
            >
              <Globe size={16} />
              <span className="text-xs font-mono">EST. 1968</span>
            </motion.div>
          </div>
        </div>

        {/* Bottom Hero Image Area */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative w-full h-[280px] sm:h-[350px] md:h-[450px] lg:h-[550px] xl:h-[600px] rounded-2xl md:rounded-3xl overflow-hidden group"
        >
          {/* Image Placeholder */}
          <div className="absolute inset-0 bg-zinc-800">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent mix-blend-overlay" />
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage: `url("https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
          </div>

          {/* Overlay Content on Image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

          {/* Floating White Card - Bottom Right */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
            className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-10 md:right-10 lg:bottom-12 lg:right-12 bg-white p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl md:rounded-2xl max-w-[calc(100%-2rem)] sm:max-w-xs md:max-w-sm lg:max-w-md w-full shadow-2xl z-20"
          >
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-black mb-2 md:mb-4 leading-tight">
              Membangun Relasi, <br />
              <span className="text-gray-400">Mengukir Prestasi.</span>
            </h3>

            <div className="flex items-center justify-between mt-4 md:mt-8 border-t border-gray-100 pt-4 md:pt-6">
              <div className="flex flex-col">
                <span className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wider font-semibold">Program Kerja</span>
                <span className="text-xs md:text-sm font-bold text-black mt-0.5 md:mt-1">Unggulan 2024</span>
              </div>
              <Link href="/program">
                <button className="w-9 h-9 md:w-12 md:h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-transform hover:scale-110">
                  <ArrowUpRight size={18} className="md:hidden" />
                  <ArrowUpRight size={24} className="hidden md:block" />
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Decorative Label - Top Left of Image */}
          <div className="absolute top-4 left-4 md:top-8 md:left-8 bg-white/10 backdrop-blur-md border border-white/20 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-white text-[10px] md:text-xs font-medium uppercase tracking-wider hidden sm:block">
            Student Community Hub
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Banner;
