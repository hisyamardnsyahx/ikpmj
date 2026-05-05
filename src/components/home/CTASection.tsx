"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-gray-50 relative overflow-hidden">
      <div className="container py-12 md:py-20 lg:py-28 relative">
        {/* Decorative Circle - Hidden on mobile */}
        <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[400px] lg:w-[500px] h-[300px] md:h-[400px] lg:h-[500px] border border-dashed border-gray-300 rounded-full pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[300px] md:min-h-[350px] lg:min-h-[400px]">

          {/* Left Text - Hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden lg:block lg:col-span-3 self-start pt-8"
          >
            <p className="text-gray-500 text-sm leading-relaxed max-w-[180px]">
              Kami siap membantu mewujudkan tujuan dan impianmu.
            </p>
          </motion.div>

          {/* Center Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6 text-center z-10"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
              Siap Bergabung
              <br />
              Bersama IKPMJ?
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm md:text-base mb-6 md:mb-8 max-w-sm mx-auto">
              Mari berdiskusi bagaimana kami dapat membantu mengembangkan potensimu.
            </p>
            <button className="inline-flex items-center gap-2 md:gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 md:px-6 py-2.5 md:py-3 rounded-full transition-colors shadow-lg shadow-blue-600/25 group text-sm md:text-base">
              <span>Hubungi Kami</span>
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
              </div>
            </button>
          </motion.div>

          {/* Right - Rating - Hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden lg:flex lg:col-span-3 self-end pb-8 justify-end"
          >
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-bold text-gray-900">5.0</span>
            </div>
          </motion.div>

          {/* Floating Images - Hidden on small screens */}
          {/* Top Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
            className="hidden md:block absolute top-0 right-0 lg:right-12 w-[120px] md:w-[160px] lg:w-[200px] h-[80px] md:h-[110px] lg:h-[140px] rounded-xl lg:rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/img/all-img/about-image-3.png"
              alt="IKPMJ Activity"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Bottom Left Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
            className="hidden md:block absolute bottom-0 left-0 lg:left-8 w-[120px] md:w-[160px] lg:w-[180px] h-[140px] md:h-[180px] lg:h-[220px] rounded-xl lg:rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/img/all-img/about-image-4.png"
              alt="IKPMJ Members"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* Dotted Line Divider */}
      <div className="container">
        <div className="flex justify-center gap-1.5 md:gap-2">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-0.5 md:w-1 h-6 md:h-8 border-l border-dashed md:border-l-2 border-gray-300" />
          ))}
        </div>
      </div>

      {/* Bottom spacing */}
      <div className="h-6 md:h-8 lg:h-12 bg-gray-50" />
    </section>
  );
}
