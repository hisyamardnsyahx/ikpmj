"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Clock, ArrowUpRight } from "lucide-react";

const EVENTS = [
  {
    id: 1,
    title: "Musyawarah Besar",
    date: { day: "15", month: "Okt" },
    description:
      "Pemilihan ketua umum baru dan pembahasan program kerja strategis untuk masa depan organisasi yang lebih progresif.",
    location: "Student Center UIN",
    time: "08:00 WIB",
    category: "Organisasi",
  },
  {
    id: 2,
    title: "Malam Keakraban",
    date: { day: "20", month: "Nov" },
    description:
      "Membangun chemistry dan solidaritas antar anggota baru melalui kegiatan outbound dan sharing session yang inspiratif.",
    location: "Villa Kaliurang",
    time: "15:30 WIB",
    category: "Social",
  },
  {
    id: 3,
    title: "Festival Budaya",
    date: { day: "10", month: "Des" },
    description:
      "Menampilkan kekayaan seni dan budaya Jember di tanah rantau sebagai wujud pelestarian kearifan lokal.",
    location: "Alun-Alun Kidul",
    time: "19:00 WIB",
    category: "Arts",
  },
];

const EventsArea = () => {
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
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 md:px-5 py-1.5 md:py-2 rounded-full bg-amber-400 text-black font-semibold text-xs md:text-sm mb-6 md:mb-8">
              <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Agenda IKPMJ</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 tracking-tight text-gray-900">
              Kegiatan{" "}
              <span className="text-gray-400">Mendatang</span>
            </h2>

            <p className="text-sm md:text-base lg:text-lg text-gray-500 leading-relaxed">
              Bergabunglah dalam berbagai kegiatan produktif untuk mengembangkan
              diri dan mempererat persaudaraan.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <button className="group flex items-center gap-2 md:gap-3 bg-blue-600 hover:bg-blue-700 text-white pl-4 md:pl-6 pr-1.5 md:pr-2 py-1.5 md:py-2.5 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-500/30">
              <span className="font-semibold text-xs md:text-sm">Lihat Kalender</span>
              <div className="w-6 h-6 md:w-8 md:h-8 bg-white text-blue-600 rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowRight size={14} strokeWidth={2.5} className="md:hidden" />
                <ArrowRight size={16} strokeWidth={2.5} className="hidden md:block" />
              </div>
            </button>
          </motion.div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
              className="group relative h-full"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative h-full bg-white border border-gray-100 p-4 md:p-6 rounded-xl md:rounded-2xl flex flex-col hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 overflow-hidden"
              >
                {/* Top right arrow */}
                <div className="absolute top-4 md:top-5 right-4 md:right-5 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                </div>

                {/* Date and Category */}
                <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-6 relative z-10">
                  <div className="flex flex-col items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl bg-gray-100 group-hover:bg-blue-600 transition-colors duration-300">
                    <span className="text-base md:text-xl font-bold text-gray-900 group-hover:text-white transition-colors">
                      {event.date.day}
                    </span>
                    <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-white/80 transition-colors">
                      {event.date.month}
                    </span>
                  </div>

                  <div className="mt-0.5 md:mt-1">
                    <span className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[8px] md:text-[10px] font-semibold tracking-wider uppercase mb-1 md:mb-2 bg-gray-100 text-gray-600">
                      {event.category}
                    </span>
                    <h3 className="text-base md:text-xl font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors duration-300">
                      {event.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm text-gray-500 mb-6 md:mb-8 leading-relaxed relative z-10 pl-3 md:pl-4 border-l-2 border-gray-200 group-hover:border-blue-400 transition-colors">
                  {event.description}
                </p>

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between text-[10px] md:text-xs font-medium text-gray-400 pt-4 md:pt-5 border-t border-gray-100 relative z-10">
                  <div className="flex items-center gap-1.5 md:gap-2">
                    <MapPin className="w-3 h-3 md:w-3.5 md:h-3.5 text-blue-500" />
                    <span className="group-hover:text-gray-600 transition-colors">
                      {event.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 md:gap-2">
                    <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 text-amber-500" />
                    <span className="group-hover:text-gray-600 transition-colors">
                      {event.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsArea;
