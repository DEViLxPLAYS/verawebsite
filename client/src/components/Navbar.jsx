import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', target: 'hero' },
    { label: 'Menu', target: 'menu' },
    { label: 'About', target: 'about' },
    { label: 'Find Us', target: 'findus' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, 'hero')}>
            <img src="/vera-logo.png" alt="Vera Pakistan Logo" />
            <span className="nav-logo-text">Vera</span>
          </a>

          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.target}>
                <a
                  href={`#${link.target}`}
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, link.target)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="https://wa.me/923345932333"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-whatsapp desktop-only"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>

          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.target}
            href={`#${link.target}`}
            className="nav-link"
            onClick={(e) => handleNavClick(e, link.target)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://wa.me/923345932333"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-whatsapp"
        >
          <MessageCircle size={18} />
          Order on WhatsApp
        </a>
      </div>
    </>
  );
};

export default Navbar;
