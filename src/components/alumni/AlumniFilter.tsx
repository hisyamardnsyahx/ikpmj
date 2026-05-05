'use client';

import React from 'react';
import { Search, X, Filter } from 'lucide-react';

interface AlumniFilterProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  selectedAngkatan: string;
  setSelectedAngkatan: (value: string) => void;
  selectedUniversitas: string;
  setSelectedUniversitas: (value: string) => void;
  angkatanList: (number | string)[];
  universitasList: string[];
}

const AlumniFilter: React.FC<AlumniFilterProps> = ({
  searchTerm,
  setSearchTerm,
  selectedAngkatan,
  setSelectedAngkatan,
  selectedUniversitas,
  setSelectedUniversitas,
  angkatanList,
  universitasList
}) => {
  return (
    <div className="w-full bg-white p-4 md:p-5 rounded-xl md:rounded-2xl lg:rounded-3xl border border-gray-200 mb-8 md:mb-10 sticky top-20 md:top-24 z-30 transition-all duration-300 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-3 md:gap-4">
        {/* Search Input */}
        <div className="relative flex-grow lg:flex-grow-[2]">
          <div className="absolute left-3 md:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <Search className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <input
            type="text"
            placeholder="Cari nama, pekerjaan, atau perusahaan..."
            className="w-full pl-9 md:pl-11 pr-4 h-10 md:h-12 bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm md:text-base transition-all text-gray-900 placeholder:text-gray-400 rounded-lg md:rounded-xl outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters Container */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 flex-grow lg:flex-grow-[1]">
          {/* Angkatan Filter */}
          <div className="relative w-full">
            <select
              className="w-full h-10 md:h-12 rounded-lg md:rounded-xl border border-gray-200 bg-gray-50 px-3 md:px-4 py-2 pr-9 md:pr-10 text-xs md:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 appearance-none cursor-pointer transition-all hover:bg-gray-100"
              value={selectedAngkatan}
              onChange={(e) => setSelectedAngkatan(e.target.value)}
            >
              <option value="">Semua Angkatan</option>
              {angkatanList.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            <div className="absolute right-3 md:right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <Filter className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </div>
          </div>

          {/* Universitas Filter */}
          <div className="relative w-full">
            <select
              className="w-full h-10 md:h-12 rounded-lg md:rounded-xl border border-gray-200 bg-gray-50 px-3 md:px-4 py-2 pr-9 md:pr-10 text-xs md:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 appearance-none cursor-pointer transition-all hover:bg-gray-100"
              value={selectedUniversitas}
              onChange={(e) => setSelectedUniversitas(e.target.value)}
            >
              <option value="">Semua Universitas</option>
              {universitasList.map((univ) => (
                <option key={univ} value={univ}>{univ}</option>
              ))}
            </select>
            <div className="absolute right-3 md:right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <Filter className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Filter Indicators */}
      {(searchTerm || selectedAngkatan || selectedUniversitas) && (
        <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {searchTerm && (
               <span className="inline-flex items-center gap-1 px-2 md:px-2.5 py-0.5 md:py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] md:text-xs font-medium border border-blue-100">
                 Search: {searchTerm}
               </span>
            )}
            {selectedAngkatan && (
               <span className="inline-flex items-center gap-1 px-2 md:px-2.5 py-0.5 md:py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] md:text-xs font-medium border border-emerald-100">
                 Angkatan: {selectedAngkatan}
               </span>
            )}
            {selectedUniversitas && (
               <span className="inline-flex items-center gap-1 px-2 md:px-2.5 py-0.5 md:py-1 rounded-full bg-purple-50 text-purple-600 text-[10px] md:text-xs font-medium border border-purple-100">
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
            className="text-gray-500 hover:text-red-500 hover:bg-red-50 h-7 md:h-8 px-2 md:px-3 rounded-lg text-[10px] md:text-xs font-medium gap-1 md:gap-1.5 transition-colors flex items-center"
          >
            <X className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Reset Semua
          </button>
        </div>
      )}
    </div>
  );
};

export default AlumniFilter;
