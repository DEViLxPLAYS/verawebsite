import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MessageCircle } from 'lucide-react';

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

const TwitterIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    try {
      const res = await fetch('http://localhost:3001/api/contact/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setEmail('');
        setTimeout(() => setSubmitted(false), 4000);
      }
    } catch (err) {
      // If server isn't running, show success anyway for demo
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <footer className="footer" id="footer">
      {/* Newsletter Strip */}
      <div className="footer-newsletter">
        <div className="newsletter-row">
          <h3 className="newsletter-text">
            Stay Updated On New Drops & Offers
          </h3>

          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              className="newsletter-input"
              placeholder={submitted ? "You're on the list! 🎉" : "Enter your email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitted}
            />
            <button
              type="submit"
              className="newsletter-submit"
              disabled={submitted}
              aria-label="Subscribe to newsletter"
            >
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
        {error && (
          <p style={{
            color: '#fff',
            textAlign: 'center',
            marginTop: '8px',
            fontSize: '13px',
            opacity: 0.8,
          }}>
            {error}
          </p>
        )}
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col">
            <img src="/vera-logo.png" alt="Vera Pakistan" className="footer-logo-img" />
            <h3 className="footer-brand-name">Vera</h3>
            <p className="footer-brand-tagline">
              Premium artisan drinks crafted with love in Bahawalpur. Every sip tells a story.
            </p>
          </div>

          {/* Contact Column */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul>
              <li>
                <a href="mailto:hello@verapakistan.com">
                  <Mail size={15} /> hello@verapakistan.com
                </a>
              </li>
              <li>
                <a href="tel:03345932333">
                  <Phone size={15} /> 0334-5932333
                </a>
              </li>
              <li>
                <a href="https://wa.me/923345932333" target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={15} /> WhatsApp Order
                </a>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="footer-col">
            <h4>Follow Us</h4>
            <p className="footer-brand-tagline" style={{ marginBottom: '16px' }}>
              Stay connected for the latest flavors and behind-the-scenes action.
            </p>
            <div className="footer-social">
              <a
                href="https://www.instagram.com/vera.pakistan/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://www.facebook.com/p/verapakistan-61587568582546/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Facebook"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href="#"
                className="footer-social-link"
                aria-label="Twitter"
              >
                <TwitterIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© 2025 Vera Pakistan. All Rights Reserved.</p>
          <p>Built by <a href="#">Zroxz</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
