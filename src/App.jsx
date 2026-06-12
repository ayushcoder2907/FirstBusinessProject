import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AnnouncementTicker from './components/AnnouncementTicker';
import FloatingContact from './components/FloatingContact';
import ScrollToTop from './components/ScrollToTop';
import ToastNotification from './components/ToastNotification';
import PWAInstallPrompt from './components/PWAInstallPrompt';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Services from './pages/Services';
import Brands from './pages/Brands';
import TestimonialsPage from './pages/TestimonialsPage';
import FAQPage from './pages/FAQPage';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const MainAppContent = () => {
  const { activePage } = useApp();
  const [loading, setLoading] = useState(true);

  // Global initial spinner loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home />;
      case 'products':
        return <Products />;
      case 'services':
        return <Services />;
      case 'about':
        return <About />;
      case 'brands':
        return <Brands />;
      case 'testimonials':
        return <TestimonialsPage />;
      case 'faqs':
        return <FAQPage />;
      case 'contact':
        return <Contact />;
      default:
        return <NotFound />;
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <div className="loading-logo">🌾  मधु खाद भंडार</div>
        <div className="loading-text">किसान की सेवा में समर्पित...</div>
      </div>
    );
  }

  return (
    <div className="app-layout animate-fade">
      {/* Scrollable announcement ticker */}
      <AnnouncementTicker />
      
      {/* Main sticky navigation */}
      <Navbar />
      
      {/* Active Page View */}
      <main className="main-content-layout">
        {renderPage()}
      </main>

      {/* Global layouts */}
      <PWAInstallPrompt />
      <FloatingContact />
      <ScrollToTop />
      <ToastNotification />

      {/* Sticky footer */}
      <Footer />

      <style>{`
        .app-layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .main-content-layout {
          flex-grow: 1;
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
