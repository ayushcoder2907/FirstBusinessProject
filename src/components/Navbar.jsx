import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import storeInfo from '../data/storeInfo.json';

const Navbar = () => {
  const { 
    theme, toggleTheme, 
    language, toggleLanguage, 
    activePage, navigateTo, t 
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: { hi: 'मुख्य पृष्ठ', en: 'Home' } },
    { id: 'products', label: { hi: 'हमारे उत्पाद', en: 'Products' } },
    { id: 'services', label: { hi: 'कृषि सेवाएं', en: 'Services' } },
    { id: 'about', label: { hi: 'हमारे बारे में', en: 'About Us' } },
    { id: 'faqs', label: { hi: 'सवाल-जवाब', en: 'FAQ' } },
    { id: 'contact', label: { hi: 'संपर्क सूत्र', en: 'Contact' } }
  ];

  const handleNavClick = (pageId) => {
    navigateTo(pageId);
    setIsOpen(false);
  };

  return (
    <nav className="sticky-nav no-print">
      <div className="nav-container">
        {/* Brand Logo & Name */}
        <div className="nav-brand" onClick={() => handleNavClick('home')}>
          <div className="brand-logo-circle">🌾</div>
          <div>
            <span className="brand-name">{t(storeInfo.shopName)}</span>
            <span className="brand-subtext">{t(storeInfo.tagline)}</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="nav-links">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                className={`nav-link-btn ${activePage === item.id ? 'active' : ''}`}
              >
                {t(item.label)}
              </button>
            </li>
          ))}
        </ul>

        {/* Controls (Theme, Language) */}
        <div className="nav-controls">
          {/* Language Switcher */}
          <button 
            className="control-btn lang-btn" 
            onClick={toggleLanguage}
            title={language === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
          >
            <Globe size={18} />
            <span className="lang-text-label">{language === 'hi' ? 'EN' : 'हिन्दी'}</span>
          </button>

          {/* Theme Switcher */}
          <button 
            className="control-btn theme-btn" 
            onClick={toggleTheme}
            title={language === 'hi' ? 'थीम बदलें' : 'Toggle Theme'}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Mobile Menu Hamburger */}
          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-drawer-links">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                className={`mobile-drawer-link ${activePage === item.id ? 'active' : ''}`}
              >
                {t(item.label)}
              </button>
            </li>
          ))}
          <li className="mobile-actions-divider"></li>
          <li className="mobile-drawer-buttons">
            <button className="mobile-action-button lang" onClick={toggleLanguage}>
              <Globe size={16} />
              {language === 'hi' ? 'English (अंग्रेजी)' : 'हिन्दी (Hindi)'}
            </button>
            <button className="mobile-action-button theme" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              {language === 'hi' ? (theme === 'light' ? 'डार्क मोड' : 'लाइट मोड') : (theme === 'light' ? 'Dark Mode' : 'Light Mode')}
            </button>
          </li>
        </ul>
      </div>

      {/* Embedded CSS specific to Navbar navigation structure */}
      <style>{`
        .sticky-nav {
          position: sticky;
          top: 0;
          z-index: 1000;
          background-color: var(--card-bg);
          border-bottom: 1px solid var(--border-color);
          transition: background-color var(--transition-normal), border-color var(--transition-normal);
        }
        .nav-container {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 12px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }
        .brand-logo-circle {
          font-size: 2rem;
          background-color: var(--primary-light);
          width: 46px;
          height: 46px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .brand-name {
          display: block;
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--primary);
          line-height: 1.1;
        }
        .brand-subtext {
          display: block;
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--text-secondary);
          letter-spacing: 0.5px;
        }
        .nav-links {
          display: flex;
          gap: 16px;
        }
        .nav-link-btn {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-secondary);
          padding: 8px 12px;
          border-radius: var(--radius-sm);
          position: relative;
          transition: color var(--transition-fast), background-color var(--transition-fast);
        }
        .nav-link-btn:hover {
          color: var(--primary);
          background-color: var(--primary-light);
        }
        .nav-link-btn.active {
          color: var(--primary);
          background-color: var(--primary-light);
        }
        .nav-link-btn.active::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 12px;
          right: 12px;
          height: 3px;
          background-color: var(--primary);
          border-radius: 2px;
        }
        .nav-controls {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .control-btn {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          background-color: var(--bg-color);
          transition: all var(--transition-fast);
        }
        .control-btn:hover {
          color: var(--primary);
          border-color: var(--primary-medium);
          background-color: var(--primary-light);
          transform: translateY(-1px);
        }
        .lang-btn {
          width: auto;
          padding: 0 10px;
          gap: 6px;
        }
        .lang-text-label {
          font-size: 0.75rem;
          font-weight: 700;
        }
        .mobile-menu-btn {
          display: none;
          width: 38px;
          height: 38px;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
        }
        .mobile-drawer {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background-color: var(--card-bg);
          border-bottom: 1px solid var(--border-color);
          box-shadow: 0 10px 15px rgba(0,0,0,0.05);
          padding: 16px;
          max-height: calc(100vh - 120px);
          overflow-y: auto;
        }
        @media (max-width: 1024px) {
          .nav-links {
            display: none;
          }
          .mobile-menu-btn {
            display: flex;
          }
          .mobile-drawer {
            display: block;
            opacity: 0;
            visibility: hidden;
            transform: translateY(-10px);
            transition: all var(--transition-fast);
          }
          .mobile-drawer.open {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
          }
          .mobile-drawer-links {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .mobile-drawer-link {
            width: 100%;
            text-align: left;
            padding: 10px 16px;
            font-size: 1rem;
            font-weight: 600;
            color: var(--text-secondary);
            border-radius: var(--radius-sm);
            background-color: var(--bg-color);
          }
          .mobile-drawer-link.active {
            color: var(--primary);
            background-color: var(--primary-light);
            border-left: 4px solid var(--primary);
          }
          .mobile-actions-divider {
            height: 1px;
            background-color: var(--border-color);
            margin: 8px 0;
          }
          .mobile-drawer-buttons {
            display: flex;
            gap: 12px;
          }
          .mobile-action-button {
            flex: 1;
            padding: 12px;
            border-radius: var(--radius-sm);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            font-size: 0.875rem;
            font-weight: 600;
            border: 1px solid var(--border-color);
            background-color: var(--bg-color);
            color: var(--text-secondary);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
