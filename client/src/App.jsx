import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DrippyDivider from './components/DrippyDivider';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import BestSellers from './components/BestSellers';
import TestimonialsSection from './components/TestimonialsSection';
import FindUs from './components/FindUs';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Global scroll reveal observer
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

    // Observe all elements with 'reveal' class
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <DrippyDivider color="#FFF8F2" direction="down" />
        <AboutSection />

        <DrippyDivider color="#FFFFFF" direction="down" />
        <MenuSection />

        <DrippyDivider color="#FFF0E6" direction="down" />
        <BestSellers />

        <DrippyDivider color="#FFF8F2" direction="down" />
        <TestimonialsSection />

        <DrippyDivider color="#FFFFFF" direction="down" />
        <FindUs />
      </main>
      <Footer />
    </>
  );
}

export default App;
