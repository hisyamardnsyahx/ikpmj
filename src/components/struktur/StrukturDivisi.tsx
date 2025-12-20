'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface AnggotaDivisi {
  nama: string;
  jabatan: string;
  foto: string;
}

interface DivisiData {
  id: string;
  nama: string;
  deskripsi: string;
  icon: string;
  anggota: AnggotaDivisi[];
}

const divisiList: DivisiData[] = [
  {
    id: 'divisi-1',
    nama: 'PSDM',
    deskripsi: 'Pengembangan Sumber Daya Mahasiswa. Bertanggung jawab atas kaderisasi, pengembangan potensi anggota, dan internal bonding.',
    icon: 'bx bxs-user-detail',
    anggota: [
      { nama: 'Anggota PSDM 1', jabatan: 'Koordinator', foto: '/img/placeholder-person.svg' },
      { nama: 'Anggota PSDM 2', jabatan: 'Staff', foto: '/img/placeholder-person.svg' }
    ]
  },
  {
    id: 'divisi-2',
    nama: 'Olahraga & Rekreasi',
    deskripsi: 'Menyediakan wadah penyaluran minat bakat di bidang olahraga dan rekreasi untuk menjaga kesehatan fisik dan mental anggota.',
    icon: 'bx bxs-basketball',
    anggota: [
      { nama: 'Anggota OR 1', jabatan: 'Koordinator', foto: '/img/placeholder-person.svg' },
      { nama: 'Anggota OR 2', jabatan: 'Staff', foto: '/img/placeholder-person.svg' }
    ]
  },
  {
    id: 'divisi-3',
    nama: 'Kesenian',
    deskripsi: 'Wadah pelestarian dan pengembangan seni budaya Jember (tari, musik patrol) serta seni modern.',
    icon: 'bx bxs-palette',
    anggota: [
      { nama: 'Anggota Seni 1', jabatan: 'Koordinator', foto: '/img/placeholder-person.svg' },
      { nama: 'Anggota Seni 2', jabatan: 'Staff', foto: '/img/placeholder-person.svg' }
    ]
  },
  {
    id: 'divisi-4',
    nama: 'Pengabdian Masyarakat (Pemas)',
    deskripsi: 'Implementasi nilai pengabdian kepada masyarakat melalui kegiatan sosial, berbagi, dan kepedulian lingkungan.',
    icon: 'bx bxs-donate-heart',
    anggota: [
      { nama: 'Anggota Pemas 1', jabatan: 'Koordinator', foto: '/img/placeholder-person.svg' },
      { nama: 'Anggota Pemas 2', jabatan: 'Staff', foto: '/img/placeholder-person.svg' }
    ]
  },
  {
    id: 'divisi-5',
    nama: 'Media dan Informasi (Medinfo)',
    deskripsi: 'Mengelola branding, publikasi, dokumentasi kegiatan, dan pengelolaan aset digital organisasi.',
    icon: 'bx bxs-camera',
    anggota: [
      { nama: 'Anggota Medinfo 1', jabatan: 'Koordinator', foto: '/img/placeholder-person.svg' },
      { nama: 'Anggota Medinfo 2', jabatan: 'Staff', foto: '/img/placeholder-person.svg' }
    ]
  },
  {
    id: 'divisi-6',
    nama: 'Hubungan Masyarakat (Humas)',
    deskripsi: 'Menjalin relasi dengan alumni, organisasi lain, pemerintah daerah, dan institusi pendidikan.',
    icon: 'bx bxs-megaphone',
    anggota: [
      { nama: 'Anggota Humas 1', jabatan: 'Koordinator', foto: '/img/placeholder-person.svg' },
      { nama: 'Anggota Humas 2', jabatan: 'Staff', foto: '/img/placeholder-person.svg' }
    ]
  }
];

