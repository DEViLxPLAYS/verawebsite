import React, { useEffect, useRef } from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

// Inline SVG icons for social media (not available in lucide-react)
const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const FindUs = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="findus-section section" id="findus" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title" style={{ marginBottom: '48px' }}>Find Us</h2>
      </div>

      <div className="findus-grid">
        <div className="findus-info reveal">
          <span className="eyebrow">Visit Us</span>
          <h2>Come Say Hello</h2>
          <p className="findus-subtitle">
            We'd love to serve you in person. Find us in the heart of Bahawalpur.
          </p>

          <div className="findus-items">
            <div className="findus-item">
              <div className="findus-icon">
                <MapPin size={20} />
              </div>
              <div className="findus-item-text">
                <h4>Address</h4>
                <p>Bahawalpur, Punjab, Pakistan</p>
              </div>
            </div>

            <div className="findus-item">
              <div className="findus-icon">
                <Phone size={20} />
              </div>
              <div className="findus-item-text">
                <h4>Phone</h4>
                <a href="tel:03345932333">0334-5932333</a>
              </div>
            </div>

            <div className="findus-item">
              <div className="findus-icon">
                <MessageCircle size={20} />
              </div>
              <div className="findus-item-text">
                <h4>WhatsApp</h4>
                <a href="https://wa.me/923345932333" target="_blank" rel="noopener noreferrer">
                  +92 334 5932333
                </a>
              </div>
            </div>

            <div className="findus-item">
              <div className="findus-icon" style={{ background: 'rgba(42, 140, 74, 0.1)', color: '#2A8C4A' }}>
                <InstagramIcon size={20} />
              </div>
              <div className="findus-item-text">
                <h4>Follow Us</h4>
                <div className="findus-social">
                  <a
                    href="https://www.instagram.com/vera.pakistan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Instagram"
                  >
                    <InstagramIcon size={18} />
                  </a>
                  <a
                    href="https://www.facebook.com/p/verapakistan-61587568582546/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Facebook"
                  >
                    <FacebookIcon size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="findus-map reveal">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.123!2d71.6833!3d29.3833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b9!2sBahawalpur!5e0!3m2!1sen!2s"
            width="100%"
            height="380"
            style={{ border: 'none' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Vera Pakistan Location - Bahawalpur"
          />
        </div>
      </div>
    </section>
  );
};

export default FindUs;
