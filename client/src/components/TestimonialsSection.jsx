import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ayesha Malik',
    role: 'Boba Enthusiast',
    avatar: 'A',
    rating: 5,
    text: "The Brown Sugar Boba is absolutely divine! I've tried boba from so many places but Vera hits different. The pearls are perfectly chewy and the tiger stripe presentation is gorgeous. My go-to order every weekend!",
  },
  {
    id: 2,
    name: 'Hassan Ahmed',
    role: 'Coffee Lover',
    avatar: 'H',
    rating: 5,
    text: "Vera's Signature Latte is the best coffee I've had in Bahawalpur, hands down. The espresso is smooth, the milk is perfectly steamed, and the whole experience feels premium. They've set the bar incredibly high.",
  },
  {
    id: 3,
    name: 'Sara Khan',
    role: 'Health & Wellness',
    avatar: 'S',
    rating: 5,
    text: "I'm obsessed with their Green Detox juice! It tastes so fresh and you can tell they use real ingredients. The Mango Sunrise is also incredible — it's like sunshine in a cup. Perfect for Bahawalpur summers!",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState('left');

  const goTo = (index) => {
    if (index === current) return;
    setDirection(index > current ? 'left' : 'right');
    setCurrent(index);
  };

  const prev = () => {
    setDirection('right');
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  };

  const next = () => {
    setDirection('left');
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  };

  const t = testimonials[current];

  return (
    <section className="testimonials-section section" id="testimonials">
      <div className="deco-quote">"</div>

      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Real reviews from real people who love Vera
        </p>
      </div>

      <div className="testimonial-wrapper">
        <div
          className={`testimonial-card ${direction === 'right' ? 'slide-right' : ''}`}
          key={t.id}
        >
          <div className="testimonial-avatar">{t.avatar}</div>

          <div className="testimonial-stars">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} size={18} />
            ))}
          </div>

          <p className="testimonial-text">"{t.text}"</p>
          <p className="testimonial-name">{t.name}</p>
          <p className="testimonial-role">{t.role}</p>
        </div>

        <div className="testimonial-nav">
          <button className="testimonial-arrow" onClick={prev} aria-label="Previous testimonial">
            <ChevronLeft size={20} />
          </button>

          <div className="testimonial-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonial-dot ${i === current ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button className="testimonial-arrow" onClick={next} aria-label="Next testimonial">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
