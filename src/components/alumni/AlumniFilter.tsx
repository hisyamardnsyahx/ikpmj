import React from 'react';

interface AlumniFilterProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  selectedAngkatan: string;
  setSelectedAngkatan: (value: string) => void;
  selectedUniversitas: string;
  setSelectedUniversitas: (value: string) => void;
  angkatanList: number[];
  universitasList: string[];
}

const AlumniFilter: React.FC<AlumniFilterProps> = ({
  searchTerm,
  setSearchTerm,
  selectedAngkatan,
  setSelectedAngkatan,
  selectedUniversitas,
  setSelectedUniversitas,
  angkatanList,
  universitasList
}) => {
  
  const handleReset = () => {
    setSearchTerm("");
    setSelectedAngkatan("");
    setSelectedUniversitas("");
  };

  return (
    <div className="alumni-filter-area mb-5" data-aos="fade-up" data-aos-duration="1000">
      <div className="p-4 bg-white rounded-4 shadow-sm border border-light">
        <div className="row g-3 align-items-end">
          <div className="col-lg-4 col-md-12">
            <div className="form-group mb-0">
              <label className="mb-2 fw-bold text-dark small text-uppercase">Cari Nama</label>
              <div className="position-relative search-wrapper">
                <input 
                  type="text" 
                  className="form-control modern-form-control" 
                  placeholder="Ketik nama alumni..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="bx bx-search position-absolute search-icon" style={{ top: '18px', right: '20px', fontSize: '22px' }}></i>
              </div>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <div className="form-group mb-0">
              <label className="mb-2 fw-bold text-dark small text-uppercase">Angkatan</label>
              <select 
                className="form-select modern-form-control" 
                value={selectedAngkatan}
                onChange={(e) => setSelectedAngkatan(e.target.value)}
                style={{ cursor: 'pointer' }}
              >
                <option value="">Semua Angkatan</option>
                {angkatanList.map((angkatan) => (
                  <option key={angkatan} value={angkatan}>
                    Angkatan {angkatan}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <div className="form-group mb-0">
              <label className="mb-2 fw-bold text-dark small text-uppercase">Universitas</label>
              <select 
                className="form-select modern-form-control" 
                value={selectedUniversitas}
                onChange={(e) => setSelectedUniversitas(e.target.value)}
                style={{ cursor: 'pointer' }}
              >
                <option value="">Semua Universitas</option>
                {universitasList.map((univ) => (
                  <option key={univ} value={univ}>
                    {univ}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="col-lg-2 col-md-12">
            <button 
              className="btn btn-reset" 
              onClick={handleReset}
              type="button"
            >
              <i className='bx bx-refresh fs-5'></i> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniFilter;
