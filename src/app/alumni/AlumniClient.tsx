'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Search,
  Filter,
  X,
  Briefcase,
  MapPin,
  Mail
} from 'lucide-react';
import type { Alumni } from '@/lib/supabase/types';
import { useRealtime } from '@/hooks/useRealtime';

const AlumniCard = ({ item }: { item: Alumni }) => {
  const initials = item.nama
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 h-full flex flex-col"
    >
        <div className="absolute top-4 right-4 z-10">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400 text-black">
              {item.angkatan}
            </span>
        </div>

        <div className="p-6 flex flex-col items-center text-center border-b border-gray-100 bg-gradient-to-b from-gray-50 to-white relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 flex items-center justify-center text-xl font-bold mb-4 border border-blue-100 shadow-sm group-hover:scale-110 transition-transform duration-300">
              {initials}
            </div>

            <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1 w-full group-hover:text-blue-600 transition-colors">
                {item.nama}
            </h3>

            <p className="text-sm text-gray-500 font-medium mb-3 flex items-center gap-1.5 justify-center">
              <Briefcase className="w-3.5 h-3.5" />
              <span className="truncate max-w-[200px]">{item.pekerjaan || 'N/A'}</span>
            </p>

            <div className="flex gap-3 mt-1">
                {item.email && (
                  <a href={`mailto:${item.email}`} className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-all hover:scale-110">
                    <Mail className="w-4 h-4" />
                  </a>
                )}
            </div>
        </div>

        <div className="p-5 flex-grow space-y-4">
            <div className="flex items-start gap-3 text-sm text-gray-500 group/item">
              <div className="mt-0.5 p-1.5 rounded-md bg-blue-50 text-blue-600 group-hover/item:bg-blue-100 transition-colors">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 line-clamp-1">{item.universitas}</p>
                <p className="text-xs text-gray-400 line-clamp-1">{item.jurusan}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-gray-500 group/item">
              <div className="mt-0.5 p-1.5 rounded-md bg-amber-50 text-amber-600 group-hover/item:bg-amber-100 transition-colors">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 line-clamp-1">{item.perusahaan || 'N/A'}</p>
                <p className="text-xs text-gray-400">Company</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-400 pt-4 mt-auto border-t border-gray-100">
              <MapPin className="w-3.5 h-3.5" />
              <span>{item.location || 'Indonesia'}</span>
            </div>
        </div>
    </motion.div>
  );
};

interface AlumniClientProps {
  initialData: Alumni[];
}

export default function AlumniClient({ initialData }: AlumniClientProps) {
  const alumni = useRealtime<Alumni>('alumni', initialData, { column: 'created_at', ascending: false });
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAngkatan, setSelectedAngkatan] = useState("");
  const [selectedUniversitas, setSelectedUniversitas] = useState("");

  const angkatanList = useMemo(() => {
    return Array.from(new Set(alumni.map(item => item.angkatan))).sort((a, b) => b - a);
  }, [alumni]);

  const universitasList = useMemo(() => {
    return Array.from(new Set(alumni.map(item => item.universitas))).sort();
  }, [alumni]);

  const filteredData = useMemo(() => {
    return alumni.filter(item => {
      const matchName = item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        (item.pekerjaan?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
                        (item.perusahaan?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
      const matchAngkatan = selectedAngkatan ? item.angkatan.toString() === selectedAngkatan : true;
      const matchUniv = selectedUniversitas ? item.universitas === selectedUniversitas : true;

      return matchName && matchAngkatan && matchUniv;
    });
  }, [alumni, searchTerm, selectedAngkatan, selectedUniversitas]);

  return (
    <>
      {/* FILTER UI */}
      <div className="w-full bg-white p-5 rounded-2xl border border-gray-200 shadow-sm mb-10 sticky top-24 z-30 transition-all duration-300">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-grow lg:flex-grow-[2]">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <Search className="w-5 h-5" />
            </div>
            <input
              placeholder="Cari nama, pekerjaan, atau perusahaan..."
              className="w-full pl-11 h-12 bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-base transition-all text-gray-900 placeholder:text-gray-400 rounded-xl outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filters Container */}
          <div className="flex flex-col sm:flex-row gap-4 flex-grow lg:flex-grow-[1]">
            {/* Angkatan Filter */}
            <div className="relative w-full">
              <select
                className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 pr-10 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 appearance-none cursor-pointer transition-all hover:bg-white"
                value={selectedAngkatan}
                onChange={(e) => setSelectedAngkatan(e.target.value)}
              >
                <option value="">Semua Angkatan</option>
                {angkatanList.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <Filter className="w-4 h-4" />
              </div>
            </div>

            {/* Universitas Filter */}
            <div className="relative w-full">
              <select
                className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 pr-10 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 appearance-none cursor-pointer transition-all hover:bg-white"
                value={selectedUniversitas}
                onChange={(e) => setSelectedUniversitas(e.target.value)}
              >
                <option value="">Semua Universitas</option>
                {universitasList.map((univ) => (
                  <option key={univ} value={univ}>{univ}</option>
                ))}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <Filter className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Active Filter Indicators */}
        {(searchTerm || selectedAngkatan || selectedUniversitas) && (
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {searchTerm && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-medium">
                  Search: {searchTerm}
                </span>
              )}
              {selectedAngkatan && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-600 text-xs font-medium">
                  Angkatan: {selectedAngkatan}
                </span>
              )}
              {selectedUniversitas && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100 text-purple-600 text-xs font-medium">
                  Univ: {selectedUniversitas}
                </span>
              )}
            </div>

            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedAngkatan("");
                setSelectedUniversitas("");
              }}
              className="text-gray-500 hover:text-red-500 hover:bg-red-50 h-8 px-3 rounded-full text-xs gap-1.5 transition-colors flex items-center"
            >
              <X className="w-3.5 h-3.5" />
              Reset Semua
            </button>
          </div>
        )}
      </div>

      {/* GRID */}
      <div className="min-h-[400px]">
        {filteredData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((item) => (
              <AlumniCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Tidak ditemukan alumni</h3>
            <p className="text-gray-500 mb-6 max-w-md">
              Kami tidak dapat menemukan alumni yang cocok dengan kriteria pencarian Anda. Coba kurangi filter atau gunakan kata kunci lain.
            </p>
            <button
              className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
              onClick={() => {
                setSearchTerm("");
                setSelectedAngkatan("");
                setSelectedUniversitas("");
              }}
            >
              Reset Semua Filter
            </button>
          </motion.div>
        )}
      </div>
    </>
  );
}
