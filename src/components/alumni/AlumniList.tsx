'use client';

import React, { useState, useMemo } from 'react';
import AlumniCard from './AlumniCard';
import AlumniFilter from './AlumniFilter';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

// Data
const alumniData = [
  {
    id: 1,
    nama: "Ahmad Rizki Pratama",
    foto: "/img/placeholder-person.svg",
    angkatan: 2018,
    universitas: "Universitas Gadjah Mada",
    jurusan: "Teknik Informatika",
    pekerjaan: "Software Engineer",
    perusahaan: "Tokopedia",
    location: "Jakarta, Indonesia"
  },
  {
    id: 2,
    nama: "Siti Nurhaliza",
    foto: "/img/placeholder-person.svg",
    angkatan: 2019,
    universitas: "Universitas Negeri Yogyakarta",
    jurusan: "Pendidikan Bahasa Inggris",
    pekerjaan: "Guru",
    perusahaan: "SMA Negeri 1 Jember",
    location: "Jember, Indonesia"
  },
  {
    id: 3,
    nama: "Budi Santoso",
    foto: "/img/placeholder-person.svg",
    angkatan: 2017,
    universitas: "UIN Sunan Kalijaga",
    jurusan: "Hukum Ekonomi Syariah",
    pekerjaan: "Legal Staff",
    perusahaan: "Bank Syariah Indonesia",
    location: "Yogyakarta, Indonesia"
  },
  {
    id: 4,
    nama: "Dewi Kartika",
    foto: "/img/placeholder-person.svg",
    angkatan: 2020,
    universitas: "Universitas Muhammadiyah Yogyakarta",
    jurusan: "Ilmu Komunikasi",
    pekerjaan: "Social Media Specialist",
    perusahaan: "Shopee Indonesia",
    location: "Jakarta, Indonesia"
  },
  {
    id: 5,
    nama: "Fajar Nugraha",
    foto: "/img/placeholder-person.svg",
    angkatan: 2016,
    universitas: "Universitas Islam Indonesia",
    jurusan: "Akuntansi",
    pekerjaan: "Auditor",
    perusahaan: "KAP Big Four",
    location: "Jakarta, Indonesia"
  },
  {
    id: 6,
    nama: "Rina Wulandari",
    foto: "/img/placeholder-person.svg",
    angkatan: 2019,
    universitas: "UPN 'Veteran' Yogyakarta",
    jurusan: "Hubungan Internasional",
    pekerjaan: "Diplomat",
    perusahaan: "Kementerian Luar Negeri",
    location: "Jakarta, Indonesia"
  },
  {
    id: 7,
    nama: "Eko Prasetyo",
    foto: "/img/placeholder-person.svg",
    angkatan: 2015,
    universitas: "Universitas Gadjah Mada",
    jurusan: "Teknik Sipil",
    pekerjaan: "Project Manager",
    perusahaan: "Waskita Karya",
    location: "Surabaya, Indonesia"
  },
  {
    id: 8,
    nama: "Putri Indah",
    foto: "/img/placeholder-person.svg",
    angkatan: 2021,
    universitas: "ISI Yogyakarta",
    jurusan: "Desain Komunikasi Visual",
    pekerjaan: "Graphic Designer",
    perusahaan: "Freelance",
    location: "Bali, Indonesia"
  },
  {
    id: 9,
    nama: "Dedi Kurniawan",
    foto: "/img/placeholder-person.svg",
    angkatan: 2018,
    universitas: "Universitas Negeri Yogyakarta",
    jurusan: "Pendidikan Jasmani",
    pekerjaan: "Pelatih Fisik",
    perusahaan: "Klub Sepak Bola Liga 1",
    location: "Sleman, Indonesia"
  },
  {
    id: 10,
    nama: "Ani Lestari",
    foto: "/img/placeholder-person.svg",
    angkatan: 2017,
    universitas: "UIN Sunan Kalijaga",
    jurusan: "Psikologi",
    pekerjaan: "HRD",
    perusahaan: "Start-up Unicorn",
    location: "Jakarta, Indonesia"
  }
];

const AlumniList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAngkatan, setSelectedAngkatan] = useState("");
  const [selectedUniversitas, setSelectedUniversitas] = useState("");

  // Extract unique values for filters
  const angkatanList = useMemo(() => {
    return Array.from(new Set(alumniData.map(item => item.angkatan))).sort((a, b) => b - a);
  }, []);

  const universitasList = useMemo(() => {
    return Array.from(new Set(alumniData.map(item => item.universitas))).sort();
  }, []);

  // Filter logic
  const filteredData = useMemo(() => {
    return alumniData.filter(item => {
      const matchName = item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.pekerjaan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.perusahaan.toLowerCase().includes(searchTerm.toLowerCase());
      const matchAngkatan = selectedAngkatan ? item.angkatan.toString() === selectedAngkatan : true;
      const matchUniv = selectedUniversitas ? item.universitas === selectedUniversitas : true;

      return matchName && matchAngkatan && matchUniv;
    });
  }, [searchTerm, selectedAngkatan, selectedUniversitas]);

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50 min-h-screen relative">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center justify-center text-center mb-8 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
            Temukan Alumni
          </h2>
          <p className="text-gray-500 max-w-2xl text-sm md:text-base">
            Gunakan filter di bawah ini untuk mencari alumni berdasarkan nama, angkatan, universitas, atau bidang pekerjaan mereka.
          </p>
        </motion.div>

        <AlumniFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedAngkatan={selectedAngkatan}
          setSelectedAngkatan={setSelectedAngkatan}
          selectedUniversitas={selectedUniversitas}
          setSelectedUniversitas={setSelectedUniversitas}
          angkatanList={angkatanList}
          universitasList={universitasList}
        />

        <div className="min-h-[400px]">
          {filteredData.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredData.map((alumni) => (
                <AlumniCard key={alumni.id} {...alumni} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-16 md:py-20 text-center bg-white rounded-2xl md:rounded-3xl border border-dashed border-gray-200"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3 md:mb-4 text-gray-400 border border-gray-200">
                <Search className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Tidak ditemukan alumni</h3>
              <p className="text-gray-500 mb-4 md:mb-6 max-w-md text-sm md:text-base px-4">
                Kami tidak dapat menemukan alumni yang cocok dengan kriteria pencarian Anda. Coba kurangi filter atau gunakan kata kunci lain.
              </p>
              <button
                className="px-5 md:px-6 py-2 md:py-2.5 rounded-full bg-blue-600 text-white text-sm md:text-base font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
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
      </div>
    </section>
  );
};

export default AlumniList;
