import React from 'react';
import Image from 'next/image';

interface AlumniProps {
  id: number;
  nama: string;
  foto: string;
  angkatan: number;
  universitas: string;
  jurusan: string;
  pekerjaan: string;
  perusahaan: string;
  linkedin?: string;
  instagram?: string;
}

const AlumniCard: React.FC<AlumniProps> = ({
  nama,
  foto,
  angkatan,
  universitas,
  jurusan,
  pekerjaan,
  perusahaan,
  linkedin,
  instagram
}) => {
  return (
    <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
      <div className="alumni-card" data-aos="fade-up" data-aos-duration="1200">
        <div className="alumni-image-wrapper">
          <span className="angkatan-badge">{angkatan}</span>
          <Image 
            src={foto} 
            alt={nama} 
            width={300} 
            height={300} 
            className="alumni-image"
            onError={(e: any) => {
              // Fallback if image fails
              e.target.src = "https://placehold.co/300x300?text=No+Image";
            }}
          />
          <div className="social-links">
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" title="LinkedIn">
                <i className="bx bxl-linkedin"></i>
              </a>
            )}
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="social-btn" title="Instagram">
                <i className="bx bxl-instagram"></i>
              </a>
            )}
          </div>
        </div>

        <div className="alumni-content">
          <h3 className="alumni-name">{nama}</h3>
          <span className="alumni-job">{pekerjaan} @ {perusahaan}</span>
          
          <div className="alumni-details">
            <div className="detail-item">
              <i className="bx bxs-school"></i>
              <span>{universitas}</span>
            </div>
            <div className="detail-item">
              <i className="bx bxs-book"></i>
              <span>{jurusan}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniCard;
