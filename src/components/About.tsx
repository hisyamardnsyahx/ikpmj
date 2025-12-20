'use client';

import React, { useState, useEffect } from 'react';

const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: '01',
      bgClass: 'ct-bg-1',
      subtitle: 'Sejarah Organisasi',
      title: 'Berdiri Sejak 1968',
      desc: 'IKPMJ didirikan pada 15 Juni 1968 sebagai wadah bagi pelajar dan mahasiswa asal Jember di Yogyakarta. Selama lebih dari setengah abad, IKPMJ terus eksis dan berkontribusi dalam membangun karakter anggotanya.',
      link: '/sejarah',
      linkText: 'Baca Sejarah Lengkap',
    },
    {
      id: '02',
      bgClass: 'ct-bg-2',
      subtitle: 'Nilai Kekeluargaan',
      title: 'Rumah Kedua di Rantau',
      desc: 'Kami berkomitmen menciptakan suasana kekeluargaan yang hangat, sehingga setiap anggota merasa memiliki "rumah" dan saudara di tanah rantau Yogyakarta.',
      link: '/gabung',
      linkText: 'Bergabung Bersama Kami',
    },
    {
      id: '03',
      bgClass: 'ct-bg-3',
      subtitle: 'Program Inovatif',
      title: 'Berkarya dan Berdampak',
      desc: 'Melalui berbagai departemen seperti PSDM, Kesenian, hingga Pengabdian Masyarakat, IKPMJ menghadirkan program kerja yang inovatif untuk mengembangkan potensi anggota dan memberi manfaat bagi masyarakat.',
      link: '/program',
      linkText: 'Lihat Program Kerja',
    },
    {
      id: '04',
      bgClass: 'ct-bg-2',
      subtitle: 'Kolaborasi Luas',
      title: 'Jaringan Alumni & Mitra',
      desc: 'IKPMJ menjalin hubungan erat dengan alumni yang tersebar di berbagai bidang, serta berkolaborasi dengan organisasi daerah lain dan pemerintah untuk memperluas wawasan dan peluang.',
      link: '/kontak',
      linkText: 'Hubungi Kami',
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const goToPrev = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <div id="about" className="about-us-area-2 ptb-100">
      <div className="container">
        <div className="section-title" data-aos="fade-up" data-aos-delay="100">
          <h2>Tentang IKPMJ</h2>
          <p>
            IKPMJ merupakan organisasi kekeluargaan yang didirikan pada 15 Juni 1968 di Yogyakarta. Organisasi ini mewadahi pelajar, mahasiswa, dan keluarga asal Jember yang berada di Yogyakarta, kota yang dikenal sebagai pusat pendidikan Indonesia.
          </p>
        </div>
        
        <div className="about-content-courser">
          <div className="carousel-container" style={{ overflow: 'hidden' }}>
            <div 
              className="carousel-track"
              style={{
                display: 'flex',
                transition: 'transform 0.5s ease-in-out',
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {slides.map((slide, index) => (
                <div 
                  key={index}
                  className="content-items" 
                  style={{ minWidth: '100%', flexShrink: 0 }}
                >
                  <div className={`image ${slide.bgClass}`} data-aos="fade-zoom-in" data-aos-delay="100"></div>
                  <div className="content" data-aos="fade-up" data-aos-delay="200">
                    <span>{slide.subtitle}</span>
                    <h2>{slide.title}</h2>
                    <p>{slide.desc}</p>
                    <a className="default-btn" href={slide.link}>{slide.linkText}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '60px' }}>
            <button
              onClick={goToPrev}
              style={{
                width: '50px',
                height: '44px',
                borderRadius: '22px',
                border: 'none',
                cursor: 'pointer',
                background: '#e9ecef',
                color: '#2eca7f',
                fontSize: '20px',
                fontWeight: '300',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ←
            </button>
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                style={{
                  width: '70px',
                  height: '44px',
                  borderRadius: '22px',
                  border: 'none',
                  cursor: 'pointer',
                  background: currentSlide === index ? '#2eca7f' : '#e9ecef',
                  color: currentSlide === index ? '#ffffff' : '#2eca7f',
                  fontSize: '16px',
                  fontWeight: '600'
                }}
              >
                {slide.id}
              </button>
            ))}
            <button
              onClick={goToNext}
              style={{
                width: '50px',
                height: '44px',
                borderRadius: '22px',
                border: 'none',
                cursor: 'pointer',
                background: '#e9ecef',
                color: '#2eca7f',
                fontSize: '20px',
                fontWeight: '300',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;