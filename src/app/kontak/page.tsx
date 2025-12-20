import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GoTop from '@/components/GoTop';

export const metadata: Metadata = {
  title: 'Hubungi Kami - IKPMJ',
  description: 'Hubungi Ikatan Keluarga Pelajar dan Mahasiswa Jember di Yogyakarta',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-banner-area bg-2">
          <div className="container">
            <div className="page-banner-content">
              <h1>Hubungi Kami</h1>
              <ul>
                <li><a href="/">Beranda</a></li>
                <li>Kontak</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="ptb-100">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <div className="contact-form-area">
                  <div className="section-title">
                    <h2>Kirim Pesan</h2>
                    <p>Jangan ragu untuk menghubungi kami jika ada pertanyaan atau saran.</p>
                  </div>
                  <form>
                    <div className="row">
                      <div className="col-lg-6 col-md-6">
                        <div className="form-group mb-3">
                          <input type="text" className="form-control" placeholder="Nama Lengkap" required />
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-6">
                        <div className="form-group mb-3">
                          <input type="email" className="form-control" placeholder="Email" required />
                        </div>
                      </div>
                      <div className="col-lg-12 col-md-12">
                        <div className="form-group mb-3">
                          <input type="text" className="form-control" placeholder="Subjek" required />
                        </div>
                      </div>
                      <div className="col-lg-12 col-md-12">
                        <div className="form-group mb-3">
                          <textarea className="form-control" cols={30} rows={5} placeholder="Pesan Anda" required></textarea>
                        </div>
                      </div>
                      <div className="col-lg-12 col-md-12">
                        <button type="submit" className="default-btn">
                          Kirim Pesan
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="contact-info-area mt-4 mt-lg-0">
                  <div className="section-title">
                    <h2>Info Kontak</h2>
                  </div>
                  
                  <div className="contact-info-box mb-4">
                    <div className="icon">
                      <i className="bx bx-envelope"></i>
                    </div>
                    <h3>Email</h3>
                    <p><a href="mailto:ikpmj.jogja@gmail.com">ikpmj.jogja@gmail.com</a></p>
                  </div>

                  <div className="contact-info-box mb-4">
                    <div className="icon">
                      <i className="bx bxl-instagram"></i>
                    </div>
                    <h3>Instagram</h3>
                    <p><a href="https://instagram.com/ikpmj_jogja" target="_blank">@ikpmj_jogja</a></p>
                  </div>

                  <div className="contact-info-box">
                    <div className="icon">
                      <i className="bx bx-map"></i>
                    </div>
                    <h3>Alamat</h3>
                    <p>Yogyakarta, Indonesia</p>
                  </div>
                </div>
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
