import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';

const bestSellers = [
  {
    id: 1,
    name: 'Classic Taro Boba',
    price: 'Rs. 450',
    emoji: '🧋',
    gradient: 'linear-gradient(135deg, #9C27B0 0%, #CE93D8 50%, #E1BEE7 100%)',
    category: 'Boba Tea',
  },
  {
    id: 2,
    name: 'Mango Sunrise',
    price: 'Rs. 320',
    emoji: '🥭',
    gradient: 'linear-gradient(135deg, #FF8F00 0%, #FFB300 50%, #FFD54F 100%)',
    category: 'Fresh Juice',
  },
  {
    id: 3,
    name: 'Vera Signature Latte',
    price: 'Rs. 380',
    emoji: '☕',
    gradient: 'linear-gradient(135deg, #4E342E 0%, #6D4C41 50%, #8D6E63 100%)',
    category: 'Coffee',
  },
];

const BestSellers = () => {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = track.querySelector('.bestseller-card')?.offsetWidth || 380;
    const scrollAmount = direction === 'left' ? -(cardWidth + 28) : (cardWidth + 28);
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <section className="bestsellers-section section" id="bestsellers">
      <div className="container">
        <h2 className="section-title">Best Sellers</h2>
        <p className="section-subtitle">
          Our most loved drinks — tried, tested, and adored by the Vera community
        </p>
      </div>

      <div className="bestsellers-carousel">
        <div className="bestsellers-track" ref={trackRef}>
          {bestSellers.map((item) => (
            <div key={item.id} className="bestseller-card">
              <div className="bestseller-image">
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: item.gradient,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}>
                  <span style={{ fontSize: '72px' }}>{item.emoji}</span>
                  <span style={{
                    color: 'rgba(255,255,255,0.8)',
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                  }}>
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="bestseller-info">
                <h3 className="bestseller-name">{item.name}</h3>
                <p className="bestseller-price">{item.price}</p>
                <a
                  href="https://wa.me/923345932333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bestseller-btn"
                >
                  <ShoppingBag size={14} style={{ marginRight: '6px', display: 'inline', verticalAlign: 'middle' }} />
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="carousel-nav">
          <button className="carousel-btn" onClick={() => scroll('left')} aria-label="Previous">
            <ChevronLeft size={20} />
          </button>
          <button className="carousel-btn" onClick={() => scroll('right')} aria-label="Next">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
