'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, GraduationCap, Home, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const AlumniHero = () => {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 lg:pt-40 pb-12 md:pb-16 lg:pb-20 bg-gray-50">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-1/4 w-64 md:w-96 lg:w-[600px] h-64 md:h-96 lg:h-[600px] bg-blue-100 rounded-full blur-[100px] opacity-60" />
        <div className="absolute bottom-0 left-1/4 w-64 md:w-96 lg:w-[600px] h-64 md:h-96 lg:h-[600px] bg-amber-100 rounded-full blur-[100px] opacity-60" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-2 text-gray-500 text-xs md:text-sm font-medium mb-6 md:mb-8 bg-white px-4 md:px-6 py-2 rounded-full border border-gray-200 shadow-sm"
          >
            <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-1.5 md:gap-2">
              <Home className="w-3.5 h-3.5 md:w-4 md:h-4" />
              Beranda
            </Link>
            <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-300" />
            <span className="text-gray-900">Alumni</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 tracking-tight text-gray-900"
          >
            Alumni <span className="text-blue-600">IKPMJ</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-500 max-w-2xl mb-8 md:mb-12 leading-relaxed px-4"
          >
            Menjalin silaturahmi, membangun negeri. Jaringan alumni tersebar di berbagai bidang, perusahaan, dan institusi pendidikan terbaik di Indonesia.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 lg:gap-8 w-full max-w-4xl"
          >
            {[
              { icon: Users, label: "Alumni Terdaftar", value: "500+" },
              { icon: Building2, label: "Perusahaan", value: "50+" },
              { icon: GraduationCap, label: "Universitas", value: "20+" },
            ].map((stat, index) => (
              <div
                key={index}
                className="group flex flex-col items-center p-4 md:p-6 rounded-xl md:rounded-2xl bg-white border border-gray-200 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1 shadow-sm hover:shadow-lg will-change-transform"
              >
                <div className="p-2 md:p-3 rounded-full bg-blue-50 group-hover:bg-blue-100 text-blue-600 mb-3 md:mb-4 transition-colors border border-blue-100">
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <span className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.value}</span>
                <span className="text-[10px] md:text-xs text-gray-500 font-medium tracking-widest uppercase">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AlumniHero;
