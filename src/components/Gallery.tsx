import React, { useState, useEffect } from 'react';
import { FaInstagram, FaPlus, FaTimes } from 'react-icons/fa';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
}

const GALLERY_IMAGES: GalleryItem[] = [
  { id: 'g1', src: '/images/gallery_1.png', alt: 'Macro shot of rich espresso extraction' },
  { id: 'g2', src: '/images/gallery_2.png', alt: 'Premium roasted coffee beans close-up' },
  { id: 'g3', src: '/images/gallery_3.png', alt: 'Cozy aesthetic of holding a warm coffee cup' },
  { id: 'g4', src: '/images/gallery_4.png', alt: 'Freshly baked artisanal pastries display' },
  { id: 'g5', src: '/images/signature_matcha.png', alt: 'Layered strawberry matcha latte' },
  { id: 'g6', src: '/images/signature_mojito.png', alt: 'Fresh passion fruit mojito mocktail' }
];

export const Gallery: React.FC = () => {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    if (lightboxImage) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxImage]);

  const openLightbox = (src: string) => {
    setLightboxImage(src);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.style.overflow = '';
  };

  return (
    <section id="gallery" className="section" style={{ borderTop: '1px solid rgba(245, 239, 230, 0.05)' }}>
      <div className="section-header reveal">
        <span className="section-subtitle">Visual Feed</span>
        <h2 className="section-title">Instagram Gallery</h2>
        <div className="section-divider"></div>
      </div>

      <div className="gallery-intro reveal text-center">
        <p className="about-text" style={{ maxWidth: '600px', margin: '0 auto 20px' }}>
          Explore our seasonal highlights, daily extractions, and the cozy details that make EK 311° Cafe a neighborhood destination.
        </p>
        <a 
          href="https://www.instagram.com/ek.311cafe/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="instagram-callout"
        >
          <FaInstagram style={{ fontSize: '1.15rem' }} /> Follow @ek.311cafe
        </a>
      </div>

      {/* Grid of Images */}
      <div className="gallery-grid">
        {GALLERY_IMAGES.map((img, idx) => (
          <div 
            key={img.id} 
            className={`gallery-item reveal reveal-delay-${(idx % 4) + 1}`}
            onClick={() => openLightbox(img.src)}
            role="button"
            tabIndex={0}
            aria-label={`View ${img.alt} in full screen`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(img.src);
              }
            }}
          >
            <img src={img.src} alt={img.alt} className="gallery-photo" loading="lazy" />
            <div className="gallery-overlay">
              <FaPlus className="gallery-icon" />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="lightbox-modal" 
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="lightbox-close" 
              onClick={closeLightbox} 
              aria-label="Close image viewer"
            >
              <FaTimes />
            </button>
            <img src={lightboxImage} alt="Enlarged cafe display" className="lightbox-img" />
          </div>
        </div>
      )}
    </section>
  );
};
