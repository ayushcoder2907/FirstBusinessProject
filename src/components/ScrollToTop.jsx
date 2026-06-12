import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useApp();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <div className="scroll-top-container no-print">
      <button 
        onClick={scrollToTop} 
        className="scroll-top-btn"
        title={language === 'hi' ? 'ऊपर जाएं' : 'Scroll to Top'}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>

      <style>{`
        .scroll-top-container {
          position: fixed;
          bottom: 155px; /* Offset to sit above the floating call/whatsapp buttons */
          right: 30px;
          z-index: 998;
          animation: slide-up-btn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes slide-up-btn {
          0% { transform: translateY(15px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @media (max-width: 768px) {
          .scroll-top-container {
            bottom: 130px;
            right: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default ScrollToTop;
