import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Download, X } from 'lucide-react';

const PWAInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const { language, addToast } = useApp();

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Save the event so it can be triggered later.
      setDeferredPrompt(e);
      // Update UI to show the install button
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // Show the install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      addToast(
        language === 'hi' 
          ? 'मधु खाद भंडार ऐप सफलतापूर्वक इंस्टॉल किया गया!' 
          : 'Madhu Khad Bhandar App installed successfully!',
        'success'
      );
    }

    // We've used the prompt, and can't use it again
    setDeferredPrompt(null);
    setIsVisible(false);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="pwa-banner no-print">
      <div className="pwa-text-content">
        <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '4px' }}>
          {language === 'hi' ? '📲 आसान आर्डर के लिए ऐप डाउनलोड करें!' : '📲 Install App for Faster Ordering!'}
        </h4>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {language === 'hi' 
            ? 'बिना इंटरनेट भी दुकान का पता, संपर्क और उत्पाद देखने के लिए होम स्क्रीन पर जोड़ें।' 
            : 'Add to Home Screen to view products, shop location and contact info even when offline.'}
        </p>
      </div>
      <div className="pwa-buttons">
        <button className="btn btn-primary btn-sm" onClick={handleInstallClick} style={{ gap: '6px' }}>
          <Download size={14} />
          {language === 'hi' ? 'ऐप जोड़ें' : 'Install'}
        </button>
        <button className="pwa-close-btn" onClick={handleClose} aria-label="Dismiss app install banner">
          <X size={18} />
        </button>
      </div>

      <style>{`
        .pwa-text-content {
          flex-grow: 1;
        }
        .pwa-buttons {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .pwa-close-btn {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        .pwa-close-btn:hover {
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};

export default PWAInstallPrompt;
