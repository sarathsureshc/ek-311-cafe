import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (!mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const handleNavLinkClick = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <nav className={`header-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#hero" className="logo-link" onClick={handleNavLinkClick}>
          EK 311<span className="logo-degree">°</span> CAFE
        </a>

        {/* Desktop Navigation */}
        <ul className="nav-links">
          <li className="nav-item"><a href="#about">About</a></li>
          <li className="nav-item"><a href="#signature">Signature</a></li>
          <li className="nav-item"><a href="#menu">Menu</a></li>
          <li className="nav-item"><a href="#gallery">Gallery</a></li>
          <li className="nav-item"><a href="#reviews">Reviews</a></li>
          <li className="nav-item"><a href="#visit">Visit Us</a></li>
        </ul>

        <div className="nav-cta-wrapper">
          <button className="nav-cta" onClick={() => { handleNavLinkClick(); onOpenReservation(); }}>
            Book a Table
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className={`burger-btn ${mobileMenuOpen ? 'active' : ''}`} 
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className="burger-line burger-line-1"></span>
          <span className="burger-line burger-line-2"></span>
          <span className="burger-line burger-line-3"></span>
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <ul className="mobile-nav-links">
          <li className="mobile-nav-item">
            <a href="#about" onClick={handleNavLinkClick}>About</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#signature" onClick={handleNavLinkClick}>Signature</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#menu" onClick={handleNavLinkClick}>Menu</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#gallery" onClick={handleNavLinkClick}>Gallery</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#reviews" onClick={handleNavLinkClick}>Reviews</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#visit" onClick={handleNavLinkClick}>Visit Us</a>
          </li>
        </ul>
        <button 
          className="btn btn-primary mobile-cta" 
          onClick={() => { handleNavLinkClick(); onOpenReservation(); }}
        >
          Book a Table
        </button>
      </div>
    </nav>
  );
};
