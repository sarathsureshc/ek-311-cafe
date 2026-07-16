import React, { useState } from 'react';
import { FaInstagram, FaCoffee, FaPaperPlane } from 'react-icons/fa';

interface FooterProps {
  onSuccess: (message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Save to localStorage to mock newsletter subscription
      const existing = localStorage.getItem('ek311_newsletter_emails');
      const list = existing ? JSON.parse(existing) : [];
      if (!list.includes(email)) {
        list.push(email);
        localStorage.setItem('ek311_newsletter_emails', JSON.stringify(list));
      }

      setLoading(false);
      onSuccess("Thank you! You've successfully subscribed to our newsletter.");
      setEmail('');
    }, 1000);
  };

  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand Info */}
        <div className="footer-brand">
          <a href="#hero" className="footer-brand-logo">
            EK 311<span className="accent-text-gold">°</span> CAFE
          </a>
          <p className="footer-brand-desc">
            A place that loves to have a cozy atmosphere. Experience the craft of specialty coffee, matcha, and kitchen delicacies in Dubai.
          </p>
          <div className="footer-socials">
            <a 
              href="https://www.instagram.com/ek.311cafe/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-icon"
              aria-label="Follow us on Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="footer-heading">Navigation</h4>
          <ul className="footer-links">
            <li><a href="#about">Our Story</a></li>
            <li><a href="#signature">Signature items</a></li>
            <li><a href="#menu">Filterable Menu</a></li>
            <li><a href="#gallery">Instagram Grid</a></li>
            <li><a href="#reviews">Google Reviews</a></li>
            <li><a href="#visit">Contact & Map</a></li>
          </ul>
        </div>

        {/* Operating Hours */}
        <div>
          <h4 className="footer-heading">Opening Hours</h4>
          <ul className="footer-hours-list">
            <li>Monday - Sunday</li>
            <li><span>7:00 AM - 12:00 AM</span></li>
            <li style={{ marginTop: '16px', fontSize: '0.8rem' }}>Dine-in, Drive-through, and No-contact delivery available.</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="footer-heading">Newsletter</h4>
          <p className="footer-brand-desc" style={{ fontSize: '0.85rem' }}>
            Subscribe to receive private events info, specialty coffee releases, and tasting invitations.
          </p>
          <form onSubmit={handleSubscribe} className="footer-newsletter-form">
            <div className="footer-newsletter-input-group">
              <input 
                type="email" 
                className="footer-newsletter-input" 
                placeholder="Your email address" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button 
                type="submit" 
                className="footer-newsletter-btn"
                disabled={loading}
                aria-label="Subscribe to newsletter"
              >
                <FaPaperPlane style={{ fontSize: '0.85rem' }} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} EK 311° Cafe. All rights reserved. Wadi Al Safa 3, Dubai, UAE.
        </p>

        {/* Steam-rising Micro-animation */}
        <div className="steam-container">
          <div className="coffee-icon-wrapper">
            <FaCoffee />
            <div className="steam-lines">
              <span className="steam-line steam-line-1"></span>
              <span className="steam-line steam-line-2"></span>
              <span className="steam-line steam-line-3"></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
