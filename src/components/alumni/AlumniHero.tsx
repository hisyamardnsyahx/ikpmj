import React from 'react';
import Image from 'next/image';

const AlumniHero = () => {
  return (
    <div className="page-banner-area position-relative" style={{ backgroundImage: 'url(/img/bg-image.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="alumni-hero-overlay"></div>
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="page-banner-content" data-aos="fade-up" data-aos-delay="100">
          <h1 className="text-white mb-3" style={{ fontWeight: 800 }}>Alumni IKPMJ</h1>
          <p className="kabinet-tagline text-white opacity-75 mb-4" style={{ fontSize: '1.2rem', letterSpacing: '1px' }}>&ldquo;Menjalin Silaturahmi, Membangun Negeri&rdquo;</p>
          <ul className="justify-content-center">
            <li><a href="/" className="text-white-50 hover-white">Beranda</a></li>
            <li className="text-white">Profile</li>
            <li className="text-white">Alumni</li>
          </ul>
        </div>
      </div>
      <div className="page-banner-shape">
        <Image src="/img/shape-1.png" alt="shape" width={1920} height={300} style={{ display: 'none' }} />
      </div>
    </div>
  );
};

export default AlumniHero;
