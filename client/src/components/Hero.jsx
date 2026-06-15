import React from 'react';
import { MessageCircle, ArrowDown } from 'lucide-react';
import DrippyDivider from './DrippyDivider';

const Hero = () => {
  const bubbles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    left: Math.random() * 100,
    top: Math.random() * 80,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
    color: i % 3 === 0 ? '#2A8C4A' : '#F58A3B',
  }));

  return (
    <section className="hero" id="hero">
      {/* Orange Zone */}
      <div className="hero-orange">
        {/* Floating Bubbles */}
        {bubbles.map((b) => (
          <div
            key={b.id}
            className="bubble"
            style={{
              width: `${b.size}px`,
              height: `${b.size}px`,
              left: `${b.left}%`,
              top: `${b.top}%`,
              backgroundColor: b.color,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}

        <div className="hero-content">
          <p className="hero-tag">Juices • Boba • Coffee</p>

          <h1 className="hero-title">
            <span className="word">Sip&nbsp;</span>
            <span className="word">Something</span>
            <br />
            <span className="word">Extraordinary</span>
          </h1>

          <p className="hero-tagline">Every sip tells a story</p>

          <div className="hero-buttons">
            <a
              href="https://wa.me/923345932333"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>
            <a href="#menu" className="btn btn-secondary" onClick={(e) => {
              e.preventDefault();
              document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <ArrowDown size={18} />
              Explore Menu
            </a>
          </div>
        </div>
      </div>

      {/* Drip Transition */}
      <DrippyDivider color="#E8650A" direction="down" />

      {/* White Zone */}
      <div className="hero-white">
        <div className="hero-stats">
          <div className="stat-badge">
            <span className="stat-icon">🧃</span>
            <span className="stat-label">Fresh Juices</span>
          </div>
          <div className="stat-badge">
            <span className="stat-icon">🧋</span>
            <span className="stat-label">Boba Tea</span>
          </div>
          <div className="stat-badge">
            <span className="stat-icon">☕</span>
            <span className="stat-label">Coffee</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
