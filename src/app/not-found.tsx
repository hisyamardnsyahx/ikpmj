import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-banner-area bg-2">
          <div className="container">
            <div className="page-banner-content">
              <h1>404 Error</h1>
              <ul>
                <li><a href="/">Beranda</a></li>
                <li>404</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="error-area ptb-100">
          <div className="container">
            <div className="error-content text-center">
              <h3 className="display-1">404</h3>
              <h3>Halaman Tidak Ditemukan</h3>
              <p className="mb-4">Maaf, halaman yang Anda cari tidak dapat ditemukan. Mungkin halaman tersebut telah dihapus atau nama link salah.</p>
              <Link href="/" className="default-btn">
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
