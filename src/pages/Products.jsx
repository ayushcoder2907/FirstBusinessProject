import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import SkeletonCard from '../components/SkeletonCard';
import productsData from '../data/products.json';
import { Search, SlidersHorizontal, Filter, Printer } from 'lucide-react';

const Products = () => {
  const { t, language, addToRecentlyViewed } = useApp();

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState('none');

  // Loading Simulation
  const [isLoading, setIsLoading] = useState(true);

  // Modal State
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Trigger brief loading screen simulation on category shift or page load
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedSubCategory, selectedBrand]);

  // Reset seed subcategory when changing main category
  useEffect(() => {
    setSelectedSubCategory('all');
  }, [selectedCategory]);

  // Extract all brands for filter dropdown
  const allBrands = ['all', ...new Set(productsData.map(p => p.brand))];

  // List of agricultural categories
  const categories = [
    { id: 'all', label: { hi: 'सभी उत्पाद', en: 'All Products' } },
    { id: 'fertilizer', label: { hi: 'उर्वरक व खाद', en: 'Fertilizer' } },
    { id: 'micronutrient_fertilizer', label: { hi: 'सूक्ष्म पोषक उर्वरक', en: 'Micronutrient Fertilizer' } },
    { id: 'herbicide', label: { hi: 'खरपतवार नाशक', en: 'Herbicide' } },
    { id: 'insecticides', label: { hi: 'कीटनाशक', en: 'Insecticides' } },
    { id: 'seeds', label: { hi: 'उन्नत बीज', en: 'Seeds' } }
  ];

  // List of seed subcategories
  const subCategories = [
    { id: 'all', label: { hi: 'सभी बीज', en: 'All Seeds' } },
    { id: 'paddy', label: { hi: 'धान के बीज', en: 'Paddy Seeds' } },
    { id: 'maize', label: { hi: 'मक्के के बीज', en: 'Maize Seeds' } },
    { id: 'wheat', label: { hi: 'गेहूं के बीज', en: 'Wheat Seeds' } },
    { id: 'fodder', label: { hi: 'चारे के बीज', en: 'Fodder Seeds' } },
    { id: 'others', label: { hi: 'अन्य बीज', en: 'Other Seeds' } }
  ];

  // Filter logic
  const filteredProducts = productsData.filter((p) => {
    // Search query matches
    const matchesSearch = 
      t(p.name).toLowerCase().includes(searchQuery.toLowerCase()) ||
      t(p.description).toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category matches
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    
    // Brand matches
    const matchesBrand = selectedBrand === 'all' || p.brand === selectedBrand;

    // Subcategory matches (only when category is seeds)
    const matchesSubCategory = 
      selectedCategory !== 'seeds' || 
      selectedSubCategory === 'all' || 
      p.subCategory === selectedSubCategory;

    return matchesSearch && matchesCategory && matchesBrand && matchesSubCategory;
  });

  // Sort logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name-asc') {
      return t(a.name).localeCompare(t(b.name));
    } else if (sortBy === 'name-desc') {
      return t(b.name).localeCompare(t(a.name));
    } else if (sortBy === 'brand-asc') {
      return a.brand.localeCompare(b.brand);
    }
    return 0; // none
  });

  const handleOpenDetails = (product) => {
    setSelectedProduct(product);
    addToRecentlyViewed(product.id);
  };

  const handleCloseDetails = () => {
    setSelectedProduct(null);
  };

  const handleNavigateToProduct = (product) => {
    setSelectedProduct(product);
    addToRecentlyViewed(product.id);
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="products-page">
      <Breadcrumbs />

      {/* Hidden layout specifically rendered during browser print print-view */}
      <div className="print-catalog-header">
        <h2>🍁 {t({ hi: "मधु खाद भंडार - उत्पाद सूची", en: "Madhu Khad Bhandar - Product Catalog" })} 🍁</h2>
        <p>{t({ hi: "पता: बहावलपुर, तालग्राम रोड, छिबरामऊ, कन्नौज, उत्तर प्रदेश", en: "Address: Bahawalpur, Talgram Road, Chhibramau, Kannauj, UP" })}</p>
        <p>{t({ hi: "सम्पर्क सूत्र: +91 70074 24970 / व्हाट्सएप आर्डर: +91 70074 24970", en: "Phone: +91 70074 24970 / WhatsApp: +91 70074 24970" })}</p>
        <p style={{ fontSize: '0.8rem', fontStyle: 'italic', marginTop: '10px' }}>
          * {t({ hi: "सभी उर्वरक सरकारी निर्धारित कंट्रोल दरों पर ही उपलब्ध हैं।", en: "All fertilizers are subject to government approved rates." })}
        </p>
      </div>

      <section className="catalog-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'कृषि दुकान कैटलॉग' : 'Agri Shop Catalog'}</span>
            <h2>{language === 'hi' ? 'खाद, उन्नत बीज और कीटनाशक संग्रह' : 'Fertilizers, Seeds & Crop Protection'}</h2>
            <p>{language === 'hi' ? 'रोग निदान और फसलों के लिए भरोसेमंद कंपनियों के असली इनपुट्स खोजें।' : 'Discover genuine agricultural inputs from trusted brands for higher yields.'}</p>
          </div>

          {/* Interactive Filters Area */}
          <div className="filters-container card no-print">
            {/* Row 1: Search & Print Button */}
            <div className="filters-top flex-between flex-wrap gap-4">
              <div className="search-box-wrapper">
                <Search size={18} className="search-box-icon" />
                <input
                  type="text"
                  placeholder={language === 'hi' ? 'यूरिया, डीएपी, बीज या ब्रांड खोजें...' : 'Search Urea, DAP, Seeds, Brands...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input-box"
                />
              </div>

              <div className="filters-top-actions flex-align gap-3">
                {/* Print Catalog */}
                <button className="btn btn-outline btn-sm print-btn-layout" onClick={triggerPrint}>
                  <Printer size={16} />
                  <span>{language === 'hi' ? 'सूची प्रिंट करें' : 'Print Catalog'}</span>
                </button>
              </div>
            </div>

            {/* Row 2: Dropdowns (Brand, Sort) */}
            <div className="filters-dropdowns flex-align gap-4 flex-wrap">
              <div className="filter-select-group">
                <label className="filter-label">
                  <Filter size={14} />
                  {language === 'hi' ? 'ब्रांड चुनें: ' : 'Brand: '}
                </label>
                <select 
                  value={selectedBrand} 
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="filter-select"
                >
                  {allBrands.map(b => (
                    <option key={b} value={b}>
                      {b === 'all' ? (language === 'hi' ? 'सभी ब्रांड्स' : 'All Brands') : b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-select-group">
                <label className="filter-label">
                  <SlidersHorizontal size={14} />
                  {language === 'hi' ? 'क्रमबद्ध करें: ' : 'Sort By: '}
                </label>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="filter-select"
                >
                  <option value="none">{language === 'hi' ? 'सामान्य' : 'Default'}</option>
                  <option value="name-asc">{language === 'hi' ? 'नाम: क से ज्ञ (A-Z)' : 'Name (A-Z)'}</option>
                  <option value="name-desc">{language === 'hi' ? 'नाम: ज्ञ से क (Z-A)' : 'Name (Z-A)'}</option>
                  <option value="brand-asc">{language === 'hi' ? 'ब्रांड नाम अनुसार' : 'Brand Name'}</option>
                </select>
              </div>
            </div>

            {/* Categories Taps */}
            <div className="category-scroll-bar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`cat-tab-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                >
                  {t(cat.label)}
                </button>
              ))}
            </div>

            {/* Seed Subcategories (shown only when selectedCategory is seeds) */}
            {selectedCategory === 'seeds' && (
              <div className="subcategory-scroll-bar animate-slide-up" style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px dashed var(--border-color)' }}>
                {subCategories.map((subCat) => (
                  <button
                    key={subCat.id}
                    onClick={() => setSelectedSubCategory(subCat.id)}
                    className={`subcat-tab-btn ${selectedSubCategory === subCat.id ? 'active' : ''}`}
                  >
                    {t(subCat.label)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Catalog Layout grid */}
          <div className="product-catalog-grid">
            {isLoading ? (
              // Skeleton cards shown while loading
              Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            ) : sortedProducts.length > 0 ? (
              sortedProducts.map((prod) => (
                <div key={prod.id} className="animate-fade">
                  <ProductCard product={prod} onViewDetails={handleOpenDetails} />
                </div>
              ))
            ) : (
              <div className="catalog-no-results card text-center">
                <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {language === 'hi' 
                    ? 'क्षमा करें, चुने गए फ़िल्टर के आधार पर कोई उत्पाद नहीं मिला।' 
                    : 'Sorry, no products matched your selected filters.'}
                </p>
                <button 
                  className="btn btn-primary btn-sm" 
                  onClick={() => { setSelectedCategory('all'); setSelectedSubCategory('all'); setSelectedBrand('all'); setSearchQuery(''); }}
                  style={{ marginTop: '16px' }}
                >
                  {language === 'hi' ? 'सभी फ़िल्टर साफ करें' : 'Reset All Filters'}
                </button>
              </div>
            )}
          </div>

          {/* Hidden list strictly visible in window print mode for grid breaks */}
          <div className="product-grid-print">
            {sortedProducts.map(prod => (
              <div key={`print-${prod.id}`} className="print-card">
                <h3>{t(prod.name)}</h3>
                <p><strong>{language === 'hi' ? 'कंपनी: ' : 'Brand: '}</strong>{prod.brand} | <strong>{language === 'hi' ? 'पैकिंग: ' : 'Packing: '}</strong>{prod.packing}</p>
                <p><strong>{language === 'hi' ? 'दाम: ' : 'Rate: '}</strong>{prod.price}</p>
                <p style={{ fontSize: '0.8rem', color: '#555555', marginTop: '6px' }}>{t(prod.description)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={handleCloseDetails}
          onNavigateToProduct={handleNavigateToProduct}
        />
      )}

      <style>{`
        .filters-container {
          padding: 20px;
          margin-bottom: 40px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .filters-top {
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 16px;
        }
        .search-box-wrapper {
          position: relative;
          flex-grow: 1;
          max-width: 500px;
        }
        .search-box-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .search-input-box {
          width: 100%;
          padding: 10px 14px 10px 42px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background-color: var(--bg-color);
          color: var(--text-primary);
          font-size: 0.95rem;
          outline: none;
          transition: border-color var(--transition-fast);
        }
        .search-input-box:focus {
          border-color: var(--primary);
        }
        .filters-dropdowns {
          padding-bottom: 8px;
        }
        .filter-select-group {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
        }
        .filter-label {
          font-weight: 700;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .filter-select {
          padding: 8px 12px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background-color: var(--bg-color);
          color: var(--text-primary);
          outline: none;
          cursor: pointer;
        }
        .category-scroll-bar {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 10px;
          scrollbar-width: thin;
        }
        .category-scroll-bar::-webkit-scrollbar {
          height: 6px;
        }
        .category-scroll-bar::-webkit-scrollbar-thumb {
          background-color: var(--border-color);
          border-radius: 3px;
        }
        .cat-tab-btn {
          flex-shrink: 0;
          padding: 8px 18px;
          border-radius: var(--radius-full);
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          font-weight: 600;
          font-size: 0.85rem;
          transition: all var(--transition-fast);
        }
        .cat-tab-btn:hover, .cat-tab-btn.active {
          background-color: var(--primary-light);
          color: var(--primary);
          border-color: var(--primary);
        }
        
        /* Product catalog grids */
        .product-catalog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .product-catalog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .product-catalog-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .catalog-no-results {
          grid-column: 1 / -1;
          padding: 50px;
          border: 1px dashed var(--border-color);
          background-color: var(--card-bg);
        }

        .product-grid-print {
          display: none;
        }

        .subcategory-scroll-bar {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 8px;
          scrollbar-width: thin;
        }
        .subcategory-scroll-bar::-webkit-scrollbar {
          height: 4px;
        }
        .subcategory-scroll-bar::-webkit-scrollbar-thumb {
          background-color: var(--border-color);
          border-radius: 2px;
        }
        .subcat-tab-btn {
          flex-shrink: 0;
          padding: 6px 14px;
          border-radius: var(--radius-sm);
          background-color: var(--bg-darker);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          font-weight: 500;
          font-size: 0.8rem;
          transition: all var(--transition-fast);
        }
        .subcat-tab-btn:hover, .subcat-tab-btn.active {
          background-color: var(--primary);
          color: #ffffff;
          border-color: var(--primary);
        }
      `}</style>
    </div>
  );
};

export default Products;
