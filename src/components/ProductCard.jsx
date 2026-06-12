import React from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, Eye } from 'lucide-react';

const ProductCard = ({ product, onViewDetails }) => {
  const { t, language } = useApp();

  // Generate pre-filled message for WhatsApp
  const getWhatsAppLink = () => {
    const phoneNum = "917007424970";
    const productName = t(product.name);
    const message = language === 'hi'
      ? `नमस्ते मधु खाद भंडार! मैं आपकी वेबसाइट पर "${productName}" (पैकिंग: ${product.packing}, ब्रांड: ${product.brand}) देख रहा हूँ। क्या यह अभी दुकान पर उपलब्ध है?`
      : `Hello Madhu Khad Bhandar! I am viewing "${productName}" (Packing: ${product.packing}, Brand: ${product.brand}) on your website. Is it currently in stock?`;
    
    return `https://wa.me/${phoneNum}?text=${encodeURIComponent(message)}`;
  };

  // Safe category names mapping
  const categoryKeys = {
    fertilizer: { hi: "उर्वरक/खाद", en: "Fertilizer" },
    herbicide: { hi: "खरपतवार नाशक", en: "Herbicide" },
    seeds: { hi: "उन्नत बीज", en: "Seeds" },
    insecticides: { hi: "कीटनाशक", en: "Insecticide" },
    micronutrient_fertilizer: { hi: "सूक्ष्म पोषक उर्वरक", en: "Micronutrient Fertilizer" }
  };

  return (
    <div className={`product-card card ${!product.inStock ? 'out-of-stock-card' : ''}`}>
      {/* Stock status Badge */}
      <div className="product-card-header">
        <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
          {product.inStock 
            ? (language === 'hi' ? 'स्टॉक में है' : 'In Stock') 
            : (language === 'hi' ? 'स्टॉक समाप्त' : 'Out of Stock')}
        </span>
        <span className="product-category-tag-inline">
          {t(categoryKeys[product.category] || product.categoryName)}
        </span>
      </div>

      {/* Product Image Clickable */}
      <div className="product-image-wrapper" onClick={() => onViewDetails(product)}>
        <img 
          src={product.image} 
          alt={t(product.name)}
          className="product-card-img"
          loading="lazy"
        />
        <div className="img-hover-overlay flex-center">
          <span className="view-details-tag">
            <Eye size={16} />
            {language === 'hi' ? 'जानकारी देखें' : 'View Details'}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="product-card-body">
        <h3 className="product-title" onClick={() => onViewDetails(product)}>
          {t(product.name)}
        </h3>
        <p className="product-brand-tag">
          <strong>{language === 'hi' ? 'कंपनी: ' : 'Company: '}</strong>{product.brand}
        </p>
        <p className="product-desc-teaser">
          {t(product.description)}
        </p>
        
        <div className="product-price-packing flex-between">
          <span className="price-label">
            {language === 'hi' ? 'उचित सरकारी दाम' : 'Govt. Rates Apply'}
          </span>
          <span className="packing-label">{product.packing}</span>
        </div>
      </div>

      {/* Product Card Actions */}
      <div className="product-card-footer flex-center">
        {/* WhatsApp Inquiry */}
        <a 
          href={getWhatsAppLink()} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-primary btn-sm card-enquiry-btn"
          style={{ width: '100%' }}
        >
          <MessageSquare size={14} />
          <span>{language === 'hi' ? 'व्हाट्सएप पूछताछ / आर्डर' : 'WhatsApp Inquiry'}</span>
        </a>
      </div>

      <style>{`
        .product-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 16px;
        }
        .out-of-stock-card {
          opacity: 0.8;
        }
        .product-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .stock-badge {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
        }
        .stock-badge.in-stock {
          background-color: var(--primary-light);
          color: var(--primary);
        }
        .stock-badge.out-of-stock {
          background-color: #fce4ec;
          color: var(--danger);
        }
        .product-category-tag-inline {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--primary-medium);
          text-transform: uppercase;
        }
        .product-image-wrapper {
          position: relative;
          height: 180px;
          background-color: var(--bg-color);
          border-radius: var(--radius-sm);
          overflow: hidden;
          cursor: pointer;
          margin-bottom: 12px;
          border: 1px solid var(--border-color);
        }
        .product-card-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          background-color: #ffffff;
          padding: 10px;
          transition: transform var(--transition-slow);
        }
        .product-image-wrapper:hover .product-card-img {
          transform: scale(1.05);
        }
        .img-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0,0,0,0.2);
          opacity: 0;
          transition: opacity var(--transition-fast);
        }
        .product-image-wrapper:hover .img-hover-overlay {
          opacity: 1;
        }
        .view-details-tag {
          background-color: #ffffff;
          color: #121212;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 6px 12px;
          border-radius: var(--radius-sm);
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .product-card-body {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 12px;
        }
        .product-title {
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          transition: color var(--transition-fast);
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .product-title:hover {
          color: var(--primary);
        }
        .product-brand-tag {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .product-desc-teaser {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 8px;
        }
        .product-price-packing {
          border-top: 1px solid var(--border-color);
          padding-top: 8px;
          margin-top: auto;
        }
        .price-label {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--success);
          background-color: var(--primary-light);
          padding: 2px 8px;
          border-radius: 4px;
        }
        .packing-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
        }
        .product-card-footer {
          border-top: 1px dashed var(--border-color);
          padding-top: 12px;
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
