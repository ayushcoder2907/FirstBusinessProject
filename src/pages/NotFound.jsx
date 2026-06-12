import React from 'react';
import { useApp } from '../context/AppContext';
import { Sprout } from 'lucide-react';

const NotFound = () => {
  const { navigateTo, language } = useApp();

  return (
    <div className="not-found-page flex-center section-padding no-print">
      <div className="not-found-card card text-center animate-slide-up">
        <div className="error-icon-wrapper animate-float flex-center">
          <Sprout size={50} />
        </div>
        <h1 className="error-code">404</h1>
        <h2 className="error-title">
          {language === 'hi' ? 'गलत रास्ता! यहाँ फसल नहीं बोई गई है।' : 'Seed Sown in the Wrong Field!'}
        </h2>
        <p className="error-message">
          {language === 'hi'
            ? 'क्षमा करें! जिस पृष्ठ को आप खोज रहे हैं वह यहाँ उपलब्ध नहीं है। कृपया हमारे मुख्य पृष्ठ पर वापस जाएँ।'
            : 'Oops! The page you are looking for does not exist in our store. Let\'s get you back to the home page.'}
        </p>
        <button className="btn btn-primary" onClick={() => navigateTo('home')}>
          {language === 'hi' ? 'मुख्य पृष्ठ पर जाएँ' : 'Back to Home'}
        </button>
      </div>

      <style>{`
        .not-found-page {
          min-height: calc(100vh - 400px);
        }
        .not-found-card {
          max-width: 550px;
          padding: 50px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .error-icon-wrapper {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background-color: var(--primary-light);
          color: var(--primary);
          margin-bottom: 8px;
        }
        .error-code {
          font-size: 5rem;
          font-weight: 800;
          color: var(--primary);
          line-height: 1;
          margin-bottom: 0;
        }
        .error-title {
          font-size: 1.5rem;
          font-weight: 800;
        }
        .error-message {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 12px;
        }
      `}</style>
    </div>
  );
};

export default NotFound;
