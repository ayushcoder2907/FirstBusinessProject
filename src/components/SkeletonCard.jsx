import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="skeleton-card card">
      {/* Product Image Placeholder */}
      <div className="skeleton skeleton-img"></div>
      
      {/* Category Tag Placeholder */}
      <div className="skeleton skeleton-tag"></div>
      
      {/* Title Placeholder */}
      <div className="skeleton skeleton-title"></div>
      
      {/* Description Placeholders */}
      <div className="skeleton skeleton-text line-1"></div>
      <div className="skeleton skeleton-text line-2"></div>
      
      {/* Price Placeholder */}
      <div className="skeleton skeleton-price"></div>
      
      {/* Action Buttons Placeholder */}
      <div className="skeleton-actions">
        <div className="skeleton skeleton-btn"></div>
        <div className="skeleton skeleton-btn-small"></div>
      </div>

      <style>{`
        .skeleton-card {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-height: 400px;
        }
        .skeleton-img {
          width: 100%;
          height: 180px;
          border-radius: var(--radius-sm);
        }
        .skeleton-tag {
          width: 80px;
          height: 20px;
          border-radius: var(--radius-full);
        }
        .skeleton-title {
          width: 70%;
          height: 24px;
          border-radius: var(--radius-sm);
        }
        .skeleton-text {
          height: 14px;
          border-radius: var(--radius-sm);
        }
        .skeleton-text.line-1 {
          width: 90%;
        }
        .skeleton-text.line-2 {
          width: 80%;
        }
        .skeleton-price {
          width: 50%;
          height: 20px;
          margin-top: 4px;
        }
        .skeleton-actions {
          display: flex;
          gap: 8px;
          margin-top: auto;
        }
        .skeleton-btn {
          flex-grow: 1;
          height: 38px;
          border-radius: var(--radius-sm);
        }
        .skeleton-btn-small {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-sm);
        }
      `}</style>
    </div>
  );
};

export default SkeletonCard;
