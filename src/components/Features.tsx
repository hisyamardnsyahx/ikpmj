"use client";

import { motion, Variants } from "framer-motion";
import { Users, Heart, GraduationCap, Lightbulb, Link as LinkIcon, Crown, Sparkles, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Users,
    title: "Kekeluargaan",
    desc: "Membangun ikatan persaudaraan yang kuat antar sesama mahasiswa Jember di perantauan.",
    gradient: "from-violet-500 to-purple-600",
    glowColor: "group-hover:shadow-violet-500/30",
  },
  {
    icon: Heart,
    title: "Solidaritas",
    desc: "Saling peduli dan mendukung satu sama lain dalam suka maupun duka sebagai satu keluarga.",
    gradient: "from-pink-500 to-rose-600",
    glowColor: "group-hover:shadow-pink-500/30",
  },
  {
    icon: GraduationCap,
    title: "Akademik",
    desc: "Fokus pada pengembangan intelektual dan prestasi akademik melalui diskusi dan mentoring.",
    gradient: "from-cyan-500 to-blue-600",
    glowColor: "group-hover:shadow-cyan-500/30",
  },
  {
    icon: Lightbulb,
    title: "Kreativitas",
    desc: "Wadah untuk mengekspresikan bakat dan minat melalui berbagai program kerja inovatif.",
    gradient: "from-amber-500 to-orange-600",
    glowColor: "group-hover:shadow-amber-500/30",
  },
  {
    icon: LinkIcon,
    title: "Networking",
    desc: "Membuka peluang jaringan profesional dengan alumni dan organisasi lain di tingkat nasional.",
    gradient: "from-blue-500 to-indigo-600",
    glowColor: "group-hover:shadow-blue-500/30",
  },
  {
    icon: Crown,
    title: "Leadership",
    desc: "Mencetak pemimpin masa depan yang berintegritas, visioner, dan siap berkontribusi.",
    gradient: "from-emerald-500 to-teal-600",
    glowColor: "group-hover:shadow-emerald-500/30",
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function Features() {
  return (
    <section className="section bg-[#F8F9FA] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-50/50 via-transparent to-yellow-50/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-bold text-gray-700">Nilai Kami</span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900"
          >
            Mengapa bergabung dengan{" "}
            <span className="text-blue-600 underline decoration-wavy decoration-amber-400 decoration-2 underline-offset-4">IKPMJ?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Kami menanamkan nilai-nilai luhur untuk membentuk karakter mahasiswa
            yang tangguh, cerdas, dan peduli.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="group relative"
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "relative h-full p-8 rounded-3xl overflow-hidden cursor-default",
                  "bg-white border border-gray-100",
                  "hover:border-blue-100 transition-all duration-500",
                  "shadow-md hover:shadow-xl hover:shadow-blue-500/10",
                )}
              >
                {/* Background gradient on hover */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500",
                    feature.gradient.replace('violet-500', 'blue-500')
                  )}
                />

                {/* Top right arrow */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0">
                  <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                </div>

                {/* Icon */}
                <div className="mb-6 relative">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden",
                      "bg-gray-50 group-hover:scale-110 transition-transform duration-500 shadow-sm"
                    )}
                  >
                    <feature.icon
                      className="w-7 h-7 text-gray-700 group-hover:text-blue-600 relative z-10 transition-colors"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-600 transition-colors duration-300 font-medium">
                  {feature.desc}
                </p>

                {/* Bottom border gradient on hover */}
                <div
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                    feature.gradient
                  )}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
