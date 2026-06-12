import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import TestimonialSlider from '../components/TestimonialSlider';
import storeInfo from '../data/storeInfo.json';
import { ShieldCheck, Sprout, Handshake, ArrowRight, BookOpen, MessageSquare } from 'lucide-react';

const Home = () => {
  const { t, navigateTo, language } = useApp();
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0, 0]);

  // Statistics counters animation simulation
  useEffect(() => {
    const targets = [3, 2000, 8, 15];
    const duration = 2000; // 2 seconds
    const steps = 50;
    const intervalTime = duration / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setAnimatedStats(targets.map(target => {
        const value = Math.round((target / steps) * currentStep);
        return value > target ? target : value;
      }));

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedStats(targets);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const stats = storeInfo.stats.map((stat, i) => ({
    ...stat,
    displayValue: i === 1 ? `${animatedStats[i].toLocaleString()}+` : `${animatedStats[i]}+`
  }));

  const promiseText = {
    hi: "हमारा मानना है कि किसान की समृद्धि ही देश की समृद्धि है। मधु खाद भंडार स्वस्थ फसलों और बेहतर पैदावार के लिए गुणवत्तापूर्ण उत्पाद और ईमानदार सेवा प्रदान करने के लिए प्रतिबद्ध है।",
    en: "We believe that the prosperity of farmers leads to the prosperity of the nation. Madhu Khad Bhandar is committed to providing quality products and honest service for healthier crops and better harvests."
  };

  const whyChooseUs = [
    {
      icon: <ShieldCheck size={32} />,
      title: { hi: "100% असली उत्पाद", en: "100% Genuine Products" },
      desc: { hi: "हम सीधे मान्यता प्राप्त कंपनियों के असली उत्पाद भरोसेमंद वितरकों से लाते हैं। नकली उत्पादों का कोई डर नहीं।", en: "Direct sourcing of genuine products of top companies from trusted agricultural distributors." }
    },
    {
      icon: <Sprout size={32} />,
      title: { hi: "उचित एवं नियंत्रित दरें", en: "Reasonable & Controlled Rates" },
      desc: { hi: "उर्वरक हमेशा सरकारी निर्धारित/नियंत्रित दरों पर उपलब्ध कराए जाते हैं, बिना किसी अतिरिक्त या अनुचित शुल्क के।", en: "Chemical fertilizers are sold strictly at controlled government-prescribed rates with transparent billing." }
    },
    {
      icon: <BookOpen size={32} />,
      title: { hi: "फसल कटने तक पूरी सलाह", en: "Crop-Cycle Guidance" },
      desc: { hi: "हमारे यहाँ से खाद-बीज खरीदने वाले किसानों को हम फसल की बुवाई से लेकर कटाई तक पूरी देखरेख और कीट नियंत्रण सलाह प्रदान करते हैं।", en: "Purchasing inputs from our shop guarantees continuous crop support and pest control guidance until harvest." }
    },
    {
      icon: <Handshake size={32} />,
      title: { hi: "किसान भाइयों का विश्वास", en: "Farmers' Trust" },
      desc: { hi: "छिबरामऊ क्षेत्र के हजारों किसान बुवाई और कीट नियंत्रण के लिए सीधे हमारे अनुभवों पर भरोसा करते हैं।", en: "Thousands of local farmers in Chhibramau rely directly on our advice for sowing and crop security." }
    }
  ];

  const featuredCategories = [
    {
      emoji: "🚜",
      title: { hi: "उर्वरक और खाद", en: "Fertilizers" },
      desc: { hi: "यूरिया, उत्तम डीएपी, पोटाश, जैविक केंचुआ खाद", en: "Urea, Uttam DAP, Potash, Organic Vermicompost" },
      catId: "fertilizers"
    },
    {
      emoji: "🌱",
      title: { hi: "प्रमाणित बीज", en: "Certified Seeds" },
      desc: { hi: "गेहूं सुपर 303 और धान के उन्नत हाइब्रिड बीज", en: "Shriram Super 303 Wheat, Syngenta Seeds" },
      catId: "seeds"
    },
    {
      emoji: "🛡️",
      title: { hi: "फसल सुरक्षा (दवाएं)", en: "Crop Protection" },
      desc: { hi: "बायर और सिंजेंटा के कीटनाशक व फफूंदनाशक", en: "Bayer Confidor and other authentic pesticides" },
      catId: "pesticides"
    },
    {
      emoji: "🧪",
      title: { hi: "सूक्ष्म पोषक तत्व", en: "Micronutrients" },
      desc: { hi: "जिंक सल्फेट, सल्फर, प्लांट ग्रोथ बूस्टर", en: "Zinc Sulphate, Sulphur, Plant growth boosting liquids" },
      catId: "micronutrients"
    }
  ];

  const handleBrowseCategories = (catId) => {
    navigateTo('products');
  };

  return (
    <div className="home-page animate-fade">
      {/* Real Shop Photo Cover Hero Section */}
      <section className="real-hero-cover no-print">
        <div className="real-hero-overlay"></div>
        <div className="container real-hero-container">
          <div className="real-hero-content animate-slide-up">
            <span className="hero-top-badge">
              🌾 {language === 'hi' ? 'भरोसेमंद ब्रांड्स के असली खाद व बीज' : 'Genuine Fertilizers & Seeds from Reputed Brands'}
            </span>
            <h1 className="hero-main-title">{t(storeInfo.shopName)}</h1>
            <p className="hero-sub-tagline">{t(storeInfo.tagline)}</p>
            <p className="hero-sub-address">📍 {t(storeInfo.contact.address)}</p>
            
            <div className="hero-action-buttons flex-align gap-3 flex-wrap">
              <button onClick={() => navigateTo('products')} className="btn btn-primary">
                {language === 'hi' ? 'उत्पाद कैटलॉग देखें' : 'View Products'}
              </button>
              <a 
                href={`https://wa.me/917007424970?text=${encodeURIComponent(language === 'hi' ? 'नमस्ते पीयूष भैया, मुझे कृषि उत्पादों के बारे में जानकारी चाहिए।' : 'Hello Piyush Bhaiya, I would like to inquire about agricultural inputs.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <MessageSquare size={18} />
                {language === 'hi' ? 'व्हाट्सएप चैट करें' : 'WhatsApp Owner'}
              </a>
            </div>
          </div>
          
          <div className="real-hero-img-box animate-fade">
            <img 
              src="/shop_front.jpg" 
              alt="Madhu Khad Bhandar storefront"
              className="real-storefront-img"
            />
            <span className="shop-photo-label">{language === 'hi' ? 'हमारी दुकान (छिबरामऊ)' : 'Our Shop (Chhibramau)'}</span>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="stats-section section-padding">
        <div className="container">
          <div className="grid-4 stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card card text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <h3 className="stat-value">{stat.displayValue}</h3>
                <p className="stat-label">{t(stat.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="featured-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'दुकान उत्पाद श्रेणियां' : 'Store Catalog'}</span>
            <h2>{language === 'hi' ? 'मुख्य कृषि उत्पाद श्रेणियां' : 'Featured Product Categories'}</h2>
            <p>{language === 'hi' ? 'हम फसलों की अच्छी पैदावार के लिए सभी प्रकार के उत्तम उत्पाद प्रदान करते हैं।' : 'We deal in a wide variety of high-quality inputs for healthier crops.'}</p>
          </div>

          <div className="grid-4 categories-grid">
            {featuredCategories.map((cat, index) => (
              <div 
                key={index} 
                className="category-box card text-center cursor-pointer"
                onClick={() => handleBrowseCategories(cat.catId)}
              >
                <div className="category-emoji">{cat.emoji}</div>
                <h3 className="category-title">{t(cat.title)}</h3>
                <p className="category-desc">{t(cat.desc)}</p>
                <span className="category-explore-link flex-center gap-1">
                  {language === 'hi' ? 'कैटलॉग देखें' : 'View Catalog'} 
                  <ArrowRight size={14} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner Promise Banner */}
      <section className="promise-section">
        <div className="container">
          <div className="promise-wrapper card">
            <div className="promise-badge">🤝 {language === 'hi' ? 'हमारा संकल्प' : 'Our Commitment'}</div>
            <h2 className="promise-title">
              "{t(promiseText)}"
            </h2>
            <div className="promise-owner flex-center">
              <img 
                src="/owner.png" 
                alt={t(storeInfo.ownerName)} 
                className="owner-avatar"
                style={{ objectFit: 'cover' }}
              />
              <div>
                <h4>{t(storeInfo.ownerName)}</h4>
                <p>{language === 'hi' ? 'प्रोपराइटर, मधु खाद भंडार' : 'Proprietor, Madhu Khad Bhandar'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Grid */}
      <section className="why-choose-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'हमारा वादा' : 'Why Us'}</span>
            <h2>{language === 'hi' ? 'किसान मधु खाद भंडार पर भरोसा क्यों करते हैं?' : 'Why Farmers Trust Madhu Khad Bhandar?'}</h2>
            <p>{language === 'hi' ? 'फसल बुवाई से लेकर कटाई तक, हम हर स्तर पर किसानों के साथ खड़े रहते हैं।' : 'From sowing to harvesting, we support farmers in every phase.'}</p>
          </div>

          <div className="grid-2 why-grid">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="why-card card animate-slide-up" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="why-icon-circle flex-center">
                  {item.icon}
                </div>
                <div className="why-content">
                  <h3 className="why-title">{t(item.title)}</h3>
                  <p className="why-desc">{t(item.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-home section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'किसान भाई की राय' : 'Testimonials'}</span>
            <h2>{language === 'hi' ? 'हमारे किसानों के अनुभव' : 'What Our Farmers Say'}</h2>
            <p>{language === 'hi' ? 'सुनिए उन किसान भाइयों की ज़ुबानी जिन्होंने हमारे खाद और बीजों से भरपूर फसल पाई।' : 'Hear from the farmers who achieved bountiful crops using our products.'}</p>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* Quick Call to Action Banner */}
      <section className="cta-banner-section section-padding">
        <div className="container">
          <div className="cta-banner-content card flex-between flex-wrap">
            <div className="cta-text-wrapper">
              <h2>{language === 'hi' ? 'फसलों में कोई बीमारी या कम उपज की समस्या है?' : 'Facing Crop Disease or Low Yield Problems?'}</h2>
              <p>{language === 'hi' ? 'चिंता न करें! आज ही प्रभावित पौधे की तस्वीर हमारे व्हाट्सएप पर भेजें और मुफ्त सलाह पाएं।' : 'Do not worry! WhatsApp your crop leaf photo to us today and get free advice.'}</p>
            </div>
            <div className="cta-buttons-wrapper flex-align gap-3 flex-wrap">
              <a 
                href={`https://wa.me/917007424970?text=${encodeURIComponent(language === 'hi' ? 'नमस्ते पीयूष भैया, मेरी फसल में समस्या है।' : 'Hello Piyush Bhaiya, I need advice for my crop.')}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
              >
                <MessageSquare size={18} />
                {language === 'hi' ? 'व्हाट्सएप सलाह' : 'WhatsApp Advice'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* Real Hero Cover using actual shop image */
        .real-hero-cover {
          position: relative;
          background: linear-gradient(135deg, #0f2310 0%, #1a3c1c 100%);
          padding: 80px 0;
          color: #ffffff;
          overflow: hidden;
        }
        .real-hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: radial-gradient(circle at 10% 20%, rgba(27, 94, 32, 0.15) 0%, transparent 90%);
          pointer-events: none;
        }
        .real-hero-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 40px;
          align-items: center;
          position: relative;
          z-index: 10;
        }
        .real-hero-content {
          text-align: left;
        }
        .hero-top-badge {
          display: inline-block;
          background-color: var(--secondary);
          color: var(--primary-dark);
          font-weight: 700;
          font-size: 0.8rem;
          padding: 6px 14px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          margin-bottom: 20px;
          letter-spacing: 0.5px;
        }
        .hero-main-title {
          font-size: 3.25rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.15;
          margin-bottom: 12px;
        }
        .hero-sub-tagline {
          font-size: 1.35rem;
          color: #a4d8a7;
          margin-bottom: 8px;
          font-weight: 500;
        }
        .hero-sub-address {
          font-size: 0.95rem;
          color: #e2ede3;
          margin-bottom: 30px;
        }
        .hero-action-buttons {
          margin-top: 10px;
        }
        .real-hero-img-box {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,0.4);
          border: 4px solid rgba(255,255,255,0.1);
          height: 350px;
        }
        .real-storefront-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .shop-photo-label {
          position: absolute;
          bottom: 12px;
          right: 12px;
          background-color: rgba(0, 0, 0, 0.7);
          color: #ffffff;
          padding: 4px 12px;
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: var(--radius-sm);
        }
        @media (max-width: 992px) {
          .real-hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .real-hero-content {
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-main-title {
            font-size: 2.5rem;
          }
          .real-hero-img-box {
            height: 300px;
            max-width: 500px;
            margin: 0 auto;
            width: 100%;
          }
        }

        .stats-section {
          background-color: var(--bg-darker);
          padding: 40px 0;
        }
        .stats-grid {
          margin-top: -80px;
          position: relative;
          z-index: 30;
        }
        @media (max-width: 992px) {
          .stats-grid {
            margin-top: 0;
          }
        }
        .stat-value {
          font-size: 2.75rem;
          font-weight: 800;
          color: var(--primary);
          line-height: 1.1;
          margin-bottom: 8px;
        }
        .stat-label {
          font-weight: 700;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
        
        /* Category boxes */
        .category-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 30px 20px;
          cursor: pointer;
        }
        .category-emoji {
          font-size: 3rem;
          margin-bottom: 16px;
        }
        .category-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .category-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 16px;
          flex-grow: 1;
        }
        .category-explore-link {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary);
          transition: transform var(--transition-fast);
        }
        .category-box:hover .category-explore-link {
          transform: translateX(4px);
        }

        /* Commitment Banner */
        .promise-section {
          padding: 60px 0;
          background: linear-gradient(rgba(12, 31, 13, 0.7), rgba(12, 31, 13, 0.7)), url('/shop_front.jpg') center/cover;
          text-align: center;
        }
        .promise-wrapper {
          max-width: 850px;
          margin: 0 auto;
          background-color: var(--card-bg);
          padding: 40px;
          border-radius: var(--radius-md);
        }
        .promise-badge {
          background-color: var(--primary-light);
          color: var(--primary);
          font-weight: 700;
          padding: 6px 16px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          display: inline-block;
          margin-bottom: 20px;
        }
        .promise-title {
          font-size: 1.75rem;
          font-weight: 700;
          line-height: 1.45;
          color: var(--text-primary);
          margin-bottom: 24px;
          font-style: italic;
        }
        @media (max-width: 640px) {
          .promise-title {
            font-size: 1.25rem;
          }
        }
        .promise-owner {
          gap: 12px;
          text-align: left;
        }
        .owner-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 2px solid var(--border-color);
        }
        .promise-owner h4 {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 2px;
        }
        .promise-owner p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Why Choose grids */
        .why-card {
          display: flex;
          gap: 20px;
          padding: 24px;
        }
        .why-icon-circle {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background-color: var(--primary-light);
          color: var(--primary);
          flex-shrink: 0;
        }
        .why-content {
          text-align: left;
        }
        .why-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .why-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        @media (max-width: 640px) {
          .why-card {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .why-content {
            text-align: center;
          }
        }

        /* CTA banner bottom */
        .cta-banner-content {
          background-color: var(--primary-dark);
          color: #ffffff;
          padding: 40px;
        }
        .cta-text-wrapper {
          max-width: 650px;
          text-align: left;
        }
        .cta-text-wrapper h2 {
          color: #ffffff;
          font-size: 1.75rem;
          margin-bottom: 8px;
        }
        .cta-text-wrapper p {
          color: #e2ede3;
        }
        @media (max-width: 1024px) {
          .cta-banner-content {
            flex-direction: column;
            gap: 24px;
            text-align: center;
          }
          .cta-text-wrapper {
            text-align: center;
          }
          .cta-buttons-wrapper {
            justify-content: center;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
