import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, MessageSquare, BookOpen, ShieldCheck } from 'lucide-react';
import productsData from '../data/products.json';

const ProductDetailModal = ({ product, onClose, onNavigateToProduct }) => {
  const { t, language } = useApp();

  // Disable body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!product) return null;

  // Generate pre-filled message for WhatsApp
  const getWhatsAppLink = () => {
    const phoneNum = "917007424970";
    const productName = t(product.name);
    const message = language === 'hi'
      ? `नमस्ते प्रो. पीयूष यादव! मैं मधु खाद भंडार की वेबसाइट पर "${productName}" (पैकिंग: ${product.packing}, कंपनी: ${product.brand}) देख रहा हूँ। मुझे यह उत्पाद खरीदना है, कृपया उपलब्धता और दाम बताएं।`
      : `Hello Mr. Piyush Yadav! I am viewing "${productName}" (Packing: ${product.packing}, Brand: ${product.brand}) on your website. I want to buy this product, please provide stock availability and pricing details.`;
    
    return `https://wa.me/${phoneNum}?text=${encodeURIComponent(message)}`;
  };

  // Get related products (frequently bought together)
  const relatedProducts = productsData.filter((p) => 
    product.frequentlyBought && product.frequentlyBought.includes(p.id)
  );

  return (
    <div className="modal-overlay flex-center no-print" onClick={onClose}>
      <div className="modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        {/* Modal Layout */}
        <div className="modal-body-grid">
          {/* Column 1: Image */}
          <div className="modal-image-col">
            <div className="modal-img-container">
              <img 
                src={product.image} 
                alt={t(product.name)}
                className="modal-main-img"
              />
            </div>

            {/* Authenticity Assurance */}
            <div className="assurance-box">
              <ShieldCheck size={20} />
              <div>
                <h5>{language === 'hi' ? 'असली सामान का वादा' : 'Genuine Product Guarantee'}</h5>
                <p>
                  {language === 'hi'
                    ? '100% असली उत्पाद। उचित दाम। सीधे प्राधिकृत वितरकों से प्राप्त।'
                    : '100% Genuine and authenticated products. Sourced directly.'}
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Specs & Details */}
          <div className="modal-details-col">
            <span className="modal-category">{t(product.categoryName)}</span>
            <h2 className="modal-product-title">{t(product.name)}</h2>
            
            <div className="modal-metadataflex">
              <span className="meta-badge"><strong>{language === 'hi' ? 'कंपनी: ' : 'Company: '}</strong>{product.brand}</span>
              <span className="meta-badge"><strong>{language === 'hi' ? 'पैकिंग: ' : 'Packing: '}</strong>{product.packing}</span>
              <span className="meta-badge stock-available">{product.inStock ? (language === 'hi' ? 'स्टॉक उपलब्ध है' : 'Available') : (language === 'hi' ? 'स्टॉक समाप्त' : 'Out of Stock')}</span>
            </div>

            <p className="modal-price-tag">
              <span>{language === 'hi' ? 'मूल्य: ' : 'Price: '}</span>
              <strong className="govt-price">{product.price}</strong>
            </p>

            <div className="detail-section">
              <h4 className="detail-header">{language === 'hi' ? 'उत्पाद विवरण' : 'Description'}</h4>
              <p className="detail-desc-text">{t(product.details)}</p>
            </div>

            {product.functioning && (
              <div className="detail-section functioning-section">
                <h4 className="detail-header flex-align gap-2">
                  <ShieldCheck size={18} style={{ color: 'var(--success)' }} />
                  {language === 'hi' ? 'कार्यप्रणाली व मुख्य लाभ' : 'Functioning & Key Benefits'}
                </h4>
                <p className="detail-desc-text">{t(product.functioning)}</p>
              </div>
            )}

            {product.usage && (
              <div className="detail-section usage-section">
                <h4 className="detail-header flex-align gap-2">
                  <BookOpen size={18} />
                  {language === 'hi' ? 'प्रयोग करने की विधि व मात्रा' : 'Usage & Dosages'}
                </h4>
                <p className="detail-desc-text">{t(product.usage)}</p>
              </div>
            )}

            {/* CTA action */}
            <div className="modal-cta-box">
              <a 
                href={getWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary btn-lg full-width"
              >
                <MessageSquare size={20} />
                {language === 'hi' ? 'व्हाट्सएप पर संपर्क व आर्डर करें' : 'Enquire & Order via WhatsApp'}
              </a>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together */}
        {relatedProducts.length > 0 && (
          <div className="modal-related-section">
            <h4 className="related-title">
              {language === 'hi' ? 'अक्सर एक साथ खरीदे जाने वाले उत्पाद' : 'Frequently Bought Together'}
            </h4>
            <div className="related-grid">
              {relatedProducts.map((rel) => (
                <div 
                  key={rel.id} 
                  className="related-item-card flex-between"
                  onClick={() => onNavigateToProduct(rel)}
                >
                  <div className="flex-align gap-3">
                    <img 
                      src={rel.image} 
                      alt={t(rel.name)}
                      className="related-item-img"
                    />
                    <div>
                      <h5 className="related-item-name">{t(rel.name)}</h5>
                      <span className="related-item-brand">{rel.brand} • {rel.packing}</span>
                    </div>
                  </div>
                  <span className="rel-view-arrow">➔</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: var(--overlay-bg);
          z-index: 9999;
          padding: 24px;
          overflow-y: auto;
          backdrop-filter: blur(4px);
        }
        .modal-content {
          background-color: var(--card-bg);
          width: 100%;
          max-width: 900px;
          border-radius: var(--radius-md);
          position: relative;
          padding: 32px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.3);
          border: 1px solid var(--border-color);
          max-height: calc(100vh - 48px);
          overflow-y: auto;
        }
        @media (max-width: 768px) {
          .modal-overlay {
            padding: 12px;
          }
          .modal-content {
            padding: 20px;
          }
        }
        .modal-close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          transition: all var(--transition-fast);
        }
        .modal-close-btn:hover {
          color: var(--text-primary);
          background-color: var(--border-color);
          transform: rotate(90deg);
        }
        .modal-body-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 32px;
          margin-bottom: 24px;
        }
        @media (max-width: 768px) {
          .modal-body-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
        .modal-image-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .modal-img-container {
          position: relative;
          width: 100%;
          height: 300px;
          background-color: #ffffff;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid var(--border-color);
          padding: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-main-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .assurance-box {
          display: flex;
          gap: 12px;
          padding: 16px;
          background-color: var(--primary-light);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          color: var(--primary);
          text-align: left;
        }
        .assurance-box h5 {
          font-weight: 700;
          margin-bottom: 2px;
          font-size: 0.9rem;
        }
        .assurance-box p {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .modal-category {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 1px;
          background-color: var(--primary-light);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          width: fit-content;
          display: inline-block;
          margin-bottom: 8px;
        }
        .modal-product-title {
          font-size: 1.75rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 12px;
          text-align: left;
        }
        .modal-metadataflex {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }
        .meta-badge {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .meta-badge.stock-available {
          background-color: var(--primary-light);
          color: var(--primary);
          border-color: var(--primary-medium);
          font-weight: 600;
        }
        .modal-price-tag {
          font-size: 1.1rem;
          margin-bottom: 20px;
          color: var(--text-secondary);
          text-align: left;
        }
        .govt-price {
          color: var(--success);
          font-size: 1.35rem;
          font-weight: 800;
          margin-left: 8px;
        }
        .detail-section {
          margin-bottom: 20px;
          text-align: left;
        }
        .detail-header {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 6px;
          border-bottom: 2px solid var(--primary-light);
          padding-bottom: 4px;
        }
        .flex-align {
          display: flex;
          align-items: center;
        }
        .gap-2 { gap: 8px; }
        .gap-3 { gap: 12px; }
        .detail-desc-text {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .usage-section {
          background-color: var(--bg-color);
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          border-left: 4px solid var(--primary);
        }
        .functioning-section {
          background-color: var(--bg-color);
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          border-left: 4px solid var(--success);
          margin-bottom: 20px;
        }
        .modal-cta-box {
          margin-top: 24px;
        }
        .full-width {
          width: 100%;
        }
        .modal-related-section {
          border-top: 1px solid var(--border-color);
          padding-top: 24px;
          margin-top: 24px;
          text-align: left;
        }
        .related-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 16px;
          color: var(--text-primary);
        }
        .related-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (max-width: 640px) {
          .related-grid {
            grid-template-columns: 1fr;
          }
        }
        .related-item-card {
          padding: 10px;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .related-item-card:hover {
          border-color: var(--primary);
          background-color: var(--card-bg);
          transform: translateY(-2px);
        }
        .related-item-img {
          width: 50px;
          height: 50px;
          object-fit: contain;
          background-color: #ffffff;
          border-radius: 4px;
        }
        .related-item-name {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .related-item-brand {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .rel-view-arrow {
          color: var(--primary-medium);
          font-weight: 800;
        }
      `}</style>
    </div>
  );
};

export default ProductDetailModal;
