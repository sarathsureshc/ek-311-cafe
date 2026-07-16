import React from 'react';
import { FaGoogle, FaClock, FaMapMarkerAlt, FaConciergeBell } from 'react-icons/fa';

export const BadgesStrip: React.FC = () => {
  const reviewsUrl = "https://maps.app.goo.gl/yH39T1J1gZ18Yw1T9"; // Location and reviews Google Maps link

  return (
    <section className="info-strip">
      <div className="info-strip-container">
        {/* Badge 1: Google Rating */}
        <div className="info-badge-card">
          <FaGoogle className="info-badge-icon" />
          <div>
            <h4 className="info-badge-title">Google Rating</h4>
            <div className="info-badge-value">
              <span style={{ color: 'var(--accent-gold)' }}>4.3 ★</span>{' '}
              <a 
                href={reviewsUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="info-badge-link"
              >
                (76 Reviews)
              </a>
            </div>
          </div>
        </div>

        {/* Badge 2: Operating Hours */}
        <div className="info-badge-card">
          <FaClock className="info-badge-icon" />
          <div>
            <h4 className="info-badge-title">Opening Hours</h4>
            <p className="info-badge-value">Open Daily until 12 AM</p>
          </div>
        </div>

        {/* Badge 3: Location */}
        <div className="info-badge-card">
          <FaMapMarkerAlt className="info-badge-icon" />
          <div>
            <h4 className="info-badge-title">Location</h4>
            <p className="info-badge-value">Remal Mall, Dubai</p>
          </div>
        </div>

        {/* Badge 4: Service Options */}
        <div className="info-badge-card">
          <FaConciergeBell className="info-badge-icon" />
          <div>
            <h4 className="info-badge-title">Service Modes</h4>
            <p className="info-badge-value" style={{ fontSize: '0.85rem' }}>
              Dine-in • Drive-through • Delivery
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
