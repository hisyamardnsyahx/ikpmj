import React from 'react';
import Image from 'next/image';

const KabinetHero = () => {
  return (
    <div className="page-banner-area bg-kabinet">
      <div className="container">
        <div className="page-banner-content" data-aos="fade-up" data-aos-delay="100">
          <span className="kabinet-badge">Periode 2024-2025</span>
          <h1>Kabinet Rindang Asa</h1>
          <p className="kabinet-tagline">&ldquo;Harapan yang Teduh&rdquo;</p>
          <ul>
            <li><a href="/">Beranda</a></li>
            <li><a href="/struktur">Struktur</a></li>
            <li>Kabinet</li>
          </ul>
        </div>
      </div>
      <div className="page-banner-shape">
        <Image src="/img/page-banner-shape.png" alt="shape" width={1920} height={300} />
      </div>
    </div>
  );
};

export default KabinetHero;
