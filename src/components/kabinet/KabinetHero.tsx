'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';

const KabinetHero = () => {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 lg:pt-40 pb-12 md:pb-16 lg:pb-20 bg-gray-50">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-1/4 w-64 md:w-96 lg:w-[500px] h-64 md:h-96 lg:h-[500px] bg-blue-100 rounded-full blur-[100px] opacity-60" />
        <div className="absolute bottom-0 left-1/4 w-64 md:w-96 lg:w-[500px] h-64 md:h-96 lg:h-[500px] bg-amber-100 rounded-full blur-[100px] opacity-60" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
           {/* Badge */}
           <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 md:px-4 py-1 md:py-1.5 shadow-sm mb-6 md:mb-8 hover:bg-gray-50 transition-colors">
            <span className="flex h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-600 animate-pulse"></span>
            <span className="text-xs md:text-sm font-medium text-gray-600 tracking-wide">
              Official Cabinet
            </span>
          </div>

          {/* Main Title */}
          <h1 className="mb-4 md:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-gray-900">
            Kabinet <span className="text-blue-600">Rindang Asa</span>
          </h1>

          <h2 className="mb-8 md:mb-10 text-base sm:text-lg md:text-xl lg:text-2xl text-gray-500 font-light tracking-wide max-w-2xl mx-auto px-4">
            Mewujudkan IKPMJ sebagai rumah yang teduh untuk tumbuh dan berproses bersama dalam semangat kekeluargaan.
          </h2>

          {/* Breadcrumb */}
          <nav className="flex justify-center" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-xs md:text-sm text-gray-500 bg-white px-4 md:px-6 py-2 md:py-3 rounded-full border border-gray-200 shadow-sm">
              <li>
                <Link
                  href="/"
                  className="flex items-center hover:text-blue-600 transition-colors"
                >
                  <Home className="mr-1.5 md:mr-2 h-3.5 w-3.5 md:h-4 md:w-4" />
                  Beranda
                </Link>
              </li>
              <li>
                <ChevronRight className="h-3.5 w-3.5 md:h-4 md:w-4 text-gray-300" />
              </li>
              <li>
                <span className="font-medium text-gray-900" aria-current="page">
                  Kabinet
                </span>
              </li>
            </ol>
          </nav>
        </motion.div>
      </div>
    </section>
  );
};

export default KabinetHero;