const StrukturDivisi = () => {
  const [activeDivisi, setActiveDivisi] = useState<string | null>(null);

  const toggleDivisi = (id: string) => {
    setActiveDivisi(activeDivisi === id ? null : id);
  };

  return (
    <div className="divisi-area pt-100 pb-70 bg-f9f9f9">
      <div className="container">
        {/* Section Title */}
        <div className="section-title" data-aos="fade-up" data-aos-delay="100">
          <span className="sub-title">Struktur Kepengurusan</span>
          <h2>Divisi & Departemen</h2>
          <p>
            IKPMJ memiliki berbagai divisi yang bekerja sama untuk menjalankan program kerja 
            dan mencapai tujuan organisasi.
          </p>
        </div>

        {/* Divisi Cards */}
        <div className="row">
          {divisiList.map((divisi, index) => (
            <div 
              key={divisi.id} 
              className="col-lg-4 col-md-6 col-sm-12"
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 100}
            >
              <div className={`divisi-card ${activeDivisi === divisi.id ? 'active' : ''}`}>
                <div className="divisi-icon">
                  <i className={divisi.icon}></i>
                </div>
                <h3>{divisi.nama}</h3>
                <p>{divisi.deskripsi}</p>
                <button 
                  className="divisi-toggle-btn"
                  onClick={() => toggleDivisi(divisi.id)}
                >
                  {activeDivisi === divisi.id ? 'Tutup' : 'Lihat Anggota'}
                  <i className={`bx ${activeDivisi === divisi.id ? 'bx-chevron-up' : 'bx-chevron-down'}`}></i>
                </button>

                {/* Anggota List */}
                <div className={`divisi-anggota ${activeDivisi === divisi.id ? 'show' : ''}`}>
                  {divisi.anggota.map((anggota, idx) => (
                    <div key={idx} className="anggota-item">
                      <Image src={anggota.foto} alt={anggota.nama} width={60} height={60} />
                      <div className="anggota-info">
                        <h5>{anggota.nama}</h5>
                        <span>{anggota.jabatan}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bagan Organisasi */}
        <div className="bagan-section mt-5" data-aos="fade-up" data-aos-delay="100">
          <div className="section-title">
            <h2>Bagan Organisasi</h2>
          </div>
          <div className="bagan-container">
            <div className="bagan-level bagan-top">
              <div className="bagan-item ketua">
                <div className="bagan-box">
                  <span className="bagan-title">Ketua Umum</span>
                  <span className="bagan-name">Fachreza Abi Syahputra</span>
                </div>
              </div>
            </div>
            
            <div className="bagan-connector vertical"></div>
            
            <div className="bagan-level">
              <div className="bagan-row">
                <div className="bagan-item wakil">
                  <div className="bagan-box">
                    <span className="bagan-title">Wakil Ketua Internal</span>
                    <span className="bagan-name">Fajar Rizky Hermawan</span>
                  </div>
                </div>
                <div className="bagan-item wakil">
                  <div className="bagan-box">
                    <span className="bagan-title">Wakil Ketua Eksternal</span>
                    <span className="bagan-name">Raizal Marandi</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bagan-connector vertical"></div>

            <div className="bagan-level">
              <div className="bagan-row">
                <div className="bagan-item sekben">
                  <div className="bagan-box">
                    <span className="bagan-title">Sekretaris 1 & 2</span>
                    <span className="bagan-name">Limbu & Imelia</span>
                  </div>
                </div>
                <div className="bagan-item sekben">
                  <div className="bagan-box">
                    <span className="bagan-title">Bendahara 1 & 2</span>
                    <span className="bagan-name">Dela & Jasmine</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bagan-connector vertical"></div>

            <div className="bagan-level bagan-divisi">
              <div className="bagan-row">
                {divisiList.map((divisi, index) => (
                  <div key={index} className="bagan-item divisi">
                    <div className="bagan-box small">
                      <i className={divisi.icon}></i>
                      <span className="bagan-title">{divisi.nama.split('(')[0].trim()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrukturDivisi;
