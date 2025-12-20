import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GoTop from '@/components/GoTop';

export const metadata: Metadata = {
  title: 'Sejarah - IKPMJ',
  description: 'Sejarah Perjalanan IKPMJ dari masa ke masa',
};

export default function SejarahPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-banner-area bg-2">
          <div className="container">
            <div className="page-banner-content">
              <h1>Sejarah IKPMJ</h1>
              <ul>
                <li><a href="/">Beranda</a></li>
                <li>Sejarah</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="ptb-100">
          <div className="container">
            <div className="section-title">
              <h2>Perjalanan Waktu</h2>
              <p>Menelusuri jejak langkah IKPMJ dalam membangun kekeluargaan dan kontribusi sosial.</p>
            </div>

            <div className="timeline-area">
              {/* 1968 */}
              <div className="row align-items-center mb-5">
                <div className="col-lg-6">
                  <div className="timeline-content p-4 border rounded">
                    <h3>1968</h3>
                    <h4>Awal Mula</h4>
                    <p>Didirikan di Yogyakarta pada tanggal 15 Juni 1968. Menjadi wadah awal bagi pelajar dan mahasiswa asal Jember yang menuntut ilmu di Yogyakarta.</p>
                  </div>
                </div>
                <div className="col-lg-6">
                </div>
              </div>

              {/* 1970s */}
              <div className="row align-items-center mb-5">
                 <div className="col-lg-6 order-lg-2">
                  <div className="timeline-content p-4 border rounded">
                    <h3>1970s</h3>
                    <h4>Pertumbuhan Anggota</h4>
                    <p>Mengalami pertumbuhan anggota yang signifikan seiring dengan banyaknya mahasiswa Jember yang berkuliah di berbagai kampus di Yogyakarta.</p>
                  </div>
                </div>
                 <div className="col-lg-6 order-lg-1"></div>
              </div>

              {/* 1980s */}
              <div className="row align-items-center mb-5">
                <div className="col-lg-6">
                  <div className="timeline-content p-4 border rounded">
                    <h3>1980s</h3>
                    <h4>Program Sosial</h4>
                    <p>Mulai aktif melaksanakan program-program sosial yang bermanfaat bagi masyarakat sekitar Yogyakarta dan Jember.</p>
                  </div>
                </div>
                <div className="col-lg-6"></div>
              </div>

              {/* 1990s */}
              <div className="row align-items-center mb-5">
                <div className="col-lg-6 order-lg-2">
                  <div className="timeline-content p-4 border rounded">
                    <h3>1990s</h3>
                    <h4>Ekspansi Budaya</h4>
                    <p>Memperluas kegiatan dengan fokus pada pelestarian dan pengenalan budaya Jember di tanah rantau.</p>
                  </div>
                </div>
                <div className="col-lg-6 order-lg-1"></div>
              </div>

              {/* 2000s */}
              <div className="row align-items-center mb-5">
                <div className="col-lg-6">
                  <div className="timeline-content p-4 border rounded">
                    <h3>2000s</h3>
                    <h4>Modernisasi</h4>
                    <p>Melakukan modernisasi sistem organisasi dan administrasi untuk menyesuaikan dengan perkembangan zaman.</p>
                  </div>
                </div>
                <div className="col-lg-6"></div>
              </div>

              {/* 2024 */}
              <div className="row align-items-center">
                <div className="col-lg-6 order-lg-2">
                  <div className="timeline-content p-4 border rounded">
                    <h3>2024</h3>
                    <h4>Kabinet Rindang Asa</h4>
                    <p>Terbentuknya Kabinet Rindang Asa dengan semangat baru untuk terus berkarya dan berinovasi.</p>
                  </div>
                </div>
                <div className="col-lg-6 order-lg-1"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <GoTop />
    </>
  );
}
