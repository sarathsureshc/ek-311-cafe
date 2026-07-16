import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BadgesStrip } from './components/BadgesStrip';
import { About } from './components/About';
import { Signature } from './components/Signature';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { VisitUs } from './components/VisitUs';
import { Reservation } from './components/Reservation';
import { Footer } from './components/Footer';
import { FaCheckCircle, FaTimes, FaWhatsapp } from 'react-icons/fa';

export const App: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Scroll Reveal Intersection Observer
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Unobserve so it only triggers animation once on scroll down
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleShowToast = (msg: string) => {
    setToastMessage(msg);
    // Dismiss toast after 5 seconds automatically
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 5000);
    return () => clearTimeout(timer);
  };

  const handleOpenReservation = () => {
    const section = document.getElementById('reservation');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-layout">
      {/* Sticky Top Navbar */}
      <Navbar onOpenReservation={handleOpenReservation} />

      {/* Hero Banner */}
      <Hero onOpenReservation={handleOpenReservation} />

      {/* Trust & Service Badges Strip */}
      <BadgesStrip />

      {/* About Brand Story Section */}
      <About />

      {/* Signature Highlight Cards */}
      <Signature />

      {/* Filterable Menu Section */}
      <Menu />

      {/* Instagram Masonry Grid */}
      <Gallery />

      {/* Infinite Review Slider */}
      <Reviews />

      {/* Location Details & Map Frame */}
      <VisitUs />

      {/* Table Booking Form Mock */}
      <Reservation onSuccess={handleShowToast} />

      {/* High impact CTA Band */}
      <section className="cta-band">
        <div className="cta-band-content reveal">
          <h2 className="cta-band-title">Join Us At EK 311°</h2>
          <p className="cta-band-desc">
            Craving single-origin specialty coffee or our signature lattes? Order ahead, book your table, or drop us a message on WhatsApp for custom catering.
          </p>
          <div className="cta-band-buttons">
            <a 
              href="https://wa.me/97142765898" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
            >
              <FaWhatsapp style={{ fontSize: '1.2rem' }} /> WhatsApp Us
            </a>
            <button onClick={handleOpenReservation} className="btn btn-secondary">
              Reserve A Table
            </button>
          </div>
        </div>
      </section>

      {/* Footer and newsletter subscription */}
      <Footer onSuccess={handleShowToast} />

      {/* Floating Status Toast Notifications */}
      {toastMessage && (
        <div className="toast-overlay">
          <FaCheckCircle className="toast-icon" />
          <span className="toast-msg">{toastMessage}</span>
          <button 
            onClick={() => setToastMessage(null)} 
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginLeft: '10px' }}
            aria-label="Dismiss toast"
          >
            <FaTimes />
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
