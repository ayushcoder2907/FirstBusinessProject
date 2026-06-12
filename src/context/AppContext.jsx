import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme state: default to system preference or 'light'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  });

  // Language state: 'hi' (Hindi) or 'en' (English). Default is 'hi' (Hindi) as per farmer preference.
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'hi';
  });

  // Active Page routing
  const [activePage, setActivePage] = useState('home');

  // Recently Viewed Products (Max 5)
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('recentlyViewed');
    return saved ? JSON.parse(saved) : [];
  });

  // Toast Notifications
  const [toasts, setToasts] = useState([]);

  // Apply Theme CSS Class
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Persist language
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Persist Recently Viewed
  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // Toast helper
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Toggle Theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    addToast(
      language === 'hi' 
        ? `डार्क मोड ${theme === 'light' ? 'सक्रिय' : 'बंद'}` 
        : `Dark mode ${theme === 'light' ? 'Enabled' : 'Disabled'}`,
      'info'
    );
  };

  // Toggle Language
  const toggleLanguage = () => {
    const newLang = language === 'hi' ? 'en' : 'hi';
    setLanguage(newLang);
    addToast(
      newLang === 'hi' ? 'भाषा बदलकर हिंदी की गई' : 'Language changed to English',
      'info'
    );
  };

  // Add to Recently Viewed
  const addToRecentlyViewed = (productId) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 5); // Keep top 5
    });
  };

  // Translate helper function
  const t = (textObj) => {
    if (!textObj) return '';
    return textObj[language] || textObj['hi'] || '';
  };

  // Navigation listener for browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '') || 'home';
      setActivePage(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    // Set initial page from hash
    const initialHash = window.location.hash.replace('#/', '') || 'home';
    setActivePage(initialHash);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (pageId) => {
    window.location.hash = `#/${pageId}`;
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        toggleLanguage,
        activePage,
        navigateTo,
        recentlyViewed,
        addToRecentlyViewed,
        toasts,
        addToast,
        removeToast,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
