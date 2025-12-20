'use client';

import React from 'react';

const KabinetVisiMisi = () => {
  const misiList = [
    {
      icon: 'bx bxs-group',
      title: 'Kekeluargaan',
      desc: 'Membangun ikatan kekeluargaan yang kuat antara anggota dan alumni.'
    },
    {
      icon: 'bx bxs-bulb',
      title: 'Inovasi',
      desc: 'Mengembangkan inovasi pada program kerja untuk meningkatkan kualitas.'
    },
    {
      icon: 'bx bxs-network-chart',
      title: 'Kolaborasi',
      desc: 'Mewujudkan kolaborasi efektif dan kreatif.'
    },
    {
      icon: 'bx bxs-badge-check',
      title: 'Profesionalisme',
      desc: 'Mengedepankan integritas, tanggung jawab, dan profesionalisme.'
    },
    {
      icon: 'bx bxs-user-voice',
      title: 'Partisipasi Aktif',
      desc: 'Meningkatkan partisipasi aktif anggota dalam setiap kegiatan.'
    },
    {
      icon: 'bx bxs-tree',
      title: 'Dampak Berkelanjutan',
      desc: 'Merancang program kerja yang berdampak positif jangka panjang.'
    }
  ];

  return (
    <div className="visimisi-area ptb-100 bg-f9f9f9">
      <div className="container">
        {/* Visi */}
        <div className="visi-section" data-aos="fade-up" data-aos-delay="100">
          <div className="section-title">
            <span className="sub-title">Arah Kebijakan</span>
            <h2>Visi Kabinet</h2>
          </div>
          <div className="visi-content">
            <div className="visi-box">
              <div className="visi-icon">
                <i className="bx bxs-star"></i>
              </div>
              <blockquote>
                &ldquo;Menjadikan IKPMJ sebagai organisasi mahasiswa daerah yang atraktif, inovatif, dan kolaboratif dengan berlandaskan semangat kekeluargaan dan profesionalisme untuk mewujudkan perubahan yang berkelanjutan.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>

        {/* Misi */}
        <div className="misi-section mt-5">
          <div className="section-title" data-aos="fade-up" data-aos-delay="100">
            <h2>Misi Kabinet</h2>
            <p>Langkah-langkah strategis untuk mencapai visi kabinet</p>
          </div>
          <div className="row">
            {misiList.map((misi, index) => (
              <div 
                key={index} 
                className="col-lg-4 col-md-6"
                data-aos="fade-up"
                data-aos-delay={(index + 1) * 100}
              >
                <div className="misi-card">
                  <div className="misi-icon">
                    <i className={misi.icon}></i>
                    <span className="misi-number">{index + 1}</span>
                  </div>
                  <h4>{misi.title}</h4>
                  <p>{misi.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nilai-Nilai */}
        <div className="nilai-section mt-5" data-aos="fade-up" data-aos-delay="100">
          <div className="section-title">
            <h2>Nilai-Nilai Kabinet</h2>
          </div>
          <div className="nilai-container justify-content-center">
            <div className="nilai-item" data-aos="zoom-in" data-aos-delay="100">
              <div className="nilai-letter"><i className='bx bxs-heart'></i></div>
              <div className="nilai-content">
                <h5>Kekeluargaan</h5>
                <p>Membangun rasa persaudaraan yang erat</p>
              </div>
            </div>
            <div className="nilai-item" data-aos="zoom-in" data-aos-delay="150">
              <div className="nilai-letter"><i className='bx bxs-briefcase'></i></div>
              <div className="nilai-content">
                <h5>Profesionalisme</h5>
                <p>Bekerja dengan kompetensi dan tanggung jawab</p>
              </div>
            </div>
            <div className="nilai-item" data-aos="zoom-in" data-aos-delay="200">
              <div className="nilai-letter"><i className='bx bxs-donate-heart'></i></div>
              <div className="nilai-content">
                <h5>Kontribusi Nyata</h5>
                <p>Memberikan dampak positif bagi lingkungan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KabinetVisiMisi;
