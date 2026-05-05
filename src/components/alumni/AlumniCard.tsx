'use client';

import React from 'react';
import { MapPin, Briefcase, GraduationCap, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

interface AlumniProps {
  id?: number | string;
  nama: string;
  angkatan: number | string;
  universitas: string;
  jurusan: string;
  pekerjaan: string;
  perusahaan: string;
  foto?: string;
  location?: string;
  linkedin?: string;
  instagram?: string;
}

const AlumniCard: React.FC<AlumniProps> = ({
  nama,
  angkatan,
  universitas,
  jurusan,
  pekerjaan,
  perusahaan,
  location = "Indonesia",
  linkedin,
  instagram
}) => {
  // Get initials
  const initials = nama
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="will-change-transform"
    >
      <div className="h-full overflow-hidden border border-gray-200 hover:border-blue-300 transition-all duration-300 bg-white rounded-xl md:rounded-2xl group shadow-sm hover:shadow-lg">
        <div className="p-0 h-full flex flex-col">
          <div className="p-4 md:p-6 flex flex-col items-center text-center border-b border-gray-100 bg-gradient-to-b from-gray-50 to-white relative">
            <span className="absolute top-3 md:top-4 right-3 md:right-4 px-2 md:px-2.5 py-0.5 md:py-1 rounded-full bg-blue-50 text-blue-600 border border-blue-100 text-[10px] md:text-xs font-semibold">
              {angkatan}
            </span>

            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 flex items-center justify-center text-lg md:text-xl font-bold mb-3 md:mb-4 border border-blue-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
              {initials}
            </div>

            <h3 className="font-bold text-base md:text-lg text-gray-900 mb-1 line-clamp-1 w-full group-hover:text-blue-600 transition-colors" title={nama}>{nama}</h3>
            <p className="text-xs md:text-sm text-gray-500 font-medium mb-2 md:mb-3 flex items-center gap-1.5 justify-center">
              <Briefcase className="w-3 h-3 md:w-3.5 md:h-3.5" />
              <span className="truncate max-w-[180px] md:max-w-[200px]">{pekerjaan}</span>
            </p>

            <div className="flex gap-2 md:gap-3 mt-1">
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="p-1.5 md:p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-[#0077b5] hover:text-white transition-all hover:scale-110">
                  <Linkedin className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </a>
              )}
              {instagram && (
                <a href={instagram} target="_blank" rel="noopener noreferrer" className="p-1.5 md:p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-pink-600 hover:text-white transition-all hover:scale-110">
                  <Instagram className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </a>
              )}
            </div>
          </div>

          <div className="p-4 md:p-5 flex-grow space-y-3 md:space-y-4">
            <div className="flex items-start gap-2 md:gap-3 text-xs md:text-sm text-gray-500 group/item">
              <div className="mt-0.5 p-1 md:p-1.5 rounded-md bg-blue-50 text-blue-600 group-hover/item:bg-blue-100 transition-colors border border-blue-100">
                <GraduationCap className="w-3.5 h-3.5 md:w-4 md:h-4" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 line-clamp-1" title={universitas}>{universitas}</p>
                <p className="text-[10px] md:text-xs text-gray-400 line-clamp-1" title={jurusan}>{jurusan}</p>
              </div>
            </div>

            <div className="flex items-start gap-2 md:gap-3 text-xs md:text-sm text-gray-500 group/item">
              <div className="mt-0.5 p-1 md:p-1.5 rounded-md bg-gray-100 text-gray-600 group-hover/item:bg-gray-200 transition-colors border border-gray-200">
                <Briefcase className="w-3.5 h-3.5 md:w-4 md:h-4" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 line-clamp-1" title={perusahaan}>{perusahaan}</p>
                <p className="text-[10px] md:text-xs text-gray-400">Company</p>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-3 text-[10px] md:text-xs text-gray-400 pt-3 md:pt-4 mt-auto border-t border-gray-100">
              <MapPin className="w-3 h-3 md:w-3.5 md:h-3.5" />
              <span>{location}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AlumniCard;
