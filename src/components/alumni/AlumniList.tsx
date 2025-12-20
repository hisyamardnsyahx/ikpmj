'use client';

import React, { useState, useMemo } from 'react';
import AlumniCard from './AlumniCard';
import AlumniFilter from './AlumniFilter';

// Dummy Data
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
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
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
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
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
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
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
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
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
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
  },
  {
    id: 6,
    nama: "Rina Wulandari",
    foto: "/img/placeholder-person.svg",
    angkatan: 2019,
    universitas: "Universitas Pembangunan Nasional 'Veteran' Yogyakarta",
    jurusan: "Hubungan Internasional",
    pekerjaan: "Diplomat",
    perusahaan: "Kementerian Luar Negeri",
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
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
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
  },
  {
    id: 8,
    nama: "Putri Indah",
    foto: "/img/placeholder-person.svg",
    angkatan: 2021,
    universitas: "Institut Seni Indonesia Yogyakarta",
    jurusan: "Desain Komunikasi Visual",
    pekerjaan: "Graphic Designer",
    perusahaan: "Freelance",
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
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
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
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
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/"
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
      const matchName = item.nama.toLowerCase().includes(searchTerm.toLowerCase());
      const matchAngkatan = selectedAngkatan ? item.angkatan.toString() === selectedAngkatan : true;
      const matchUniv = selectedUniversitas ? item.universitas === selectedUniversitas : true;
      
      return matchName && matchAngkatan && matchUniv;
    });
  }, [searchTerm, selectedAngkatan, selectedUniversitas]);

  // Statistics
  const stats = useMemo(() => {
    const totalAlumni = alumniData.length;
    const totalUniv = new Set(alumniData.map(d => d.universitas)).size;
    const years = alumniData.map(d => d.angkatan);
    const minYear = Math.min(...years);
    const maxYear = Math.max(...years);
    const yearRange = `${minYear}-${maxYear}`;

    return { totalAlumni, totalUniv, yearRange };
  }, []);

  return (
    <div className="faculty-area pt-100 pb-70" style={{ backgroundColor: '#fafafa' }}>
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Jejaring Alumni</span>
          <h2>Daftar Alumni IKPMJ</h2>
          <p>Temukan rekan-rekan alumni IKPMJ yang tersebar di berbagai bidang dan instansi.</p>
        </div>

        {/* Statistics Section */}
        <div className="alumni-stats-area" data-aos="fade-up">
          <div className="row">
            <div className="col-md-4">
              <div className="stat-item">
                <div className="stat-number">{stats.totalAlumni}+</div>
                <p className="stat-label">Total Alumni Terdaftar</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-item">
                <div className="stat-number">{stats.totalUniv}</div>
                <p className="stat-label">Universitas</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-item">
                <div className="stat-number">{stats.yearRange}</div>
                <p className="stat-label">Rentang Angkatan</p>
              </div>
            </div>
          </div>
        </div>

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

        <div className="row justify-content-center">
          {filteredData.length > 0 ? (
            filteredData.map((alumni) => (
              <AlumniCard key={alumni.id} {...alumni} />
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <div className="empty-state p-5 rounded-4 bg-white shadow-sm border border-light">
                <i className='bx bx-search-alt empty-state-icon'></i>
                <h3 className="h4 mb-3">Tidak ditemukan alumni</h3>
                <p className="text-muted mb-4">
                  Coba sesuaikan kata kunci pencarian atau filter Anda untuk menemukan hasil.
                </p>
                <button 
                  className="default-btn" 
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedAngkatan("");
                    setSelectedUniversitas("");
                  }}
                >
                  Reset Filter
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlumniList;
