import React from 'react';
import Image from 'next/image';

const StrukturHero = () => {
  return (
    <div className="page-banner-area bg-2">
      <div className="container">
        <div className="page-banner-content" data-aos="fade-up" data-aos-delay="100">
          <h1>Struktur Organisasi</h1>
          <ul>
            <li><a href="/">Beranda</a></li>
            <li>Struktur Organisasi</li>
          </ul>
        </div>
      </div>
      <div className="page-banner-shape">
        <Image src="/img/page-banner-shape.png" alt="shape" width={1920} height={300} />
      </div>
    </div>
  );
};

export default StrukturHero;
