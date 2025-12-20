'use client';

import React from 'react';
import Image from 'next/image';

interface PengurusData {
  nama: string;
  jabatan: string;
  foto: string;
  sosmed?: {
    instagram?: string;
    linkedin?: string;
    email?: string;
  };
}

const pengurusInti: PengurusData[] = [
  {
    nama: 'Fachreza Abi Syahputra',
    jabatan: 'Ketua Umum',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      instagram: '#',
      linkedin: '#',
      email: 'ketua@ikpmj.org'
    }
  },
  {
    nama: 'Fajar Rizky Hermawan',
    jabatan: 'Wakil Ketua Internal',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      instagram: '#',
      linkedin: '#'
    }
  },
  {
    nama: 'Raizal Marandi',
    jabatan: 'Wakil Ketua Eksternal',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      instagram: '#',
      linkedin: '#'
    }
  },
  {
    nama: 'Limbu Nisha Aulia Margareta',
    jabatan: 'Sekretaris 1',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      instagram: '#',
      email: 'sekretaris@ikpmj.org'
    }
  },
  {
    nama: 'Imelia Putika Sari',
    jabatan: 'Sekretaris 2',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      instagram: '#'
    }
  },
  {
    nama: 'Dela Indy Rindiani',
    jabatan: 'Bendahara 1',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      instagram: '#',
      email: 'bendahara@ikpmj.org'
    }
  },
  {
    nama: 'Jasmine Edien Arija',
    jabatan: 'Bendahara 2',
    foto: '/img/placeholder-person.svg',
    sosmed: {
      instagram: '#'
    }
  }
];

const PengurusCard: React.FC<{ pengurus: PengurusData; delay: number }> = ({ pengurus, delay }) => {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6" data-aos="fade-up" data-aos-delay={delay}>
      <div className="team-card">
        <div className="team-img">
          <Image src={pengurus.foto} alt={pengurus.nama} width={300} height={350} />
          <div className="team-social">
            <ul>
              {pengurus.sosmed?.instagram && (
                <li>
                  <a href={pengurus.sosmed.instagram} target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-instagram"></i>
                  </a>
                </li>
              )}
              {pengurus.sosmed?.linkedin && (
                <li>
                  <a href={pengurus.sosmed.linkedin} target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                </li>
              )}
              {pengurus.sosmed?.email && (
                <li>
                  <a href={`mailto:${pengurus.sosmed.email}`}>
                    <i className="bx bx-envelope"></i>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="team-content">
          <h3>{pengurus.nama}</h3>
          <span>{pengurus.jabatan}</span>
        </div>
      </div>
    </div>
  );
};

const StrukturOrganisasi = () => {
  return (
    <div className="team-area ptb-100">
      <div className="container">
        {/* Section Title */}
        <div className="section-title" data-aos="fade-up" data-aos-delay="100">
          <span className="sub-title">Kepengurusan IKPMJ 2024-2025</span>
          <h2>Pengurus Inti</h2>
          <p>
            Pengurus inti IKPMJ yang bertanggung jawab dalam menjalankan roda organisasi 
            dan memastikan tercapainya visi-misi IKPMJ.
          </p>
        </div>

        {/* Ketua Umum - Featured */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
            <div className="team-card featured">
              <div className="team-img">
                <Image src={pengurusInti[0].foto} alt={pengurusInti[0].nama} width={300} height={350} />
                <div className="team-social">
                  <ul>
                    {pengurusInti[0].sosmed?.instagram && (
                      <li>
                        <a href={pengurusInti[0].sosmed.instagram} target="_blank" rel="noopener noreferrer">
                          <i className="bx bxl-instagram"></i>
                        </a>
                      </li>
                    )}
                    {pengurusInti[0].sosmed?.linkedin && (
                      <li>
                        <a href={pengurusInti[0].sosmed.linkedin} target="_blank" rel="noopener noreferrer">
                          <i className="bx bxl-linkedin"></i>
                        </a>
                      </li>
                    )}
                    {pengurusInti[0].sosmed?.email && (
                      <li>
                        <a href={`mailto:${pengurusInti[0].sosmed.email}`}>
                          <i className="bx bx-envelope"></i>
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
              <div className="team-content">
                <h3>{pengurusInti[0].nama}</h3>
                <span>{pengurusInti[0].jabatan}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Wakil Ketua */}
        <div className="row justify-content-center mb-4">
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
             <div className="team-card">
               <div className="team-img">
                 <Image src={pengurusInti[1].foto} alt={pengurusInti[1].nama} width={300} height={350} />
                 <div className="team-social">
                   <ul>
                     {pengurusInti[1].sosmed?.instagram && (
                       <li>
                         <a href={pengurusInti[1].sosmed.instagram} target="_blank" rel="noopener noreferrer">
                           <i className="bx bxl-instagram"></i>
                         </a>
                       </li>
                     )}
                     {pengurusInti[1].sosmed?.linkedin && (
                       <li>
                         <a href={pengurusInti[1].sosmed.linkedin} target="_blank" rel="noopener noreferrer">
                           <i className="bx bxl-linkedin"></i>
                         </a>
                       </li>
                     )}
                   </ul>
                 </div>
               </div>
               <div className="team-content">
                 <h3>{pengurusInti[1].nama}</h3>
                 <span>{pengurusInti[1].jabatan}</span>
               </div>
             </div>
          </div>
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
             <div className="team-card">
               <div className="team-img">
                 <Image src={pengurusInti[2].foto} alt={pengurusInti[2].nama} width={300} height={350} />
                 <div className="team-social">
                   <ul>
                     {pengurusInti[2].sosmed?.instagram && (
                       <li>
                         <a href={pengurusInti[2].sosmed.instagram} target="_blank" rel="noopener noreferrer">
                           <i className="bx bxl-instagram"></i>
                         </a>
                       </li>
                     )}
                     {pengurusInti[2].sosmed?.linkedin && (
                       <li>
                         <a href={pengurusInti[2].sosmed.linkedin} target="_blank" rel="noopener noreferrer">
                           <i className="bx bxl-linkedin"></i>
                         </a>
                       </li>
                     )}
                   </ul>
                 </div>
               </div>
               <div className="team-content">
                 <h3>{pengurusInti[2].nama}</h3>
                 <span>{pengurusInti[2].jabatan}</span>
               </div>
             </div>
          </div>
        </div>

        {/* Sekretaris & Bendahara */}
        <div className="row justify-content-center">
          {pengurusInti.slice(3).map((pengurus, index) => (
            <PengurusCard key={index} pengurus={pengurus} delay={(index + 1) * 100} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StrukturOrganisasi;
