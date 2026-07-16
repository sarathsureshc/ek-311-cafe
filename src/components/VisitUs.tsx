import React from 'react';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaDirections, FaPhone } from 'react-icons/fa';

export const VisitUs: React.FC = () => {
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.4347209355756!2d55.37890731057404!3d25.1209375773634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f657a8a641151%3A0xe54e6fa189c44ab0!2sRemal%20Mall!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae";

  const directionsUrl = "https://maps.app.goo.gl/yH39T1J1gZ18Yw1T9"; // Remal Mall / EK 311 Cafe location map link

  return (
    <section id="visit" className="section">
      <div className="section-header reveal">
        <span className="section-subtitle">Find Us</span>
        <h2 className="section-title">Visit The Sanctuary</h2>
        <div className="section-divider"></div>
      </div>

      <div className="visit-grid">
        {/* Left Side: Contact & Info */}
        <div className="visit-info reveal">
          <div className="visit-details">
            <div className="visit-row">
              <FaMapMarkerAlt className="visit-icon" />
              <div>
                <h4 className="visit-header">Location</h4>
                <p className="visit-text">
                  EK 311° Cafe<br />
                  Ground Floor, Remal Mall<br />
                  Wadi Al Safa 3 - Majan - Dubai, UAE
                </p>
              </div>
            </div>

            <div className="visit-row">
              <FaClock className="visit-icon" />
              <div>
                <h4 className="visit-header">Hours</h4>
                <p className="visit-text">
                  Open Daily<br />
                  7:00 AM - 12:00 AM (Midnight)
                </p>
              </div>
            </div>

            <div className="visit-row">
              <FaPhoneAlt className="visit-icon" />
              <div>
                <h4 className="visit-header">Contact</h4>
                <p className="visit-text">
                  Phone: +971 4 276 5898<br />
                  Email: hello@ek311cafe.ae
                </p>
              </div>
            </div>
          </div>

          <div className="visit-ctas">
            <a 
              href={directionsUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}
            >
              <FaDirections /> Get Directions
            </a>
            <a 
              href="tel:+97142765898" 
              className="btn btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}
            >
              <FaPhone /> Call Now
            </a>
          </div>
        </div>

        {/* Right Side: Maps Iframe (dark filters applied via css class) */}
        <div className="map-wrapper reveal reveal-delay-2">
          <iframe 
            src={mapEmbedUrl} 
            className="map-iframe" 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="EK 311° Cafe location map in Remal Mall, Dubai"
          ></iframe>
        </div>
      </div>
    </section>
  );
};
