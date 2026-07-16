import React, { useEffect, useState } from 'react';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Stagger load animation slightly
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg">
        <img 
          src="/images/hero_coffee.png" 
          alt="Barista crafting latte art at EK 311° Cafe in Dubai" 
          className="hero-img"
        />
      </div>
      <div className={`hero-content reveal ${loaded ? 'revealed' : ''}`}>
        <span className="hero-tagline">Wadi Al Safa 3 • Dubai</span>
        <h1 className="hero-title">
          EK 311<span className="accent-text-gold">°</span> Cafe
        </h1>
        <p className="hero-desc">
          A place that loves to have a cozy atmosphere. Indulge in award-winning specialty coffee, layered matchas, gourmet croissants, and artisanal breakfasts.
        </p>
        <div className="hero-ctas">
          <a href="#menu" className="btn btn-primary">
            Explore Menu
          </a>
          <button onClick={onOpenReservation} className="btn btn-secondary">
            Book Table
          </button>
        </div>
      </div>
    </section>
  );
};
