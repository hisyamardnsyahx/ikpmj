"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Settings, Users, BookOpen, Heart, ChevronLeft, ChevronRight } from "lucide-react";

const stats = [
  { value: "56", suffix: "+", label: "Tahun Berdiri" },
  { value: "500", suffix: "+", label: "Anggota Aktif" },
];

const services = [
  {
    icon: Settings,
    title: "Pengembangan Diri",
    desc: "Program pelatihan dan workshop untuk meningkatkan soft skill dan hard skill.",
  },
  {
    icon: Users,
    title: "Jaringan Alumni",
    desc: "Terhubung dengan alumni sukses dari berbagai bidang profesi.",
  },
  {
    icon: BookOpen,
    title: "Akses Informasi",
    desc: "Informasi beasiswa, lowongan kerja, dan event menarik.",
  },
  {
    icon: Heart,
    title: "Kegiatan Sosial",
    desc: "Pengabdian masyarakat untuk memberikan dampak positif.",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-gray-50 relative overflow-hidden">
      <div className="container relative">
        {/* Image & Stats Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

          {/* Left - Large Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative z-20"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[420px] h-[260px] sm:h-[320px] md:h-[400px] lg:h-[480px] rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/img/all-img/about-image-2.png"
                alt="IKPMJ Member"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Description & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            className="space-y-6 md:space-y-8 pt-0 lg:pt-4"
          >
            {/* Description */}
            <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed max-w-lg">
              IKPMJ adalah wadah keluarga bagi mahasiswa Jember di Yogyakarta, menyediakan berbagai program untuk pengembangan diri, jaringan alumni, dan kegiatan sosial yang bermanfaat.
            </p>

            {/* Stats Row */}
            <div className="flex gap-8 sm:gap-12 md:gap-16 lg:gap-20 pt-4 md:pt-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: 0.3 + idx * 0.1, duration: 0.4, ease: "easeOut" }}
                  className="space-y-1 md:space-y-2"
                >
                  <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight flex items-baseline">
                    <span className="text-gray-900">{stat.value}</span>
                    <span className="text-amber-500 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">{stat.suffix}</span>
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-sm md:text-base font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Dark Card - Overlapped by image */}
        <div className="relative -mt-16 sm:-mt-20 md:-mt-24 lg:-mt-32">
          <div className="bg-gray-900 rounded-2xl lg:rounded-3xl px-4 sm:px-6 md:px-10 lg:px-14 pt-24 sm:pt-28 md:pt-32 lg:pt-40 pb-8 md:pb-12 lg:pb-16">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">

              {/* Left - Title & Navigation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="lg:col-span-4 space-y-4 md:space-y-6"
              >
                {/* Badge */}
                <div className="inline-flex items-center px-4 md:px-5 py-2 rounded-full bg-amber-400 text-black font-semibold text-xs md:text-sm">
                  Layanan Kami
                </div>

                {/* Heading */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-white">
                  Program
                  <br />
                  Unggulan
                  <br />
                  IKPMJ
                </h2>

                {/* Navigation Buttons */}
                <div className="flex gap-3 pt-2 md:pt-4">
                  <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-colors group">
                    <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-white group-hover:scale-110 transition-transform" />
                  </button>
                  <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors group">
                    <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-900 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </motion.div>

              {/* Right - Services Grid */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-x-10 lg:gap-y-8">
                  {services.map((service, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ delay: 0.1 * idx, duration: 0.4, ease: "easeOut" }}
                      className="group cursor-pointer"
                    >
                      {/* Icon Box */}
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg bg-gray-800 flex items-center justify-center mb-3 md:mb-4 group-hover:bg-gray-700 transition-colors">
                        <service.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                      </div>

                      {/* Title */}
                      <h3 className="text-base md:text-lg font-bold text-white mb-1 md:mb-2 group-hover:text-amber-400 transition-colors">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                        {service.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
