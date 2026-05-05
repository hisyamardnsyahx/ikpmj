"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const profileImages = [
  { src: "/img/placeholder-person.svg", alt: "Anggota 1", grayscale: true },
  { src: "/img/placeholder-person.svg", alt: "Anggota 2", grayscale: true },
  { src: "/img/placeholder-person.svg", alt: "Anggota 3", grayscale: true },
  { src: "/img/placeholder-person.svg", alt: "Anggota 4", grayscale: false },
];

export default function AboutSection() {
  return (
    <section className="bg-gray-50 relative overflow-hidden">
      <div className="container py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

          {/* Left - Badge, Heading, Profile Images */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-6"
          >
            {/* Badge */}
            <div className="inline-flex items-center px-5 py-2 rounded-full bg-amber-400 text-black font-semibold text-sm">
              Tentang Kami
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
              <span className="text-gray-900">Mitra Terpercaya Sejak</span>
              <br />
              <span className="text-gray-400">Lebih dari 56 Tahun</span>
            </h2>

            {/* Profile Images Row */}
            <div className="flex items-center gap-3 pt-2">
              {profileImages.map((profile, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: 0.1 * idx, duration: 0.4, ease: "easeOut" }}
                  className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden border-4 border-white shadow-md ${
                    profile.grayscale ? "grayscale" : ""
                  }`}
                >
                  <Image
                    src={profile.src}
                    alt={profile.alt}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover bg-gray-200"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            className="flex items-end h-full lg:pt-16"
          >
            <p className="text-gray-500 text-sm sm:text-base lg:text-lg leading-relaxed max-w-sm">
              Kami berkomitmen untuk membangun kualitas, inovasi, dan kepuasan anggota dalam setiap program yang kami jalankan.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
