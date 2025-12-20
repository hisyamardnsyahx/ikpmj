'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    // Check initial scroll position
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  // Helper to check active state for links
  const isActive = (path: string) => pathname === path ? 'active' : '';

  return (
    <>
      <div className={`navbar-area style-2 ${mounted && isScrolled ? 'sticky' : ''}`} id="navbar">
        <div className="container-fluid">
          <nav className="navbar navbar-expand-lg">
            <Link href="/" className="navbar-brand" onClick={closeMobileMenu}>
              <Image 
                className="logo-light" 
                src="/img/ikpmj.png" 
                alt="logo" 
                width={150} 
                height={40} 
                style={{ height: "auto" }} 
              />
              <Image 
                className="logo-dark" 
                src="/img/IKPMJ-DARK.png" 
                alt="logo" 
                width={150} 
                height={40} 
                style={{ height: "auto" }} 
              />
            </Link>

            {/* Mobile Search Icon */}
            <div className="other-option d-lg-none">
              <div className="option-item">
                <button type="button" className="search-btn">
                  <i className="bx bx-search"></i>
                </button>
              </div>
            </div>

            <button 
              className="navbar-toggler" 
              type="button" 
              onClick={toggleMobileMenu}
              aria-label="Toggle navigation"
            >
              <i className="bx bx-menu"></i>
            </button>

            <div className="collapse navbar-collapse justify-content-between">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link href="/" className={`nav-link ${isActive('/')}`}>
                    Home
                  </Link>
                </li>
                
                <li 
                  className="nav-item"
                  onMouseEnter={() => setActiveDropdown('profile')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link 
                    href="#" 
                    className={`dropdown-toggle nav-link ${pathname.includes('/struktur') || pathname.includes('/kabinet') || pathname.includes('/alumni') ? 'active' : ''}`}
                    onClick={(e) => { e.preventDefault(); }}
                  >
                    Profile
                  </Link>
                  <ul className={`dropdown-menu ${activeDropdown === 'profile' ? 'show' : ''}`}>
                    <li className="nav-item">
                      <Link href="/struktur" className={`nav-link ${isActive('/struktur')}`}>
                        Struktur
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link href="/kabinet" className={`nav-link ${isActive('/kabinet')}`}>
                        Kabinet
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link href="/alumni" className={`nav-link ${isActive('/alumni')}`}>
                        Alumni
                      </Link>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <Link href="#" className="nav-link">
                    Berita & Media
                  </Link>
                </li>
              </ul>

              <div className="others-option d-flex align-items-center">
                <div className="option-item">
                  <div className="nav-btn">
                    <Link href="https://www.instagram.com/ikpmj_jogja/" className="default-btn">
                      Hubungi Kami
                    </Link>
                  </div>
                </div>
                <div className="option-item">
                  <div className="nav-search">
                    <button className="search-button" style={{ border: 'none', background: 'transparent' }}>
                      <i className="bx bx-search"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div 
        className={`responsive-navbar offcanvas offcanvas-end ${isMobileMenuOpen ? 'show' : ''}`} 
        tabIndex={-1} 
        id="navbarOffcanvas"
        style={{ visibility: isMobileMenuOpen ? 'visible' : 'hidden' }}
      >
        <div className="offcanvas-header">
          <Link href="/" className="logo d-inline-block" onClick={closeMobileMenu}>
            <Image 
              className="logo-light" 
              src="/img/logo.png" 
              alt="logo" 
              width={150} 
              height={40} 
              style={{ height: "auto" }} 
            />
          </Link>
          <button 
            type="button" 
            className="btn-close" 
            onClick={closeMobileMenu}
            aria-label="Close"
          ></button>
        </div>
        
        <div className="offcanvas-body">
          <div className="accordion" id="navbarAccordion">
            <div className="accordion-item">
              <Link 
                className={`accordion-link without-icon ${isActive('/')}`} 
                href="/" 
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            </div>
            
            <div className="accordion-item">
              <button 
                className={`accordion-button ${activeDropdown === 'profile' ? '' : 'collapsed'}`} 
                type="button" 
                onClick={() => toggleDropdown('profile')}
              >
                Profile
              </button>
              <div className={`accordion-collapse collapse ${activeDropdown === 'profile' ? 'show' : ''}`}>
                <div className="accordion-body">
                  <div className="accordion">
                    <div className="accordion-item">
                      <Link 
                        className={`accordion-link ${isActive('/struktur')}`} 
                        href="/struktur" 
                        onClick={closeMobileMenu}
                      >
                        Struktur
                      </Link>
                    </div>
                    <div className="accordion-item">
                      <Link 
                        className={`accordion-link ${isActive('/kabinet')}`} 
                        href="/kabinet" 
                        onClick={closeMobileMenu}
                      >
                        Kabinet
                      </Link>
                    </div>
                    <div className="accordion-item">
                      <Link 
                        className={`accordion-link ${isActive('/alumni')}`} 
                        href="/alumni" 
                        onClick={closeMobileMenu}
                      >
                        Alumni
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <Link 
                className="accordion-link without-icon" 
                href="#" 
                onClick={closeMobileMenu}
              >
                Berita & Media
              </Link>
            </div>
          </div>

          <div className="offcanvas-contact-info">
            <h4>Contact Info</h4>
            <ul className="contact-info list-style">
              <li>
                <i className="bx bxs-envelope"></i>
                <a href="mailto:ikpmj@gmail.com">ikpmj@gmail.com</a>
              </li>
              <li>
                <i className="bx bxs-time"></i>
                <p>Mon - Fri: 9:00 - 18:00</p>
              </li>
            </ul>
            <ul className="social-profile list-style">
              <li><a href="https://www.fb.com/" target="_blank" rel="noopener noreferrer"><i className="bx bxl-facebook"></i></a></li>
              <li><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer"><i className="bx bxl-instagram"></i></a></li>
              <li><a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer"><i className="bx bxl-linkedin"></i></a></li>
            </ul>
          </div>
          
          <div className="offcanvas-other-options">
            <div className="option-item">
              <Link href="https://lovely-bavarois-b19658.netlify.app/contact-us" className="default-btn">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {isMobileMenuOpen && (
        <div className="offcanvas-backdrop fade show" onClick={closeMobileMenu}></div>
      )}
    </>
  );
};

export default Navbar;
