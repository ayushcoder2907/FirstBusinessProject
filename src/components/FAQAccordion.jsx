import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Minus, Search } from 'lucide-react';
import faqsData from '../data/faqs.json';

const FAQAccordion = ({ limit }) => {
  const { t, language } = useApp();
  const [activeId, setActiveId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: { hi: 'सभी प्रश्न', en: 'All Questions' } },
    { id: 'general', label: { hi: 'सामान्य जानकारी', en: 'General Info' } },
    { id: 'products', label: { hi: 'उत्पाद और बीज', en: 'Products & Seeds' } },
    { id: 'orders', label: { hi: 'थोक ऑर्डर व दाम', en: 'Bulk & Rates' } },
    { id: 'services', label: { hi: 'कृषि परामर्श', en: 'Agri Advice' } }
  ];

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  // Filter FAQs based on search and category
  const filteredFaqs = faqsData.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = 
      t(faq.question).toLowerCase().includes(searchQuery.toLowerCase()) ||
      t(faq.answer).toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayFaqs = limit ? filteredFaqs.slice(0, limit) : filteredFaqs;

  return (
    <div className="faq-component">
      {/* Search & Category Filter (only shown on full FAQ page, i.e., when no limit is passed) */}
      {!limit && (
        <div className="faq-filters no-print">
          <div className="faq-search-wrapper">
            <Search size={18} className="search-icon-faq" />
            <input
              type="text"
              placeholder={language === 'hi' ? 'अपना प्रश्न यहाँ खोजें...' : 'Search your question here...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="faq-search-input"
            />
          </div>
          
          <div className="faq-category-buttons">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`faq-cat-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Accordion List */}
      <div className="faq-list">
        {displayFaqs.length > 0 ? (
          displayFaqs.map((faq) => {
            const isOpen = activeId === faq.id;
            return (
              <div 
                key={faq.id} 
                className={`faq-item ${isOpen ? 'open' : ''}`}
                onClick={() => handleToggle(faq.id)}
              >
                <div className="faq-question-row flex-between">
                  <h3 className="faq-question-text">{t(faq.question)}</h3>
                  <button className="faq-toggle-btn" aria-label="Toggle accordion">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                </div>
                
                <div className="faq-answer-container">
                  <div className="faq-answer-content">
                    <p>{t(faq.answer)}</p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="faq-no-results text-center">
            <p>{language === 'hi' ? 'कोई सवाल नहीं मिला। कृपया दूसरा शब्द खोजें।' : 'No FAQs matched your query. Try searching another term.'}</p>
          </div>
        )}
      </div>

      <style>{`
        .faq-component {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
        }
        .faq-filters {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }
        .faq-search-wrapper {
          position: relative;
          width: 100%;
        }
        .search-icon-faq {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .faq-search-input {
          width: 100%;
          padding: 14px 16px 14px 48px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background-color: var(--card-bg);
          color: var(--text-primary);
          font-size: 1rem;
          outline: none;
          transition: border-color var(--transition-fast);
        }
        .faq-search-input:focus {
          border-color: var(--primary);
        }
        .faq-category-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .faq-cat-btn {
          padding: 8px 16px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          transition: all var(--transition-fast);
        }
        .faq-cat-btn:hover, .faq-cat-btn.active {
          color: var(--primary);
          background-color: var(--primary-light);
          border-color: var(--primary);
        }
        
        /* Accordion items */
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .faq-item {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-normal);
          overflow: hidden;
        }
        .faq-item:hover {
          border-color: var(--primary-medium);
          box-shadow: var(--shadow-soft);
        }
        .faq-question-row {
          padding: 20px 24px;
          gap: 16px;
        }
        .faq-question-text {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0;
          color: var(--text-primary);
          line-height: 1.4;
        }
        @media (max-width: 640px) {
          .faq-question-text {
            font-size: 1rem;
          }
        }
        .faq-toggle-btn {
          color: var(--primary);
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          background-color: var(--primary-light);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .faq-answer-container {
          max-height: 0;
          overflow: hidden;
          transition: max-height var(--transition-normal) ease-in-out;
        }
        .faq-item.open .faq-answer-container {
          max-height: 300px; /* arbitrary height to slide open */
        }
        .faq-answer-content {
          padding: 0 24px 20px 24px;
          border-top: 1px dashed var(--border-color);
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
        }
        .faq-answer-content p {
          margin-top: 14px;
        }
        .faq-no-results {
          padding: 40px;
          color: var(--text-muted);
          background-color: var(--card-bg);
          border-radius: var(--radius-md);
          border: 1px dashed var(--border-color);
        }
      `}</style>
    </div>
  );
};

export default FAQAccordion;
