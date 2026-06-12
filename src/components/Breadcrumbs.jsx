import React from 'react';
import { useApp } from '../context/AppContext';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = () => {
  const { activePage, navigateTo, language, t } = useApp();

  if (activePage === 'home') return null;

  const pageNames = {
    products: { hi: 'हमारे उत्पाद', en: 'Our Products' },
    services: { hi: 'कृषि सेवाएं', en: 'Agricultural Services' },
    gallery: { hi: 'दुकान गैलरी', en: 'Shop Gallery' },
    about: { hi: 'हमारे बारे में', en: 'About Us' },
    faqs: { hi: 'सवाल-जवाब', en: 'FAQ' },
    contact: { hi: 'संपर्क करें', en: 'Contact Us' }
  };

  const getPageLabel = () => {
    return pageNames[activePage] ? t(pageNames[activePage]) : activePage;
  };

  return (
    <div className="breadcrumbs no-print">
      <div className="container">
        <div className="breadcrumbs-content">
          <button onClick={() => navigateTo('home')} className="breadcrumb-btn home-btn">
            <Home size={14} />
            <span>{language === 'hi' ? 'मुख्य पृष्ठ' : 'Home'}</span>
          </button>
          <ChevronRight size={14} className="breadcrumb-separator" />
          <span className="breadcrumb-current">{getPageLabel()}</span>
        </div>
      </div>

      <style>{`
        .breadcrumbs {
          background-color: var(--bg-darker);
          border-bottom: 1px solid var(--border-color);
          padding: 12px 0;
        }
        .breadcrumbs-content {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .breadcrumb-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }
        .breadcrumb-btn:hover {
          color: var(--primary);
        }
        .breadcrumb-separator {
          color: var(--text-muted);
        }
        .breadcrumb-current {
          font-weight: 500;
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};

export default Breadcrumbs;
