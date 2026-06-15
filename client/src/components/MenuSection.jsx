import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag } from 'lucide-react';
import { menuItems } from '../data/menuItems';

const categories = [
  { key: 'all', label: 'All' },
  { key: 'juice', label: 'Juices' },
  { key: 'boba', label: 'Boba' },
  { key: 'coffee', label: 'Coffee' },
];

// Category-specific gradient backgrounds for cards without images
const categoryGradients = {
  boba: 'linear-gradient(135deg, #E8650A 0%, #F58A3B 50%, #FFB347 100%)',
  juice: 'linear-gradient(135deg, #2A8C4A 0%, #4CAF50 50%, #81C784 100%)',
  coffee: 'linear-gradient(135deg, #5D4037 0%, #795548 50%, #A1887F 100%)',
};

const categoryEmoji = {
  boba: '🧋',
  juice: '🧃',
  coffee: '☕',
};

const MenuSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [animating, setAnimating] = useState(false);
  const sectionRef = useRef(null);

  const filteredItems = activeFilter === 'all'
    ? menuItems
    : menuItems.filter((item) => item.category === activeFilter);

  const handleFilter = (key) => {
    if (key === activeFilter) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveFilter(key);
      setAnimating(false);
    }, 200);
  };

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

    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="menu-section section" id="menu" ref={sectionRef}>
      <div className="container reveal" ref={sectionRef}>
        <h2 className="section-title">Our Menu</h2>
        <p className="section-subtitle">
          Handcrafted with love — from fresh juices to signature boba and specialty coffee
        </p>

        <div className="menu-filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`filter-btn ${activeFilter === cat.key ? 'active' : ''}`}
              onClick={() => handleFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={`menu-grid ${animating ? 'animating' : ''}`}>
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="menu-card"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="menu-card-image">
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: categoryGradients[item.category],
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '64px',
                }}>
                  {categoryEmoji[item.category]}
                </div>
              </div>
              <div className="menu-card-body">
                <h3 className="menu-card-name">{item.name}</h3>
                <p className="menu-card-desc">{item.desc}</p>
              </div>
              <div className="menu-card-footer">
                <span className="menu-card-price">{item.price}</span>
                <a
                  href="https://wa.me/923345932333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-card-btn"
                >
                  <ShoppingBag size={14} style={{ marginRight: '4px', display: 'inline' }} />
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
