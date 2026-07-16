import React from 'react';
import { FaCoffee, FaLeaf, FaClock, FaHeart } from 'react-icons/fa';

export const About: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="about-grid">
        {/* Left Side: Brand Story */}
        <div className="about-content reveal">
          <span className="section-subtitle">Our Story</span>
          <h2 className="section-title">Cozy Sanctuary, Premium Craft</h2>
          <div className="section-divider" style={{ margin: '20px 0 30px' }}></div>
          
          <p className="about-quote">
            "A place that loves to have a cozy atmosphere."
          </p>
          
          <p className="about-text">
            Nestled inside Remal Mall at Wadi Al Safa 3, EK 311° Cafe is a curated escape from Dubai's high-speed pulse. We bring an uncompromising standard to boutique hospitality, pairing rich, moody editorial design with a warm, welcoming spirit. 
          </p>
          
          <p className="about-text" style={{ marginBottom: '40px' }}>
            Every drink is a crafted experience, from our signature V60 single origins to our double-layered cloud matchas, made fresh with premium ingredients.
          </p>

          {/* Features Checklist */}
          <div className="about-features">
            <div className="about-feature">
              <FaCoffee className="about-feature-icon" />
              <div>
                <h4 className="about-feature-title">Specialty Brews</h4>
                <p className="about-feature-desc">Micro-lot single origins curated seasonally.</p>
              </div>
            </div>

            <div className="about-feature">
              <FaLeaf className="about-feature-icon" />
              <div>
                <h4 className="about-feature-title">Pure Uji Matcha</h4>
                <p className="about-feature-desc">Premium grade green tea stone-ground daily.</p>
              </div>
            </div>

            <div className="about-feature">
              <FaClock className="about-feature-icon" />
              <div>
                <h4 className="about-feature-title">Late Night Coffee</h4>
                <p className="about-feature-desc">Serving cozy late night vibes daily until 12 AM.</p>
              </div>
            </div>

            <div className="about-feature">
              <FaHeart className="about-feature-icon" />
              <div>
                <h4 className="about-feature-title">Cozy Atmosphere</h4>
                <p className="about-feature-desc">Instagram-aesthetic lighting and cozy seating.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Cozy Photography */}
        <div className="about-img-container reveal reveal-delay-2">
          <div className="about-img-wrapper">
            <img 
              src="/images/about_cafe.png" 
              alt="Cozy interior of EK 311° Cafe in Dubai" 
              className="about-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
