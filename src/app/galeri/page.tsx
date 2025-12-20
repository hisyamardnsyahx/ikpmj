import { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GoTop from '@/components/GoTop';

export const metadata: Metadata = {
  title: 'Galeri - IKPMJ',
  description: 'Galeri Dokumentasi Kegiatan IKPMJ',
};

// Placeholder images array
const galleryItems = [
  { id: 1, category: 'Kegiatan', src: '/img/events-image-1.png', title: 'Kegiatan Rutin' },
  { id: 2, category: 'Budaya', src: '/img/activities-image-1.png', title: 'Pentas Seni' },
  { id: 3, category: 'Olahraga', src: '/img/campus-image-1.png', title: 'Futsal Bersama' },
  { id: 4, category: 'Sosial', src: '/img/news-image-1.png', title: 'Bakti Sosial' },
  { id: 5, category: 'Kegiatan', src: '/img/events-image-2.png', title: 'Makrab' },
  { id: 6, category: 'Budaya', src: '/img/activities-image-2.png', title: 'Latihan Tari' },
  { id: 7, category: 'Olahraga', src: '/img/campus-image-2.png', title: 'Badminton' },
  { id: 8, category: 'Sosial', src: '/img/news-image-2.png', title: 'Berbagi Takjil' },
];

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-banner-area bg-2">
          <div className="container">
            <div className="page-banner-content">
              <h1>Galeri Kegiatan</h1>
              <ul>
                <li><a href="/">Beranda</a></li>
                <li>Galeri</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="ptb-100">
          <div className="container">
             <div className="section-title">
              <h2>Momen Kebersamaan</h2>
              <p>Dokumentasi berbagai kegiatan yang telah dilaksanakan oleh IKPMJ.</p>
            </div>
            
            <div className="row justify-content-center">
              {galleryItems.map((item) => (
                <div key={item.id} className="col-lg-4 col-md-6 mb-4">
                  <div className="single-gallery-item h-100">
                    <div className="gallery-image" style={{ position: 'relative', height: '300px', width: '100%', overflow: 'hidden', borderRadius: '5px' }}>
                       <Image 
                        src={item.src} 
                        alt={item.title} 
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className="gallery-content mt-3 text-center">
                      <h3>{item.title}</h3>
                      <span className="badge bg-secondary">{item.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <GoTop />
    </>
  );
}
