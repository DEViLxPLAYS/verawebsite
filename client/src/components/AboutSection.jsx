import React, { useEffect, useRef } from 'react';

const AboutSection = () => {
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
    <section className="about-section section" id="about" ref={sectionRef}>
      <div className="about-grid">
        <div className="about-text reveal">
          <span className="eyebrow">Our Story</span>
          <h2>Born From a Love of Bold Flavors</h2>
          <p>
            Vera started as a dream in the heart of Bahawalpur — a city known for its rich
            culinary heritage and love for vibrant flavors. We set out to craft something
            extraordinary: premium boba tea, fresh cold-pressed juices, and specialty coffee
            that rivals the best in the world.
          </p>
          <p>
            Every cup we serve is a blend of passion, quality ingredients, and the belief
            that life's best moments deserve a drink that matches. From our signature brown
            sugar boba to our hand-crafted lattes, every sip is designed to make you feel
            something special.
          </p>
          <a href="#menu" className="btn btn-outline" onClick={(e) => {
            e.preventDefault();
            document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Explore Our Menu
          </a>
        </div>

        <div className="about-image-card reveal">
          <div className="about-image-placeholder">
            <img src="/vera-logo.png" alt="Vera Pakistan Story" style={{
              width: '200px',
              height: '200px',
              objectFit: 'contain',
              borderRadius: '50%'
            }} />
          </div>
          <div className="about-badge">Est. 2024 · Bahawalpur</div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
