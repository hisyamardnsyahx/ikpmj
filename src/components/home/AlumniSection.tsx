"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

const alumniStories = [
  {
    name: "Ahmad Rizki",
    role: "Software Engineer",
    company: "Google Indonesia",
    image: "/img/placeholder-person.svg",
    featured: true,
  },
  {
    name: "Siti Nurhaliza",
    role: "Product Manager",
    company: "Tokopedia",
    image: "/img/placeholder-person.svg",
    featured: false,
  },
  {
    name: "Budi Santoso",
    role: "Founder & CEO",
    company: "Tech Startup",
    image: "/img/placeholder-person.svg",
    featured: false,
  },
];

export default function AlumniSection() {
  return (
    <section className="bg-gray-50 relative overflow-hidden">
      <div className="container py-12 md:py-20 lg:py-28">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-16 mb-8 md:mb-12 lg:mb-16">

          {/* Left - Title with Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative flex-shrink-0"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none tracking-tight italic">
              <span className="text-gray-900 block">Cerita</span>
              <span
                className="block text-transparent"
                style={{
                  WebkitTextStroke: '2px #1f2937',
                }}
              >
                Alumni
              </span>
            </h2>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 15 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
              className="absolute -bottom-1 left-28 sm:left-36 md:left-44 lg:left-52 inline-flex items-center px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-amber-400 text-black font-semibold text-xs md:text-sm shadow-sm"
              style={{ transform: 'rotate(15deg)' }}
            >
              Inspiratif
            </motion.div>
          </motion.div>

          {/* Right - Description & Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-4 md:gap-6 lg:pt-4"
          >
            <p className="text-gray-500 text-xs sm:text-sm lg:text-base leading-relaxed max-w-xs">
              Menjelajahi dampak transformatif dari pengalaman bersama IKPMJ bagi para alumni.
            </p>

            {/* Navigation Buttons */}
            <div className="flex gap-3">
              <button className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-gray-200 hover:border-gray-300 flex items-center justify-center transition-colors group bg-white">
                <ChevronLeft className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
              </button>
              <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-colors group shadow-md">
                <ChevronRight className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Alumni Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-4 md:gap-5 lg:gap-6 h-auto md:h-[320px] lg:h-[380px] xl:h-[420px]">
          {/* Featured Card - Wider */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="sm:col-span-2 md:col-span-5 group relative rounded-2xl overflow-hidden cursor-pointer h-[280px] md:h-full"
          >
            <Image
              src={alumniStories[0].image}
              alt={alumniStories[0].name}
              fill
              className="object-cover bg-gray-200 group-hover:scale-105 transition-transform duration-500"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Content Overlay */}
            <div className="absolute bottom-4 md:bottom-5 left-4 md:left-5 right-4 md:right-5">
              <div className="flex items-end justify-between gap-4">
                {/* Name Card */}
                <div className="bg-white rounded-xl px-3 md:px-4 py-2 md:py-3 shadow-lg">
                  <p className="font-bold text-gray-900 text-xs md:text-sm">{alumniStories[0].name},</p>
                  <p className="text-gray-500 text-xs">{alumniStories[0].role}</p>
                  <p className="text-gray-400 text-xs">{alumniStories[0].company}</p>
                </div>

                {/* Play Button */}
                <button className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-white hover:bg-gray-50 flex items-center justify-center transition-colors shadow-lg flex-shrink-0">
                  <Play className="w-3 h-3 md:w-4 md:h-4 text-gray-900 ml-0.5" fill="currentColor" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Second Card - Medium Width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
            className="md:col-span-4 group relative rounded-2xl overflow-hidden cursor-pointer h-[280px] md:h-full grayscale hover:grayscale-0 transition-all duration-500"
          >
            <Image
              src={alumniStories[1].image}
              alt={alumniStories[1].name}
              fill
              className="object-cover bg-gray-200 group-hover:scale-105 transition-transform duration-500"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Content Overlay */}
            <div className="absolute bottom-4 md:bottom-5 left-4 md:left-5 right-4 md:right-5">
              <div className="bg-white rounded-xl px-3 md:px-4 py-2 md:py-3 shadow-lg inline-block">
                <p className="font-bold text-gray-900 text-xs md:text-sm">{alumniStories[1].name},</p>
                <p className="text-gray-500 text-xs">{alumniStories[1].role}</p>
              </div>
            </div>
          </motion.div>

          {/* Third Card - Narrower */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
            className="md:col-span-3 group relative rounded-2xl overflow-hidden cursor-pointer h-[280px] md:h-full grayscale hover:grayscale-0 transition-all duration-500"
          >
            <Image
              src={alumniStories[2].image}
              alt={alumniStories[2].name}
              fill
              className="object-cover bg-gray-200 group-hover:scale-105 transition-transform duration-500"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Content Overlay */}
            <div className="absolute bottom-4 md:bottom-5 left-4 md:left-5 right-4 md:right-5">
              <div className="bg-white rounded-xl px-3 md:px-4 py-2 md:py-3 shadow-lg inline-block">
                <p className="font-bold text-gray-900 text-xs md:text-sm">{alumniStories[2].name},</p>
                <p className="text-gray-500 text-xs">{alumniStories[2].role}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
