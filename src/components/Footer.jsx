import React from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import storeInfo from '../data/storeInfo.json';

const Footer = () => {
  const { t, navigateTo, language } = useApp();

  const promiseText = {
    hi: "हमारा मानना है कि किसान की समृद्धि ही देश की समृद्धि है। मधु खाद भंडार स्वस्थ फसलों और बेहतर पैदावार के लिए गुणवत्तापूर्ण उत्पाद और ईमानदार सेवा प्रदान करने के लिए प्रतिबद्ध है।",
    en: "We believe that the prosperity of farmers leads to the prosperity of the nation. Madhu Khad Bhandar is committed to providing quality products and honest service for healthier crops and better harvests."
  };

  const footerLinks = [
    { id: 'home', label: { hi: 'मुख्य पृष्ठ', en: 'Home' } },
    { id: 'products', label: { hi: 'हमारे उत्पाद', en: 'Products' } },
    { id: 'services', label: { hi: 'सेवाएं', en: 'Services' } },
    { id: 'about', label: { hi: 'हमारे बारे में', en: 'About Us' } },
    { id: 'faqs', label: { hi: 'सवाल-जवाब', en: 'FAQ' } },
    { id: 'contact', label: { hi: 'संपर्क करें', en: 'Contact' } }
  ];

  const categories = [
    { id: 'fertilizers', label: { hi: 'खाद व उर्वरक', en: 'Fertilizers' } },
    { id: 'seeds', label: { hi: 'प्रमाणित बीज', en: 'Certified Seeds' } },
    { id: 'pesticides', label: { hi: 'कीटनाशक (Pesticides)', en: 'Pesticides & Insecticides' } },
    { id: 'micronutrients', label: { hi: 'पोषक तत्व (Micronutrients)', en: 'Micronutrients' } }
  ];

  return (
    <footer className="footer no-print">
      <div className="container">
        <div className="footer-grid">
          {/* Shop Column & Promise */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <span className="footer-logo">🌾</span>
              <div>
                <h3>{t(storeInfo.shopName)}</h3>
                <p className="footer-tagline-text">{t(storeInfo.tagline)}</p>
              </div>
            </div>
            <p className="footer-promise">{t(promiseText)}</p>
            <div className="trust-badge">
              <ShieldCheck size={18} />
              <span>{language === 'hi' ? '100% असली उत्पाद' : '100% Genuine Products'}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col links-col">
            <h4 className="footer-title">{language === 'hi' ? 'त्वरित लिंक' : 'Quick Links'}</h4>
            <ul className="footer-list">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button onClick={() => navigateTo(link.id)} className="footer-link-btn">
                    {t(link.label)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="footer-col links-col">
            <h4 className="footer-title">{language === 'hi' ? 'उत्पाद श्रेणियां' : 'Categories'}</h4>
            <ul className="footer-list">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button onClick={() => navigateTo('products')} className="footer-link-btn">
                    {t(cat.label)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col contact-col">
            <h4 className="footer-title">{language === 'hi' ? 'संपर्क जानकारी' : 'Contact Us'}</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={22} className="footer-icon shrink-0" />
                <span>{t(storeInfo.contact.address)}</span>
              </li>
              <li>
                <Phone size={18} className="footer-icon shrink-0" />
                <a href={`tel:${storeInfo.contact.phoneDial}`}>{storeInfo.contact.phone}</a>
              </li>
              <li>
                <Mail size={18} className="footer-icon shrink-0" />
                <a href={`mailto:${storeInfo.contact.email}`}>{storeInfo.contact.email}</a>
              </li>
              <li>
                <Clock size={18} className="footer-icon shrink-0" />
                <div>
                  <p>{t(storeInfo.timings.weekdays)}</p>
                  <p>{t(storeInfo.timings.sunday)}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} {t(storeInfo.shopName)}. {language === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All Rights Reserved.'}
          </p>
          <p className="footer-bullets">
            <span>{language === 'hi' ? 'गुणवत्तापूर्ण उत्पाद' : 'Quality Products'}</span>
            <span className="bullet-dot">•</span>
            <span>{language === 'hi' ? 'उचित मूल्य' : 'Fair Prices'}</span>
            <span className="bullet-dot">•</span>
            <span>{language === 'hi' ? 'विश्वसनीय सेवा' : 'Trusted Service'}</span>
          </p>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--bg-darker);
          border-top: 1px solid var(--border-color);
          padding: 70px 0 30px 0;
          color: var(--text-secondary);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
          gap: 40px;
          margin-bottom: 50px;
        }
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1.2fr 1fr;
            gap: 30px;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }
        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .footer-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .footer-logo {
          font-size: 2.25rem;
          background-color: var(--primary-light);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .footer-brand h3 {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 2px;
        }
        .footer-tagline-text {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .footer-promise {
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }
        .trust-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background-color: var(--primary-light);
          color: var(--primary);
          font-weight: 700;
          border-radius: var(--radius-sm);
          width: fit-content;
          font-size: 0.85rem;
        }
        .footer-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          position: relative;
          padding-bottom: 10px;
        }
        .footer-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 35px;
          height: 3px;
          background-color: var(--primary);
          border-radius: 2px;
        }
        .footer-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-link-btn {
          text-align: left;
          font-size: 0.9rem;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
          padding: 2px 0;
        }
        .footer-link-btn:hover {
          color: var(--primary);
          transform: translateX(3px);
        }
        .footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          font-size: 0.9rem;
        }
        .footer-contact-list li {
          display: flex;
          gap: 12px;
          line-height: 1.5;
        }
        .footer-icon {
          color: var(--primary);
          margin-top: 3px;
        }
        .shrink-0 {
          flex-shrink: 0;
        }
        .footer-divider {
          height: 1px;
          background-color: var(--border-color);
          margin-bottom: 30px;
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: var(--text-muted);
          flex-wrap: wrap;
          gap: 16px;
        }
        .footer-bullets {
          display: flex;
          gap: 8px;
          align-items: center;
          font-weight: 600;
        }
        .bullet-dot {
          color: var(--primary-medium);
        }
        @media (max-width: 640px) {
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
