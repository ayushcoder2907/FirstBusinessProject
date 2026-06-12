import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import testimonialsData from '../data/testimonials.json';

const TestimonialSlider = () => {
  const { t, language } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto rotate testimonials
  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(testimonialInterval);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const activeReview = testimonialsData[activeIndex];

  // Helper to draw stars
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star 
        key={i} 
        size={16} 
        className={i < rating ? 'star-filled' : 'star-empty'} 
      />
    ));
  };

  return (
    <div className="testimonial-slider-container no-print">
      <div className="testimonial-slide-card card">
        <Quote size={60} className="quote-watermark" />
        
        {/* Rating */}
        <div className="testimonial-stars flex-center">
          {renderStars(activeReview.rating)}
        </div>

        {/* Review text */}
        <p className="testimonial-text">
          "{t(activeReview.text)}"
        </p>

        {/* Profile Details */}
        <div className="testimonial-profile flex-center">
          <div className="testimonial-avatar flex-center" style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', fontSize: '1.75rem', border: '3px solid var(--primary-light)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            👨‍🌾
          </div>
          <div className="profile-info">
            <h4 className="farmer-name">{t(activeReview.name)}</h4>
            <span className="farmer-crop-badge">
              🌾 {language === 'hi' ? 'मुख्य फसल: ' : 'Primary Crop: '}{t(activeReview.crop)}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="testimonial-nav flex-between">
          <button className="testimonial-nav-btn" onClick={handlePrev} aria-label="Previous testimonial">
            <ChevronLeft size={20} />
          </button>
          
          <div className="testimonial-indicators">
            {testimonialsData.map((_, i) => (
              <button 
                key={i} 
                className={`testimonial-dot ${i === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              ></button>
            ))}
          </div>

          <button className="testimonial-nav-btn" onClick={handleNext} aria-label="Next testimonial">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <style>{`
        .testimonial-slider-container {
          width: 100%;
          max-width: 750px;
          margin: 0 auto;
          position: relative;
        }
        .testimonial-slide-card {
          padding: 40px 50px 30px 50px;
          text-align: center;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          min-height: 350px;
        }
        @media (max-width: 640px) {
          .testimonial-slide-card {
            padding: 30px 20px 20px 20px;
            min-height: 400px;
          }
        }
        .quote-watermark {
          position: absolute;
          top: 20px;
          left: 20px;
          color: var(--primary-light);
          opacity: 0.3;
          pointer-events: none;
        }
        .testimonial-stars {
          gap: 4px;
        }
        .star-filled {
          fill: var(--secondary);
          color: var(--secondary);
        }
        .star-empty {
          color: var(--border-color);
        }
        .testimonial-text {
          font-size: 1.15rem;
          line-height: 1.6;
          color: var(--text-primary);
          font-style: italic;
          font-weight: 500;
        }
        @media (max-width: 640px) {
          .testimonial-text {
            font-size: 1rem;
          }
        }
        .testimonial-profile {
          gap: 16px;
          margin-top: 10px;
          text-align: left;
        }
        .testimonial-avatar {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid var(--primary-light);
        }
        .profile-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .farmer-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0;
        }
        .farmer-location {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .farmer-crop-badge {
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 2px 10px;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 700;
          width: fit-content;
        }
        .testimonial-nav {
          width: 100%;
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
          margin-top: auto;
        }
        .testimonial-nav-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }
        .testimonial-nav-btn:hover {
          background-color: var(--primary);
          color: #ffffff;
          transform: translateY(-1px);
        }
        .testimonial-indicators {
          display: flex;
          gap: 8px;
        }
        .testimonial-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: var(--border-color);
          transition: all var(--transition-fast);
        }
        .testimonial-dot.active {
          background-color: var(--primary);
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
};

export default TestimonialSlider;
