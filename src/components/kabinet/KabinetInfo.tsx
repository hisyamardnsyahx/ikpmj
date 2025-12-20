'use client';

import React from 'react';
import Image from 'next/image';

const KabinetInfo = () => {
  return (
    <div className="kabinet-info-area ptb-100">
      <div className="container">
        <div className="row align-items-center">
          {/* Logo & Info Kabinet */}
          <div className="col-lg-5" data-aos="fade-right" data-aos-delay="100">
            <div className="kabinet-logo-wrapper">
              <div className="kabinet-logo">
                <Image src="/img/ikpmj.png" alt="Logo Kabinet Rindang Asa" width={200} height={200} />
              </div>
              <div className="kabinet-nama">
                <span className="label">Kabinet</span>
                <h2>Rindang Asa</h2>
                <p className="periode">Periode 2024 - 2025</p>
              </div>
            </div>
          </div>

          {/* Tentang Kabinet */}
          <div className="col-lg-7" data-aos="fade-left" data-aos-delay="200">
            <div className="kabinet-description">
              <div className="section-title text-start">
                <span className="sub-title">Tentang Kabinet</span>
                <h2>Mengenal Kabinet Rindang Asa</h2>
              </div>
              <p>
                <strong>Rindang Asa</strong> memiliki filosofi &ldquo;Harapan yang Teduh&rdquo;. 
                <strong>Rindang</strong> dimaknai sebagai pohon lebat yang memberikan keteduhan, 
                perlindungan, dan kenyamanan bagi setiap anggota yang bernaung di bawahnya.
              </p>
              <p>
                Sedangkan <strong>Asa</strong> berarti harapan, yang menjadi kekuatan pendorong 
                agar seluruh anggota dapat tumbuh bersama dalam suasana yang mendukung. 
                Kabinet ini berkomitmen untuk menciptakan lingkungan yang nyaman sekaligus 
                progresif bagi seluruh elemen IKPMJ.
              </p>

              {/* Stats */}
              <div className="kabinet-stats">
                <div className="stat-item">
                  <div className="stat-number">57</div>
                  <div className="stat-label">Tahun IKPMJ</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">7</div>
                  <div className="stat-label">Pengurus Inti</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">6</div>
                  <div className="stat-label">Departemen</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">200+</div>
                  <div className="stat-label">Anggota</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pimpinan Kabinet */}
        <div className="pimpinan-section mt-5">
          <div className="section-title" data-aos="fade-up" data-aos-delay="100">
            <h2>Pimpinan Kabinet</h2>
          </div>
          <div className="row justify-content-center">
            {/* Ketua */}
            <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div className="pimpinan-card">
                <div className="pimpinan-img">
                  <Image src="/img/placeholder-person.svg" alt="Ketua Umum" width={400} height={500} />
                  <div className="pimpinan-badge">Ketua Umum</div>
                </div>
                <div className="pimpinan-content">
                  <h3>Fachreza Abi Syahputra</h3>
                  <p className="jurusan">Mahasiswa Jember</p>
                  <p className="asal">Asal: Jember</p>
                  <blockquote>
                    &ldquo;Mari wujudkan IKPMJ sebagai rumah yang teduh untuk tumbuh dan berproses bersama.&rdquo;
                  </blockquote>
                  <div className="pimpinan-social">
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className="bx bxl-instagram"></i>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className="bx bxl-linkedin"></i>
                    </a>
                    <a href="mailto:ketua@ikpmj.org">
                      <i className="bx bx-envelope"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Wakil Ketua I */}
            <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div className="pimpinan-card">
                <div className="pimpinan-img">
                  <Image src="/img/placeholder-person.svg" alt="Wakil Ketua Internal" width={400} height={500} />
                  <div className="pimpinan-badge">Wakil Ketua Internal</div>
                </div>
                <div className="pimpinan-content">
                  <h3>Fajar Rizky Hermawan</h3>
                  <p className="jurusan">Mahasiswa Jember</p>
                  <p className="asal">Asal: Jember</p>
                  <blockquote>
                    &ldquo;Kekeluargaan adalah pondasi utama dalam membangun organisasi yang solid.&rdquo;
                  </blockquote>
                  <div className="pimpinan-social">
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className="bx bxl-instagram"></i>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className="bx bxl-linkedin"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Wakil Ketua II */}
            <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div className="pimpinan-card">
                <div className="pimpinan-img">
                  <Image src="/img/placeholder-person.svg" alt="Wakil Ketua Eksternal" width={400} height={500} />
                  <div className="pimpinan-badge">Wakil Ketua Eksternal</div>
                </div>
                <div className="pimpinan-content">
                  <h3>Raizal Marandi</h3>
                  <p className="jurusan">Mahasiswa Jember</p>
                  <p className="asal">Asal: Jember</p>
                  <blockquote>
                    &ldquo;Kolaborasi dan sinergi dengan pihak luar akan membawa IKPMJ lebih berdaya.&rdquo;
                  </blockquote>
                  <div className="pimpinan-social">
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className="bx bxl-instagram"></i>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className="bx bxl-linkedin"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KabinetInfo;
