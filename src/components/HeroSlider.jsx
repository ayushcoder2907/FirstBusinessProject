import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, MessageSquare, ShoppingBag } from 'lucide-react';

const HeroSlider = () => {
  const { t, navigateTo, language } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      imageClass: "hero-slide-1",
      title: {
        hi: "मधु खाद भंडार – बेहतर खेती के लिए आपका भरोसेमंद साथी",
        en: "Madhu Khad Bhandar – Your Trusted Partner for Better Farming"
      },
      subtitle: {
        hi: "आरसीएफ यूरिया, उत्तम डीएपी, पोटाश और जैविक खाद प्राप्त करें। 100% असली व भरोसेमंद उत्पाद की गारंटी।",
        en: "Get genuine RCF Urea, Uttam DAP, Potash, and Organic Manure. 100% genuine and trustworthy products guaranteed."
      },
      ctaPrimary: {
        hi: "उत्पाद देखें",
        en: "Browse Products"
      },
      ctaSecondary: {
        hi: "संपर्क करें",
        en: "Contact Us"
      },
      targetPage: "products"
    },
    {
      imageClass: "hero-slide-2",
      title: {
        hi: "अधिक पैदावार के लिए उन्नत हाइब्रिड बीज",
        en: "Certified Hybrid Seeds for Maximum Yield"
      },
      subtitle: {
        hi: "धान, गेहूं, बाजरा और हरी सब्जियों के पायनियर, श्रीराम व सिंजेंटा के प्रमाणित उच्च कोटि के बीज उपलब्ध हैं।",
        en: "Certified top-grade seeds of Paddy, Wheat, Millet, and Vegetables from Pioneer, Shriram, and Syngenta."
      },
      ctaPrimary: {
        hi: "बीज संग्रह",
        en: "Sowing Seeds"
      },
      ctaSecondary: {
        hi: "व्हाट्सएप परामर्श",
        en: "WhatsApp Consultation"
      },
      targetPage: "products"
    },
    {
      imageClass: "hero-slide-3",
      title: {
        hi: "फसल सुरक्षा और विशेषज्ञ कृषि सलाह",
        en: "Crop Protection & Expert Agro Advice"
      },
      subtitle: {
        hi: "कीटनाशक, फफूंदनाशक और खरपतवार नाशक का असली संग्रह। रोग लगने पर मुफ्त कृषि सलाह प्राप्त करें।",
        en: "Genuine range of pesticides, fungicides, and herbicides. Get free expert consultation on crop diseases."
      },
      ctaPrimary: {
        hi: "सलाह लें",
        en: "Ask an Expert"
      },
      ctaSecondary: {
        hi: "सेवाएं देखें",
        en: "Our Services"
      },
      targetPage: "services"
    }
  ];

  // Auto rotate slides
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(slideInterval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleCtaClick = (action, target) => {
    if (action === 'WhatsApp Consultation') {
      window.open('https://wa.me/919876543210', '_blank');
    } else {
      navigateTo(target);
    }
  };

  return (
    <div className="hero-slider no-print">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${slide.imageClass} ${index === currentSlide ? 'active' : ''}`}
        >
          {/* Overlay for readability */}
          <div className="hero-overlay"></div>
          
          <div className="container hero-content-container">
            <div className="hero-content-wrapper animate-slide-up">
              <span className="hero-badge">
                🌾 {language === 'hi' ? '100% असली व भरोसेमंद उत्पाद' : '100% Genuine & Trustworthy'}
              </span>
              <h1 className="hero-title">{t(slide.title)}</h1>
              <p className="hero-subtitle">{t(slide.subtitle)}</p>
              
              <div className="hero-ctas">
                <button 
                  onClick={() => handleCtaClick('navigate', slide.targetPage)}
                  className="btn btn-primary"
                >
                  <ShoppingBag size={18} />
                  {t(slide.ctaPrimary)}
                </button>
                <button 
                  onClick={() => handleCtaClick(slide.ctaSecondary.en, 'contact')}
                  className="btn btn-secondary"
                >
                  {slide.ctaSecondary.en.includes('WhatsApp') && <MessageSquare size={18} />}
                  {t(slide.ctaSecondary)}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button className="slider-arrow arrow-left" onClick={prevSlide} aria-label="Previous slide">
        <ChevronLeft size={24} />
      </button>
      <button className="slider-arrow arrow-right" onClick={nextSlide} aria-label="Next slide">
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="slider-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>

      <style>{`
        .hero-slider {
          position: relative;
          height: 600px;
          overflow: hidden;
          background-color: #0c1f0d;
        }
        @media (max-width: 768px) {
          .hero-slider {
            height: 480px;
          }
        }
        .hero-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.8s ease-in-out, visibility 0.8s ease-in-out;
          display: flex;
          align-items: center;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }
        .hero-slide.active {
          opacity: 1;
          visibility: visible;
        }

        /* Pure CSS beautiful fallbacks for image paths (using gradient and patterns for premium style) */
        .hero-slide-1 {
          background-image: linear-gradient(rgba(12, 31, 13, 0.4), rgba(12, 31, 13, 0.4)), url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1470&auto=format&fit=crop');
        }
        .hero-slide-2 {
          background-image: linear-gradient(rgba(12, 31, 13, 0.4), rgba(12, 31, 13, 0.4)), url('https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=1472&auto=format&fit=crop');
        }
        .hero-slide-3 {
          background-image: linear-gradient(rgba(12, 31, 13, 0.4), rgba(12, 31, 13, 0.4)), url('https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=1472&auto=format&fit=crop');
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to right, rgba(12, 31, 13, 0.95) 20%, rgba(12, 31, 13, 0.4) 100%);
        }
        @media (max-width: 768px) {
          .hero-overlay {
            background: rgba(12, 31, 13, 0.85);
          }
        }
        .hero-content-container {
          position: relative;
          z-index: 10;
          display: flex;
          height: 100%;
          align-items: center;
        }
        .hero-content-wrapper {
          max-width: 750px;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }
        .hero-badge {
          background-color: var(--secondary);
          color: var(--primary-dark);
          padding: 6px 16px;
          font-weight: 700;
          font-size: 0.8rem;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .hero-title {
          font-size: 3rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.15;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2rem;
          }
        }
        .hero-subtitle {
          font-size: 1.25rem;
          line-height: 1.6;
          color: #e2ede3;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
          font-weight: 400;
        }
        @media (max-width: 768px) {
          .hero-subtitle {
            font-size: 1rem;
          }
        }
        .hero-ctas {
          display: flex;
          gap: 16px;
          margin-top: 10px;
          width: 100%;
        }
        @media (max-width: 480px) {
          .hero-ctas {
            flex-direction: column;
            width: 100%;
          }
          .hero-ctas button {
            width: 100%;
          }
        }
        .slider-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.15);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 20;
          transition: background-color var(--transition-fast), transform var(--transition-fast);
          backdrop-filter: blur(5px);
        }
        .slider-arrow:hover {
          background-color: var(--primary);
          transform: translateY(-50%) scale(1.05);
        }
        .arrow-left {
          left: 24px;
        }
        .arrow-right {
          right: 24px;
        }
        @media (max-width: 768px) {
          .slider-arrow {
            display: none;
          }
        }
        .slider-indicators {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 10px;
          z-index: 20;
        }
        .slider-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.4);
          transition: background-color var(--transition-fast), transform var(--transition-fast);
        }
        .slider-dot.active {
          background-color: var(--secondary);
          transform: scale(1.25);
          width: 20px;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
};

export default HeroSlider;
