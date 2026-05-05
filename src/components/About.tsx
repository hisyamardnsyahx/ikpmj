"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Users, Calendar, Layers, Award, Target, Zap, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useRef } from "react";

const stats = [
  { label: "Tahun Berdiri", value: "56", suffix: "+", icon: Calendar, color: "text-primary" },
  { label: "Anggota Aktif", value: "500", suffix: "+", icon: Users, color: "text-accent" },
  { label: "Divisi Aktif", value: "7", suffix: "", icon: Layers, color: "text-pink-400" },
];

const cards = [
  {
    icon: Target,
    title: "Visi Masa Depan",
    desc: "Membangun generasi pemimpin masa depan yang visioner dan berintegritas",
    col: "md:col-span-2",
    gradient: "from-primary/20 via-purple-600/10 to-transparent",
    iconBg: "from-primary to-purple-600",
  },
  {
    icon: Award,
    title: "Prestasi",
    desc: "Juara Umum 2023",
    col: "md:col-span-1",
    gradient: "from-accent/20 via-blue-600/10 to-transparent",
    iconBg: "from-accent to-blue-600",
  },
  {
    icon: Zap,
    title: "Inovasi",
    desc: "Program digital modern",
    col: "md:col-span-1",
    gradient: "from-pink-500/20 via-rose-600/10 to-transparent",
    iconBg: "from-pink-500 to-rose-600",
  },
  {
    icon: Users,
    title: "Komunitas",
    desc: "Jaringan alumni yang luas di berbagai bidang profesi",
    col: "md:col-span-2",
    gradient: "from-emerald-500/20 via-teal-600/10 to-transparent",
    iconBg: "from-emerald-500 to-teal-600",
  },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} id="about" className="section relative overflow-hidden bg-white">
      {/* Background Elements - Dot Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-50" />

      {/* Animated blobs - Softer colors */}
      <motion.div
        style={{ y }}
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-blue-100 via-blue-50 to-transparent rounded-full blur-[100px] pointer-events-none opacity-60"
      />
      <motion.div
        className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-tl from-yellow-100 via-orange-50 to-transparent rounded-full blur-[100px] pointer-events-none opacity-60"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-blue-600">Tentang Kami</span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-gray-900"
              >
                Lebih dari sekadar
                <br />
                <span className="text-blue-600">organisasi.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl text-gray-500 leading-relaxed max-w-xl"
              >
                IKPMJ adalah wadah bagi mahasiswa Jember di perantauan.
                Bukan hanya sekadar tempat berkumpul, tapi{" "}
                <span className="text-gray-900 font-semibold">rumah bagi ide-ide besar</span>.
                Kami menghubungkan potensi untuk menciptakan dampak nyata.
              </motion.p>
            </div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="space-y-3 group cursor-default"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={cn("flex items-center gap-2", stat.color)}>
                    <stat.icon className="w-4 h-4" />
                    <TrendingUp className="w-3 h-3 opacity-50" />
                  </div>
                  <h4 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors">
                    <span className="tabular-nums">{stat.value}</span>
                    <span className="text-blue-600">{stat.suffix}</span>
                  </h4>
                  <p className="text-xs md:text-sm text-gray-500 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                href="/sejarah"
                className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full overflow-hidden shadow-lg shadow-blue-200"
              >
                <div className="absolute inset-0 bg-blue-600" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 font-bold text-white">Pelajari Sejarah Kami</span>
                <ArrowRight className="relative z-10 w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/struktur"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm"
              >
                <span className="font-semibold text-gray-600 group-hover:text-blue-600 transition-colors">Lihat Struktur</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-all opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Visual Grid (Bento) */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {cards.map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={cn(
                    "group relative p-6 rounded-3xl h-52 flex flex-col justify-between overflow-hidden cursor-default shadow-sm hover:shadow-xl transition-all duration-500",
                    "bg-white border border-gray-100",
                    card.col
                  )}
                >
                  {/* Background gradient */}
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                    card.gradient.replace('primary', 'blue-500').replace('accent', 'amber-500').replace('pink-500', 'red-400')
                  )} />

                  {/* Corner arrow */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white -rotate-45" />
                  </div>

                  {/* Icon */}
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden",
                    "bg-gray-50 group-hover:bg-white/20 transition-colors duration-500"
                  )}>
                    <card.icon className="w-7 h-7 text-gray-700 group-hover:text-white relative z-10 transition-colors" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-white transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-500 group-hover:text-white/80 transition-colors duration-300 line-clamp-2 font-medium">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Background Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-100/50 via-yellow-50/50 to-orange-50/50 blur-[80px] rounded-full pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
