'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const CampusArea = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(3); // Default to 3 for SSR
  const [mounted, setMounted] = useState(false);

  const slides = [
    { image: '/img/campus-image-1.png', title: 'Universitas Gadjah Mada', link: '#the-campus-experience' },
    { image: '/img/campus-image-2.png', title: 'Universitas Negeri Yogyakarta', link: '#the-campus-experience' },
    { image: '/img/campus-image-3.png', title: 'UIN Sunan Kalijaga Yogyakarta', link: '#the-campus-experience' },
  ];

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
       if (window.innerWidth >= 992) {
         setItemsPerSlide(3);
       } else if (window.innerWidth >= 768) {
         setItemsPerSlide(2);
       } else {
         setItemsPerSlide(1);
       }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, slides.length - itemsPerSlide);

  useEffect(() => {
    if (currentSlide > maxIndex) {
        setCurrentSlide(maxIndex);
    }
  }, [itemsPerSlide, maxIndex, currentSlide]);

  // Auto play
  useEffect(() => {
    if (!mounted || itemsPerSlide >= slides.length) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [mounted, itemsPerSlide, maxIndex, slides.length]);

  // Use consistent itemsPerSlide for SSR - always render with itemsPerSlide=3
  const displayItemsPerSlide = mounted ? itemsPerSlide : 3;
  const displayMaxIndex = Math.max(0, slides.length - displayItemsPerSlide);
  const showDots = mounted && displayItemsPerSlide < slides.length;

  return (
    <div className="campus-area-2 ptb-100">
      <div className="container-fluid">
        <div className="section-title section-title-2" data-aos="fade-up" data-aos-delay="100">
          <div className="sub-title">
            <p>Kampus di Yogyakarta</p>
          </div>
          <h2>Menyatukan Pelajar Jember dari Berbagai Kampus dalam Satu Keluarga.</h2>
        </div>

        <div className="campus-slider" style={{ overflow: 'hidden', position: 'relative' }}>
          <div 
            className="carousel-track"
            style={{
              display: 'flex',
              transition: mounted ? 'transform 0.5s ease-in-out' : 'none',
              transform: `translateX(-${currentSlide * (100 / displayItemsPerSlide)}%)`,
            }}
          >
            {slides.map((slide, index) => (
              <div 
                key={index}
                className="carousel-item-wrapper"
                style={{ 
                   minWidth: `${100 / displayItemsPerSlide}%`, 
                   flexShrink: 0,
                   padding: '0 15px', 
                   boxSizing: 'border-box'
                }}
              >
                <div className="campus-card" data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                  <Image src={slide.image} alt="image" width={500} height={350} style={{ width: '100%', height: 'auto' }} />
                  <div className="content">
                    <h2>{slide.title}</h2>
                    <a className="default-btn" href={slide.link}>Virtual Tour</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
           {showDots && (
             <div style={{ textAlign: 'center', marginTop: '30px', display: 'flex', justifyContent: 'center' }}>
                {Array.from({ length: displayMaxIndex + 1 }).map((_, idx) => (
                    <button 
                       key={idx}
                       onClick={() => setCurrentSlide(idx)}
                       style={{
                           width: '10px',
                           height: '10px',
                           borderRadius: '50%',
                           border: 'none',
                           margin: '0 5px',
                           backgroundColor: currentSlide === idx ? '#2eca7f' : '#ccc',
                           cursor: 'pointer',
                           padding: 0
                       }}
                       aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default CampusArea;
