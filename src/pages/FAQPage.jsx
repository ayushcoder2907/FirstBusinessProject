import React from 'react';
import { useApp } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQAccordion from '../components/FAQAccordion';
import { MessageSquare } from 'lucide-react';
import storeInfo from '../data/storeInfo.json';

const FAQPage = () => {
  const { language } = useApp();

  return (
    <div className="faq-page-content">
      <Breadcrumbs />

      <section className="faq-section-wrapper section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'अक्सर पूछे जाने वाले सवाल' : 'FAQ Center'}</span>
            <h2>{language === 'hi' ? 'सवाल-जवाब (किसान सहायता केंद्र)' : 'Frequently Asked Questions'}</h2>
            <p>
              {language === 'hi' 
                ? 'खाद की उपलब्धता, हाइब्रिड बीज, कीटनाशक की असलियत और थोक ऑर्डर से जुड़े आम प्रश्नों के उत्तर।' 
                : 'Answers to common questions regarding fertilizer stock, hybrid seeds, genuine chemicals, and bulk purchases.'}
            </p>
          </div>

          {/* Accordion Component (without limits) */}
          <FAQAccordion />
        </div>
      </section>

      {/* Alternate Help Center Panel */}
      <section className="alternate-help-section section-padding">
        <div className="container">
          <div className="alternate-help-card card text-center">
            <h2 className="help-card-title">
              {language === 'hi' ? 'क्या आपको अपना उत्तर नहीं मिला?' : 'Still Have Questions?'}
            </h2>
            <p className="help-card-desc">
              {language === 'hi'
                ? 'कोई बात नहीं! आप सीधे हमें व्हाट्सएप पर अपना प्रश्न भेज सकते हैं। हम जल्द से जल्द समाधान देंगे।'
                : 'No worries! You can send your question directly on WhatsApp. We will help resolve your query immediately.'}
            </p>

            <div className="help-actions flex-center gap-4 flex-wrap">
              <a 
                href={`https://wa.me/${storeInfo.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(language === 'hi' ? 'नमस्ते, मुझे एक जानकारी चाहिए।' : 'Hello, I have a question.')}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary flex-align gap-2"
              >
                <MessageSquare size={18} />
                <span>{language === 'hi' ? 'व्हाट्सएप पर पूछें' : 'WhatsApp Query'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .faq-section-wrapper {
          padding-bottom: 60px;
        }
        .alternate-help-section {
          background-color: var(--bg-darker);
        }
        .alternate-help-card {
          max-width: 750px;
          margin: 0 auto;
          padding: 40px;
        }
        .help-card-title {
          font-size: 1.75rem;
          font-weight: 800;
          margin-bottom: 12px;
        }
        .help-card-desc {
          color: var(--text-secondary);
          margin-bottom: 30px;
          font-size: 1rem;
        }
        .help-actions {
          width: 100%;
        }
        @media (max-width: 480px) {
          .help-actions {
            flex-direction: column;
            gap: 12px;
          }
          .help-actions a {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default FAQPage;
