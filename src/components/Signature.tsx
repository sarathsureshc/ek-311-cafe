import React from 'react';
import { signatureHighlights } from '../data/menuData';
import { FaArrowRight } from 'react-icons/fa';

export const Signature: React.FC = () => {
  // Handlers for premium interactive 3D tilt effects
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Rotate 8 degrees maximum
    const rotateX = -(y / (rect.height / 2)) * 8;
    const rotateY = (x / (rect.width / 2)) * 8;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.boxShadow = `${-rotateY * 2}px ${-rotateX * 2}px 30px rgba(0, 0, 0, 0.6), 0 0 15px rgba(201, 161, 90, 0.05)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    card.style.boxShadow = '';
  };

  return (
    <section id="signature" className="section" style={{ borderBottom: '1px solid rgba(245, 239, 230, 0.05)' }}>
      <div className="section-header reveal">
        <span className="section-subtitle">Specially Crafted</span>
        <h2 className="section-title">Signature Creations</h2>
        <div className="section-divider"></div>
      </div>

      <div className="sig-cards-grid">
        {signatureHighlights.map((item, idx) => (
          <div 
            key={item.id} 
            className={`sig-card reveal reveal-delay-${(idx % 3) + 1}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {item.tags && item.tags.length > 0 && (
              <span className="sig-card-tag">{item.tags[0]}</span>
            )}
            
            <div className="sig-card-img-wrapper">
              <img 
                src={item.image} 
                alt={`${item.name} at EK 311° Cafe`} 
                className="sig-card-img"
              />
            </div>
            
            <div className="sig-card-info">
              <span className="sig-card-category">{item.category.replace('-', ' & ')}</span>
              <div className="sig-card-header">
                <h3 className="sig-card-title">{item.name}</h3>
                <span className="sig-card-price">AED {item.price}</span>
              </div>
              <p className="sig-card-desc">{item.description}</p>
              <a href="#menu" className="sig-card-cta">
                View Full Menu <FaArrowRight style={{ fontSize: '0.65rem' }} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
