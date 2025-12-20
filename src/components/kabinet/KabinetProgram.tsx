'use client';

import React from 'react';

interface ProgramKerja {
  id: number;
  nama: string;
  deskripsi: string;
  kategori: string;
  bulan: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  icon: string;
}

const programKerjaList: ProgramKerja[] = [
  {
    id: 1,
    nama: 'Welcoming Party x Open House',
    deskripsi: 'Penyambutan mahasiswa baru asal Jember sekaligus pengenalan IKPMJ.',
    kategori: 'PSDM',
    bulan: 'September 2024',
    status: 'completed',
    icon: 'bx bxs-party'
  },
  {
    id: 2,
    nama: 'Makrab IKPMJ',
    deskripsi: 'Malam Keakraban untuk mempererat kekeluargaan antar anggota.',
    kategori: 'PSDM',
    bulan: 'Oktober 2024',
    status: 'completed',
    icon: 'bx bxs-group'
  },
  {
    id: 3,
    nama: 'Bernas (Berbagi Nasi)',
    deskripsi: 'Kegiatan sosial berbagi nasi bungkus setiap Selasa malam.',
    kategori: 'Pemas',
    bulan: 'Rutin Mingguan',
    status: 'ongoing',
    icon: 'bx bxs-bowl-hot'
  },
  {
    id: 4,
    nama: 'IKPMJ Ngeluyur',
    deskripsi: 'Kegiatan rekreasi bersama untuk menyegarkan pikiran dan keakraban.',
    kategori: 'Olahraga & Rekreasi',
    bulan: 'Desember 2024',
    status: 'upcoming',
    icon: 'bx bxs-bus'
  },
  {
    id: 5,
    nama: 'Sparing Olahraga',
    deskripsi: 'Latihan bersama futsal, badminton, basket, dan e-sport.',
    kategori: 'Olahraga & Rekreasi',
    bulan: 'Rutin Bulanan',
    status: 'ongoing',
    icon: 'bx bxs-trophy'
  },
  {
    id: 6,
    nama: 'Latihan Patrol & Tari',
    deskripsi: 'Pelestarian kesenian khas Jember: musik patrol dan tari daerah.',
    kategori: 'Kesenian',
    bulan: 'Rutin Mingguan',
    status: 'ongoing',
    icon: 'bx bxs-music'
  },
  {
    id: 7,
    nama: 'SAPA RAMAH',
    deskripsi: 'Kegiatan sowan atau silaturahmi ke alumni-alumni IKPMJ.',
    kategori: 'Humas',
    bulan: 'Januari 2025',
    status: 'upcoming',
    icon: 'bx bxs-conversation'
  },
  {
    id: 8,
    nama: 'Sosialisasi Kampus',
    deskripsi: 'Kunjungan ke sekolah-sekolah di Jember untuk pengenalan kampus.',
    kategori: 'Humas',
    bulan: 'Februari 2025',
    status: 'upcoming',
    icon: 'bx bxs-school'
  },
  {
    id: 9,
    nama: 'Awarding Night & HUT IKPMJ ke-57',
    deskripsi: 'Malam penghargaan dan perayaan ulang tahun IKPMJ.',
    kategori: 'PSDM',
    bulan: 'Juni 2025',
    status: 'upcoming',
    icon: 'bx bxs-award'
  }
];

const KabinetProgram = () => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="status-badge completed">Selesai</span>;
      case 'ongoing':
        return <span className="status-badge ongoing">Berlangsung</span>;
      case 'upcoming':
        return <span className="status-badge upcoming">Akan Datang</span>;
      default:
        return null;
    }
  };

  const completedCount = programKerjaList.filter(p => p.status === 'completed').length;
  const ongoingCount = programKerjaList.filter(p => p.status === 'ongoing').length;
  const upcomingCount = programKerjaList.filter(p => p.status === 'upcoming').length;

  return (
    <div className="program-area ptb-100">
      <div className="container">
        <div className="section-title" data-aos="fade-up" data-aos-delay="100">
          <span className="sub-title">Program Kerja</span>
          <h2>Agenda Kabinet Rindang Asa</h2>
          <p>Program kerja yang telah dan akan dilaksanakan oleh Kabinet Rindang Asa</p>
        </div>

        {/* Progress Stats */}
        <div className="program-stats" data-aos="fade-up" data-aos-delay="150">
          <div className="stats-row">
            <div className="stats-item completed">
              <div className="stats-icon"><i className="bx bx-check-circle"></i></div>
              <div className="stats-info">
                <span className="stats-number">{completedCount}</span>
                <span className="stats-label">Selesai</span>
              </div>
            </div>
            <div className="stats-item ongoing">
              <div className="stats-icon"><i className="bx bx-loader-circle"></i></div>
              <div className="stats-info">
                <span className="stats-number">{ongoingCount}</span>
                <span className="stats-label">Berlangsung</span>
              </div>
            </div>
            <div className="stats-item upcoming">
              <div className="stats-icon"><i className="bx bx-calendar"></i></div>
              <div className="stats-info">
                <span className="stats-number">{upcomingCount}</span>
                <span className="stats-label">Akan Datang</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="program-timeline">
          {programKerjaList.map((program, index) => (
            <div 
              key={program.id} 
              className={`timeline-item ${program.status}`}
              data-aos="fade-up"
              data-aos-delay={(index % 3 + 1) * 100}
            >
              <div className="timeline-marker">
                <i className={program.icon}></i>
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="timeline-date">{program.bulan}</span>
                  {getStatusBadge(program.status)}
                </div>
                <h4>{program.nama}</h4>
                <p>{program.deskripsi}</p>
                <span className="timeline-kategori">{program.kategori}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="program-cta text-center mt-5" data-aos="fade-up" data-aos-delay="100">
          <p>Ingin berpartisipasi dalam program kerja IKPMJ?</p>
          <a href="/kontak" className="default-btn">Hubungi Kami</a>
        </div>
      </div>
    </div>
  );
};

export default KabinetProgram;
